import { copyFile, readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const options = Object.fromEntries(process.argv.slice(2).reduce((args, value, index, all) => {
  if (value.startsWith('--')) args.push([value.slice(2), all[index + 1]]);
  return args;
}, []));
const { code, image, 'dry-run': dryRun } = options;
if (!code || !image || !/^[A-Z]{2}-\d{3}$/.test(code)) {
  console.error('Usage: node tools/replace-preview19-image.mjs --code ML-002 --image <path> [--dry-run true]');
  process.exit(2);
}

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = path.join(repo, 'preview-19', 'data.js');
const imagePath = path.resolve(image);
const extension = path.extname(imagePath).toLowerCase();
const assetRelative = `assets/repaired/${code}${extension}`;
const assetPath = path.join(repo, 'preview-19', 'assets', 'repaired', `${code}${extension}`);
const pages = ['products.html', 'product.html'].map(name => path.join(repo, 'preview-19', name));
const prefix = 'window.SAHAND_DATA=';
const source = await readFile(dataPath, 'utf8');
if (!source.startsWith(prefix) || !source.trimEnd().endsWith(';')) throw new Error('Unexpected data.js format; no files changed.');
const data = JSON.parse(source.slice(prefix.length).trimEnd().slice(0, -1));
const matches = data.products.filter(product => product.code === code);
if (matches.length !== 1) throw new Error(`Expected one product with code ${code}; found ${matches.length}.`);
const pageContents = await Promise.all(pages.map(page => readFile(page, 'utf8')));
if (pageContents.some(html => !/data\.js\?v=[^"']+/.test(html))) throw new Error('A product page is missing its data.js cache reference.');

if (dryRun === 'true') {
  console.log(`Would copy ${imagePath} to ${assetPath}`);
  console.log(`Would update ${code} and refresh the data cache on both product pages.`);
} else {
  await mkdir(path.dirname(assetPath), { recursive: true });
  await copyFile(imagePath, assetPath);
  matches[0].image = assetRelative;
  await writeFile(dataPath, `${prefix}${JSON.stringify(data)};`, 'utf8');
  const cacheVersion = `19-${Date.now()}`;
  await Promise.all(pages.map((page, index) => writeFile(page, pageContents[index].replace(/data\.js\?v=[^"']+/g, `data.js?v=${cacheVersion}`), 'utf8')));
  console.log(`Updated ${code} image and data cache (${cacheVersion}).`);
  console.log('Inspect the local Preview 19, then review with git diff.');
}
