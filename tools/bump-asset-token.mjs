// Bump a cache-busting token in the HTML of one or more preview folders.
// Rewrites every occurrence of "?v=<old>" to "?v=<new>" — pass a token that is
// unique to the assets you changed so unrelated tokens are left alone.
// Usage: node tools/bump-asset-token.mjs 21-4 21-5 preview-21 preview-22 preview-23
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [, , oldToken, newToken, ...targets] = process.argv;
if (!oldToken || !newToken || targets.length === 0) {
  console.error("usage: node tools/bump-asset-token.mjs <oldToken> <newToken> <preview...>");
  process.exit(1);
}

const needle = `?v=${oldToken}`;
const replacement = `?v=${newToken}`;
let files = 0;
let hits = 0;

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(p);
      continue;
    }
    if (!entry.name.endsWith(".html")) continue;
    const body = readFileSync(p, "utf8");
    const found = body.split(needle).length - 1;
    if (!found) continue;
    writeFileSync(p, body.split(needle).join(replacement));
    files++;
    hits += found;
  }
}

for (const t of targets) walk(join(process.cwd(), t));
console.log(JSON.stringify({ oldToken, newToken, targets, files, hits }, null, 2));
