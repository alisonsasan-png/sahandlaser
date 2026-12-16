// Adds explicit width/height to local <img> tags (fixes CLS / "unsized-images").
// Idempotent: only touches tags that are missing both attributes.
// Run:  node tools/img-size.mjs
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const sharp = createRequire(resolve(root, 'tools/perf/package.json'))('sharp');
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

const allPages = pages(root);
const dimCache = new Map();
const isLocal = (src) => !/^(https?:|data:|\/\/)/.test(src) && !src.startsWith('#');
const localPath = (dir, src) => resolve(dir, decodeURIComponent(src.split(/[?#]/)[0]));
const tagSrc = (t) => { const m = t.match(/\bsrc="([^"]+)"/); return m ? m[1] : null; };

// pass 1: collect unique local image paths
const needed = new Set();
for (const fp of allPages) {
  const dir = dirname(fp);
  for (const t of readFileSync(fp, 'utf8').match(/<img\b[^>]*>/g) || []) {
    if (/\bwidth=/.test(t) || /\bheight=/.test(t)) continue;
    const src = tagSrc(t);
    if (src && isLocal(src)) needed.add(localPath(dir, src));
  }
}
// pass 2: resolve dimensions (async) for existing files
await Promise.all([...needed].map(async (abs) => {
  if (!existsSync(abs)) return;
  try {
    const m = await sharp(abs).metadata();
    if (m.width && m.height) dimCache.set(abs, { w: m.width, h: m.height });
  } catch { /* ignore */ }
}));

let tags = 0, files = 0;
for (const fp of allPages) {
  const dir = dirname(fp);
  let s = readFileSync(fp, 'utf8');
  const before = s;
  s = s.replace(/<img\b[^>]*>/g, (t) => {
    if (/\bwidth=/.test(t) || /\bheight=/.test(t)) return t;
    const src = tagSrc(t);
    if (!src || !isLocal(src)) return t;
    const d = dimCache.get(localPath(dir, src));
    if (!d) return t;
    tags++;
    return t.replace(/<img\b/, `<img width="${d.w}" height="${d.h}"`);
  });
  if (s !== before) { writeFileSync(fp, s); files++; }
}
console.log(`img-size: added dimensions to ${tags} images across ${files} pages.`);
