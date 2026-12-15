// Collect every local image referenced by a preview, resolve it to a file on
// disk, and report the heavy ones. Usage: node tools/perf/collect-images.mjs preview-23
import { readFileSync, existsSync, statSync, writeFileSync } from "node:fs";
import { resolve, join, dirname } from "node:path";

const root = process.cwd();
const preview = process.argv[2] || "preview-23";
const previewDir = join(root, preview);

const sources = [join(previewDir, "data.js"), join(previewDir, "app.js")];
// Both quote styles: data.js uses "..." while app.js imageOverrides use '...'.
const re = /(["'])(\.\.\/[^"']+\.(?:png|jpe?g|webp|svg|gif))\1/gi;
const rels = new Set();
for (const file of sources) {
  if (!existsSync(file)) continue;
  const text = readFileSync(file, "utf8");
  let m;
  while ((m = re.exec(text))) rels.add(m[2]);
}

const items = [];
for (const rel of rels) {
  // Image strings resolve against the document baseURI, which for every page is
  // the preview folder (products/*.html set <base href="../">).
  const abs = resolve(previewDir, rel);
  if (!existsSync(abs)) continue;
  const size = statSync(abs).size;
  items.push({ url: rel, file: abs, size });
}
items.sort((a, b) => b.size - a.size);

const heavy = items.filter((i) => i.size >= 150 * 1024);
const totalKB = Math.round(items.reduce((a, i) => a + i.size, 0) / 1024);
const heavyKB = Math.round(heavy.reduce((a, i) => a + i.size, 0) / 1024);
console.log(`${preview}: ${items.length} local images, ${totalKB} KB total; ${heavy.length} heavy (>=150KB) = ${heavyKB} KB`);
for (const i of heavy.slice(0, 25)) console.log(`  ${(i.size / 1024).toFixed(0).padStart(6)} KB  ${i.url}`);

writeFileSync(join(root, "tools", "perf", `${preview}-images.json`), JSON.stringify(items, null, 1));
