// tools/crawl-links.mjs — full static link crawl of one preview.
// Extracts every href/src from every HTML file, resolves it against the file's
// directory, and reports targets that do not exist on disk. Ignores external
// URLs, mailto/tel/javascript, and pure hash links. Read-only.
//
//   node tools/crawl-links.mjs            # preview-23
//   node tools/crawl-links.mjs 21
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PV = process.argv[2] || "23";
const BASE = join(ROOT, "preview-" + PV);

function walk(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "assets" || e.name === "translations") continue;
      walk(p, out);
    } else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

const ATTR = /\b(?:href|src)\s*=\s*"([^"]+)"/gi;
const pages = walk(BASE);
const broken = [];
const checked = new Set();
let total = 0;

for (const page of pages) {
  const html = readFileSync(page, "utf8")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "");
  // Honour <base href="../"> used by the static product twins in products/.
  const baseM = html.match(/<base[^>]+href\s*=\s*"([^"]+)"/i);
  const baseDir = baseM ? resolve(dirname(page), baseM[1]) : dirname(page);
  let m;
  while ((m = ATTR.exec(html))) {
    let url = m[1].trim();
    if (!url) continue;
    if (/^(https?:|mailto:|tel:|javascript:|data:|#|\/\/)/i.test(url)) continue;
    url = url.split("#")[0];
    if (!url) continue;
    const [pathPart] = url.split("?");
    if (!pathPart) continue;
    let decoded = pathPart;
    try {
      decoded = decodeURIComponent(pathPart);
    } catch {}
    const abs = resolve(baseDir, decoded);
    const key = abs;
    total++;
    if (checked.has(key)) continue;
    checked.add(key);
    if (!existsSync(abs)) {
      broken.push({ page: page.replace(ROOT + "\\", "").replace(/\\/g, "/"), href: m[1], resolved: abs.replace(ROOT + "\\", "").replace(/\\/g, "/") });
    }
  }
}

console.log(JSON.stringify({ preview: PV, pages: pages.length, links: total, uniqueTargets: checked.size, broken: broken.length }, null, 2));
for (const b of broken.slice(0, 40)) console.log("BROKEN", b.page, "->", b.href);
