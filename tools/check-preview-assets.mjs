// Verify that every ../<sourcePreview>/assets/... reference in a preview folder resolves.
// Usage: node tools/check-preview-assets.mjs preview-21 preview-19
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const [, , target, source] = process.argv;
const ROOT = process.cwd();
const targetDir = join(ROOT, target);
const sourceDir = join(ROOT, source);
const pattern = new RegExp(`(\\.\\.\\/${source}\\/assets\\/[^"'\`)\\s,]+)`, "g");

const refs = new Set();
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      walk(p);
      continue;
    }
    if (!/\.(html|js|css|json|xml|svg)$/.test(e.name)) continue;
    const body = readFileSync(p, "utf8");
    for (const m of body.matchAll(pattern)) refs.add(m[1]);
  }
}
walk(targetDir);

const missing = [];
for (const ref of refs) {
  const rel = ref.replace(`../${source}/assets/`, "assets/").split(/[?#]/)[0];
  if (!existsSync(resolve(sourceDir, rel))) missing.push(ref);
}
console.log(JSON.stringify({ target, source, distinctRefs: refs.size, missing: missing.length, sample: missing.slice(0, 15) }, null, 2));
