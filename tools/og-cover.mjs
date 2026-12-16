// Generates a 1200x630 Open Graph cover for the production site.
// Run:  node tools/og-cover.mjs   (requires sharp from tools/perf)
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const require = createRequire(resolve(root, 'tools/perf/package.json'));
const sharp = require('sharp');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b1220"/><stop offset="0.55" stop-color="#111c33"/><stop offset="1" stop-color="#0a1730"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.35" r="0.75">
      <stop offset="0" stop-color="#22d3ee" stop-opacity="0.45"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#2563eb"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g stroke="#38bdf8" stroke-opacity="0.16" stroke-width="1">
    ${Array.from({ length: 14 }, (_, i) => `<line x1="0" y1="${45 * (i + 1)}" x2="1200" y2="${45 * (i + 1)}"/>`).join('')}
    ${Array.from({ length: 24 }, (_, i) => `<line x1="${50 * (i + 1)}" y1="0" x2="${50 * (i + 1)}" y2="630"/>`).join('')}
  </g>
  <g transform="translate(120 150)" stroke="#22d3ee" stroke-width="9" stroke-linecap="round">
    <path d="M70 0v60M70 260v-60M0 130h60M140 130h-60"/>
  </g>
  <circle cx="190" cy="280" r="22" fill="#2563eb" stroke="#67e8f9" stroke-width="5"/>
  <line x1="190" y1="302" x2="640" y2="560" stroke="url(#beam)" stroke-width="4" opacity="0.9"/>
  <line x1="640" y1="560" x2="1080" y2="360" stroke="url(#beam)" stroke-width="4" opacity="0.55"/>
  <rect x="1020" y="470" width="150" height="150" rx="12" fill="#1e293b" stroke="#334155"/>
  <text x="300" y="270" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="86" font-weight="700" letter-spacing="2">SAHAND</text>
  <text x="300" y="360" fill="#67e8f9" font-family="Segoe UI, Arial, sans-serif" font-size="86" font-weight="700" letter-spacing="6">LASER</text>
  <text x="304" y="420" fill="#94a3b8" font-family="Segoe UI, Arial, sans-serif" font-size="28" letter-spacing="3">FIBER LASER SOLUTIONS</text>
  <rect x="300" y="452" width="520" height="4" rx="2" fill="url(#beam)"/>
</svg>`;

const outDir = resolve(root, 'assets/images/og');
mkdirSync(outDir, { recursive: true });
const out = resolve(outDir, 'default-cover.png');
const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
writeFileSync(out, png);
console.log('Wrote', out, png.length, 'bytes');
