// Repairs image files that were accidentally saved as base64 text (they begin
// with the characters "/9j/" — the base64 of the JPEG start-of-image marker
// 0xFF 0xD8 0xFF).  The real binary image is recovered by base64-decoding the
// file contents; the original text file is backed up first so nothing is lost.
//
// Idempotent: files that already hold binary image data are skipped.
// Run:  node tools/repair-b64-images.mjs
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const sharp = createRequire(resolve(root, 'tools/perf/package.json'))('sharp');
const BACKUP = join(here, 'research', 'backup-b64-images');
const SKIP_DIRS = new Set(['tools', 'node_modules', '.git',
  ...readdirSync(root).filter((d) => /^preview-\d+$/.test(d))]);

function walk(dir, acc = []) {
  for (const e of readdirSync(dir)) {
    const fp = join(dir, e);
    const st = statSync(fp);
    if (st.isDirectory()) { if (!SKIP_DIRS.has(e)) walk(fp, acc); }
    else if (/\.(jpe?g|png)$/i.test(e)) acc.push(fp);
  }
  return acc;
}

const isBinaryImage = (b) =>
  (b[0] === 0xff && b[1] === 0xd8) || (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47);

let repaired = 0, skipped = 0, failed = 0;
for (const fp of walk(root)) {
  const b = readFileSync(fp);
  if (isBinaryImage(b)) { skipped++; continue; }
  const text = b.toString('utf8').trim();
  if (!/^[A-Za-z0-9+/=\r\n]+$/.test(text.slice(0, 400)) || !/^\/9j\//.test(text)) { skipped++; continue; }

  let buf;
  try { buf = Buffer.from(text, 'base64'); } catch { failed++; console.warn('not base64:', fp); continue; }
  if (!isBinaryImage(buf)) { failed++; console.warn('decoded but not an image:', fp); continue; }
  try { await sharp(buf).metadata(); } catch { failed++; console.warn('decoded image does not decode:', fp); continue; }

  // back up the original text-encoded file, then write the real binary image
  const rel = relative(root, fp);
  const bak = join(BACKUP, rel);
  mkdirSync(dirname(bak), { recursive: true });
  if (!existsSync(bak)) writeFileSync(bak, b);
  writeFileSync(fp, buf);
  repaired++;
  console.log(`repaired ${rel.split(sep).join('/')}  (${b.length}B text -> ${buf.length}B binary)`);
}
console.log(`repair-b64-images: repaired ${repaired}, skipped ${skipped}, failed ${failed}, backups in tools/research/backup-b64-images/`);
