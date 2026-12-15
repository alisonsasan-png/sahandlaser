import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { inflateSync } from 'node:zlib';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '../..');
const previewDirectory = join(repositoryRoot, 'preview-19');
const productDataSource = readFileSync(join(previewDirectory, 'data.js'), 'utf8');
const applicationSource = readFileSync(join(previewDirectory, 'app.js'), 'utf8');
const dataContext = { window: {} };

runInNewContext(productDataSource, dataContext);

const products = dataContext.window.SAHAND_DATA?.products;
if (!Array.isArray(products)) throw new Error('Could not read products from preview-19/data.js');

const overrideBlock = applicationSource.match(/const imageOverrides\s*=\s*\{([\s\S]*?)\n\s*\};/);
if (!overrideBlock) throw new Error('Could not find imageOverrides in preview-19/app.js');

const cardImageOverrideBlock = applicationSource.match(/const productCardImageOverrides\s*=\s*\{([\s\S]*?)\n\s*\};/);
if (!cardImageOverrideBlock) throw new Error('Could not find productCardImageOverrides in preview-19/app.js');

const drawingOverrideBlock = applicationSource.match(/const drawingOverrides\s*=\s*\{([\s\S]*?)\n\s*\};/);
if (!drawingOverrideBlock) throw new Error('Could not find drawingOverrides in preview-19/app.js');

const categoryOverrideBlock = applicationSource.match(/const categoryOverrides\s*=\s*\{([\s\S]*?)\n\s*\};/);
if (!categoryOverrideBlock) throw new Error('Could not find categoryOverrides in preview-19/app.js');

const specOverrideBlock = applicationSource.match(/const specOverrides\s*=\s*\{([\s\S]*?)\n\s*\};/);
if (!specOverrideBlock) throw new Error('Could not find specOverrides in preview-19/app.js');

const imageOverrides = Object.fromEntries(
  Array.from(overrideBlock[1].matchAll(/['"]([^'"]+)['"]\s*:\s*['"]([^'"]+)['"]/g),
    ([, code, assetPath]) => [code, assetPath]),
);

const productCardImageOverrides = Object.fromEntries(
  Array.from(cardImageOverrideBlock[1].matchAll(/['"]([^'"]+)['"]\s*:\s*['"]([^'"]+)['"]/g),
    ([, code, assetPath]) => [code, assetPath]),
);

const drawingOverrides = Object.fromEntries(
  Array.from(drawingOverrideBlock[1].matchAll(/['"]([^'"]+)['"]\s*:\s*\[([\s\S]*?)\]/g),
    ([, code, paths]) => [code, Array.from(paths.matchAll(/['"]([^'"]+)['"]/g), ([, assetPath]) => assetPath)]),
);

const categoryOverrides = Object.fromEntries(
  Array.from(categoryOverrideBlock[1].matchAll(/['"]([^'"]+)['"]\s*:\s*['"]([^'"]+)['"]/g),
    ([, code, category]) => [code, category]),
);

function parseSpecOverrides(block) {
  const overrides = {};
  const keyPattern = /'([^']+)'\s*:\s*\[/g;
  let match = keyPattern.exec(block);
  while (match !== null) {
    const code = match[1];
    const start = block.indexOf('[', match.index);
    let depth = 0;
    let end = start;
    for (; end < block.length; end += 1) {
      if (block[end] === '[') depth += 1;
      else if (block[end] === ']') {
        depth -= 1;
        if (depth === 0) break;
      }
    }
    const body = block.slice(start, end + 1);
    overrides[code] = Array.from(
      body.matchAll(/\[\s*'([^']*)'\s*,\s*'([^']*)'\s*\]/g),
      ([, label, value]) => [label, value],
    );
    keyPattern.lastIndex = end + 1;
    match = keyPattern.exec(block);
  }
  return overrides;
}

const specOverrides = parseSpecOverrides(specOverrideBlock[1]);

function assetPathFromUrl(assetUrl, baseDirectory = previewDirectory) {
  const pathname = decodeURIComponent(assetUrl.split(/[?#]/, 1)[0]);
  return isAbsolute(pathname)
    ? resolve(repositoryRoot, `.${pathname}`)
    : resolve(baseDirectory, pathname);
}

function fileIssue(assetPath) {
  if (!existsSync(assetPath)) return 'missing';
  const bytes = readFileSync(assetPath);
  if (bytes.length === 0) return 'empty';

  const extension = assetPath.split('.').pop().toLowerCase();
  if (extension === 'png') {
    if (bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') return 'invalid-png-signature';
    let offset = 8;
    let sawHeader = false;
    let sawEnd = false;
    const imageData = [];
    while (offset + 12 <= bytes.length) {
      const chunkLength = bytes.readUInt32BE(offset);
      const chunkType = bytes.toString('ascii', offset + 4, offset + 8);
      const chunkEnd = offset + 12 + chunkLength;
      if (chunkEnd > bytes.length) return 'truncated-png-chunk';
      if (chunkType === 'IHDR') sawHeader = true;
      if (chunkType === 'IDAT') imageData.push(bytes.subarray(offset + 8, offset + 8 + chunkLength));
      offset = chunkEnd;
      if (chunkType === 'IEND') {
        sawEnd = true;
        break;
      }
    }
    if (!sawHeader || !sawEnd || imageData.length === 0) return 'incomplete-png';
    try {
      inflateSync(Buffer.concat(imageData), { maxOutputLength: 268435456 });
    } catch {
      return 'invalid-png-image-data';
    }
  }
  if (['jpg', 'jpeg'].includes(extension) && !(bytes[0] === 0xff && bytes[1] === 0xd8)) {
    const encoded = bytes.toString('ascii').trim();
    if (/^[A-Za-z0-9+/\s]*={0,2}$/.test(encoded)) {
      const decoded = Buffer.from(encoded.replace(/\s/g, ''), 'base64');
      if (decoded[0] === 0xff && decoded[1] === 0xd8 && decoded.at(-2) === 0xff && decoded.at(-1) === 0xd9) {
        return 'base64-encoded-jpeg-with-wrong-extension';
      }
    }
    return 'invalid-jpeg';
  }
  if (extension === 'webp' && bytes.toString('ascii', 8, 12) !== 'WEBP') return 'invalid-webp';
  if (extension === 'svg' && !/<svg\b/i.test(bytes.toString('utf8', 0, Math.min(bytes.length, 4096)))) return 'invalid-svg';
  return null;
}

const codes = products.map(product => product.code);
const duplicateCodes = codes.filter((code, index) => codes.indexOf(code) !== index);
const imageIssues = [];
const cardImageIssues = [];
const drawingIssues = [];
const nestedSvgIssues = [];
const nestedCardSvgIssues = [];
const hashesByProduct = new Map();
const categoryCounts = {};
const missingSpecs = [];
const referencesByAssetPath = new Map();

function recordReference(assetPath, code, role) {
  const normalizedPath = resolve(assetPath);
  const references = referencesByAssetPath.get(normalizedPath) ?? [];
  references.push({ code, role });
  referencesByAssetPath.set(normalizedPath, references);
}

for (const product of products) {
  const effectiveCategory = categoryOverrides[product.code] ?? product.cat;
  categoryCounts[effectiveCategory] = (categoryCounts[effectiveCategory] ?? 0) + 1;
  const effectiveSpecs = specOverrides[product.code] ?? product.specs;
  if (!Array.isArray(effectiveSpecs) || effectiveSpecs.length === 0) missingSpecs.push(product.code);

  const imageUrl = imageOverrides[product.code] ?? product.image;
  if (!imageUrl) {
    imageIssues.push({ code: product.code, path: imageUrl ?? null, issue: 'empty-reference' });
  } else {
    const imagePath = assetPathFromUrl(imageUrl);
    recordReference(imagePath, product.code, 'image');
    const issue = fileIssue(imagePath);
    if (issue) {
      imageIssues.push({ code: product.code, path: imageUrl, issue });
    } else {
      const hash = createHash('sha256').update(readFileSync(imagePath)).digest('hex');
      (hashesByProduct.get(hash) ?? hashesByProduct.set(hash, []).get(hash)).push(product.code);
      if (imagePath.toLowerCase().endsWith('.svg')) {
        const svgSource = readFileSync(imagePath, 'utf8');
        for (const [, href] of svgSource.matchAll(/<image\b[^>]*\bhref=["']([^"']+)["']/gi)) {
          if (/^(data:|https?:)/i.test(href)) continue;
          const nestedPath = assetPathFromUrl(href, dirname(imagePath));
          recordReference(nestedPath, product.code, 'nested-svg-image');
          const nestedIssue = fileIssue(nestedPath);
          if (nestedIssue) nestedSvgIssues.push({ code: product.code, href, issue: nestedIssue });
        }
      }
    }
  }

  const cardImageUrl = productCardImageOverrides[product.code];
  if (cardImageUrl) {
    const cardImagePath = assetPathFromUrl(cardImageUrl);
    recordReference(cardImagePath, product.code, 'card-image');
    const cardIssue = fileIssue(cardImagePath);
    if (cardIssue) {
      cardImageIssues.push({ code: product.code, path: cardImageUrl, issue: cardIssue });
    } else if (cardImagePath.toLowerCase().endsWith('.svg')) {
      const svgSource = readFileSync(cardImagePath, 'utf8');
      for (const [, href] of svgSource.matchAll(/<image\b[^>]*\bhref=["']([^"']+)["']/gi)) {
        if (/^(data:|https?:)/i.test(href)) continue;
        const nestedPath = assetPathFromUrl(href, dirname(cardImagePath));
        recordReference(nestedPath, product.code, 'nested-card-svg-image');
        const nestedIssue = fileIssue(nestedPath);
        if (nestedIssue) nestedCardSvgIssues.push({ code: product.code, href, issue: nestedIssue });
      }
    }
  }

  for (const drawingUrl of drawingOverrides[product.code] ?? product.drawings ?? []) {
    const drawingPath = assetPathFromUrl(drawingUrl);
    recordReference(drawingPath, product.code, 'drawing');
    const issue = fileIssue(drawingPath);
    if (issue) drawingIssues.push({ code: product.code, path: drawingUrl, issue });
  }
}

const duplicateEffectiveImages = Array.from(hashesByProduct.values()).filter(group => group.length > 1);
const catalogDirectory = join(repositoryRoot, 'assets/images/catalog');
const invalidCatalogImages = readdirSync(catalogDirectory, { withFileTypes: true })
  .filter(entry => entry.isFile() && /\.(jpe?g|png|webp|gif|svg)$/i.test(entry.name))
  .map(entry => {
    const assetPath = join(catalogDirectory, entry.name);
    return {
      file: entry.name,
      issue: fileIssue(assetPath),
      effectiveReferences: referencesByAssetPath.get(resolve(assetPath)) ?? [],
    };
  })

const publicAssetResults = [];
if (process.argv.includes('--public')) {
  const publicBase = 'https://alisonsasan-png.github.io/sahandlaser/';
  const publicUrls = Array.from(new Set(Array.from(referencesByAssetPath.keys(), assetPath => {
    const relativePath = relative(repositoryRoot, assetPath).split(sep).join('/');
    const encodedPath = relativePath.split('/').map(encodeURIComponent).join('/');
    return new URL(encodedPath, publicBase).href;
  })));
  if (process.platform === 'win32') {
    const powershellScript = `
$urls = [Console]::In.ReadToEnd().Split([Environment]::NewLine, [StringSplitOptions]::RemoveEmptyEntries)
$results = foreach ($url in $urls) {
  try {
    $response = Invoke-WebRequest -Uri $url -Method Head -UseBasicParsing -TimeoutSec 15 -ErrorAction Stop
    [pscustomobject]@{ url = $url; status = [int]$response.StatusCode }
  } catch {
    $status = $null
    try { $status = [int]$_.Exception.Response.StatusCode } catch {}
    if ($null -eq $status) {
      [pscustomobject]@{ url = $url; error = $_.Exception.Message }
    } else {
      [pscustomobject]@{ url = $url; status = $status; error = $_.Exception.Message }
    }
  }
}
[pscustomobject]@{ results = @($results) } | ConvertTo-Json -Depth 4 -Compress
`;
    const response = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', powershellScript], {
      input: publicUrls.join('\n'),
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024,
      windowsHide: true,
    });
    if (response.error) throw response.error;
    if (response.status !== 0) throw new Error(response.stderr || `PowerShell public asset check exited ${response.status}`);
    publicAssetResults.push(...JSON.parse(response.stdout).results);
  } else {
    let nextUrlIndex = 0;
    const workerCount = Math.min(2, publicUrls.length);
    const workers = Array.from({ length: workerCount }, async () => {
      while (nextUrlIndex < publicUrls.length) {
        const url = publicUrls[nextUrlIndex++];
        let result;
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(10000) });
            result = { url, status: response.status };
            if (response.status >= 500 && attempt < 2) {
              await new Promise(resolvePromise => setTimeout(resolvePromise, 500));
              continue;
            }
            break;
          } catch (error) {
            result = { url, error: error.message };
            if (attempt < 2) await new Promise(resolvePromise => setTimeout(resolvePromise, 500));
          }
        }
        publicAssetResults.push(result);
      }
    });
    await Promise.all(workers);
  }
}

const report = {
  productCount: products.length,
  duplicateCodes,
  categoryCounts,
  productImagesWithIssues: imageIssues,
  productCardImagesWithIssues: cardImageIssues,
  drawingsWithIssues: drawingIssues,
  nestedSvgAssetsWithIssues: nestedSvgIssues,
  nestedCardSvgAssetsWithIssues: nestedCardSvgIssues,
  duplicateEffectiveImages,
  invalidCatalogImages: invalidCatalogImages.filter(entry => entry.issue),
  productsMissingStructuredSpecs: missingSpecs,
  imageOverrideCount: Object.keys(imageOverrides).length,
  productCardImageOverrideCount: Object.keys(productCardImageOverrides).length,
  publicAssetUrlsChecked: process.argv.includes('--public') ? publicAssetResults.length : null,
  publicAssetHttpFailures: publicAssetResults.filter(result => typeof result.status === 'number' && result.status !== 200),
  publicAssetRequestErrors: publicAssetResults.filter(result => result.error),
};

console.log(JSON.stringify(report, null, 2));
if (duplicateCodes.length || imageIssues.length || cardImageIssues.length || drawingIssues.length || nestedSvgIssues.length || nestedCardSvgIssues.length || publicAssetResults.some(result => result.status !== 200)) process.exitCode = 1;
