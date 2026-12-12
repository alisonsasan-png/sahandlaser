import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '../..');
const previewDirectory = resolve(repositoryRoot, 'preview-19');
const sourcePath = resolve(previewDirectory, 'assets/repaired/parts-clean/CT-010-official-source.png');
const logoPath = resolve(previewDirectory, 'assets/repaired/brand/sahand-laser-official-2026.jpg');
const outputPath = resolve(previewDirectory, 'assets/repaired/CT-010-pending-model-logo-small-v1.svg');
const sourceImage = readFileSync(sourcePath).toString('base64');
const officialLogo = readFileSync(logoPath).toString('base64');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
  <rect width="1200" height="1200" fill="#fff"/>
  <image href="data:image/png;base64,${sourceImage}" x="75" y="180" width="1050" height="980" preserveAspectRatio="xMidYMid meet"/>
  <image href="data:image/jpeg;base64,${officialLogo}" x="48" y="42" width="210" height="58" preserveAspectRatio="xMinYMin meet"/>
</svg>`;

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, svg);
process.stdout.write(`${outputPath}\n`);
