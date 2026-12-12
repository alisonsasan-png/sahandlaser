import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const previewRoot = path.resolve(scriptDirectory, '..');
const nextVersion = process.argv[2];

if (!nextVersion || !/^[A-Za-z0-9._-]+$/.test(nextVersion)) {
  throw new Error('Usage: node bump-app-cache.mjs <cache-version>');
}

let scannedHtml = 0;
let updatedHtml = 0;
let updatedReferences = 0;

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (fullPath.includes(`${path.sep}assets${path.sep}repaired${path.sep}quarantine${path.sep}`)) continue;
      walk(fullPath);
      continue;
    }
    if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== '.html') continue;

    scannedHtml += 1;
    const original = fs.readFileSync(fullPath, 'utf8');
    let referencesInFile = 0;
    const updated = original.replace(/((?:\.\.\/)*app\.js\?v=)[^"'&\s>]+/g, (_match, prefix) => {
      referencesInFile += 1;
      return `${prefix}${nextVersion}`;
    });
    if (updated !== original) {
      fs.writeFileSync(fullPath, updated, 'utf8');
      updatedHtml += 1;
    }
    updatedReferences += referencesInFile;
  }
}

walk(previewRoot);
process.stdout.write(JSON.stringify({ scannedHtml, updatedHtml, updatedReferences, nextVersion }, null, 2) + '\n');
