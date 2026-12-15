// Repair a botched token bump that stripped filenames from asset references,
// leaving href="=21-4" / src="=21-4" in the HTML heads of the given previews.
// Usage: node tools/fix-asset-refs.mjs 21-4 growth.css site-extra.js preview-21 preview-22 preview-23
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [, , token, cssName, jsName, ...targets] = process.argv;
if (!token || !cssName || !jsName || targets.length === 0) {
  console.error("usage: node tools/fix-asset-refs.mjs <token> <cssName> <jsName> <preview...>");
  process.exit(1);
}

const cssNeedle = `href="=${token}"`;
const cssFix = `href="${cssName}?v=${token}"`;
const jsNeedle = `src="=${token}"`;
const jsFix = `src="${jsName}?v=${token}"`;

let files = 0;
let fixedCss = 0;
let fixedJs = 0;
let leftover = 0;

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(p);
      continue;
    }
    if (!entry.name.endsWith(".html")) continue;
    let body = readFileSync(p, "utf8");
    const original = body;
    fixedCss += body.split(cssNeedle).length - 1;
    fixedJs += body.split(jsNeedle).length - 1;
    body = body.split(cssNeedle).join(cssFix);
    body = body.split(jsNeedle).join(jsFix);
    if (body !== original) {
      writeFileSync(p, body);
      files++;
    }
    leftover += body.split(`="${token}"`).length - 1;
  }
}

for (const t of targets) walk(join(process.cwd(), t));
console.log(JSON.stringify({ token, files, fixedCss, fixedJs, leftover, targets }, null, 2));
