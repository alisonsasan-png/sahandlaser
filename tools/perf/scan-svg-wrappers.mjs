// Report wrapper SVGs referenced by a preview whose <image href> pulls an
// external raster (these hide megabytes behind a sub-1KB file).
import { readFileSync, existsSync, statSync } from "node:fs";
import { resolve, join } from "node:path";

const root = process.cwd();
const preview = process.argv[2] || "preview-23";
const previewDir = join(root, preview);
const items = JSON.parse(readFileSync(join(root, "tools", "perf", `${preview}-images.json`), "utf8"));

let total = 0;
const rows = [];
for (const it of items) {
  if (!/\.svg$/i.test(it.url)) continue;
  const file = resolve(previewDir, it.url);
  if (!existsSync(file)) continue;
  const svg = readFileSync(file, "utf8");
  const hrefs = [...svg.matchAll(/href="([^"]+)"/g)].map((m) => m[1]).filter((h) => !/^(data:|https?:)/i.test(h));
  if (!hrefs.length) continue;
  let bytes = 0;
  for (const h of hrefs) {
    const t = resolve(join(file, ".."), h);
    if (existsSync(t)) bytes += statSync(t).size;
  }
  total += bytes;
  rows.push({ svg: it.url.split("/").pop(), external: hrefs.length, mb: +(bytes / 1024 / 1024).toFixed(2) });
}
rows.sort((a, b) => b.mb - a.mb);
console.log(`wrapper SVGs: ${rows.length}, hidden raster total: ${(total / 1024 / 1024).toFixed(2)} MB`);
rows.slice(0, 20).forEach((r) => console.log(`  ${r.mb.toFixed(2)} MB  ${r.svg} (external refs: ${r.external})`));
