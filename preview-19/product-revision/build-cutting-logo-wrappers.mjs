import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '../..');
const previewDirectory = resolve(scriptDirectory, '..');
const outputDirectory = resolve(previewDirectory, 'assets/repaired/cutting-logo-refresh-20261213');
const logoPath = resolve(previewDirectory, 'assets/repaired/brand/sahand-laser-official-2026.jpg');
const products = {
  'CT-001': { source: 'CT-001.png', mask: [0, 0, 365, 145] },
  'CT-002': { source: 'CT-002.png', mask: [0, 0, 570, 245] },
  'CT-003': { source: 'CT-003.png', mask: [0, 0, 485, 165] },
  'CT-005': { source: 'CT-005.png', mask: [0, 0, 610, 280] },
  'CT-007': { source: 'CT-007.png', mask: [0, 0, 610, 250] },
  'CT-008': { source: 'CT-008.png', mask: [0, 0, 630, 275] },
  'CT-009': { source: 'CT-009.png', mask: [0, 0, 575, 270] },
  'CT-011': { source: 'CT-011.png', mask: [0, 0, 600, 270] },
};

function dimensions(bytes, path) {
  if (path.toLowerCase().endsWith('.png')) return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error(`Unsupported image: ${path}`);
  const frameMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) { offset += 1; continue; }
    while (bytes[offset] === 0xff) offset += 1;
    const marker = bytes[offset];
    if (frameMarkers.has(marker)) return { height: bytes.readUInt16BE(offset + 4), width: bytes.readUInt16BE(offset + 6) };
    if (marker === 0xd9 || marker === 0xda) break;
    offset += 1 + bytes.readUInt16BE(offset + 1);
  }
  throw new Error(`Could not read image dimensions: ${path}`);
}

function escapeXml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

mkdirSync(outputDirectory, { recursive: true });
const logoHref = relative(outputDirectory, logoPath).replaceAll('\\', '/');
for (const [code, item] of Object.entries(products)) {
  const sourcePath = resolve(repositoryRoot, item.source);
  const sourceBytes = readFileSync(sourcePath);
  const { width, height } = dimensions(sourceBytes, sourcePath);
  const sourceHref = relative(outputDirectory, sourcePath).replaceAll('\\', '/');
  const [x, y, maskWidth, maskHeight] = item.mask;
  const scale = Math.min(1250 / width, 1250 / height);
  const offsetX = (1250 - width * scale) / 2;
  const offsetY = (1250 - height * scale) / 2;
  const mask = [x, y, maskWidth, maskHeight].map(number => Number((number * scale).toFixed(3)));
  const outputPath = resolve(outputDirectory, `${code}-clean-v1.svg`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1250" height="1250" viewBox="0 0 1250 1250" role="img" aria-label="${code}"><rect width="1250" height="1250" fill="#fff"/><g transform="translate(${offsetX.toFixed(3)} ${offsetY.toFixed(3)}) scale(${scale.toFixed(6)})"><image href="${escapeXml(sourceHref)}" x="0" y="0" width="${width}" height="${height}"/><rect x="${mask[0]}" y="${mask[1]}" width="${mask[2]}" height="${mask[3]}" fill="#fff"/></g><image href="${escapeXml(logoHref)}" x="30" y="26" width="205" height="61" preserveAspectRatio="xMidYMid meet"/></svg>`;
  writeFileSync(outputPath, svg, 'utf8');
  console.log(JSON.stringify({ code, source: item.source, sourceSha256: createHash('sha256').update(sourceBytes).digest('hex').toUpperCase(), sourceSize: `${width}x${height}`, output: relative(previewDirectory, outputPath).replaceAll('\\', '/'), outputSha256: createHash('sha256').update(svg).digest('hex').toUpperCase() }));
}
