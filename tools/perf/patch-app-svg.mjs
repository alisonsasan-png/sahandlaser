// Wire the OPT_MAP / isSvgSrc hook into each preview's app.js. Idempotent.
// Usage: node tools/perf/patch-app-svg.mjs preview-21 preview-22 preview-23 preview-24
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const previews = process.argv.slice(2);
if (!previews.length) throw new Error("pass at least one preview folder");

const OLD_VERSIONED =
  "function versionedImageUrl(src){const url=new URL(src,document.baseURI);if(url.origin!==location.origin)return src;url.searchParams.set('v','19-image-corrections-20261214f');return url.href;}";
const NEW_VERSIONED =
  "/* PERF-IMG-MAP:start */\n" +
  "  // Heavy source images are served from a small WebP twin (see assets/opt).\n" +
  "  const OPT_MAP = {};\n" +
  "  /* PERF-IMG-MAP:end */\n" +
  "  const optimizeImage = src => (src && OPT_MAP[src]) || src;\n" +
  "  const isSvgSrc = src => /\\.svg(?:[?#]|$)/i.test(optimizeImage(src) || '');\n" +
  "  function versionedImageUrl(src){const target=optimizeImage(src);const url=new URL(target,document.baseURI);if(url.origin!==location.origin)return target;url.searchParams.set('v','19-image-corrections-20261214f');return url.href;}";
const OLD_ASSET_SVG = "if(/\\.svg(?:[?#]|$)/i.test(src)){const attribute=eager?'data':'data-src';";
const NEW_ASSET_SVG = "if(isSvgSrc(src)){const attribute=eager?'data':'data-src';";
const OLD_ZOOM_SVG = "if(/\\.svg(?:[?#]|$)/i.test(zoom.dataset.zoom))";
const NEW_ZOOM_SVG = "if(isSvgSrc(zoom.dataset.zoom))";

for (const p of previews) {
  const file = join(root, p, "app.js");
  let js = readFileSync(file, "utf8");
  const before = js;
  if (!js.includes("PERF-IMG-MAP:start")) {
    if (!js.includes(OLD_VERSIONED)) throw new Error(`${p}: versionedImageUrl not found`);
    js = js.replace(OLD_VERSIONED, NEW_VERSIONED);
    js = js.split(OLD_ASSET_SVG).join(NEW_ASSET_SVG);
    js = js.split(OLD_ZOOM_SVG).join(NEW_ZOOM_SVG);
  }
  if (js !== before) {
    writeFileSync(file, js);
    console.log(`${p}: patched`);
  } else {
    console.log(`${p}: already patched`);
  }
}
