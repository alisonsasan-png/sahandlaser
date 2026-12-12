import fs from 'node:fs';
import crypto from 'node:crypto';

const manifestPath = 'preview-19/product-revision/CATEGORY-IMAGE-ROLLBACK.json';
const handoffPath = 'preview-19/AI-HANDOFF.md';
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const sha256 = filePath => crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex').toUpperCase();

const source = '../assets/images/catalog/CL-001_0001.jpg';
const candidates = [
  {
    path: 'assets/repaired/quarantine/CL-001-crop-review.png',
    sha256: sha256(`preview-19/${'assets/repaired/quarantine/CL-001-crop-review.png'}`),
    decision: 'REJECTED; crop is still a promotional/catalog panel with clipped company branding, dimensions and drawing captions; cabinet model identity is not established.'
  },
  {
    path: 'assets/repaired/quarantine/CL-001-generated-clean-review-20261207.png',
    sha256: sha256(`preview-19/${'assets/repaired/quarantine/CL-001-generated-clean-review-20261207.png'}`),
    decision: 'REJECTED; generated repaint changes grille pattern, handles, proportions and gun/hose arrangement, so it is not faithful enough to represent the real unit.'
  }
];

manifest['cl001CandidateRejectionReview2026-12-07'] = {
  code: 'CL-001',
  activeSource: source,
  activeSourceSha256: sha256('assets/images/catalog/CL-001_0001.jpg'),
  catalogRecord: '200 W portable laser cleaning machine',
  candidateReview: candidates,
  priorRejectedCandidate: {
    path: 'assets/repaired/quarantine/CL-001-generated-rejected-20261206.png',
    sha256: sha256('preview-19/assets/repaired/quarantine/CL-001-generated-rejected-20261206.png'),
    decision: 'Previously rejected; branding remnants and altered source details.'
  },
  action: 'No candidate activated and no mapping changed. Keep the active source unchanged until an exact model-matched clean source is found or a faithful retouch can be visually inspected.',
  rollback: 'No rollback required because the active mapping was not changed. Preserve all originals and rejected candidates.',
  qa: 'Direct visual comparison completed for crop-review and generated-clean-review on 2026-12-07. Public deployment not performed.'
};

manifest['cleaningSourceCrosscheck2026-12-07'].cl001CandidateDecision =
  'The 2026-12-07 direct review rejects both assets/repaired/quarantine/CL-001-crop-review.png and CL-001-generated-clean-review-20261207.png; exact paths and SHA-256 values are recorded under cl001CandidateRejectionReview2026-12-07. Active source/mapping remains unchanged.';
manifest['cleaningSourceCrosscheck2026-12-07'].cl002Cl004Decision =
  'CL-002 remains listed as 500 W while current assigned poster/photo identifies 300 W; CL-004 remains listed as 1500 W continuous while both assigned drawings identify 2000 W. The public lookup did not verify an exact Sahand model/source for either code. Do not use the mismatched sibling assets or generic internet images as replacements; no mapping changed.';

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

const handoff = fs.readFileSync(handoffPath, 'utf8');
const checkpoint = [
  '### CL-001 candidate disposition — ۷ دسامبر ۲۰۲۶',
  '- دو نامزد مستقیماً بررسی و رد شدند: `assets/repaired/quarantine/CL-001-crop-review.png` (هنوز پوستر/قاب تبلیغاتی با لوگوی بریده، متن ابعاد و نقشه است) و `assets/repaired/quarantine/CL-001-generated-clean-review-20261207.png` (تغییر در grille، دستگیره‌ها، تناسب بدنه و چیدمان gun/hose). SHA-256 هر دو و candidate قبلی در `product-revision/CATEGORY-IMAGE-ROLLBACK.json`، کلید `cl001CandidateRejectionReview2026-12-07` ثبت است.',
  '- فایل فعال `assets/images/catalog/CL-001_0001.jpg` و نگاشت داده دست‌نخورده‌اند؛ فایل اصلی یا کاندیدها حذف نشده‌اند. CL-001 هنوز درستی توان ۲۰۰ وات/مدل دقیق را از روی تصویر ثابت نمی‌کند؛ تا یافتن منبع دقیق هیچ نامزدی فعال نشود.',
  '- بررسی مجدد CL-002/CL-004: CL-002 در داده ۵۰۰ وات است اما منبع مرتبط ۳۰۰ وات را مشخص می‌کند؛ CL-004 در داده ۱۵۰۰ وات پیوسته است اما نقشه‌های موجود ۲۰۰۰ وات را مشخص می‌کنند. جست‌وجوی عمومی منبع دقیق برای مدل ثبت‌شده را تأیید نکرد؛ نگاشت هر دو حفظ شود تا سند سازنده/عکس مدل دقیق پیدا شود.',
  ''
].join('\n');
if (!handoff.includes('CL-001 candidate disposition')) {
  fs.writeFileSync(handoffPath, `${checkpoint}${handoff}`, 'utf8');
}

process.stdout.write(`${JSON.stringify({
  activeSourceSha256: sha256('assets/images/catalog/CL-001_0001.jpg'),
  candidates,
  priorRejected: manifest['cl001CandidateRejectionReview2026-12-07'].priorRejectedCandidate,
  manifest: manifestPath,
  handoff: handoffPath
}, null, 2)}\n`);
