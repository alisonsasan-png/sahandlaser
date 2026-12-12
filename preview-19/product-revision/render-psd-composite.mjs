import fs from 'node:fs';
import zlib from 'node:zlib';

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) throw new Error('Usage: node render-psd-composite.mjs <input.psd> <output.png>');

const source = fs.readFileSync(inputPath);
if (source.toString('ascii', 0, 4) !== '8BPS' || source.readUInt16BE(4) !== 1) throw new Error('Unsupported PSD header.');
const channels = source.readUInt16BE(12);
const height = source.readUInt32BE(14);
const width = source.readUInt32BE(18);
const depth = source.readUInt16BE(22);
const colorMode = source.readUInt16BE(24);
if (depth !== 8 || ![3, 4].includes(colorMode) || channels < (colorMode === 3 ? 3 : 4)) throw new Error(`Only 8-bit RGB or CMYK PSD composites are supported (channels=${channels}, depth=${depth}, mode=${colorMode}).`);

let offset = 26;
for (let section = 0; section < 3; section += 1) {
  const sectionLength = source.readUInt32BE(offset);
  offset += 4 + sectionLength;
}
const compression = source.readUInt16BE(offset);
offset += 2;
const planes = Array.from({ length: channels }, () => Buffer.alloc(width * height));

if (compression === 0) {
  const expectedBytes = channels * width * height;
  if (source.length - offset < expectedBytes) throw new Error('Truncated raw composite.');
  for (let channel = 0; channel < channels; channel += 1) {
    for (let row = 0; row < height; row += 1) {
      const destinationOffset = row * width;
      const sourceOffset = offset + (channel * height + row) * width;
      source.copy(planes[channel], destinationOffset, sourceOffset, sourceOffset + width);
    }
  }
} else if (compression === 1) {
  const rowCount = channels * height;
  const rowLengths = new Array(rowCount);
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) rowLengths[rowIndex] = source.readUInt16BE(offset + rowIndex * 2);
  offset += rowCount * 2;
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
    const rowEnd = offset + rowLengths[rowIndex];
    const decoded = Buffer.alloc(width);
    let written = 0;
    while (offset < rowEnd && written < width) {
      const run = source.readInt8(offset++);
      if (run >= 0) {
        const count = run + 1;
        source.copy(decoded, written, offset, offset + count);
        offset += count;
        written += count;
      } else if (run > -128) {
        const count = 1 - run;
        decoded.fill(source[offset++], written, written + count);
        written += count;
      }
    }
    if (written !== width || offset !== rowEnd) throw new Error(`Invalid PackBits row ${rowIndex}: decoded ${written}/${width} bytes.`);
    const channel = Math.floor(rowIndex / height);
    const row = rowIndex % height;
    decoded.copy(planes[channel], row * width);
  }
} else {
  throw new Error(`Unsupported PSD composite compression: ${compression}.`);
}

const pngCrcTable = Array.from({ length: 256 }, (_, value) => {
  let crc = value;
  for (let bit = 0; bit < 8; bit += 1) crc = (crc & 1) ? (0xedb88320 ^ (crc >>> 1)) : (crc >>> 1);
  return crc >>> 0;
});
function pngChunk(type, data) {
  const typeBytes = Buffer.from(type, 'ascii');
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const crcInput = Buffer.concat([typeBytes, data]);
  let crc = 0xffffffff;
  for (const byte of crcInput) crc = pngCrcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  const crcBytes = Buffer.alloc(4);
  crcBytes.writeUInt32BE((crc ^ 0xffffffff) >>> 0);
  return Buffer.concat([length, typeBytes, data, crcBytes]);
}

const scanlines = Buffer.alloc(height * (1 + width * 3));
for (let row = 0; row < height; row += 1) {
  const outputRow = row * (1 + width * 3);
  scanlines[outputRow] = 0;
  for (let column = 0; column < width; column += 1) {
    const pixel = outputRow + 1 + column * 3;
    const sourcePixel = row * width + column;
    if (colorMode === 3) {
      scanlines[pixel] = planes[0][sourcePixel];
      scanlines[pixel + 1] = planes[1][sourcePixel];
      scanlines[pixel + 2] = planes[2][sourcePixel];
    } else {
      const black = planes[3][sourcePixel];
      scanlines[pixel] = Math.round(planes[0][sourcePixel] * black / 255);
      scanlines[pixel + 1] = Math.round(planes[1][sourcePixel] * black / 255);
      scanlines[pixel + 2] = Math.round(planes[2][sourcePixel] * black / 255);
    }
  }
}
const header = Buffer.alloc(13);
header.writeUInt32BE(width, 0);
header.writeUInt32BE(height, 4);
header[8] = 8;
header[9] = 2;
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  pngChunk('IHDR', header),
  pngChunk('IDAT', zlib.deflateSync(scanlines)),
  pngChunk('IEND', Buffer.alloc(0))
]);
fs.writeFileSync(outputPath, png);
process.stdout.write(`${width}x${height} ${colorMode === 3 ? 'RGB' : 'approximate CMYK-to-RGB'} preview -> ${outputPath}\n`);
