import { readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repository = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = path.join(repository, 'preview-19', 'data.js');
const dataPrefix = 'window.SAHAND_DATA=';
const dataSource = await readFile(dataPath, 'utf8');
if (!dataSource.startsWith(dataPrefix) || !dataSource.trimEnd().endsWith(';')) {
  throw new Error('Unexpected data.js format; no files changed.');
}

const data = JSON.parse(dataSource.slice(dataPrefix.length).trimEnd().slice(0, -1));
const products = [
  { code: 'WL-004', oldImage: '../assets/images/catalog/WL-004_0060.jpg', newImage: 'assets/product-main/WL-004-main.jpg' },
  { code: 'WL-005', oldImage: '../assets/images/catalog/WL-005_0062.jpg', newImage: 'assets/product-main/WL-005-main.jpg' },
  { code: 'WL-002', oldImage: '../assets/images/catalog/WL-002_0057.jpg', newImage: 'assets/product-main/WL-002-main.jpg' },
];

for (const spec of products) {
  const matches = data.products.filter(product => product.code === spec.code);
  if (matches.length !== 1) throw new Error(`Expected one product ${spec.code}; found ${matches.length}.`);
  await stat(path.join(repository, 'preview-19', spec.newImage));
  const product = matches[0];
  if (product.image !== spec.oldImage && product.image !== spec.newImage) {
    throw new Error(`${spec.code} image changed unexpectedly: ${product.image}`);
  }
  product.drawings ??= [];
  if (!product.drawings.includes(spec.oldImage)) product.drawings.unshift(spec.oldImage);
  product.image = spec.newImage;
}

const pages = ['products.html', 'product.html'].map(file => path.join(repository, 'preview-19', file));
const htmlPages = await Promise.all(pages.map(file => readFile(file, 'utf8')));
for (const html of htmlPages) {
  if (!/data\.js\?v=[^"']+/.test(html)) throw new Error('A Preview 19 page is missing its data cache reference.');
}

await writeFile(dataPath, `${dataPrefix}${JSON.stringify(data)};`, 'utf8');
const cacheVersion = '19-welding-main-1';
await Promise.all(pages.map((file, index) => writeFile(
  file,
  htmlPages[index].replace(/data\.js\?v=[^"']+/g, `data.js?v=${cacheVersion}`),
  'utf8',
)));
console.log(`Set new main images and preserved the old dimensions for ${products.map(product => product.code).join(', ')}.`);
