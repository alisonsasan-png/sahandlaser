// Clone a preview folder (code only) into a new preview and repoint heavy assets.
// Usage: node tools/build-preview.mjs <sourcePreview> <targetPreview>
import { cpSync, readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";

const [, , src, dst] = process.argv;
if (!src || !dst) {
  console.error("usage: node tools/build-preview.mjs preview-19 preview-21");
  process.exit(1);
}

const ROOT = process.cwd();
const srcDir = join(ROOT, src);
const dstDir = join(ROOT, dst);
const SKIP_DIRS = new Set(["assets", "node_modules", "downloads", ".git", "product-revision"]);
const TEXT_EXT = new Set([".html", ".js", ".mjs", ".css", ".json", ".txt", ".xml", ".md", ".svg"]);

const stats = { copied: 0, rewritten: 0, replacements: 0 };

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const from = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(from);
      continue;
    }
    const rel = relative(srcDir, from);
    const to = join(dstDir, rel);
    mkdirSync(join(to, ".."), { recursive: true });
    const ext = extname(entry.name).toLowerCase();
    if (!TEXT_EXT.has(ext) || statSync(from).size > 4_000_000) {
      cpSync(from, to);
      stats.copied++;
      continue;
    }
    let body = readFileSync(from, "utf8");
    const before = body;
    // Repoint every relative asset path at the source preview's asset tree.
    body = body.replace(/(^|[^/\w.-])assets\//g, `$1../${src}/assets/`);
    if (body !== before) {
      stats.rewritten++;
      stats.replacements += (before.match(/(^|[^/\w.-])assets\//g) || []).length;
    }
    writeFileSync(to, body);
    stats.copied++;
  }
}

if (existsSync(dstDir)) {
  // Refuse to clobber a real preview, but allow seeding a folder that only
  // holds new theme files (no HTML copied yet) — e.g. preview-24/theme-24.css.
  const hasHtml = readdirSync(dstDir, { withFileTypes: true }).some(
    (e) => e.isFile() && e.name.endsWith(".html")
  );
  if (hasHtml) {
    console.error(`${dst} already exists; refusing to overwrite.`);
    process.exit(1);
  }
}
mkdirSync(dstDir, { recursive: true });
walk(srcDir);
console.log(JSON.stringify({ src, dst, ...stats }, null, 2));
