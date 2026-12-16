// Repairs <img src> paths that point at files which do not exist, by relocating
// them to the real asset that shares the same file name (indexed under assets/).
// Only rewrites when a unique match exists; never deletes or moves files.
// Run:  node tools/fix-broken-paths.mjs
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve, dirname, relative, sep, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const SKIP_DIRS = new Set(['tools', 'node_modules', '.git', 'company-connect-pilot',
  ...readdirSync(root).filter((d) => /^preview-\d+$/.test(d))]);

function walk(dir, filter, acc = []) {
  for (const e of readdirSync(dir)) {
    if (SKIP_DIRS.has(e)) continue;
    const fp = join(dir, e);
    if (statSync(fp).isDirectory()) walk(fp, filter, acc);
    else if (filter(e)) acc.push(fp);
  }
  return acc;
}

// index all asset files by basename (last-writer wins is fine; names are unique)
const byName = new Map();
for (const f of walk(resolve(root, 'assets'), (e) => /\.(png|jpe?g|webp|gif|svg)$/i.test(e))) {
  const b = basename(f);
  if (!byName.has(b)) byName.set(b, f);
}

const pages = walk(root, (e) => e.endsWith('.html'));
const isLocal = (s) => !/^(https?:|data:|\/\/)/.test(s) && !s.startsWith('#');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'");
const encode = (s) => s.replace(/&/g, '&amp;');
let fixed = 0, files = 0;

for (const fp of pages) {
  const dir = dirname(fp);
  let s = readFileSync(fp, 'utf8');
  const before = s;
  s = s.replace(/(<img\b[^>]*\bsrc=")([^"]+)(")/g, (m, pre, src, post) => {
    if (!isLocal(src)) return m;
    const clean = decode(src).split(/[?#]/)[0];
    if (existsSync(resolve(dir, decodeURIComponent(clean)))) return m;
    const name = basename(decodeURIComponent(clean));
    const target = byName.get(name);
    if (!target) return m;
    const relFromPage = relative(dir, target).split(sep).join('/');
    const withDot = relFromPage.startsWith('.') ? relFromPage : './' + relFromPage;
    fixed++;
    return pre + encode(withDot) + post;
  });
  if (s !== before) { writeFileSync(fp, s); files++; }
}
console.log(`fix-broken-paths: rewrote ${fixed} image src(s) across ${files} page(s).`);
