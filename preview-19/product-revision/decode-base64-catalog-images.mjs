import fs from 'node:fs';
import path from 'node:path';

const [outputDirectory, ...inputPaths] = process.argv.slice(2);
if (!outputDirectory || inputPaths.length === 0) throw new Error('Usage: node decode-base64-catalog-images.mjs <output-directory> <input.jpg> [...]');
fs.mkdirSync(outputDirectory, { recursive: true });

for (const inputPath of inputPaths) {
  const encodedText = fs.readFileSync(inputPath, 'utf8').trim();
  const payload = encodedText.startsWith('data:') ? encodedText.slice(encodedText.indexOf(',') + 1) : encodedText;
  if (!/^[A-Za-z0-9+/\s]*={0,2}$/.test(payload)) throw new Error(`Not plain Base64 image data: ${inputPath}`);
  const imageBytes = Buffer.from(payload.replace(/\s/g, ''), 'base64');
  if (imageBytes.length < 4 || imageBytes[0] !== 0xff || imageBytes[1] !== 0xd8 || imageBytes.at(-2) !== 0xff || imageBytes.at(-1) !== 0xd9) {
    throw new Error(`Decoded payload is not a complete JPEG: ${inputPath}`);
  }
  const outputName = `${path.basename(inputPath, path.extname(inputPath))}-decoded-candidate.jpg`;
  const outputPath = path.join(outputDirectory, outputName);
  fs.writeFileSync(outputPath, imageBytes, { flag: 'wx' });
  process.stdout.write(`${inputPath} -> ${outputPath} (${imageBytes.length} bytes)\n`);
}
