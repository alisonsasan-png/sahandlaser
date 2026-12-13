import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const previewDirectory = resolve(scriptDirectory, '..');
const sourceSvgPath = resolve(previewDirectory, 'assets/product-main/MK-FIBER-GENERIC-dimensions.svg');
const outputSvgPath = resolve(previewDirectory, 'assets/repaired/MK-FIBER-GENERIC-dimensions-embedded-v2.svg');
const replacements = new Map([
  ['../logo-sahand-red.jpg', '../repaired/brand/sahand-laser-official-2026.jpg'],
  ['MK-FIBER-GENERIC-main.jpg', '../repaired/MK-FIBER-GENERIC-main-clean-v1.png'],
]);
let sourceSvg = readFileSync(sourceSvgPath, 'utf8');
for (const [oldReference, newReference] of replacements) {
  if (!sourceSvg.includes(`href="${oldReference}"`)) throw new Error(`Missing source reference: ${oldReference}`);
  sourceSvg = sourceSvg.replace(`href="${oldReference}"`, `href="${newReference}"`);
}

const references = [...sourceSvg.matchAll(/href="([^"]+\.(?:jpe?g|png))"/gi)];
if (references.length !== 2) throw new Error(`Expected two local photo references, found ${references.length}`);

let outputSvg = sourceSvg;
const embeddedAssets = [];
for (const [, reference] of references) {
  const assetPath = resolve(dirname(sourceSvgPath), reference);
  const assetBytes = readFileSync(assetPath);
  const extension = assetPath.split('.').pop().toLowerCase();
  const mime = extension === 'png' ? 'image/png' : 'image/jpeg';
  outputSvg = outputSvg.replace(`href="${reference}"`, `href="data:${mime};base64,${assetBytes.toString('base64')}"`);
  embeddedAssets.push({
    source: assetPath,
    sha256: createHash('sha256').update(assetBytes).digest('hex').toUpperCase(),
  });
}

if (/href="(?:\.\.?\/)*[^"]+\.(?:jpe?g|png)"/i.test(outputSvg)) {
  throw new Error('External raster references remain in generated SVG');
}

writeFileSync(outputSvgPath, outputSvg, 'utf8');
const outputBytes = readFileSync(outputSvgPath);
console.log(JSON.stringify({
  output: outputSvgPath,
  outputSha256: createHash('sha256').update(outputBytes).digest('hex').toUpperCase(),
  embeddedAssets,
}, null, 2));
