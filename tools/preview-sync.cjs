// tools/preview-sync.cjs — keep the four preview copies in lockstep.
//
// Previews 21/22/23/24 share one implementation: `site-extra.js` and
// `growth.css` must stay byte-identical. Edit preview-23, then run this to copy
// the two files into 21/22/24 and rewrite the cache-busting token everywhere.
//
//   node tools/preview-sync.cjs <oldToken> <newToken>
//   node tools/preview-sync.cjs 21-19 21-20
//
// Only *.html under preview-21..24 are touched, plus the two copied files.
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const [oldTok, newTok] = process.argv.slice(2);
if (!oldTok || !newTok) {
  console.error("usage: node tools/preview-sync.cjs <oldToken> <newToken>");
  process.exit(1);
}

const src = path.join(root, "preview-23");
for (const n of ["21", "22", "24"]) {
  for (const f of ["site-extra.js", "growth.css"]) {
    fs.copyFileSync(path.join(src, f), path.join(root, `preview-${n}`, f));
  }
}

const re = new RegExp(oldTok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
let count = 0;
for (const n of ["21", "22", "23", "24"]) {
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".html")) {
        const s = fs.readFileSync(p, "utf8");
        const t = s.replace(re, newTok);
        if (t !== s) { fs.writeFileSync(p, t); count++; }
      }
    }
  };
  walk(path.join(root, `preview-${n}`));
}
console.log(`copied site-extra.js + growth.css to preview-21/22/24; token ${oldTok} -> ${newTok}; ${count} html files updated`);
