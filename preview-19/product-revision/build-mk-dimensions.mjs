import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const previewDirectory = resolve(scriptDirectory, '..');
const sourceSvgPath = join(previewDirectory, 'assets/product-main/MK-FIBER-GENERIC-dimensions.svg');
const outputSvgPath = join(previewDirectory, 'assets/repaired/MK-FIBER-GENERIC-dimensions-embedded-v1.svg');
const sourceSvg = readFileSync(sourceSvgPath, 'utf8');
const references = [...sourceSvg.matchAll(/href="([^"]+\.(?:jpe?g|png))"/gi)];

if (references.length !== 2) throw new Error(`Expected two local photo references, found ${references.length}`);

let outputSvg = sourceSvg;
const embeddedAssets = [];
for (const [, reference] of references) {
  const assetPath = resolve(dirname(sourceSvgPath), reference);
  const assetBytes = readFileSync(assetPath);
  const extension = assetPath.split('.').pop().toLowerCase();
  const mime = extension === 'png' ? 'image/png' : 'image/jpeg';
  const dataUri = `data:${mime};base64,${assetBytes.toString('base64')}`;
  outputSvg = outputSvg.replace(`href="${reference}"`, `href="${dataUri}"`);
  embeddedAssets.push({
    source: assetPath,
    sha256: createHash('sha256').update(assetBytes).digest('hex').toUpperCase(),
  });
}

if (/href="(?:\.\.?\/)*[^\"]+\.(?:jpe?g|png)"/i.test(outputSvg)) {
  throw new Error('External raster references remain in generated SVG');
}

writeFileSync(outputSvgPath, outputSvg, 'utf8');
const outputBytes = readFileSync(outputSvgPath);
console.log(JSON.stringify({
  output: outputSvgPath,
  outputSha256: createHash('sha256').update(outputBytes).digest('hex').toUpperCase(),
  embeddedAssets,
}, null, 2));
