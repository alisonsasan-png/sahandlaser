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
const product = data.products.find(item => item.code === 'MK-FIBER-GENERIC');
if (!product) throw new Error('Product MK-FIBER-GENERIC was not found.');

const image = 'assets/product-main/MK-FIBER-GENERIC-main.jpg';
const originalImage = '../assets/images/catalog/MARK-PORTABLE-BLUE_0034.png';
const drawing = '../assets/images/catalog/MARK-TABLE-FIBER_0035.png';
await stat(path.join(repository, 'preview-19', image));
await stat(path.join(repository, 'assets', 'images', 'catalog', 'MARK-TABLE-FIBER_0035.png'));
if (product.image !== originalImage && product.image !== image) {
  throw new Error(`Unexpected current image for MK-FIBER-GENERIC: ${product.image}`);
}

product.image = image;
product.drawings = [...new Set([drawing, ...(product.drawings ?? [])])];
await writeFile(dataPath, `${dataPrefix}${JSON.stringify(data)};`, 'utf8');

for (const file of ['products.html', 'product.html']) {
  const filePath = path.join(repository, 'preview-19', file);
  const html = await readFile(filePath, 'utf8');
  if (!/data\.js\?v=[^"']+/.test(html)) throw new Error(`${file} lacks a data.js cache reference.`);
  await writeFile(filePath, html.replace(/data\.js\?v=[^"']+/g, 'data.js?v=19-marking-fiber-generic-1'), 'utf8');
}

console.log('Updated MK-FIBER-GENERIC with its clean main image and table dimension drawing.');
