#!/usr/bin/env node
/*
 * normalize-product-canvas.mjs
 * ---------------------------------------------------------------------------
 * Every product image must render on the same canvas so the catalogue grid
 * looks uniform: 1200x1200, white background, Sahand logo already in place.
 *
 * For each product whose current image is NOT 1200x1200, this renders the
 * current image and fits it (contain) onto a 1200x1200 white canvas, writing
 * preview-19/assets/repaired/standard-canvas-20261216/<CODE>.jpg.
 *
 * Nothing is overwritten; overrides are updated by tools/wire-imported-photos.mjs.
 *
 * Run from tools/perf:  node ../../tools/normalize-product-canvas.mjs
 */

import fs from "fs";
import path from "path";
import { createRequire } from "module";

const requireFromPerf = createRequire("C:/Users/Sharif/Projects/sahandlaser/tools/perf/index.cjs");
const sharp = requireFromPerf("sharp");

const ROOT = "C:/Users/Sharif/Projects/sahandlaser";
const PREVIEW = path.join(ROOT, "preview-19");
const OUTDIR = path.join(PREVIEW, "assets/repaired/standard-canvas-20261216");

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
const data = JSON.parse(
  fs.readFileSync(path.join(PREVIEW, "data.js"), "utf8").replace(/^[\s\S]*?=\s*/, "").replace(/;\s*$/, "")
);

const TARGET = 1200;
fs.mkdirSync(OUTDIR, { recursive: true });

// When an override already points into OUTDIR (i.e. we normalised it before),
// re-normalise from the recorded original so the operation stays idempotent.
const rollbackFile = path.join(OUTDIR, "rollback-overrides-standard-canvas.json");
let previous = {};
if (fs.existsSync(rollbackFile)) {
  try {
    const j = JSON.parse(fs.readFileSync(rollbackFile, "utf8"));
    previous = j.previews?.["preview-19"] || j["preview-19"] || {};
  } catch {}
}
function sourceFor(product, rel) {
  const entry = previous[product.code];
  const prev = entry && typeof entry === "object" ? entry.from : entry || null;
  if (rel && rel.startsWith("assets/repaired/standard-canvas-20261216/")) {
    if (prev) return { abs: path.join(PREVIEW, prev), label: prev };
    // no previous override: the pristine source is the data.js image (root-relative)
    return { abs: path.join(ROOT, product.image.replace(/^\.\.\//, "")), label: product.image };
  }
  return { abs: rel ? path.join(PREVIEW, rel) : path.join(ROOT, product.image.replace(/^\.\.\//, "")), label: rel || product.image };
}

let done = 0;
const report = [];
for (const p of data.products) {
  const rel = ov[p.code];
  const { abs } = sourceFor(p, rel);
  if (!fs.existsSync(abs)) {
    report.push({ code: p.code, status: "missing", src: abs });
    continue;
  }
  let meta;
  try {
    meta = await sharp(abs).metadata();
  } catch (e) {
    report.push({ code: p.code, status: "unreadable", src: path.basename(abs) });
    continue;
  }
  if (meta.width === TARGET && meta.height === TARGET) {
    report.push({ code: p.code, status: "already-ok", src: path.basename(abs) });
    continue;
  }
  const out = path.join(OUTDIR, `${p.code}.jpg`);
  // Wide images get top-aligned so the (already present) logo stays in the
  // top-left region of the new canvas instead of being pushed down.
  const wide = meta.width / meta.height > 1.15;
  await sharp(abs)
    .resize(TARGET, TARGET, { fit: "contain", position: wide ? "top" : "centre", background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(out);
  done++;
  report.push({ code: p.code, status: "normalized", from: `${meta.width}x${meta.height}`, file: path.relative(ROOT, out).replace(/\\/g, "/") });
}

fs.writeFileSync(path.join(OUTDIR, "normalize-manifest.json"), JSON.stringify({ generatedAt: new Date().toISOString(), items: report.filter((r) => r.status !== "already-ok") }, null, 2));
console.log("normalized:", done);
for (const r of report.filter((x) => x.status !== "already-ok")) console.log("  ", r.status.padEnd(11), r.code, r.from || "", "->", r.file || "");
