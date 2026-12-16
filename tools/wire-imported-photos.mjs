#!/usr/bin/env node
/*
 * wire-imported-photos.mjs
 * ---------------------------------------------------------------------------
 * Points the shared product-image override maps at the standardized imported-
 * part photos produced by fetch-product-photos.mjs.
 *
 * - preview-19/app.js         -> assets/repaired/imported-photo-20261216/<CODE>.jpg
 * - preview-21..26/app.js     -> ../preview-19/<same path>
 *
 * Every replaced value is written to a rollback file first so the change can be
 * reverted precisely (files on disk are never deleted).
 */

import fs from "fs";
import path from "path";

const REPO = "C:/Users/Sharif/Projects/sahandlaser";
const argv = process.argv.slice(2);
const dirArg = (argv.find((a) => a.startsWith("--dir=")) || "").split("=")[1] || "assets/repaired/imported-photo-20261216";
const rollbackArg = (argv.find((a) => a.startsWith("--rollback=")) || "").split("=")[1];
const REL19 = dirArg.replace(/^\/+/, "").replace(/\/+$/, "");
const SRCDIR = path.join(REPO, "preview-19", REL19);
const ROLLBACK = path.join(SRCDIR, rollbackArg || "rollback-overrides.json");

const codes = fs
  .readdirSync(SRCDIR)
  .filter((f) => f.endsWith(".jpg"))
  .map((f) => f.replace(/\.jpg$/, ""));

function patchApp(appPath, prefix, rollbackBucket, bucketName) {
  let src = fs.readFileSync(appPath, "utf8");
  const marker = "const imageOverrides = {";
  const i = src.indexOf(marker);
  if (i < 0) throw new Error("imageOverrides not found in " + appPath);
  let end = src.indexOf("};", i);
  let block = src.slice(i, end);

  const cardMarker = "const productCardImageOverrides = {";
  const ci = src.indexOf(cardMarker);
  let cardEnd = ci >= 0 ? src.indexOf("};", ci) : -1;
  let cardBlock = ci >= 0 ? src.slice(ci, cardEnd) : "";

  for (const code of codes) {
    const relPath = `${REL19}/${code}.jpg`;
    const value = prefix + relPath;
    const lineRe = new RegExp("('" + code.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "':\\s*)'([^']*)'");
    const m = block.match(lineRe);
    if (m) {
      if (m[2] !== value) rollbackBucket[bucketName][code] = { kind: "imageOverrides", from: m[2] };
      block = block.replace(lineRe, `$1'${value}'`);
    } else {
      rollbackBucket[bucketName][code] = { kind: "imageOverrides", from: null };
      block = block.replace(marker, `${marker}\n    '${code}': '${value}',`);
    }
    // keep the card/menu override in sync when the code has one
    if (cardBlock) {
      const cm = cardBlock.match(lineRe);
      if (cm && cm[2] !== value) {
        rollbackBucket[bucketName + ":card"] = rollbackBucket[bucketName + ":card"] || {};
        rollbackBucket[bucketName + ":card"][code] = { kind: "productCardImageOverrides", from: cm[2] };
        cardBlock = cardBlock.replace(lineRe, `$1'${value}'`);
      }
    }
  }

  let out = src.slice(0, i) + block + src.slice(end);
  if (cardBlock) {
    const ci2 = out.indexOf(cardMarker);
    const ce2 = out.indexOf("};", ci2);
    out = out.slice(0, ci2) + cardBlock + out.slice(ce2);
  }
  fs.writeFileSync(appPath, out);
}

const rollback = { generatedAt: new Date().toISOString(), note: "previous override values, for git-revert or manual restore" };
for (const d of ["preview-19", "preview-21", "preview-22", "preview-23", "preview-24", "preview-25", "preview-26"]) {
  const appPath = path.join(REPO, d, "app.js");
  if (!fs.existsSync(appPath)) continue;
  rollback[d] = {};
  patchApp(appPath, d === "preview-19" ? "" : "../preview-19/", rollback, d);
  console.log("patched", d);
}
fs.writeFileSync(ROLLBACK, JSON.stringify(rollback, null, 2));
console.log("rollback written:", path.relative(REPO, ROLLBACK).replace(/\\/g, "/"));
