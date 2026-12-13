import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const previewDirectory = resolve(scriptDirectory, '..');
const sources = {
  CN001: 'assets/repaired/parts-clean/CN001-clean-v2.svg',
  CN002: 'assets/repaired/parts-clean/CN002-TRA-clean-v2.svg',
  CN003: 'assets/repaired/parts-clean/CN003-clean-v2.svg',
  CN004: 'assets/repaired/parts-clean/CN004-clean-v2.svg',
  CN006: 'assets/repaired/parts-clean/CN006-clean-v2.svg',
  CN007: 'assets/repaired/parts-clean/CN007-clean-v2.svg',
  CN008: 'assets/repaired/parts-clean/CN008-clean-v2.svg',
  CN009: 'assets/repaired/parts-clean/CN009-clean-v2.svg',
  CN010: 'assets/repaired/parts-clean/CN010-BM114S-clean-v2.svg',
  CN011: 'assets/repaired/parts-clean/CN011-clean-v2.svg',
  CN012: 'assets/repaired/logo-standardized/CN012.svg',
  'CP-LENS-BLT': 'assets/repaired/logo-standardized/CP-LENS-BLT.svg',
  'CP-LENS-RAY': 'assets/repaired/logo-standardized/CP-LENS-RAY.svg',
  'CP-LENS-WSX': 'assets/repaired/logo-standardized/CP-LENS-WSX.svg',
};
const rasterLogoMasks = {
  'CP-CERAMIC': {
    source: 'assets/repaired/parts-clean/CP-CERAMIC-clean-v1.png',
    output: 'assets/repaired/parts-clean/CP-CERAMIC-card-product-only-v1.svg',
    mask: { x: 0, y: 0, width: 300, height: 145 },
  },
};
const brandingImage = /\s*<image\b(?=[^>]*\bhref=["'](?:\.\.\/brand\/sahand-laser-official-2026\.jpg|\.\.\/\.\.\/logo-sahand-red\.jpg)["'])[^>]*\/>/gi;
const outputs = {};

for (const [code, sourcePath] of Object.entries(sources)) {
  const absoluteSource = join(previewDirectory, sourcePath);
  const source = readFileSync(absoluteSource, 'utf8');
  const matches = source.match(brandingImage) ?? [];
  if (matches.length !== 1) throw new Error(`${code}: expected one Sahand logo overlay, found ${matches.length}`);
  const outputPath = sourcePath.replace(/\.svg$/i, '-card-product-only-v1.svg');
  const absoluteOutput = join(previewDirectory, outputPath);
  const productOnly = source.replace(brandingImage, '');
  if (/sahand-laser-official-2026\.jpg|logo-sahand-red\.jpg/i.test(productOnly)) {
    throw new Error(`${code}: Sahand logo reference remains in card SVG`);
  }
  writeFileSync(absoluteOutput, productOnly);
  outputs[code] = {
    source: sourcePath,
    output: outputPath,
    sourceSha256: createHash('sha256').update(readFileSync(absoluteSource)).digest('hex').toUpperCase(),
    outputSha256: createHash('sha256').update(readFileSync(absoluteOutput)).digest('hex').toUpperCase(),
    removedLogoReferences: matches.length,
  };
}

for (const [code, entry] of Object.entries(rasterLogoMasks)) {
  const absoluteSource = join(previewDirectory, entry.source);
  const sourceBytes = readFileSync(absoluteSource);
  if (sourceBytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
    throw new Error(`${code}: expected a PNG logo source`);
  }
  const width = sourceBytes.readUInt32BE(16);
  const height = sourceBytes.readUInt32BE(20);
  if (width !== 1200 || height !== 1200) throw new Error(`${code}: expected 1200x1200 PNG, got ${width}x${height}`);
  const absoluteOutput = join(previewDirectory, entry.output);
  const productOnly = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200" role="img" aria-label="${code} product-only card image"><image href="CP-CERAMIC-clean-v1.png" x="0" y="0" width="1200" height="1200"/><rect x="${entry.mask.x}" y="${entry.mask.y}" width="${entry.mask.width}" height="${entry.mask.height}" fill="#fff"/></svg>\n`;
  writeFileSync(absoluteOutput, productOnly);
  outputs[code] = {
    source: entry.source,
    output: entry.output,
    sourceSha256: createHash('sha256').update(sourceBytes).digest('hex').toUpperCase(),
    outputSha256: createHash('sha256').update(readFileSync(absoluteOutput)).digest('hex').toUpperCase(),
    removedLogoReferences: 1,
    logoTreatment: 'opaque white mask outside the product silhouette',
    mask: entry.mask,
  };
}

const unchangedProductOnly = {
  CN013: {
    source: 'assets/repaired/parts-clean/CN013-product-only-v2.svg',
    output: 'assets/repaired/parts-clean/CN013-product-only-v2.svg',
    sha256: createHash('sha256')
      .update(readFileSync(join(previewDirectory, 'assets/repaired/parts-clean/CN013-product-only-v2.svg')))
      .digest('hex').toUpperCase(),
    reason: 'Already a logo-free product-only image.',
  },
};
const productCardImageOverrides = Object.fromEntries([
  ...Object.entries(outputs).map(([code, entry]) => [code, entry.output]),
  ...Object.entries(unchangedProductOnly).map(([code, entry]) => [code, entry.output]),
]);
const manifest = {
  date: '2026-12-13',
  scope: 'Preview 19 consumables catalog cards; product-detail hero images remain unchanged.',
  method: 'Clone each current active SVG and remove exactly one Sahand logo image element, except CP-CERAMIC where a precise opaque white mask covers only the logo area in the PNG. Preserve product-image data, viewBox, existing masks, crop geometry and source references. CN013 was already logo-free and remains mapped to its existing asset.',
  totalCardCount: 16,
  changedCardCount: Object.keys(outputs).length,
  outputs,
  unchangedProductOnly,
  productCardImageOverrides,
  rollback: 'Remove only the productCardImageOverrides entries added for these codes in preview-19/app.js, then bump the HTML app.js cache token and the versionedImageUrl asset token. Keep all previous and new SVG files.',
};
const manifestPath = join(scriptDirectory, 'consumables-card-image-manifest-2026-12-13.json');
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(JSON.stringify({ manifest: 'product-revision/consumables-card-image-manifest-2026-12-13.json', ...manifest }, null, 2));
