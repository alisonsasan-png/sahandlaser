// tools/fix-report-links.mjs — the copied manager-report.html pages in
// previews 21-24 link to `product-revision/...`, which only exists inside
// preview-19. Rewrite those hrefs to `../preview-19/product-revision/...`.
// Idempotent; read-only for everything else.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
let total = 0;
for (const pv of ["21", "22", "23", "24"]) {
  const f = join(ROOT, "preview-" + pv, "manager-report.html");
  if (!existsSync(f)) continue;
  const s = readFileSync(f, "utf8");
  const next = s.replace(/(href|src)="(?!\.\.\/preview-19\/)product-revision\//g, '$1="../preview-19/product-revision/');
  if (next !== s) {
    writeFileSync(f, next);
    total++;
  }
}
console.log("report link files fixed: " + total);
