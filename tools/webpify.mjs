// Serves heavy local images as WebP twins via <picture> (with the original as
// fallback), so browsers pick the smaller file with no wasted download.
// Only images >= THRESHOLD bytes and not already wrapped are touched.
// Idempotent.  Run:  node tools/webpify.mjs
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const sharp = createRequire(resolve(root, 'tools/perf/package.json'))('sharp');
const THRESHOLD = 100 * 1024;
const SKIP_DIRS = new Set(['tools', 'node_modules', '.git', 'company-connect-pilot',
  ...readdirSync(root).filter((d) => /^preview-\d+$/.test(d))]);

function pages(dir, acc = []) {
  for (const e of readdirSync(dir)) {
    const fp = join(dir, e);
    const st = statSync(fp);
    if (st.isDirectory()) { if (!SKIP_DIRS.has(e)) pages(fp, acc); }
    else if (e.endsWith('.html')) acc.push(fp);
  }
  return acc;
}

const isLocal = (s) => !/^(https?:|data:|\/\/)/.test(s) && !s.startsWith('#');
const srcOf = (t) => { const m = t.match(/\bsrc="([^"]+)"/); return m ? m[1] : null; };
const absOf = (dir, src) => resolve(dir, decodeURIComponent(src).split(/[?#]/)[0]);
const webpPath = (abs) => abs.replace(/\.(jpe?g|png)$/i, '.webp');
const webpSrc = (src) => src.replace(/\.(jpe?g|png)([?#].*)?$/i, '.webp$2');

// pass 1: collect the heavy local images that need a WebP twin
const allPages = pages(root);
const needed = new Set();
for (const fp of allPages) {
  const dir = dirname(fp);
  for (const t of readFileSync(fp, 'utf8').match(/<img\b[^>]*>/g) || []) {
    const src = srcOf(t);
    if (!src || !isLocal(src) || !/\.(jpe?g|png)([?#].*)?$/i.test(src)) continue;
    const abs = absOf(dir, src);
    if (!existsSync(abs) || !/\.(jpe?g|png)$/i.test(abs)) continue;
    if (!existsSync(webpPath(abs)) && statSync(abs).size >= THRESHOLD) needed.add(abs);
  }
}
let created = 0, saved = 0;
for (const abs of needed) {
  try {
    const before = statSync(abs).size;
    const info = await sharp(abs).webp({ quality: 80, effort: 4 }).toFile(webpPath(abs));
    created++; saved += Math.max(0, before - info.size);
  } catch (e) { console.warn('webp failed:', abs, e.message); }
}

// pass 2: wrap <img> tags in <picture><source webp></picture>
let wrapped = 0, files = 0;
for (const fp of allPages) {
  const dir = dirname(fp);
  let s = readFileSync(fp, 'utf8');
  const before = s;
  s = s.replace(/<img\b[^>]*>/g, (t, offset, whole) => {
    const pre = whole.slice(Math.max(0, offset - 80), offset);
    if (/<picture\b[^>]*>(?:\s*<source\b[^>]*>)*\s*$/.test(pre)) return t; // already wrapped
    const src = srcOf(t);
    if (!src || !isLocal(src) || !/\.(jpe?g|png)([?#].*)?$/i.test(src)) return t;
    const abs = absOf(dir, src);
    if (!existsSync(webpPath(abs))) return t;
    wrapped++;
    return `<picture><source type="image/webp" srcset="${webpSrc(src)}">${t}</picture>`;
  });
  if (s !== before) { writeFileSync(fp, s); files++; }
}
console.log(`webpify: created ${created} webp twin(s) (~${Math.round(saved / 1024)}KB saved), wrapped ${wrapped} image(s) across ${files} page(s).`);
