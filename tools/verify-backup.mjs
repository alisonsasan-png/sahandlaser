import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, resolve } from "node:path";

const repo = resolve(process.cwd());
const backup = process.argv[2] ? resolve(process.argv[2]) : "C:/SahandLaser-Work-Backup-2026-12-30/project";
const files = execFileSync("git", ["ls-files", "-z"], { cwd: repo }).toString("utf8").split("\0").filter(Boolean);
const hash = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const missing = [];
const different = [];
for (const file of files) {
  const source = join(repo, file);
  const copy = join(backup, file);
  if (!existsSync(copy)) {
    missing.push(file);
  } else if (hash(source) !== hash(copy)) {
    different.push(file);
  }
}
console.log(JSON.stringify({ repo, backup, tracked: files.length, missing: missing.length, different: different.length, missingFiles: missing.slice(0, 20), differentFiles: different.slice(0, 20) }, null, 2));
process.exitCode = missing.length || different.length ? 1 : 0;
