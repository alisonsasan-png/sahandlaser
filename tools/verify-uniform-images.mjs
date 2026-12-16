#!/usr/bin/env node
/*
 * verify-uniform-images.mjs
 * ---------------------------------------------------------------------------
 * Static QA for the uniform-scale product images (no browser needed).
 *
 * Checks, for every file in preview-19/assets/repaired/uniform-scale-20261216:
 *   - main  <CODE>.jpg : exactly 1200x1200, white corners, logo present in the
 *                       top-left box, content starts below the logo, longest
 *                       content side within tolerance of 1000.
 *   - card  <CODE>-card.jpg : same framing but the logo box must be white.
 */

import fs from "fs";
import path from "path";
import { createRequire } from "module";

const sharp = createRequire("C:/Users/Sharif/Projects/sahandlaser/tools/perf/index.cjs")("sharp");
const DIR = "C:/Users/Sharif/Projects/sahandlaser/preview-19/assets/repaired/uniform-scale-20261216";
const CANVAS = 1200;
const TARGET = 1000;
const TOL = 30;
const LOGO = { left: 36, top: 26, right: 236, bottom: 96 };

const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".jpg"));
const main = files.filter((f) => !f.endsWith("-card.jpg"));
const cards = files.filter((f) => f.endsWith("-card.jpg"));
const problems = [];
const longests = [];

async function scan(abs) {
  const meta = await sharp(abs).metadata();
  const { data: px, info } = await sharp(abs).flatten({ background: "#ffffff" }).raw().toBuffer({ resolveWithObject: true });
  const ch = info.channels;
  let minX = CANVAS, maxX = -1, minY = CANVAS, maxY = -1, logo = 0;
  for (let y = 0; y < CANVAS; y++)
    for (let x = 0; x < CANVAS; x++) {
      const o = (y * CANVAS + x) * ch;
      if ((px[o] + px[o + 1] + px[o + 2]) / 3 >= 245) continue;
      if (x >= LOGO.left && x < LOGO.right && y >= LOGO.top && y < LOGO.bottom) {
        logo++;
        continue;
      }
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  const corners = [[3, 3], [1196, 3], [3, 1196], [1196, 1196]].every(([x, y]) => {
    const o = (y * CANVAS + x) * ch;
    return (px[o] + px[o + 1] + px[o + 2]) / 3 >= 243;
  });
  return { meta, corners, logo, minY, longest: maxX < 0 ? 0 : Math.max(maxX - minX + 1, maxY - minY + 1) };
}

for (const f of main) {
  const r = await scan(path.join(DIR, f));
  longests.push(r.longest);
  if (r.meta.width !== CANVAS || r.meta.height !== CANVAS) problems.push(`${f}: size ${r.meta.width}x${r.meta.height}`);
  if (!r.corners) problems.push(`${f}: corner not white`);
  if (r.logo < 1500) problems.push(`${f}: logo missing (${r.logo}px)`);
  if (r.minY < 120) problems.push(`${f}: content above logo band (minY=${r.minY})`);
  if (Math.abs(r.longest - TARGET) > TOL) problems.push(`${f}: longest ${r.longest} not ~${TARGET}`);
}
for (const f of cards) {
  const r = await scan(path.join(DIR, f));
  if (r.meta.width !== CANVAS || r.meta.height !== CANVAS) problems.push(`${f}: size ${r.meta.width}x${r.meta.height}`);
  if (!r.corners) problems.push(`${f}: corner not white`);
  if (r.logo > 200) problems.push(`${f}: card image still has a logo (${r.logo}px)`);
  if (Math.abs(r.longest - TARGET) > TOL) problems.push(`${f}: longest ${r.longest} not ~${TARGET}`);
}

longests.sort((a, b) => a - b);
console.log(`main images: ${main.length}  card images: ${cards.length}`);
if (longests.length)
  console.log(`longest side: min=${longests[0]} median=${longests[(longests.length / 2) | 0]} max=${longests[longests.length - 1]}`);
console.log(`problems: ${problems.length}`);
problems.slice(0, 40).forEach((p) => console.log("  " + p));
process.exit(problems.length ? 1 : 0);
