#!/usr/bin/env node
/*
 * uniform-product-scale.mjs
 * ---------------------------------------------------------------------------
 * Makes every product occupy a comparable size inside the 1200x1200 canvas.
 *
 * The current effective images have content bounding boxes whose longest side
 * ranges from 503px to 1169px, so small products look tiny next to big ones.
 * For each product we:
 *   1. render the current effective image at 1200x1200,
 *   2. find the bounding box of the non-white content (ignoring the logo area),
 *   3. crop it and rescale so its LONGEST side is TARGET px (MAX_UPSCALE cap),
 *   4. re-centre it on a fresh white 1200x1200 canvas, keeping the top margin
 *      below the logo, and re-stamp the standard Sahand logo at top-left.
 *
 * Output: preview-19/assets/repaired/uniform-scale-20261216/<CODE>.jpg
 * Nothing is overwritten. Use --dry to only report stats.
 */

import fs from "fs";
import path from "path";
import { createRequire } from "module";

const requireFromPerf = createRequire("C:/Users/Sharif/Projects/sahandlaser/tools/perf/index.cjs");
const sharp = requireFromPerf("sharp");

const ROOT = "C:/Users/Sharif/Projects/sahandlaser";
const PREVIEW = path.join(ROOT, "preview-19");
const OUTDIR = path.join(PREVIEW, "assets/repaired/uniform-scale-20261216");
const LOGO = path.join(PREVIEW, "assets/logo-sahand-red.jpg");
const CANVAS = 1200;
const TARGET = 1000; // longest side of the product content
const MAX_UPSCALE = 2.05;
const TOP_MIN = 130; // content never starts above this (logo lives at y=26..96)
const SIDE_PAD = 40;
// exact logo footprint (x=36..236, y=26..96) expanded a little, ignored while
// scanning for product content so the stamped logo is never treated as product.
const LOGO_RECT = { left: 16, top: 10, width: 240, height: 104 };
const DRY = process.argv.includes("--dry");

const src = fs.readFileSync(path.join(PREVIEW, "app.js"), "utf8");
function parseMap(name) {
  const i = src.indexOf("const " + name + " = {");
  const s = src.indexOf("{", i);
  let d = 0,
    j = s;
  for (; j < src.length; j++) {
    if (src[j] === "{") d++;
    else if (src[j] === "}") {
      d--;
      if (d === 0) {
        j++;
        break;
      }
    }
  }
  const o = {};
  for (const m of src.slice(s, j).matchAll(/'([^']+)':\s*'([^']*)'/g)) o[m[1]] = m[2];
  return o;
}
const ov = parseMap("imageOverrides");
const cardOv = parseMap("productCardImageOverrides");
const CARD_CODES = new Set(Object.keys(cardOv));
const data = JSON.parse(
  fs.readFileSync(path.join(PREVIEW, "data.js"), "utf8").replace(/^[\s\S]*?=\s*/, "").replace(/;\s*$/, "")
);

// Always re-read the pristine source. If the effective image is already one of
// our own outputs (uniform-scale), jump back to the *previous* override value
// recorded in this tool's rollback file; if that is itself a standard-canvas
// output, walk one more level back to the true pre-processing source.
function sourceFor(product, rel) {
  const mk = (p) => path.join(ROOT, p.replace(/^\.\.\//, ""));
  const isOwnOutput = rel && /assets\/repaired\/uniform-scale-/.test(rel);
  if (isOwnOutput) {
    const readFrom = (file) => {
      try {
        const j = JSON.parse(fs.readFileSync(file, "utf8"));
        const bucket = j["preview-19"] || {};
        const e = bucket[product.code];
        const from = e && typeof e === "object" ? e.from : e;
        return from || null;
      } catch {
        return null;
      }
    };
    const prev = readFrom(path.join(OUTDIR, "rollback-overrides-uniform-scale.json"));
    if (prev) return path.join(PREVIEW, prev);
    const lower = readFrom(
      path.join(PREVIEW, "assets/repaired/standard-canvas-20261216/rollback-overrides-standard-canvas.json")
    );
    if (lower) return path.join(PREVIEW, lower);
    return mk(product.image || "");
  }
  return rel ? path.join(PREVIEW, rel) : mk(product.image || "");
}

if (!DRY) fs.mkdirSync(OUTDIR, { recursive: true });
const logo = await sharp(LOGO)
  .resize(200, 70, { fit: "contain", background: "#ffffff" })
  .flatten({ background: "#ffffff" })
  .toBuffer();

const rows = [];
for (const p of data.products) {
  const abs = sourceFor(p, ov[p.code]);
  if (!fs.existsSync(abs)) {
    rows.push({ code: p.code, status: "missing", src: abs });
    continue;
  }
  let flat;
  try {
    flat = await sharp(abs).resize(CANVAS, CANVAS, { fit: "fill" }).flatten({ background: "#ffffff" }).toBuffer();
  } catch (e) {
    rows.push({ code: p.code, status: "read-error", src: abs, err: String(e && e.message) });
    continue;
  }
  const { data: px, info } = await sharp(flat).raw().toBuffer({ resolveWithObject: true });
  const ch = info.channels;
  let minX = CANVAS,
    maxX = -1,
    minY = CANVAS,
    maxY = -1;
  for (let y = 0; y < CANVAS; y++)
    for (let x = 0; x < CANVAS; x++) {
      if (x >= LOGO_RECT.left && x < LOGO_RECT.left + LOGO_RECT.width && y >= LOGO_RECT.top && y < LOGO_RECT.top + LOGO_RECT.height) continue;
      const o = (y * CANVAS + x) * ch;
      if ((px[o] + px[o + 1] + px[o + 2]) / 3 >= 245) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  if (maxX < 0) {
    rows.push({ code: p.code, status: "no-content" });
    continue;
  }
  // If content touches the top-left logo zone, keep a small safety margin so we
  // never slice off a visible part of the device. The logo area itself is
  // either empty (white) or already covered by the old logo, so ignoring it is
  // safe; only its *outer* border needs the pad.
  const pad = 6;
  const left = Math.max(0, minX - pad);
  const top = Math.max(0, minY - pad);
  const width = Math.min(CANVAS - left, maxX - minX + 1 + pad * 2);
  const height = Math.min(CANVAS - top, maxY - minY + 1 + pad * 2);
  const inW = minX < LOGO_RECT.left && minY < LOGO_RECT.top;

  const scale = Math.min(MAX_UPSCALE, Math.max(0.2, TARGET / Math.max(width, height)));
  const outW = Math.round(width * scale);
  const outH = Math.round(height * scale);
  const product = await sharp(flat).extract({ left, top, width, height }).resize(outW, outH, { fit: "fill" }).toBuffer();

  const availTop = TOP_MIN;
  const availH = CANVAS - availTop - SIDE_PAD;
  const availW = CANVAS - SIDE_PAD * 2;
  const px2 = Math.round(SIDE_PAD + (availW - outW) / 2);
  const py2 = Math.round(availTop + Math.max(0, (availH - outH) / 2));
  const fill = +(((outW * outH) / (CANVAS * CANVAS)) * 100).toFixed(1);
  rows.push({
    code: p.code,
    status: "ok",
    srcBBox: `${width}x${height}`,
    scale: +scale.toFixed(3),
    out: `${outW}x${outH}`,
    fill,
    topLeftContent: inW,
  });
  if (!DRY) {
    const out = path.join(OUTDIR, `${p.code}.jpg`);
    await sharp({ create: { width: CANVAS, height: CANVAS, channels: 3, background: "#ffffff" } })
      .composite([
        { input: product, left: px2, top: py2 },
        { input: logo, left: 36, top: 26 },
      ])
      .jpeg({ quality: 92, mozjpeg: true })
      .toFile(out);
    // Mid-menu / card images stay product-only (no logo) per the round-24/25
    // decision, but must still be the same size and framing as the main image.
    // We simply blank the logo rectangle (which is pure white underneath, since
    // the logo was stamped on a fresh white canvas).
    if (CARD_CODES.has(p.code)) {
      const patch = Buffer.from('<svg width="206" height="82"><rect width="206" height="82" fill="#ffffff"/></svg>');
      await sharp({ create: { width: CANVAS, height: CANVAS, channels: 3, background: "#ffffff" } })
        .composite([
          { input: product, left: px2, top: py2 },
          { input: patch, left: 30, top: 18 },
        ])
        .jpeg({ quality: 92, mozjpeg: true })
        .toFile(path.join(OUTDIR, `${p.code}-card.jpg`));
    }
  }
}

if (!DRY) {
  fs.writeFileSync(
    path.join(OUTDIR, "uniform-scale-manifest.json"),
    JSON.stringify({ generatedAt: new Date().toISOString(), target: TARGET, maxUpscale: MAX_UPSCALE, items: rows }, null, 2)
  );
}
const ok = rows.filter((r) => r.status === "ok");
const longests = ok.map((r) => Math.max(...r.out.split("x").map(Number))).sort((a, b) => a - b);
const fills = ok.map((r) => r.fill).sort((a, b) => a - b);
console.log(`products=${ok.length}`);
console.log(`longest-side min=${longests[0]} median=${longests[(longests.length / 2) | 0]} max=${longests[longests.length - 1]}`);
console.log(`fill% min=${fills[0]} median=${fills[(fills.length / 2) | 0]} max=${fills[fills.length - 1]}`);
console.log("max-upscaled (>=2.0):", ok.filter((r) => r.scale >= 2.0).map((r) => r.code).join(", ") || "none");
console.log("top-left content:", ok.filter((r) => r.topLeftContent).map((r) => r.code).join(", ") || "none");
console.log("problems:", rows.filter((r) => r.status !== "ok").map((r) => `${r.code}:${r.status}`).join(", ") || "none");
