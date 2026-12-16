// Regenerates sitemap.xml from the production pages found on disk.
// Run:  node tools/gen-sitemap.mjs
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const BASE = 'https://alisonsasan-png.github.io/sahandlaser/';
const SKIP_DIRS = new Set(['tools', 'node_modules', '.git', 'company-connect-pilot', 'assets', 'css', 'js', 'migration',
  ...readdirSync(root).filter((d) => /^preview-\d+$/.test(d))]);
const EXCLUDE = new Set(['products/index.html', 'catalog-data.html']); // redirect stub + noindex page

function pages(dir, acc = []) {
  for (const e of readdirSync(dir)) {
    const fp = join(dir, e);
    const st = statSync(fp);
    if (st.isDirectory()) { if (!SKIP_DIRS.has(e)) pages(fp, acc); }
    else if (e.endsWith('.html')) acc.push(fp);
  }
  return acc;
}

const entries = pages(root)
  .map((fp) => ({ rel: relative(root, fp).split(sep).join('/'), mtime: statSync(fp).mtime }))
  .filter((p) => !EXCLUDE.has(p.rel))
  .sort((a, b) => a.rel.localeCompare(b.rel));

const urls = entries.map(({ rel, mtime }) => {
  const loc = BASE + (rel === 'index.html' ? '' : rel);
  const lastmod = mtime.toISOString().slice(0, 10);
  const xmlLoc = loc.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `  <url><loc>${xmlLoc}</loc><lastmod>${lastmod}</lastmod></url>`;
}).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
writeFileSync(resolve(root, 'sitemap.xml'), xml);
console.log(`sitemap.xml written with ${entries.length} URLs.`);
