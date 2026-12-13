import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const repositoryRoot = process.cwd();
const sourceDirectory = join(repositoryRoot, 'assets', 'images', 'catalog');
const outputDirectory = join(repositoryRoot, 'preview-19', 'assets', 'repaired', 'catalog-recovery-20261213');
const manifestPath = join(repositoryRoot, 'preview-19', 'product-revision', 'catalog-jpeg-recovery-manifest-2026-12-13.json');
const sourceFiles = [
  'CL-003.jpg',
  'CLEAN-GENERIC.jpg',
  'CN002.jpg',
  'CN004.jpg',
  'CN010.jpg',
  'CP-LENS-RAY.jpg',
  'CP-LENS-WSX.jpg',
  'FS001.jpg',
  'ML-003.jpg',
  'WL-006.jpg',
  'WL-007.jpg',
  'WL-008.jpg',
  'WL-009.jpg',
  'WL-010.jpg',
];

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex').toUpperCase();
}

if (existsSync(manifestPath)) throw new Error(`Refusing to overwrite ${manifestPath}`);
mkdirSync(outputDirectory, { recursive: true });

const recovered = sourceFiles.map(file => {
  const sourcePath = join(sourceDirectory, file);
  const encoded = readFileSync(sourcePath, 'utf8').trim();
  if (!/^[A-Za-z0-9+/=\r\n]+$/.test(encoded)) throw new Error(`Unexpected encoding in ${file}`);
  const bytes = Buffer.from(encoded, 'base64');
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff || bytes.at(-2) !== 0xff || bytes.at(-1) !== 0xd9) {
    throw new Error(`Decoded data is not a complete JPEG: ${file}`);
  }

  const output = `${basename(file, '.jpg')}-decoded-v1.jpg`;
  const outputPath = join(outputDirectory, output);
  if (existsSync(outputPath)) throw new Error(`Refusing to overwrite ${outputPath}`);
  writeFileSync(outputPath, bytes, { flag: 'wx' });
  return {
    source: `assets/images/catalog/${file}`,
    sourceSha256: sha256(Buffer.from(encoded, 'utf8')),
    output: `assets/repaired/catalog-recovery-20261213/${output}`,
    outputSha256: sha256(bytes),
    bytes: bytes.length,
    signature: 'JPEG SOI/EOI validated',
    productMapping: 'None; source retained for later visual and model identity review.',
  };
});

writeFileSync(manifestPath, `${JSON.stringify({
  date: '2026-12-13',
  scope: 'Preview 19 derivatives of malformed catalog JPG files; source files outside Preview 19 are read-only and unchanged.',
  count: recovered.length,
  files: recovered,
}, null, 2)}\n`, { flag: 'wx' });

console.log(JSON.stringify({ count: recovered.length, manifest: 'preview-19/product-revision/catalog-jpeg-recovery-manifest-2026-12-13.json', files: recovered.map(({ source, output, bytes }) => ({ source, output, bytes })) }, null, 2));
