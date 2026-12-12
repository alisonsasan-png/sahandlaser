import fs from 'node:fs';
import crypto from 'node:crypto';

const path = 'preview-19/assets/repaired/ML-005-dimensions-embedded-v2.svg';
const imagePath = 'preview-19/assets/repaired/ML-005-catalog-logo-small-v2.png';
const svg = fs.readFileSync(path, 'utf8');
const labels = [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(match => match[1]);
const decode = points => String.fromCodePoint(...points);
const required = [
  decode([0x0637,0x0648,0x0644,0x003a,0x0020,0x06f6,0x06f0,0x0020,0x0633,0x0627,0x0646,0x062a,0x06cc,0x200c,0x0645,0x062a,0x0631]),
  decode([0x0639,0x0631,0x0636,0x003a,0x0020,0x06f5,0x06f0,0x0020,0x0633,0x0627,0x0646,0x062a,0x06cc,0x200c,0x0645,0x062a,0x0631]),
  decode([0x0627,0x0631,0x062a,0x0641,0x0627,0x0639,0x003a,0x0020,0x06f7,0x06f0,0x0020,0x0633,0x0627,0x0646,0x062a,0x06cc,0x200c,0x0645,0x062a,0x0631])
];
const viewLabels = [
  decode([0x0646,0x0645,0x0627,0x06cc,0x0020,0x0631,0x0648,0x0628,0x0647,0x200c,0x0631,0x0648]),
  decode([0x0646,0x0645,0x0627,0x06cc,0x0020,0x062c,0x0627,0x0646,0x0628,0x06cc]),
  decode([0x0646,0x0645,0x0627,0x06cc,0x0020,0x0628,0x0627,0x0644,0x0627])
];
const embedded = svg.match(/<image href="data:image\/png;base64,([^"]+)"/);
const embeddedHash = embedded ? crypto.createHash('sha256').update(Buffer.from(embedded[1], 'base64')).digest('hex').toUpperCase() : null;
const expectedHash = crypto.createHash('sha256').update(fs.readFileSync(imagePath)).digest('hex').toUpperCase();
const result = {
  path,
  sha256: crypto.createHash('sha256').update(svg).digest('hex').toUpperCase(),
  correctDimensions: required.every(label => labels.includes(label)),
  threeLabeledViews: viewLabels.every(label => labels.includes(label)),
  embeddedPhotoMatchesOfficialLogoPng: embeddedHash === expectedHash,
  embeddedPhotoSha256: embeddedHash,
  expectedPhotoSha256: expectedHash,
  svgHasClosingTag: svg.trimEnd().endsWith('</svg>')
};
process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
if (Object.values(result).includes(false)) process.exitCode = 1;
