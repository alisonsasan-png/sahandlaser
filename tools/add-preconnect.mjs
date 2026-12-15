// tools/add-preconnect.mjs — add a one-time <link rel="preconnect"> to the
// remote WordPress media origin (sahandlaser.com), from which client logos,
// project photos and some film posters are served. Saves a TLS round-trip on
// pages that embed those images. Idempotent; never touches preview-19.
//
//   node tools/add-preconnect.mjs          # all previews 21-24
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PREVIEWS = ["21", "22", "23", "24"];
const MARK = 'data-gx-preconnect="media"';
const TAG =
  '<link rel="preconnect" href="https://sahandlaser.com" crossorigin ' + MARK + ">";
const RE = /<link[^>]+data-gx-preconnect="media"[^>]*>/i;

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

let total = 0;
for (const pv of PREVIEWS) {
  for (const f of walk(join(ROOT, "preview-" + pv))) {
    const s = readFileSync(f, "utf8");
    if (RE.test(s)) continue;
    const next = s.replace(/<head([^>]*)>/i, (m) => m + TAG);
    if (next !== s) {
      writeFileSync(f, next);
      total++;
    }
  }
}
console.log("preconnect added to " + total + " html files");
