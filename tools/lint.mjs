// Syntax-checks every JavaScript file in the repository (no node_modules).
// Run:  node tools/lint.mjs
import { readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const SKIP = new Set(['node_modules', '.git']);

function walk(dir, acc = []) {
  for (const e of readdirSync(dir)) {
    if (SKIP.has(e)) continue;
    const fp = join(dir, e);
    if (statSync(fp).isDirectory()) walk(fp, acc);
    else if (/\.(m?js|cjs)$/.test(e)) acc.push(fp);
  }
  return acc;
}

const files = walk(root);
const failed = [];
for (const f of files) {
  try {
    execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' });
  } catch (err) {
    failed.push({ f: relative(root, f).split(sep).join('/'), msg: (err.stderr || '').toString().trim() });
  }
}

if (failed.length) {
  console.error(`lint: ${failed.length} file(s) failed syntax check:`);
  for (const { f, msg } of failed) console.error(`\n✖ ${f}\n${msg}`);
  process.exit(1);
}
console.log(`lint: OK — ${files.length} JavaScript files passed node --check.`);
