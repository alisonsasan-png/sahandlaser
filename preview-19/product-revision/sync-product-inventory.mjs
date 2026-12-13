import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const previewDirectory = resolve(scriptDirectory, '..');
const inventoryPath = join(scriptDirectory, 'product-inventory.json');
const sourceData = { window: {} };

runInNewContext(readFileSync(join(previewDirectory, 'data.js'), 'utf8'), sourceData);

const products = sourceData.window.SAHAND_DATA?.products;
if (!Array.isArray(products)) throw new Error('Could not read products from preview-19/data.js');

const applicationSource = readFileSync(join(previewDirectory, 'app.js'), 'utf8');

function readObject(name) {
  const declaration = `const ${name} = `;
  const start = applicationSource.indexOf(declaration) + declaration.length;
  const end = applicationSource.indexOf('\n  };', start) + '\n  }'.length;
  if (start < declaration.length || end < start) throw new Error(`Could not find ${name} in preview-19/app.js`);
  return runInNewContext(`(${applicationSource.slice(start, end)})`);
}

const imageOverrides = readObject('imageOverrides');
const drawingOverrides = readObject('drawingOverrides');
const categoryOverrides = readObject('categoryOverrides');
const metadataOverrides = readObject('metadataOverrides');
const specOverrides = readObject('specOverrides');
const productTemplate = readFileSync(join(previewDirectory, 'product.html'), 'utf8');
const cacheVersion = productTemplate.match(/app\.js\?v=([^"'&\s>]+)/)?.[1];
if (!cacheVersion) throw new Error('Could not find Preview 19 image cache version');

const categoryBlock = applicationSource.match(/const cats\s*=\s*\[([\s\S]*?)\n\s*\];/);
if (!categoryBlock) throw new Error('Could not find product categories in preview-19/app.js');
const categoryLabels = Object.fromEntries(
  Array.from(categoryBlock[1].matchAll(/\[['"]([^'"]+)['"],\s*['"]([^'"]+)['"]/g),
    ([, key, label]) => [key, label]),
);

const inventory = JSON.parse(readFileSync(inventoryPath, 'utf8'));
const inventoryByCode = new Map(inventory.products.map(product => [product.code, product]));
if (inventoryByCode.size !== inventory.products.length) throw new Error('Inventory has duplicate product codes');
if (inventoryByCode.size !== products.length || products.some(product => !inventoryByCode.has(product.code))) {
  throw new Error('Inventory product codes do not match preview-19/data.js');
}

inventory.categories = Object.fromEntries(Object.entries(categoryLabels).map(([key, label]) => [key, label]));
inventory.products = products.map(product => {
  const item = inventoryByCode.get(product.code);
  const metadata = metadataOverrides[product.code] ?? {};
  const specs = specOverrides[product.code] ?? metadata.specs ?? product.specs ?? [];
  const category = categoryOverrides[product.code] ?? product.cat;
  item.name = metadata.name ?? product.name;
  item.category = category;
  item.categoryFa = categoryLabels[category] ?? category;
  item.dataImage = product.image;
  item.dataDrawings = product.drawings ?? [];
  item.effectiveDrawings = drawingOverrides[product.code] ?? product.drawings ?? [];
  item.specCount = Array.isArray(specs) ? specs.length : 0;
  item.hasDescription = Boolean(product.detailDescription);
  item.hasApplications = Array.isArray(product.applications) && product.applications.length > 0;
  item.effectiveImage = imageOverrides[product.code] ?? product.image;
  return item;
});
inventory.generatedAt = new Date().toISOString();
inventory.effectiveImageCacheVersion = cacheVersion;

writeFileSync(inventoryPath, `${JSON.stringify(inventory, null, 2)}\n`, 'utf8');
console.log(JSON.stringify({ productCount: products.length, categoryCounts: inventory.products.reduce((counts, product) => ({ ...counts, [product.category]: (counts[product.category] ?? 0) + 1 }), {}), cacheVersion }, null, 2));
