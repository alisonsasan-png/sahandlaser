#!/usr/bin/env node
/*
 * wire-uniform-card-images.mjs
 * ---------------------------------------------------------------------------
 * Points every `productCardImageOverrides` entry (mid-menu / card images) at the
 * product-only variant `assets/repaired/uniform-scale-20261216/<CODE>-card.jpg`.
 *
 * These variants are byte-for-byte the main uniform image with the logo box
 * blanked to white, so the mid-menu keeps showing *the product itself* without
 * an extra logo (the round-24/25 decision) while matching the product page in
 * size and framing.
 *
 * Previous values are appended to the uniform-scale rollback file first.
 */

import fs from "fs";
import path from "path";

const REPO = "C:/Users/Sharif/Projects/sahandlaser";
const REL19 = "assets/repaired/uniform-scale-20261216";
const OUTDIR = path.join(REPO, "preview-19", REL19);
const ROLLBACK = path.join(OUTDIR, "rollback-overrides-uniform-scale.json");

const rollback = fs.existsSync(ROLLBACK)
  ? JSON.parse(fs.readFileSync(ROLLBACK, "utf8"))
  : { generatedAt: new Date().toISOString(), note: "previous override values" };

function patch(appPath, prefix, bucketName) {
  let src = fs.readFileSync(appPath, "utf8");
  const marker = "const productCardImageOverrides = {";
  const i = src.indexOf(marker);
  if (i < 0) return 0;
  const end = src.indexOf("};", i);
  let block = src.slice(i, end);
  const codes = [...block.matchAll(/'([^']+)':\s*'([^']*)'/g)].map((m) => m[1]);
  rollback[bucketName] = rollback[bucketName] || {};
  let n = 0;
  for (const code of codes) {
    const value = `${prefix}${REL19}/${code}-card.jpg`;
    const re = new RegExp("('" + code.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "':\\s*)'([^']*)'");
    const m = block.match(re);
    if (!m || m[2] === value) continue;
    rollback[bucketName][code] = { kind: "productCardImageOverrides", from: m[2] };
    block = block.replace(re, `$1'${value}'`);
    n++;
  }
  fs.writeFileSync(appPath, src.slice(0, i) + block + src.slice(end));
  return n;
}

let total = 0;
for (const d of ["preview-19", "preview-21", "preview-22", "preview-23", "preview-24", "preview-25", "preview-26"]) {
  const appPath = path.join(REPO, d, "app.js");
  if (!fs.existsSync(appPath)) continue;
  const n = patch(appPath, d === "preview-19" ? "" : "../preview-19/", d + ":card");
  console.log(`${d}: ${n} card entries updated`);
  total += n;
}
fs.writeFileSync(ROLLBACK, JSON.stringify(rollback, null, 2));
console.log("total:", total);
