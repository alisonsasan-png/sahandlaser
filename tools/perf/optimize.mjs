// Build small WebP variants for the heavy local images a preview references.
// Usage: node tools/perf/optimize.mjs preview-23 [minKB]
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join, resolve, dirname, extname, relative } from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const root = process.cwd();
const preview = process.argv[2] || "preview-23";
const minKB = Number(process.argv[3] || 150);
const listPath = join(root, "tools", "perf", `${preview}-images.json`);
// One shared folder at the repo root: every preview resolves ".." to the repo
// root (sub-pages set <base href="../">), so the same twin works for all of them.
const outDir = join(root, "assets", "opt");
const outPrefix = "../assets/opt/";
mkdirSync(outDir, { recursive: true });

const items = JSON.parse(readFileSync(listPath, "utf8")).filter((i) => i.size >= minKB * 1024);

let before = 0;
let after = 0;
let ok = 0;
const failed = [];
const map = {};

for (const it of items) {
  const hash = createHash("sha1").update(it.url).digest("hex").slice(0, 12);
  const name = `${hash}.webp`;
  const outFile = join(outDir, name);
  try {
    // failOn:'none' keeps going past the odd truncated chunk in a few catalog PNGs.
    let pipe = sharp(it.file, { limitInputPixels: false, failOn: "none" }).rotate();
    // Rasterise SVGs at a sensible density so embedded photos stay sharp.
    if (extname(it.file).toLowerCase() === ".svg") pipe = sharp(it.file, { density: 144, failOn: "none" });
    await pipe
      .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 78, alphaQuality: 80, effort: 4 })
      .toFile(outFile);
    const newSize = statSync(outFile).size;
    before += it.size;
    after += newSize;
    ok += 1;
    map[it.url] = outPrefix + name;
  } catch (err) {
    failed.push(`${it.url} :: ${err.message}`);
  }
}

// Second pass: "wrapper" SVGs are sub-1KB files that pull multi-megabyte rasters
// via <image href="...">. Rewrite each into a tiny SVG (same markup, same
// <title>/aria) whose hrefs point at a small sibling WebP, so the heavy raster
// never ships. librsvg will not rasterise data: URIs, so we keep it vector.
const all = JSON.parse(readFileSync(listPath, "utf8"));
let wrapperBytes = 0;
let wrapped = 0;
for (const it of all) {
  if (!/\.svg$/i.test(it.url) || !existsSync(it.file)) continue;
  const svg = readFileSync(it.file, "utf8");
  const hrefs = [...svg.matchAll(/href="([^"]+)"/g)].map((m) => m[1]).filter((h) => !/^(data:|https?:)/i.test(h));
  if (!hrefs.length) continue; // pure vector or already self-contained
  let out = svg;
  let changed = false;
  for (const h of hrefs) {
    const target = resolve(dirname(it.file), h);
    if (!existsSync(target)) continue;
    if (!/\.(png|jpe?g|webp)$/i.test(target)) continue; // nested vector stays as is
    wrapperBytes += statSync(target).size;
    const rel = relative(root, target).replace(/\\/g, "/");
    const tname = createHash("sha1").update("file:" + rel).digest("hex").slice(0, 12) + ".webp";
    const tpath = join(outDir, tname);
    try {
      if (!existsSync(tpath)) {
        const buf = await sharp(target, { limitInputPixels: false, failOn: "none" })
          .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true })
          .webp({ quality: 78, alphaQuality: 80, effort: 4 })
          .toBuffer();
        writeFileSync(tpath, buf);
      }
      out = out.split(`href="${h}"`).join(`href="${tname}"`);
      changed = true;
    } catch (err) {
      failed.push(`${it.url} -> ${h} :: ${err.message}`);
    }
  }
  if (!changed) continue;
  const hash = createHash("sha1").update(it.url).digest("hex").slice(0, 12);
  const name = `${hash}.svg`;
  writeFileSync(join(outDir, name), out);
  map[it.url] = outPrefix + name;
  wrapped += 1;
}

writeFileSync(join(outDir, "manifest.json"), JSON.stringify(map, null, 1));
console.log(`optimized ${ok}/${items.length} raster images`);
console.log(`  before ${(before / 1024 / 1024).toFixed(2)} MB  ->  after ${(after / 1024 / 1024).toFixed(2)} MB`);
console.log(`wrapper SVGs rewritten: ${wrapped}, hidden raster replaced: ${(wrapperBytes / 1024 / 1024).toFixed(2)} MB`);
if (failed.length) console.log("FAILED:\n  " + failed.join("\n  "));
