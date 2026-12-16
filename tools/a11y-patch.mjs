// Accessibility improvements for the production site (idempotent):
//  - WCAG-AA contrast tweaks in css/style.css
//  - visible keyboard focus already present; adds a skip-link + #main
//  - footer headings h4 -> h3 (heading order), sr-only section h2 where needed
// Run:  node tools/a11y-patch.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const SKIP_DIRS = new Set(['tools', 'node_modules', '.git', 'company-connect-pilot', 'assets', 'css', 'js', 'migration',
  ...readdirSync(root).filter((d) => /^preview-\d+$/.test(d))]);

// ---------- CSS ----------
const cssPath = resolve(root, 'css/style.css');
let css = readFileSync(cssPath, 'utf8');
const cssReplace = [
  ['--muted:#64748b', '--muted:#475569'],
  ['.pcard .thumb .code{position:absolute;inset-inline-start:10px;top:8px;color:#94a3b8',
   '.pcard .thumb .code{position:absolute;inset-inline-start:10px;top:8px;color:#475569'],
  ['.pill.off{background:#f1f5f9;color:#94a3b8}', '.pill.off{background:#f1f5f9;color:#475569}'],
  ['.btn-wa{background:#16a34a;color:#fff}', '.btn-wa{background:#15803d;color:#fff}'],
  ['.quote-send.whatsapp{background:#16a34a}', '.quote-send.whatsapp{background:#15803d}'],
  // stray literal "\n" sequences that break the rules after them
  ['}\n\\n.technical-summary', '}\n\n.technical-summary'],
  ['}\\n\n.rotate-180', '}\n\n.rotate-180'],
];
for (const [a, b] of cssReplace) if (css.includes(a)) css = css.replace(a, b);

const A11Y_CSS = `
/* a11y:production-readiness */
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.skip-link{position:absolute;inset-inline-start:-9999px;top:0;z-index:100;background:#2563eb;color:#fff;padding:10px 16px;border-radius:0 0 12px 12px;font-weight:700}
.skip-link:focus{inset-inline-start:0}
.site h3{color:#fff;margin:0 0 8px;font-size:1em}
.card h2{font-size:1.05rem;line-height:1.7;margin:0 0 4px}
`;
if (!css.includes('a11y:production-readiness')) css = css.replace(/\s*$/, '\n') + A11Y_CSS;
writeFileSync(cssPath, css);

// ---------- HTML ----------
const SKIP = new Set(['products/index.html', 'catalog-data.html']);
// Pages whose only in-main headings are card titles directly under the h1:
// they should be h2 (keeps Lighthouse *and* the repo qa-a11y heading order clean).
const MAIN_H2 = new Set(['products.html', 'services.html', 'about.html', 'gallery.html']);

function pages(dir, acc = []) {
  for (const e of readdirSync(dir)) {
    const fp = join(dir, e);
    const st = statSync(fp);
    if (st.isDirectory()) { if (!SKIP_DIRS.has(e)) pages(fp, acc); }
    else if (e.endsWith('.html')) acc.push(fp);
  }
  return acc;
}

let n = 0;
for (const fp of pages(root)) {
  const rel = relative(root, fp).split(sep).join('/');
  if (SKIP.has(rel)) continue;
  let s = readFileSync(fp, 'utf8');
  const before = s;
  // 1) footer headings h4 -> h3 (only inside <footer class="site">…</footer>)
  s = s.replace(/(<footer class="site">[\s\S]*?<\/footer>)/g, (f) => f.replace(/<h4>/g, '<h3>').replace(/<\/h4>/g, '</h3>'));
  // 2) skip-link + main landmark id
  if (!s.includes('class="skip-link"') && s.includes('<body>')) {
    s = s.replace('<body>', '<body><a class="skip-link" href="#main">پرش به محتوای اصلی</a>');
  }
  if (!/\bid="main"/.test(s)) s = s.replace(/<main\b(?![^>]*\bid=)/, '<main id="main"');
  // 3) section h2 for pages that jump h1 -> h3
  s = s.replace(/<\!-- a11y:h2 --><h2 class="sr-only">[^<]*<\/h2>/g, '');
  if (MAIN_H2.has(rel)) {
    s = s.replace(/(<main\b[\s\S]*?<\/main>)/, (m) => m.replace(/<h3\b/g, '<h2').replace(/<\/h3>/g, '</h2>'));
  }
  if (s !== before) { writeFileSync(fp, s); n++; }
}
console.log(`a11y-patch: ${n} pages updated, css updated.`);
