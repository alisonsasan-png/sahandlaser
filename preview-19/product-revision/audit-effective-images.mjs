import fs from 'node:fs';
import vm from 'node:vm';

const dataText = fs.readFileSync(new URL('../data.js', import.meta.url), 'utf8');
const data = JSON.parse(dataText.slice(dataText.indexOf('=') + 1).trim().replace(/;\s*$/, ''));
const appText = fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8');
function readObjectOverrides(name) {
  const declaration = `const ${name} = `;
  const objectStart = appText.indexOf(declaration) + declaration.length;
  const objectEnd = appText.indexOf('\n  };', objectStart) + '\n  }'.length;
  if (objectStart < declaration.length || objectEnd < objectStart) {
    throw new Error(`Could not locate ${name} in app.js`);
  }
  return vm.runInNewContext(`(${appText.slice(objectStart, objectEnd)})`);
}
const overrides = readObjectOverrides('imageOverrides');
const categoryOverrides = readObjectOverrides('categoryOverrides');
const drawingOverrides = readObjectOverrides('drawingOverrides');
const metadataOverrides = readObjectOverrides('metadataOverrides');
for (const product of data.products) {
  if (categoryOverrides[product.code]) product.cat = categoryOverrides[product.code];
  if (drawingOverrides[product.code]) product.drawings = drawingOverrides[product.code];
  if (metadataOverrides[product.code]) Object.assign(product, metadataOverrides[product.code]);
}
const categories = process.argv.slice(2);
const selected = categories.length ? categories : [...new Set(data.products.map(product => product.cat))];

for (const category of selected) {
  const products = data.products.filter(product => product.cat === category);
  process.stdout.write(`\n${category} (${products.length})\n`);
  for (const product of products) {
    process.stdout.write(`${product.code} | ${product.name} | ${overrides[product.code] ?? product.image} | drawings:${product.drawings?.join(', ') ?? ''}\n`);
  }
}
