// Static build/quality gate for the production site (repo root).
// Verifies SEO/a11y/structure invariants, local link integrity and the sitemap.
// Exits non-zero on any error.  Run:  node tools/verify-site.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const BASE = 'https://alisonsasan-png.github.io/sahandlaser/';
const SKIP_DIRS = new Set(['tools', 'node_modules', '.git', 'company-connect-pilot', 'assets', 'css', 'js', 'migration',
  ...readdirSync(root).filter((d) => /^preview-\d+$/.test(d))]);
const EXCLUDE = new Set(['products/index.html']); // intentional redirect stub

function pages(dir, acc = []) {
  for (const e of readdirSync(dir)) {
    const fp = join(dir, e);
    const st = statSync(fp);
    if (st.isDirectory()) { if (!SKIP_DIRS.has(e)) pages(fp, acc); }
    else if (e.endsWith('.html')) acc.push(fp);
  }
  return acc;
}

const errors = [];
const warnings = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warnings.push(`${f}: ${m}`);
const one = (s, re) => (s.match(re) || []).length;
const get = (s, re) => (s.match(re) || [])[1];
const decode = (s) => String(s || '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'");

const files = pages(root).map((fp) => ({ fp, rel: relative(root, fp).split(sep).join('/') }));

for (const { fp, rel } of files) {
  if (EXCLUDE.has(rel)) continue;
  const s = readFileSync(fp, 'utf8');
  const dir = dirname(fp);

  if (!/<html[^>]*\blang="fa"/.test(s)) err(rel, 'missing lang="fa"');
  if (!/<html[^>]*\bdir="rtl"/.test(s)) err(rel, 'missing dir="rtl"');
  if (one(s, /<title>/g) !== 1) err(rel, '<title> count != 1');
  const desc = get(s, /<meta name="description" content="([^"]*)"/);
  if (!desc || desc.trim().length < 40) err(rel, 'missing/short meta description');
  const canon = decode(get(s, /<link rel="canonical" href="([^"]*)"/));
  const expected = BASE + (rel === 'index.html' ? '' : rel);
  if (!canon) err(rel, 'missing canonical');
  else if (canon !== expected) err(rel, `canonical mismatch (${canon} != ${expected})`);
  for (const p of ['og:title', 'og:description', 'og:image', 'og:url']) {
    if (!s.includes(`property="${p}"`)) err(rel, `missing ${p}`);
  }
  if (!s.includes('name="twitter:card"')) err(rel, 'missing twitter:card');

  const h1 = one(s, /<h1[\s>]/g);
  if (h1 !== 1) err(rel, `h1 count = ${h1}`);

  for (const t of s.match(/<img\b[^>]*>/g) || []) {
    if (!/\balt=/.test(t)) err(rel, `img without alt: ${t.slice(0, 70)}`);
  }
  for (const t of s.match(/<img\b[^>]*>/g) || []) {
    const src = decode(get(t, /\bsrc="([^"]+)"/));
    if (src && !/^(https?:|data:|\/\/)/.test(src)) {
      const abs = resolve(dir, decodeURIComponent(src.split(/[?#]/)[0]));
      if (!existsSync(abs)) err(rel, `missing local image: ${src}`);
    }
  }
  for (const t of s.match(/<a\b[^>]*>/g) || []) {
    const href = decode(get(t, /\bhref="([^"]+)"/));
    if (href && !/^(https?:|mailto:|tel:|data:|\/\/|#)/.test(href)) {
      const abs = resolve(dir, decodeURIComponent(href.split(/[?#]/)[0]));
      if (!existsSync(abs)) err(rel, `broken local link: ${href}`);
    }
  }
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { err(rel, 'invalid JSON-LD'); }
  }
  const ids = [...s.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((v, i) => ids.indexOf(v) !== i);
  if (dup.length) err(rel, `duplicate id(s): ${[...new Set(dup)].join(', ')}`);

  if (!/class="skip-link"/.test(s)) warn(rel, 'no skip-link');
}

// sitemap coverage
if (!existsSync(resolve(root, 'sitemap.xml'))) err('sitemap.xml', 'missing');
else {
  const sm = readFileSync(resolve(root, 'sitemap.xml'), 'utf8');
  const locs = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1])));
  for (const { rel } of files) {
    if (EXCLUDE.has(rel) || rel === 'catalog-data.html') continue;
    const url = BASE + (rel === 'index.html' ? '' : rel);
    if (!locs.has(url)) err('sitemap.xml', `missing ${url}`);
  }
}
if (!existsSync(resolve(root, 'robots.txt'))) err('robots.txt', 'missing');

if (warnings.length) { console.warn(`verify-site: ${warnings.length} warning(s):`); warnings.forEach((w) => console.warn('  ⚠ ' + w)); }
if (errors.length) {
  console.error(`verify-site: ${errors.length} error(s):`);
  errors.forEach((e) => console.error('  ✖ ' + e));
  process.exit(1);
}
console.log(`verify-site: OK — ${files.length - EXCLUDE.size} pages verified.`);
