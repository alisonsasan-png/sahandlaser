import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const previewRoot = path.resolve(scriptDirectory, '..');
const [sourceArgument, outputArgument] = process.argv.slice(2);

if (!sourceArgument || !outputArgument) {
  throw new Error('Usage: node inline-svg-assets.mjs <source.svg> <preview-19-output.svg>');
}

const sourcePath = path.resolve(sourceArgument);
const outputPath = path.resolve(outputArgument);
if (!outputPath.startsWith(`${previewRoot}${path.sep}`)) {
  throw new Error('Output must stay inside preview-19.');
}

const mimeTypes = new Map([
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.png', 'image/png'],
  ['.webp', 'image/webp'],
  ['.gif', 'image/gif'],
  ['.svg', 'image/svg+xml']
]);

let inlineCount = 0;
const svg = fs.readFileSync(sourcePath, 'utf8').replace(/<image\b[^>]*>/g, imageTag =>
  imageTag.replace(/((?:xlink:)?href\s*=\s*)(["'])(.*?)\2/, (attribute, prefix, quote, href) => {
    if (/^(?:data:|#|https?:|\/\/)/i.test(href)) {
      throw new Error(`Non-local image reference cannot be made self-contained: ${href}`);
    }
    const encodedPath = href.split(/[?#]/, 1)[0];
    const assetPath = path.resolve(path.dirname(sourcePath), decodeURIComponent(encodedPath));
    if (!fs.existsSync(assetPath)) {
      throw new Error(`Referenced image is missing: ${assetPath}`);
    }
    const mimeType = mimeTypes.get(path.extname(assetPath).toLowerCase());
    if (!mimeType) {
      throw new Error(`Unsupported image type: ${assetPath}`);
    }
    inlineCount += 1;
    const data = fs.readFileSync(assetPath).toString('base64');
    return `${prefix}${quote}data:${mimeType};base64,${data}${quote}`;
  })
);

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, svg, 'utf8');
process.stdout.write(`Inlined ${inlineCount} image reference(s): ${path.relative(previewRoot, outputPath)} (${Buffer.byteLength(svg)} bytes)\n`);
