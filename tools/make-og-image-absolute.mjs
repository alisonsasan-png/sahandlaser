#!/usr/bin/env node
// Social scrapers (Facebook/Twitter/LinkedIn/Telegram) do not run JavaScript, so
// the static og:image must already be an absolute URL. The clone copies Preview
// 19's relative "../preview-19/assets/..." value; this rewrites it in place for
// the given preview folders only (Preview 19 itself is never touched).
//
// Usage: node tools/make-og-image-absolute.mjs preview-21 preview-22 preview-23

import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const PUBLIC_BASE = "https://alisonsasan-png.github.io/sahandlaser";
const REL = "../preview-19/assets/repaired/brand/sahand-laser-official-2026.jpg";
const ABS = PUBLIC_BASE + "/preview-19/assets/repaired/brand/sahand-laser-official-2026.jpg";

const targets = process.argv.slice(2);
if (!targets.length) {
  console.error("Usage: node tools/make-og-image-absolute.mjs <previewDir> [...]");
  process.exit(1);
}
if (targets.some((t) => /preview-19(\/|$)/.test(t))) {
  console.error("Refusing to touch preview-19.");
  process.exit(1);
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (name.endsWith(".html")) out.push(p);
  }
  return out;
}

let files = 0;
let edits = 0;
for (const target of targets) {
  for (const file of walk(target)) {
    const src = readFileSync(file, "utf8");
    let next = src;
    const patterns = [
      'content="' + REL + '"',
    ];
    for (const pat of patterns) {
      if (!next.includes(pat)) continue;
      const count = next.split(pat).length - 1;
      next = next.split(pat).join('content="' + ABS + '"');
      edits += count;
    }
    if (next !== src) {
      writeFileSync(file, next);
      files++;
    }
  }
}

console.log(JSON.stringify({ targets, filesChanged: files, ogImageRewrites: edits, absolute: ABS }, null, 2));
