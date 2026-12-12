import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const previewRoot = path.join(projectRoot, 'preview-20');
const preview19Root = path.join(projectRoot, 'preview-19');
const routeFiles = [
  'index.html', 'products.html', 'product.html', 'services.html', 'service.html',
  'applications.html', 'chooser.html', 'about.html', 'contact.html', 'basket.html',
  'compare.html', 'articles.html', 'article.html', 'gallery.html', 'brands.html',
  'downloads.html', 'showroom.html', '404.html'
];

const errors = [];
function resolveLocalAsset(reference) {
  const decoded = decodeURIComponent(reference.split(/[?#]/, 1)[0]);
  if (decoded.startsWith('assets/')) return path.resolve(preview19Root, decoded);
  if (decoded.startsWith('../')) return path.resolve(previewRoot, decoded);
  return path.resolve(preview19Root, decoded);
}

for (const dependency of [
  'assets/bale.ico',
  'assets/vazirmatn.woff2',
  'assets/repaired/brand/sahand-laser-official-2026.jpg',
  'assets/repaired/ML-001-catalog-logo-small-v2.png'
]) {
  if (!fs.existsSync(resolveLocalAsset(dependency))) errors.push(`Missing shared Preview 19 asset: ${dependency}`);
}

for (const route of routeFiles) {
  const filePath = path.join(previewRoot, route);
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing route shell: ${route}`);
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  if (!html.includes('dir="rtl"')) errors.push(`${route}: missing RTL direction`);
  if (!html.includes('noindex,follow')) errors.push(`${route}: preview must stay noindex`);
  if (route !== '404.html' && !html.includes('app.js?v=20.0.1')) errors.push(`${route}: app script missing`);
  if (route !== '404.html' && !html.includes('styles.css?v=20.0.1')) errors.push(`${route}: stylesheet missing`);
}

const dataContext = { window: {} };
vm.createContext(dataContext);
vm.runInContext(fs.readFileSync(path.join(preview19Root, 'data.js'), 'utf8'), dataContext);
const sourceData = dataContext.window.SAHAND_DATA;
const inventory = JSON.parse(fs.readFileSync(path.join(preview19Root, 'product-revision', 'product-inventory.json'), 'utf8').replace(/^\uFEFF/, ''));
if (sourceData.products.length !== 97) errors.push(`Expected the current 97-product catalog, found ${sourceData.products.length}`);
const inventoryByCode = new Map(inventory.products.map(row => [row.code, row]));
const missingProductAssets = [];
const missingAttachments = [];
for (const product of sourceData.products) {
  const row = inventoryByCode.get(product.code);
  const rawImage = row?.effectiveImage || row?.dataImage || product.image;
  if (rawImage && !/^https?:/i.test(rawImage) && !rawImage.startsWith('data:') && !fs.existsSync(resolveLocalAsset(rawImage))) {
    missingProductAssets.push(`${product.code}: ${rawImage}`);
  }
  const drawings = row?.effectiveDrawings || row?.dataDrawings || product.drawings || [];
  for (const drawing of drawings) {
    if (/^https?:/i.test(drawing) || drawing.startsWith('data:')) continue;
    if (!fs.existsSync(resolveLocalAsset(drawing))) missingAttachments.push(`${product.code}: ${drawing}`);
  }
}
if (missingProductAssets.length) errors.push(`Missing effective product images: ${missingProductAssets.join(', ')}`);
if (missingAttachments.length) errors.push(`Missing effective product attachments: ${missingAttachments.join(', ')}`);

const appText = fs.readFileSync(path.join(previewRoot, 'app.js'), 'utf8');
const cssText = fs.readFileSync(path.join(previewRoot, 'styles.css'), 'utf8');
for (const required of ['updateCatalog', 'addToBasket', 'toggleCompare', 'prepareMessage', 'contactPage', 'productPage']) {
  if (!appText.includes(required)) errors.push(`Missing key site behavior: ${required}`);
}
for (const required of ['@media(max-width:850px)', '@media(max-width:600px)', 'prefers-reduced-motion', 'object-fit:contain']) {
  if (!cssText.includes(required)) errors.push(`Missing responsive/accessibility rule: ${required}`);
}

if (errors.length) {
  console.error(errors.map(error => `FAIL ${error}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`PASS ${routeFiles.length} route shells, ${sourceData.products.length} catalog entries, all local main images and drawings, shared assets, catalog interactions and responsive/accessibility rules.`);
}
