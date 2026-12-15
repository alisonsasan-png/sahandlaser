// Inject a stylesheet + script tag (once) into every HTML file of a preview folder.
// Usage: node tools/inject-preview-layer.mjs preview-21 growth.css site-extra.js 21-1 [boot.js]
// The optional boot.js is inlined (not deferred) before the stylesheet so a preview
// can pin its default theme before first paint. Re-running is safe: earlier
// injections of the same files/snippet are stripped first.
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const [, , target, css, js, token, boot] = process.argv;
if (!target || !css || !js || !token) {
  console.error("usage: node tools/inject-preview-layer.mjs <preview> <css> <js> <token> [bootJs]");
  process.exit(1);
}
const dir = join(process.cwd(), target);
const LINK = `<link rel="stylesheet" href="${css}?v=${token}">`;
const SCRIPT = `<script defer src="${js}?v=${token}"></script>`;
let BOOT = "";
if (boot) {
  const bootPath = join(process.cwd(), boot);
  if (!existsSync(bootPath)) {
    console.error(`boot file not found: ${boot}`);
    process.exit(1);
  }
  BOOT = `<script data-gx-boot="${token}">${readFileSync(bootPath, "utf8")}</script>`;
}
let touched = 0;

function walk(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) {
      walk(p);
      continue;
    }
    if (!e.name.endsWith(".html")) continue;
    let body = readFileSync(p, "utf8");
    const original = body;
    // Drop any previous injection of the same files, then re-add below </head>.
    body = body.replace(/<script data-gx-boot="[^"]*">[\s\S]*?<\/script>/g, "");
    body = body.replace(new RegExp(`<link rel="stylesheet" href="${css}\\?v=[^"]+">`, "g"), "");
    body = body.replace(new RegExp(`<script defer src="${js}\\?v=[^"]+"></script>`, "g"), "");
    body = body.replace(/<\/head>/i, `${BOOT}${LINK}${SCRIPT}</head>`);
    if (body !== original) {
      writeFileSync(p, body);
      touched++;
    }
  }
}
walk(dir);
console.log(JSON.stringify({ target, css, js, token, boot: boot || null, touchedFiles: touched }, null, 2));
