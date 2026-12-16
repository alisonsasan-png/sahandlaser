#!/usr/bin/env node
/*
 * qa-3d-models.mjs
 * ---------------------------------------------------------------------------
 * Renders every Preview-26 3D machine model in a real browser and checks the
 * result *visually* (no human needed):
 *   - the frame produced a canvas and is not clipped,
 *   - the model covers a sensible share of the frame (not empty / not cropped),
 *   - the model keeps a safety margin from all four edges,
 *   - the animation actually moves the model between two frames,
 *   - no page JS or console errors.
 *
 * Writes a PNG contact sheet of every code to tools/research/model3d-shots/.
 * Usage:  node tools/qa-3d-models.mjs [baseUrl] [code,code,...]
 */

import * as cdp from "./cdp.mjs";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const sharp = createRequire("C:/Users/Sharif/Projects/sahandlaser/tools/perf/index.cjs")("sharp");
const BASE = process.argv[2] || "http://127.0.0.1:8137";
const OUTDIR = "tools/research/model3d-shots";
fs.mkdirSync(OUTDIR, { recursive: true });

const argCodes = (process.argv[3] || "").split(",").filter(Boolean);
const codes =
  argCodes.length > 0
    ? argCodes
    : [
        "CT-001", "CT-002", "CT-003", "CT-004", "CT-005", "CT-006", "CT-007", "CT-008", "CT-009",
        "CT-010", "CT-011", "CT-012", "CT-013",
        "WL-001", "WL-002", "WL-003", "WL-004", "WL-005", "WL-006", "WL-007", "WL-008", "WL-009",
        "WL-010", "WELD-1500", "WELD-2000", "WELD-3000",
        "ML-001", "ML-002", "ML-003", "ML-004", "ML-005", "ML-006", "ML-007", "ML-008", "MK-FIBER-GENERIC",
        "CL-001", "CL-002", "CL-003", "CL-004", "CLEAN-GENERIC"
      ];

const port = 9681;
await cdp.launchChrome({ port });
const r = await fetch(`http://127.0.0.1:${port}/json/new?` + encodeURIComponent("about:blank"), { method: "PUT" });
const s = await cdp.connect((await r.json()).webSocketDebuggerUrl);
/* Ask the viewer itself for a PNG of the current frame: renderer.domElement
 * .toDataURL() is captured in the same task as the render, so it works even
 * with preserveDrawingBuffer disabled (and in headless Chrome). */
async function captureModel(cdpS) {
  const dataUrl = await cdp.evaluate(
    cdpS,
    `(()=>{const f=document.querySelector('[data-model3d-code]');
      if(!f||!f.__model3d) return null;
      /* hide the ground plane + soft shadow so the measurement is about the
         machine itself, not the faint floor grid */
      const sc=f.__model3d._scene;
      if(sc) sc.children.forEach(o=>{ if(o.isMesh&&o.geometry&&o.geometry.type==="PlaneGeometry") o.visible=false; });
      return f.__model3d.snapshot();})()`
  );
  if (!dataUrl || typeof dataUrl !== "string" || dataUrl.indexOf(",") < 0) return null;
  return Buffer.from(dataUrl.split(",")[1], "base64");
}

function rectOf(cdpS) {
  return cdp.evaluate(
    cdpS,
    `(()=>{const f=document.querySelector('[data-model3d-code]');if(!f)return null;const r=f.getBoundingClientRect();
      return {x:Math.round(r.x),y:Math.round(r.y),width:Math.round(r.width),height:Math.round(r.height)};})()`
  );
}

async function stats(buf) {
  const img = sharp(buf);
  const meta = await img.metadata();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: ch } = info;
  /* background = the most frequent quantised colour (the flat scene colour) */
  const hist = new Map();
  for (let i = 0; i < data.length; i += ch) {
    const key = ((data[i] >> 3) << 10) | ((data[i + 1] >> 3) << 5) | (data[i + 2] >> 3);
    hist.set(key, (hist.get(key) || 0) + 1);
  }
  let bestKey = 0, bestN = -1;
  for (const [k, v] of hist) if (v > bestN) { bestN = v; bestKey = k; }
  const bg = [((bestKey >> 10) & 31) << 3, ((bestKey >> 5) & 31) << 3, (bestKey & 31) << 3];
  let minX = w, maxX = -1, minY = h, maxY = -1, hits = 0;
  const strong = { minX: w, maxX: -1, minY: h, maxY: -1, hits: 0 };
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const o = (y * w + x) * ch;
      const d =
        Math.abs(data[o] - bg[0]) + Math.abs(data[o + 1] - bg[1]) + Math.abs(data[o + 2] - bg[2]);
      if (d < 55) continue;
      hits++;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      /* strong silhouette (real machine parts, not the faint floor grid) */
      if (d > 150) {
        strong.hits++;
        if (x < strong.minX) strong.minX = x;
        if (x > strong.maxX) strong.maxX = x;
        if (y < strong.minY) strong.minY = y;
        if (y > strong.maxY) strong.maxY = y;
      }
    }
  return {
    meta,
    bg,
    coverage: +((hits / (w * h)) * 100).toFixed(1),
    bbox: maxX < 0 ? null : { minX, maxX, minY, maxY, w: maxX - minX + 1, h: maxY - minY + 1 },
    margins:
      maxX < 0
        ? null
        : { l: minX / w, r: (w - 1 - maxX) / w, t: minY / h, b: (h - 1 - maxY) / h },
    strong: {
      hits: strong.hits,
      coverage: +((strong.hits / (w * h)) * 100).toFixed(1),
      margins:
        strong.maxX < 0
          ? null
          : {
              l: strong.minX / w,
              r: (w - 1 - strong.maxX) / w,
              t: strong.minY / h,
              b: (h - 1 - strong.maxY) / h
            }
    }
  };
}

const results = [];
for (const code of codes) {
  await cdp.goto(s, `${BASE}/preview-26/product.html?code=${code}`, { width: 1100, height: 820, settleMs: 1500 });
  await cdp.evaluate(s, `(()=>{const f=document.querySelector('[data-model3d-code]');if(f)f.scrollIntoView({block:'center'});})()`);
  await cdp.sleep(1800);
  const rect = await rectOf(s);
  if (!rect) {
    results.push({ code, fatal: "no frame" });
    console.log(`${code}: NO FRAME`);
    continue;
  }
  const a = await captureModel(s);
  if (!a) {
    results.push({ code, fatal: "no snapshot" });
    console.log(`${code}: NO SNAPSHOT`);
    continue;
  }
  await cdp.sleep(900);
  const b = await captureModel(s);
  fs.writeFileSync(path.join(OUTDIR, code + ".png"), a);
  const st = await stats(a);
  const diff = await sharp(a)
    .composite([{ input: b || a, blend: "difference" }])
    .greyscale()
    .raw()
    .toBuffer();
  let moving = 0;
  for (let i = 0; i < diff.length; i++) if (diff[i] > 18) moving++;
  const errs = cdp.pageErrors(s);
  const problems = [];
  if (errs.js.length || errs.log.length) problems.push("js-error");
  if (st.coverage < 3) problems.push("model too small/empty (" + st.coverage + "%)");
  if (st.coverage > 92) problems.push("model fills frame (" + st.coverage + "%)");
  const ms = st.strong.margins;
  if (!ms || st.strong.coverage < 3) problems.push("no machine geometry visible");
  else if (ms.l < 0.01 || ms.r < 0.01 || ms.t < 0.01 || ms.b < 0.01)
    problems.push("machine clipped by frame edge");
  if (moving / diff.length < 0.0008) problems.push("not animating");
  results.push({ code, coverage: st.coverage, margins: st.margins, moving, problems });
  const base = ms || st.margins;
  const mg = base
    ? "margins l/r/t/b " +
      [base.l, base.r, base.t, base.b]
        .map((v) => (v * 100).toFixed(1).padStart(4))
        .join(" ")
    : "margins n/a";
  console.log(
    `${code.padEnd(17)} cover=${String(st.coverage).padStart(5)}%  anim=${((moving / diff.length) * 100)
      .toFixed(2)
      .padStart(5)}%  ${mg}  ${problems.length ? "PROBLEM: " + problems.join(", ") : "ok"}`
  );
}

const bad = results.filter((x) => x.fatal || (x.problems && x.problems.length));
console.log("\ntotal", results.length, "problems", bad.length);
fs.writeFileSync(path.join(OUTDIR, "report.json"), JSON.stringify(results, null, 2));
process.exit(bad.length ? 1 : 0);
