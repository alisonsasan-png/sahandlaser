// tools/link-layer.mjs — wire the shared content layer (site-extra.js +
// growth.css) into every HTML page of a preview, so older previews get the
// same technical layer that previews 21-26 already ship.
//
//   node tools/link-layer.mjs <preview> [token]
//
// It is additive and idempotent: the two <link>/<script> tags are inserted
// once, right before </body>, and re-running only rewrites the cache token.
// Sub-directory pages (products/, services/) keep working because they either
// carry <base href="../"> or resolve relative to their own folder depth, which
// this tool mirrors. Nothing is deleted.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const preview = process.argv[2];
if (!preview) {
  console.error("usage: node tools/link-layer.mjs <preview> [token]");
  process.exit(1);
}
const token = process.argv[3] || `${preview}.1.0`;
const root = join(ROOT, `preview-${preview}`);
if (!existsSync(root)) {
  console.error(`missing ${root}`);
  process.exit(1);
}
if (!existsSync(join(root, "site-extra.js")) || !existsSync(join(root, "growth.css"))) {
  console.error(`preview-${preview} has no site-extra.js / growth.css to link`);
  process.exit(1);
}

const LINK_RE = /<link[^>]+href="(?:\.\.\/)*growth\.css[^>]*>/i;
const SCRIPT_RE = /<script[^>]+src="(?:\.\.\/)*site-extra\.js[^>]*><\/script>/i;
// Internal documentation / tooling pages that are not part of the public site.
const EXCLUDE = new Set(["manager-report.html"]);

let files = 0;
let touched = 0;

function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "assets" || e.name === "translations" || e.name === "node_modules") continue;
      walk(p);
    } else if (e.name.endsWith(".html")) {
      if (EXCLUDE.has(e.name)) continue;
      files++;
      const s = readFileSync(p, "utf8");
      const hasBase = /<base[^>]+href\s*=\s*"[^"]*"/i.test(s);
      const depth = hasBase ? 0 : relative(root, dir).split(/[\\/]/).filter(Boolean).length;
      const up = "../".repeat(depth);
      const link = `<link rel="stylesheet" href="${up}growth.css?v=${token}">`;
      const script = `<script defer src="${up}site-extra.js?v=${token}"></script>`;
      let next = s;
      if (LINK_RE.test(next)) next = next.replace(LINK_RE, link);
      if (SCRIPT_RE.test(next)) next = next.replace(SCRIPT_RE, script);
      // Only insert tags that are genuinely missing (idempotent re-runs).
      const needLink = !LINK_RE.test(next);
      const needScript = !SCRIPT_RE.test(next);
      if (needLink || needScript) {
        const tags = (needLink ? link : "") + (needScript ? script : "");
        // Insert before the LAST </body>: some older pages carry a malformed
        // <noscript> whose contents include an early </body></html>, and
        // inserting there would hide the tags inside raw noscript text.
        const at = next.toLowerCase().lastIndexOf("</body>");
        if (at >= 0) next = next.slice(0, at) + tags + next.slice(at);
        else next = next + tags;
      }
      if (next !== s) {
        writeFileSync(p, next);
        touched++;
      }
    }
  }
}

walk(root);
console.log(`preview-${preview}: ${files} html files, ${touched} updated, token ${token}`);
