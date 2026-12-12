import fs from 'node:fs';
import crypto from 'node:crypto';

const sourcePath = 'preview-19/assets/repaired/ML-005-dimensions-embedded.svg';
const productImagePath = 'preview-19/assets/repaired/ML-005-catalog-logo-small-v2.png';
const outputPath = 'preview-19/assets/repaired/ML-005-dimensions-embedded-v2.svg';

const source = fs.readFileSync(sourcePath, 'utf8');
const productImage = fs.readFileSync(productImagePath).toString('base64');
const imageTag = /(<image href=")data:image\/png;base64,[^"]+(" x="70" y="55" width="500" height="500"[^>]*\/>)/;
const updated = source.replace(imageTag, (_match, prefix, suffix) => `${prefix}data:image/png;base64,${productImage}${suffix}`);

if (updated === source) throw new Error('Embedded product image target not found; output was not written.');

fs.writeFileSync(outputPath, updated, 'utf8');
for (const filePath of [sourcePath, productImagePath, outputPath]) {
  const hash = crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex').toUpperCase();
  process.stdout.write(`${hash} ${filePath}\n`);
}
