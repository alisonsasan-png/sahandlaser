// Write the list of assets/opt files that are actually referenced, so the
// unused leftovers from earlier runs never get committed.
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const dir = "assets/opt";
const man = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));
const keep = new Set(["assets/opt/manifest.json"]);

for (const value of Object.values(man)) {
  const name = value.split("/").pop();
  keep.add(`${dir}/${name}`);
  if (/\.svg$/.test(name)) {
    const svg = readFileSync(join(dir, name), "utf8");
    for (const m of svg.matchAll(/href="([^"]+)"/g)) {
      if (!/^(data:|https?:)/i.test(m[1])) keep.add(`${dir}/${m[1]}`);
    }
  }
}

const all = readdirSync(dir).filter((f) => statSync(join(dir, f)).isFile());
const orphans = all.filter((f) => !keep.has(`${dir}/${f}`));
writeFileSync("tools/perf/_addlist.txt", [...keep].join("\n") + "\n");
console.log(`referenced ${keep.size} files; ${orphans.length} unreferenced leftovers (not committed)`);
