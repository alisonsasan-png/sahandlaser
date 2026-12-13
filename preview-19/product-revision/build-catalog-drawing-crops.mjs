import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const previewRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repositoryRoot = path.resolve(previewRoot, '..');
const outputDirectory = path.join(previewRoot, 'assets', 'repaired', 'welding-dimensions');
const jobs = [
  { code: 'WL-001', source: 'WL-001_0055.jpg', output: 'WL-001-catalog-crop-v1.svg' },
  { code: 'WL-003', source: 'WL-003_0058.jpg', output: 'WL-003-catalog-crop-v1.svg' },
];

for (const job of jobs) {
  const sourcePath = path.join(repositoryRoot, 'assets', 'images', 'catalog', job.source);
  const source = fs.readFileSync(sourcePath);
  if (source[0] !== 0xff || source[1] !== 0xd8 || source[2] !== 0xff) {
    throw new Error(`Source is not a JPEG: ${job.source}`);
  }
  const encoded = source.toString('base64');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="489" viewBox="0 535 1536 489" role="img" aria-labelledby="title description"><title id="title">نقشه ابعادی دستگاه جوش لیزر ${job.code}</title><desc id="description">برش دقیق نقشهٔ سه‌نما از تصویر کاتالوگ هم‌کد؛ تصویر منبع و اعداد آن تغییر نکرده‌اند.</desc><image href="data:image/jpeg;base64,${encoded}" x="0" y="0" width="1536" height="1024" preserveAspectRatio="none"/></svg>`;
  fs.writeFileSync(path.join(outputDirectory, job.output), svg, 'utf8');
  process.stdout.write(`${job.code}: embedded ${source.length} source bytes into ${job.output}\n`);
}
