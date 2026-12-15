// Write the OPT_MAP table (from assets/opt/manifest.json) into a preview's
// app.js, between the PERF-IMG-MAP markers. Idempotent.
// Usage: node tools/perf/apply-map.mjs preview-23
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const preview = process.argv[2] || "preview-23";
const manifestPath = join(root, "assets", "opt", "manifest.json");
const appPath = join(root, preview, "app.js");

if (!existsSync(manifestPath)) throw new Error("missing " + manifestPath);
const map = JSON.parse(readFileSync(manifestPath, "utf8"));
const body = Object.keys(map)
  .sort()
  .map((k) => `    ${JSON.stringify(k)}:${JSON.stringify(map[k])},`)
  .join("\n");

const START = "/* PERF-IMG-MAP:start */";
const END = "/* PERF-IMG-MAP:end */";
let js = readFileSync(appPath, "utf8");
const s = js.indexOf(START);
const e = js.indexOf(END);
if (s === -1 || e === -1) throw new Error("markers not found in app.js");

const block =
  START +
  "\n  // Heavy source images are served from a small WebP twin (see assets/opt).\n" +
  "  // Keys are the exact relative strings used in data.js/app.js; values resolve\n" +
  "  // the same way (every page resolves against the preview folder).\n" +
  "  const OPT_MAP = {\n" +
  body +
  "\n  };\n  " +
  END;

js = js.slice(0, s) + block + js.slice(e + END.length);
writeFileSync(appPath, js);
console.log(`wrote ${Object.keys(map).length} image mappings into ${preview}/app.js`);
