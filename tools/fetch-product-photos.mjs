#!/usr/bin/env node
/*
 * fetch-product-photos.mjs
 * ---------------------------------------------------------------------------
 * Builds standardized product images for Sahand Laser previews:
 *   1200x1200 white canvas + product photo + Sahand logo (top-left).
 *
 * Sources, in priority order:
 *   1. "archive"  -> a real photo already inside the repository (name-matched)
 *   2. "web"      -> Bing image search, filtered by model tokens, downloaded and
 *                    validated (decodable, min size, sane aspect, mostly-white
 *                    background so the product sits on the requested white).
 *
 * Output: preview-19/assets/repaired/imported-photo-20261216/<CODE>.jpg
 *
 * Run from tools/perf (where sharp is installed):
 *   node ../../tools/fetch-product-photos.mjs --only CH-S&A-6000,CP-RAY-BM110
 *   node ../../tools/fetch-product-photos.mjs
 */

import fs from "fs";
import path from "path";
import https from "https";
import http from "http";
import { createRequire } from "module";

// sharp lives in tools/perf/node_modules; resolve it explicitly so the script
// can be run from any cwd.
const requireFromPerf = createRequire("C:/Users/Sharif/Projects/sahandlaser/tools/perf/index.cjs");
const sharp = requireFromPerf("sharp");

const REPO = "C:/Users/Sharif/Projects/sahandlaser";
const LOGO = path.join(REPO, "preview-19/assets/logo-sahand-red.jpg");
const OUTDIR = path.join(REPO, "preview-19/assets/repaired/imported-photo-20261216");
const CACHE = path.join(REPO, "tools/research/web-photo-cache");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const ALLOW_HOSTS = [
  "made-in-china.com",
  "alicdn.com",
  "aliimg.com",
  "hanlichiller.com",
  "teyuchiller.com",
  "raysoar.cn",
  "raysoarlaser.com",
  "laseracc.com",
  "lasercuttingspares.com",
  "emitlaser.com",
  "ledongcdn.com",
  "yfisher.com",
  "uastal.tech",
  "hl-yeah.com",
  "cdn.shopify.com",
  "shopify.com",
  "grainajz.com",
  "ibyteimg.com",
  "industrial-fan.com",
  "beamatic-laser.com",
  "innotech-laser.de",
];

const RELAX = process.env.RELAX === "1";

/*
 * targets: code -> { tokens, queries, archive? }
 *  - tokens: lowercase substrings that must appear in the source file name/URL
 *  - archive: repository-relative path of a name-matched real photo, if any
 */
const TARGETS = {
  "CH-S&A-6000":   { tokens: ["cwfl-6000", "cwfl6000", "cwfl_6000"], queries: ["S&A CWFL-6000 fiber laser chiller", "TEYU CWFL-6000 industrial water chiller"] },
  "CH-S&A-12000":  { tokens: ["cwfl-12000", "cwfl12000"], queries: ["S&A CWFL-12000 fiber laser chiller", "TEYU CWFL-12000 industrial water chiller"] },
  "CH-S&A-20000":  { tokens: ["cwfl-20000", "cwfl20000"], queries: ["S&A CWFL-20000 fiber laser chiller", "TEYU CWFL-20000 industrial water chiller"] },
  "CH-HANLI-6000": { tokens: ["hl-6000", "hl6000"], queries: ["Hanli HL-6000 laser chiller"], archive: "assets/images/catalog/Hanli HL-6000 - CH-HANLI-6000.jpg" },
  "CH-HANLI-12000":{ tokens: ["hl-12000", "hl12000"], queries: ["Hanli HL-12000 laser chiller"], archive: "assets/images/catalog/Hanli HL-12000 - CH-HANLI-12000.jpg" },
  "CP-SMC-ITV1050":{ tokens: ["itv1050", "itv-1050"], queries: ["SMC ITV1050 electro pneumatic regulator", "SMC ITV1050-312L"] },
  "CP-SMC-ITV2050":{ tokens: ["itv2050", "itv-2050", "itv2000"], queries: ["SMC ITV2050 electro pneumatic regulator", "SMC ITV2050-31F2N3 regulator", "SMC ITV2050 pneumatic pressure regulator"] },
  "SRC-RAY-C3000S":{ tokens: ["c3000s", "c3000"], queries: ["Raycus RFL-C3000S fiber laser source", "Raycus RFL-C3000 fiber laser", "Raycus 3000W CW fiber laser source RFL-C3000S"] },
  "SRC-RAY-C6000S":{ tokens: ["c6000s", "c6000"], queries: ["Raycus RFL-C6000S fiber laser source", "Raycus RFL-C6000 fiber laser"] },
  "SRC-RAY-C4000S":{ tokens: ["c4000s", "c4000"], queries: ["Raycus RFL-C4000S fiber laser source"] },
  "SRC-RAY-QCW150":{ tokens: ["qcw150", "qcw-150"], queries: ["Raycus RFL-QCW150 fiber laser", "Raycus QCW150 laser source"] },
  "CP-RAY-BM110":  { tokens: ["bm110"], queries: ["RayTools BM110 fiber laser cutting head"] },
  "CP-TRA":        { tokens: ["tra"], queries: ["RayTools TRA laser cutting head", "RayTools TRA nozzle"] },
  "CP-RAY-BM114E": { tokens: ["bm114e", "bm114-e", "bm114"], queries: ["RayTools BM114E fiber laser cutting head", "RayTools BM114 laser head"] },
  "CP-RAY-BM115E": { tokens: ["bm115e", "bm115-e", "bm115"], queries: ["RayTools BM115E fiber laser cutting head"] },
  "CP-RAY-BM116E": { tokens: ["bm116e", "bm116-e", "bm116"], queries: ["RayTools BM116E fiber laser cutting head", "RayTools BM116 laser head", "BM116E auto focus laser cutting head"] },
  "CP-RAY-BT220":  { tokens: ["bt220"], queries: ["RayTools BT220 fiber laser cutting head", "RayTools BT220 laser head", "BT220 laser cutting head Raytools"] },
  "CP-RAY-BT240":  { tokens: ["bt240"], queries: ["RayTools BT240 fiber laser cutting head", "RayTools BT240S laser head", "BT240 laser cutting head"] },
  "CTRL-FSCUT2000C":{ tokens: ["fscut2000c", "2000c"], queries: ["FSCUT2000C CypCut laser controller", "Friendess FSCUT2000C control system"] },
  "CTRL-FSCUT2000E":{ tokens: ["fscut2000e", "2000e"], queries: ["FSCUT2000E CypCut laser controller"] },
  "CTRL-FSCUT4000E":{ tokens: ["fscut4000e", "4000e"], queries: ["FSCUT4000E CypCut laser controller"] },
  "CP-LENS-BLT":   { tokens: ["blt", "lens"], queries: ["BLT fiber laser protective lens", "BLT laser window lens fiber", "fiber laser protective window lens D30"] },
  "CP-LENS-RAY":   { tokens: ["raytools", "ray"], queries: ["RayTools protective lens fiber laser", "RayTools window lens D30"] },
  "CP-LENS-WSX":   { tokens: ["wsx", "lens"], queries: ["WSX laser protective window lens", "WSX fiber laser lens"] },
  "ML-003":        { tokens: [], queries: ["fiber laser marking machine 100W desktop"], archive: "preview-19/assets/repaired/catalog-recovery-20261213/ML-003-decoded-v1.jpg" },
  "ML-006":        { tokens: ["inline", "conveyor"], queries: ["inline fiber laser marking machine production line", "online flying fiber laser marking machine"] },
  "ML-007":        { tokens: ["desktop", "portable"], queries: ["desktop fiber laser marking machine"], archive: "assets/images/catalog/MARK-DESKTOP-FIBER_0032.jpg" },
  "ML-008":        { tokens: ["mopa"], queries: ["MOPA fiber laser marking machine", "MOPA laser marking machine colorful"] },
  "MK-FIBER-GENERIC": { tokens: ["marking"], queries: ["enclosed fiber laser marking machine 30W cabinet", "fiber laser marking machine 50w desktop enclosure"] },
  "FS001":         { tokens: [], queries: [], archive: "preview-19/assets/repaired/catalog-recovery-20261213/FS001-decoded-v1.jpg" },
  "CL-003":        { tokens: [], queries: [], archive: "preview-19/assets/repaired/catalog-recovery-20261213/CL-003-decoded-v1.jpg" },
  "CP-LENS-RAY":   { tokens: ["raytools", "ray"], queries: ["RayTools protective lens fiber laser"], archive: "preview-19/assets/repaired/catalog-recovery-20261213/CP-LENS-RAY-decoded-v1.jpg" },
  "CP-LENS-WSX":   { tokens: ["wsx"], queries: ["WSX laser protective lens"], archive: "preview-19/assets/repaired/catalog-recovery-20261213/CP-LENS-WSX-decoded-v1.jpg" },
  "CN002":         { webFirst: true, pinned: "https://www.raypek.com/cdn/shop/files/BM111BM1113DTRANozzleAssembly1000x1000.png?v=1779695267", tokens: ["tra", "nozzle"], queries: ["RayTools TRA nozzle laser cutting"], archive: "preview-19/assets/repaired/catalog-recovery-20261213/CN002-decoded-v1.jpg" },
  "CN004":         { webFirst: true, pinned: "https://fonlandlaser.com/cdn/shop/files/Single_Layer.jpg?v=1741931904", tokens: ["nozzle", "single", "raytools"], queries: ["RayTools single layer laser nozzle"], archive: "preview-19/assets/repaired/catalog-recovery-20261213/CN004-decoded-v1.jpg" },
  "CN010":         { webFirst: true, tokens: ["tra", "bm114", "nozzle"], queries: ["RayTools TRA nozzle BM114S laser head", "Raytools nozzle for BM114S cutting head", "RayTools TRA nozzle D32 BM114"], archive: "preview-19/assets/repaired/catalog-recovery-20261213/CN010-decoded-v1.jpg" },
  "WL-006":        { webFirst: true, tokens: ["weld", "welding"], queries: ["handheld fiber laser welding machine HP series 1500W", "fiber laser welding machine handheld gun"], archive: "preview-19/assets/repaired/catalog-recovery-20261213/WL-006-decoded-v1.jpg" },
  "WL-007":        { webFirst: true, tokens: ["weld", "welding"], queries: ["modern series fiber laser welding machine", "handheld laser welding machine portable 1000w"], archive: "preview-19/assets/repaired/catalog-recovery-20261213/WL-007-decoded-v1.jpg" },
  "WL-008":        { tokens: [], queries: [], archive: "preview-19/assets/repaired/catalog-recovery-20261213/WL-008-decoded-v1.jpg" },
  "WL-009":        { tokens: [], queries: [], archive: "preview-19/assets/repaired/catalog-recovery-20261213/WL-009-decoded-v1.jpg" },
  "WL-010":        { tokens: [], queries: [], archive: "preview-19/assets/repaired/catalog-recovery-20261213/WL-010-decoded-v1.jpg" },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function ent(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function get(url, { redirects = 5, timeout = 25000 } = {}) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith("http:") ? http : https;
    const req = lib.get(
      url,
      {
        headers: {
          "User-Agent": UA,
          Accept: "text/html,image/*,*/*",
          "Accept-Language": "en-US,en;q=0.9",
          Cookie: "SRCHHPGUSR=SRCHLANG=en",
        },
        timeout,
      },
      (res) => {
        if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && redirects > 0) {
          res.resume();
          return resolve(get(new URL(res.headers.location, url).href, { redirects: redirects - 1, timeout }));
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
      }
    );
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
  });
}

async function bingImages(query) {
  const u =
    "https://www.bing.com/images/async?q=" + encodeURIComponent(query) + "&first=1&count=35&mmasync=1";
  const r = await get(u).catch(() => null);
  if (!r || r.status !== 200) return [];
  const html = r.body.toString("utf8");
  const out = [];
  let m;
  const re1 = /"murl":"(.*?)"/g;
  while ((m = re1.exec(html))) out.push(ent(m[1]));
  if (!out.length) {
    const re2 = /murl&quot;:&quot;(.*?)&quot;/g;
    while ((m = re2.exec(html))) out.push(ent(m[1]));
  }
  return out;
}

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function scoreCandidate(url, tokens) {
  const low = url.toLowerCase();
  const base = low.split("/").pop() || "";
  let score = 0;
  for (const t of tokens) {
    if (base.includes(t)) score += 4;
    else if (low.includes(t)) score += 1;
  }
  if (ALLOW_HOSTS.some((h) => hostOf(url).endsWith(h))) score += 3;
  if (/\.(jpg|jpeg|png|webp)(\?|$)/.test(low)) score += 1;
  if (/logo|icon|banner|sprite|thumb|watermark|\\band\\b/.test(base)) score -= 3;
  return score;
}

async function download(url) {
  const r = await get(url, { timeout: 30000 }).catch(() => null);
  if (!r || r.status !== 200 || !r.body || r.body.length < 3000) return null;
  return r.body;
}

async function analyze(buf) {
  try {
    const meta = await sharp(buf).metadata();
    const minW = RELAX ? 300 : 420;
    const minH = RELAX ? 240 : 320;
    if (!meta.width || !meta.height || meta.width < minW || meta.height < minH) return null;
    const ar = meta.width / meta.height;
    if (ar > (RELAX ? 4.2 : 3.6) || ar < 0.24) return null;
    const st = await sharp(buf).resize(180, 180, { fit: "inside" }).stats();
    const mean = (st.channels[0].mean + st.channels[1].mean + st.channels[2].mean) / 3;
    const sd = (st.channels[0].stdev + st.channels[1].stdev + st.channels[2].stdev) / 3;
    if (sd < (RELAX ? 8 : 12)) return null; // flat / blank
    // border whiteness (outer frame) -> prefers catalog shots already on white
    const { data, info } = await sharp(buf).resize(64, 64, { fit: "fill" }).raw().toBuffer({ resolveWithObject: true });
    const ch = info.channels;
    let borderSum = 0,
      borderN = 0;
    for (let y = 0; y < 64; y++)
      for (let x = 0; x < 64; x++) {
        if (x > 4 && x < 59 && y > 4 && y < 59) continue;
        const o = (y * 64 + x) * ch;
        borderSum += (data[o] + data[o + 1] + data[o + 2]) / 3;
        borderN++;
      }
    return { meta, mean, sd, border: borderSum / borderN };
  } catch {
    return null;
  }
}

async function standardize(srcBuf, outPath) {
  const product = await sharp(srcBuf)
    .resize(960, 900, { fit: "inside" })
    .flatten({ background: "#ffffff" })
    .toBuffer();
  const pm = await sharp(product).metadata();
  const left = Math.round((1200 - pm.width) / 2);
  const top = 180 + Math.round((900 - pm.height) / 2);
  const logo = await sharp(LOGO)
    .resize(200, 70, { fit: "contain", background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .toBuffer();
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp({ create: { width: 1200, height: 1200, channels: 3, background: "#ffffff" } })
    .composite([
      { input: product, left, top },
      { input: logo, left: 36, top: 26 },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(outPath);
}

async function resolveFromArchive(rel) {
  const abs = path.join(REPO, rel);
  if (!fs.existsSync(abs)) return null;
  const buf = fs.readFileSync(abs);
  const a = await analyze(buf);
  return a ? buf : null;
}

async function resolveFromWeb(target) {
  const candidates = [];
  for (const q of target.queries) {
    const urls = await bingImages(q);
    for (const u of urls) candidates.push(u);
    await sleep(2500);
  }
  const seen = new Set();
  const ranked = candidates
    .filter((u) => (seen.has(u) ? false : seen.add(u)))
    .map((u) => ({ u, s: scoreCandidate(u, target.tokens) }))
    .filter((c) => c.s >= 4)
    .sort((a, b) => b.s - a.s);
  const limit = RELAX ? 14 : 8;
  for (const c of ranked.slice(0, limit)) {
    const buf = await download(c.u);
    if (!buf) continue;
    const a = await analyze(buf);
    if (!a) continue;
    if (a.border < (RELAX ? 110 : 170)) continue; // needs a light/white surround for the white canvas
    return { buf, src: c.u, score: c.s, info: a };
  }
  return null;
}

async function main() {
  const argv = process.argv.slice(2);
  const onlyArg = argv.find((a) => a.startsWith("--only"));
  const only = onlyArg
    ? new Set(
        (onlyArg.includes("=") ? onlyArg.split("=")[1] : argv[argv.indexOf(onlyArg) + 1]).split(",").map((s) => s.trim())
      )
    : null;

  fs.mkdirSync(OUTDIR, { recursive: true });
  fs.mkdirSync(CACHE, { recursive: true });

  const manifest = [];
  const codes = Object.keys(TARGETS).filter((c) => !only || only.has(c));
  for (const code of codes) {
    const t = TARGETS[code];
    const out = path.join(OUTDIR, `${code}.jpg`);
    let buf = null,
      origin = null;
    if (t.archive && !t.webFirst) {
      buf = await resolveFromArchive(t.archive);
      if (buf) origin = "archive:" + path.basename(t.archive);
    }
    if (!buf && t.pinned) {
      const raw = await download(t.pinned);
      const a = raw ? await analyze(raw) : null;
      if (raw && a) {
        buf = raw;
        origin = "web:" + t.pinned;
        try {
          fs.writeFileSync(path.join(CACHE, code + path.extname(new URL(t.pinned).pathname) || ".bin"), raw);
        } catch {}
      }
    }
    if (!buf && t.queries.length) {
      const web = await resolveFromWeb(t);
      if (web) {
        buf = web.buf;
        origin = "web:" + web.src;
        try {
          fs.writeFileSync(path.join(CACHE, code + path.extname(new URL(web.src).pathname) || ".bin"), web.buf);
        } catch {}
      }
    }
    if (!buf && t.archive) {
      buf = await resolveFromArchive(t.archive);
      if (buf) origin = "archive:" + path.basename(t.archive);
    }
    if (!buf) {
      console.log(`${code.padEnd(18)} NOT-FOUND`);
      manifest.push({ code, status: "not-found" });
      continue;
    }
    await standardize(buf, out);
    const rel = path.relative(REPO, out).replace(/\\/g, "/");
    console.log(`${code.padEnd(18)} OK  -> ${rel}  (${origin})`);
    manifest.push({ code, status: "ok", file: rel, origin });
  }
  fs.writeFileSync(
    path.join(OUTDIR, "manifest.json"),
    JSON.stringify({ generatedAt: new Date().toISOString(), items: manifest }, null, 2)
  );
  console.log("\nmanifest:", path.relative(REPO, path.join(OUTDIR, "manifest.json")));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
