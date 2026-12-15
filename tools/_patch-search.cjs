// One-off: enrich the catalog search index (name + code + category + summary +
// English category terms) in all four preview app.js files, then bump the
// app.js cache token. Byte-preserving except for the two replaced spans.
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const OLD = "norm(p.name+' '+p.code+' '+label(p.cat)).includes(norm(search.value.trim()))";
const NEW =
  "norm(p.name+' '+p.code+' '+label(p.cat)+' '+(p.summary||'')+' '+(p.subcategory||'')+' '+(CAT_EN[p.cat]||'')).includes(norm(search.value.trim()))";
const ANCHOR = "const groupTitle=(key)=>key;";
const CAT_EN_DEF =
  ANCHOR +
  "\n    const CAT_EN={cutting:'fiber laser cutting machine',welding:'laser welding machine',marking:'laser marking engraving',cleaning:'laser cleaning machine',source:'laser source raycus max',head:'laser head raytools controller optics',parts:'chiller compressor parts',consumables:'nozzle lens consumables'};";

for (const n of ["21", "22", "23", "24"]) {
  const p = path.join(root, `preview-${n}`, "app.js");
  let s = fs.readFileSync(p, "utf8");
  const c1 = s.split(OLD).length - 1;
  const c2 = s.split(ANCHOR).length - 1;
  if (c1 !== 1 || c2 !== 1) {
    console.log(`preview-${n}: SKIP (old=${c1} anchor=${c2})`);
    continue;
  }
  s = s.replace(OLD, NEW).replace(ANCHOR, CAT_EN_DEF);
  fs.writeFileSync(p, s);
  console.log(`preview-${n}: patched (old=${c1} anchor=${c2})`);
}
