import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '../..');
const previewDirectory = resolve(repositoryRoot, 'preview-19');
const sourcePath = resolve(repositoryRoot, 'assets/images/catalog/نازل RayTools TRA برای FL200-FL1501 - CN013.jpg');
const logoPath = resolve(previewDirectory, 'assets/repaired/brand/sahand-laser-official-2026.jpg');
const outputPath = resolve(previewDirectory, 'assets/repaired/parts-clean/CN013-product-only-v2.svg');
const sourceImage = readFileSync(sourcePath).toString('base64');
const officialLogo = readFileSync(logoPath).toString('base64');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200" role="img" aria-label="مجموعه قطعات نازل RayTools TRA برای FL200 و FL1501">
  <rect width="1200" height="1200" fill="#fff"/>
  <image href="data:image/jpeg;base64,${officialLogo}" x="48" y="42" width="210" height="58" preserveAspectRatio="xMinYMin meet"/>
  <svg x="60" y="220" width="1080" height="585" viewBox="0 260 1200 650" preserveAspectRatio="xMidYMid meet">
    <image href="data:image/jpeg;base64,${sourceImage}" x="0" y="0" width="1200" height="1260"/>
  </svg>
</svg>`;

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, svg);
process.stdout.write(`${outputPath}\n`);
