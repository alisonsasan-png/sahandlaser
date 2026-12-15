// tools/audit-assets.mjs — integrity audit of the preview-23 catalogue:
//   * every product page (products/<CODE>.html) exists
//   * every product `image` resolves to a real file (local) or http(s) URL
//   * every `drawings[]` entry resolves
//   * every article id has a page and non-empty paragraphs
// Writes tools/research/asset-audit.json and prints a compact summary.
// Read-only: never modifies or deletes anything.
//
//   node tools/audit-assets.mjs
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PV = "preview-23";
const ROOT_DIR = join(ROOT, PV);

const raw = readFileSync(join(ROOT_DIR, "data.js"), "utf8");
const data = new Function(
  raw.replace(/^\uFEFF/, "").replace("window.SAHAND_DATA", "SAHAND_DATA") + ";return SAHAND_DATA;"
)();

// app.js carries an `imageOverrides` map (code -> cleaned/standardised asset)
// that wins over data.js at render time. The audit must check those targets
// too, otherwise codes look "missing" while the live page is fine.
const appSrc = readFileSync(join(ROOT_DIR, "app.js"), "utf8");
const ovStart = appSrc.indexOf("const imageOverrides = {");
const ovEnd = appSrc.indexOf("};", ovStart);
const overrides = {};
if (ovStart !== -1 && ovEnd !== -1) {
  const block = appSrc.slice(ovStart, ovEnd);
  for (const m of block.matchAll(/'([A-Za-z0-9_-]+)'\s*:\s*'([^']+)'/g)) overrides[m[1]] = m[2];
}
// drawingOverrides maps a code to an array of dimension-view SVGs.
const drStart = appSrc.indexOf("const drawingOverrides = {");
const drEnd = appSrc.indexOf("};", drStart);
const drawingOverrides = {};
if (drStart !== -1 && drEnd !== -1) {
  const block = appSrc.slice(drStart, drEnd);
  for (const m of block.matchAll(/'([A-Za-z0-9_-]+)'\s*:\s*\[([^\]]*)\]/g)) {
    drawingOverrides[m[1]] = [...m[2].matchAll(/'([^']+)'/g)].map((x) => x[1]);
  }
}

// Resolve a data.js path (written relative to the preview root, e.g. "../CT-001.png")
// the same way the browser would from preview-23/product.html.
function resolveAsset(p) {
  if (!p) return { ok: false, reason: "empty" };
  if (/^https?:\/\//i.test(p)) return { ok: true, external: true };
  let rel = p;
  try {
    rel = decodeURIComponent(p);
  } catch {}
  const abs = resolve(ROOT_DIR, rel);
  return existsSync(abs) ? { ok: true, file: abs } : { ok: false, reason: "missing", tried: abs };
}

const report = { generatedAt: new Date().toISOString(), preview: PV, products: [], articles: [], totals: {} };
let imgOk = 0, imgMissing = 0, imgExternal = 0, pageMissing = 0;
let drawOk = 0, drawMissing = 0, withDrawings = 0;

for (const p of data.products) {
  const page = join(ROOT_DIR, "products", p.code + ".html");
  const pageOk = existsSync(page);
  if (!pageOk) pageMissing++;
  const img = resolveAsset(p.image);
  const ov = overrides[p.code] ? resolveAsset(overrides[p.code]) : null;
  const effective = ov ? ov : img;
  if (img.ok && img.external) imgExternal++;
  else if (effective.ok) imgOk++;
  else imgMissing++;
  const drawList = drawingOverrides[p.code] || p.drawings || [];
  const drawings = drawList.map((d) => ({ path: d, ...resolveAsset(d) }));
  if (drawings.length) withDrawings++;
  for (const d of drawings) d.ok ? drawOk++ : drawMissing++;
  report.products.push({
    code: p.code,
    cat: p.cat,
    name: p.name,
    page: pageOk,
    image: img.ok ? (img.external ? "external" : "local") : img.reason,
    imagePath: p.image,
    override: overrides[p.code] || null,
    overrideOk: ov ? ov.ok : null,
    renders: effective.ok,
    drawings: drawings.length,
    drawingsBroken: drawings.filter((d) => !d.ok).map((d) => d.path),
  });
}

let artEmpty = 0;
for (const a of data.articles) {
  const paras = (a.paragraphs || []).filter((x) => String(x).trim().length > 20);
  if (!paras.length) artEmpty++;
  report.articles.push({ id: a.id, title: a.title, paragraphs: (a.paragraphs || []).length, usable: paras.length });
}

report.totals = {
  products: data.products.length,
  pageMissing,
  imageLocal: imgOk,
  imageExternal: imgExternal,
  imageMissing: imgMissing,
  overrides: Object.keys(overrides).length,
  withDrawings,
  drawingsOk: drawOk,
  drawingsBroken: drawMissing,
  productsWithoutDrawings: data.products.length - withDrawings,
  articles: data.articles.length,
  articlesEmpty: artEmpty,
};

mkdirSync(join(ROOT, "tools", "research"), { recursive: true });
writeFileSync(join(ROOT, "tools", "research", "asset-audit.json"), JSON.stringify(report, null, 2));

console.log(JSON.stringify(report.totals, null, 2));
const missing = report.products.filter((p) => !p.renders);
const brokenDraw = report.products.filter((p) => p.drawingsBroken.length);
const noPage = report.products.filter((p) => !p.page);
if (missing.length) console.log("MISSING IMAGES:", missing.map((p) => p.code).join(", "));
if (brokenDraw.length) console.log("BROKEN DRAWINGS:", brokenDraw.map((p) => p.code + "(" + p.drawingsBroken.length + ")").join(", "));
if (noPage.length) console.log("MISSING PAGES:", noPage.map((p) => p.code).join(", "));
