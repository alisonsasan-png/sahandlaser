#!/usr/bin/env node
/*
 * qa-3d-sweep.mjs
 * ---------------------------------------------------------------------------
 * Rotates the Preview-26 3D viewer through a full turn (every N degrees) and
 * checks, for each angle, that the machine silhouette stays inside the frame.
 * This is the property the auto-rotate and drag-orbit rely on: the camera fit
 * is solved for the whole 360 deg, not just the opening view.
 *
 * Usage:
 *   node tools/qa-3d-sweep.mjs [baseUrl] [code,code,...] [--angles=8]
 *   (no code list = all 40 machine codes)
 *
 * Writes tools/research/model3d-sweep.json and exits non-zero on any clip.
 */
import * as cdp from "./cdp.mjs";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const sharp = createRequire("C:/Users/Sharif/Projects/sahandlaser/tools/perf/index.cjs")("sharp");
const args = process.argv.slice(2);
const angleArg = args.find((a) => a.startsWith("--angles="));
const ANGLE_COUNT = Math.max(4, Math.min(24, Number(angleArg ? angleArg.split("=")[1] : 8) || 8));
const rest = args.filter((a) => !a.startsWith("--"));
const BASE = rest[0] || "http://127.0.0.1:8137";
const ALL = [
  "CT-001", "CT-002", "CT-003", "CT-004", "CT-005", "CT-006", "CT-007", "CT-008", "CT-009",
  "CT-010", "CT-011", "CT-012", "CT-013",
  "WL-001", "WL-002", "WL-003", "WL-004", "WL-005", "WL-006", "WL-007", "WL-008", "WL-009",
  "WL-010", "WELD-1500", "WELD-2000", "WELD-3000",
  "ML-001", "ML-002", "ML-003", "ML-004", "ML-005", "ML-006", "ML-007", "ML-008", "MK-FIBER-GENERIC",
  "CL-001", "CL-002", "CL-003", "CL-004", "CLEAN-GENERIC"
];
const codes = rest[1] ? rest[1].split(",").filter(Boolean) : ALL;

const port = 9682;
await cdp.launchChrome({ port });
const r = await fetch(`http://127.0.0.1:${port}/json/new?` + encodeURIComponent("about:blank"), { method: "PUT" });
const s = await cdp.connect((await r.json()).webSocketDebuggerUrl);

async function snapshot() {
  const dataUrl = await cdp.evaluate(
    s,
    `(()=>{const f=document.querySelector('[data-model3d-code]');
      if(!f||!f.__model3d) return null;
      const m=f.__model3d;
      if(m._scene) m._scene.children.forEach(o=>{ if(o.isMesh&&o.geometry&&o.geometry.type==="PlaneGeometry") o.visible=false; });
      return m.snapshot();})()`
  );
  if (!dataUrl || typeof dataUrl !== "string" || dataUrl.indexOf(",") < 0) return null;
  return Buffer.from(dataUrl.split(",")[1], "base64");
}

async function measure(buf) {
  const { data, info } = await sharp(buf).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: ch } = info;
  const hist = new Map();
  for (let i = 0; i < data.length; i += ch) {
    const k = ((data[i] >> 3) << 10) | ((data[i + 1] >> 3) << 5) | (data[i + 2] >> 3);
    hist.set(k, (hist.get(k) || 0) + 1);
  }
  let bk = 0, bn = -1;
  for (const [k, v] of hist) if (v > bn) { bn = v; bk = k; }
  const bg = [((bk >> 10) & 31) << 3, ((bk >> 5) & 31) << 3, (bk & 31) << 3];
  const S = { minX: w, maxX: -1, minY: h, maxY: -1 };
  let hits = 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const o = (y * w + x) * ch;
      const d = Math.abs(data[o] - bg[0]) + Math.abs(data[o + 1] - bg[1]) + Math.abs(data[o + 2] - bg[2]);
      if (d > 150) {
        hits++;
        if (x < S.minX) S.minX = x;
        if (x > S.maxX) S.maxX = x;
        if (y < S.minY) S.minY = y;
        if (y > S.maxY) S.maxY = y;
      }
    }
  if (S.maxX < 0) return null;
  return {
    cover: +((hits / (w * h)) * 100).toFixed(1),
    l: +((S.minX / w) * 100).toFixed(1),
    r: +(((w - 1 - S.maxX) / w) * 100).toFixed(1),
    t: +((S.minY / h) * 100).toFixed(1),
    b: +(((h - 1 - S.maxY) / h) * 100).toFixed(1)
  };
}

const results = [];
let bad = 0;
for (const code of codes) {
  await cdp.goto(s, `${BASE}/preview-26/product.html?code=${code}`, { width: 1100, height: 820, settleMs: 1300 });
  await cdp.evaluate(s, `(()=>{const f=document.querySelector('[data-model3d-code]');if(f)f.scrollIntoView({block:'center'});})()`);
  await cdp.sleep(1600);
  /* stop auto-rotate so the requested azimuth is the one we measure */
  await cdp.evaluate(s, `(()=>{const b=document.querySelector('.model3d-btn[aria-pressed="true"]');if(b)b.click();return 1;})()`);
  await cdp.sleep(200);
  let worst = 99, worstAz = 0, minCover = 99, ok = true;
  for (let i = 0; i < ANGLE_COUNT; i++) {
    const az = (i / ANGLE_COUNT) * Math.PI * 2;
    await cdp.evaluate(s, `(()=>{const f=document.querySelector('[data-model3d-code]');f.__model3d.setAzimuth(${az});return 1;})()`);
    await cdp.sleep(650);
    const buf = await snapshot();
    if (!buf) { ok = false; break; }
    const m = await measure(buf);
    if (!m) { ok = false; break; }
    const mn = Math.min(m.l, m.r, m.t, m.b);
    if (mn < worst) { worst = mn; worstAz = (i * 360) / ANGLE_COUNT; }
    if (m.cover < minCover) minCover = m.cover;
  }
  const errs = cdp.pageErrors(s);
  const problems = [];
  if (errs.js.length || errs.log.length) problems.push("js-error");
  if (!ok) problems.push("no geometry");
  else if (worst < 1) problems.push("clipped at " + worstAz + "deg");
  if (problems.length) bad++;
  results.push({ code, angles: ANGLE_COUNT, worstMarginPct: worst, worstAzimuthDeg: worstAz, minCoveragePct: minCover, problems });
  console.log(
    `${code.padEnd(17)} worstMargin=${String(worst).padStart(5)}% @${String(worstAz).padStart(3)}deg  minCover=${String(minCover).padStart(5)}%  ${problems.length ? "PROBLEM: " + problems.join(", ") : "ok"}`
  );
}
console.log("\ntotal", results.length, "problems", bad);
fs.mkdirSync("tools/research", { recursive: true });
fs.writeFileSync(path.join("tools/research", "model3d-sweep.json"), JSON.stringify(results, null, 2));
process.exit(bad ? 1 : 0);
