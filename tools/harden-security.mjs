// Basic security hardening for the static site.
// Replaces inline `onerror` image fallbacks with a `data-fallback` attribute so
// the markup stays CSP-friendly (behaviour is provided by js/app.js).
// Idempotent.  Run:  node tools/harden-security.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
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

// onerror="this.onerror=null;this.src='URL'"  ->  data-fallback="URL"
const ON_ERROR = /\s+onerror="this\.onerror=null;this\.src='([^']*)'"/g;
let files = 0, count = 0;
for (const fp of pages(root)) {
  let s = readFileSync(fp, 'utf8');
  const before = s;
  s = s.replace(ON_ERROR, (m, url) => { count++; return ` data-fallback="${url}"`; });
  if (s !== before) { writeFileSync(fp, s); files++; }
}
console.log(`harden-security: converted ${count} inline onerror handler(s) in ${files} file(s).`);
