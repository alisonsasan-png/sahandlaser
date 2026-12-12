import fs from 'node:fs';
import crypto from 'node:crypto';

const manifestPath = 'preview-19/product-revision/CATEGORY-IMAGE-ROLLBACK.json';
const handoffPath = 'preview-19/AI-HANDOFF.md';
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const hash = path => crypto.createHash('sha256').update(fs.readFileSync(path)).digest('hex').toUpperCase();
const products = [
  {
    code: 'WL-002',
    source: 'preview-19/assets/product-main/WL-002-main.jpg',
    activeRaster: 'preview-19/assets/repaired/category-logo-refresh/WL-002-clean-v2.png',
    activeWrapper: 'preview-19/assets/repaired/category-logo-refresh/WL-002-clean-v2.svg',
    drawing: 'preview-19/assets/repaired/welding-dimensions/WL-002.svg',
    drawingDimensions: '1000×600×1450 mm',
    difference: 'Overall medium-series blue/white wheeled cabinet and handheld gun are similar, but generated clean image changes cable-loop layout, control details and small cabinet/grille details. Exact model and drawing dimensions remain unverified.'
  },
  {
    code: 'WL-004',
    source: 'preview-19/assets/product-main/WL-004-main.jpg',
    activeRaster: 'preview-19/assets/repaired/category-logo-refresh/WL-004-clean-v2.png',
    activeWrapper: 'preview-19/assets/repaired/category-logo-refresh/WL-004-clean-v2.svg',
    drawing: 'preview-19/assets/repaired/welding-dimensions/WL-004.svg',
    drawingDimensions: '600×350×600 mm',
    difference: 'Portable blue/white air-cooled cabinet form is similar, but the generated clean image changes front-panel/grille geometry, handle and small controls compared with the source. Exact model and drawing dimensions remain unverified.'
  },
  {
    code: 'WL-005',
    source: 'preview-19/assets/product-main/WL-005-main.jpg',
    activeRaster: 'preview-19/assets/repaired/category-logo-refresh/WL-005-clean-v2.png',
    activeWrapper: 'preview-19/assets/repaired/category-logo-refresh/WL-005-clean-v2.svg',
    drawing: 'preview-19/assets/repaired/welding-dimensions/WL-005.svg',
    drawingDimensions: '600×300×850 mm',
    difference: 'QCW spot-welder family is visually similar, but generated image changes screen details, gun/hose arrangement, caster color and grille/panel geometry. Exact model and drawing dimensions remain unverified.'
  }
];

for (const product of products) {
  product.sourceSha256 = hash(product.source);
  product.activeRasterSha256 = hash(product.activeRaster);
  product.activeWrapperSha256 = hash(product.activeWrapper);
  product.drawingSha256 = hash(product.drawing);
  product.decision = 'Keep current mappings for now; do not publish a regenerated replacement. Find an exact model-matched photo/specification or perform a faithful, visually reviewed edit from the preserved source.';
  product.pagePlacement = 'Current app.js imageOverrides and drawingOverrides use separate paths. Saved mobile page screenshots dated 2026-12-05 show the technical drawing separately from the main product image; they are historical evidence, not fresh page QA.';
  product.rollback = `To restore the original main image, remove only ${product.code} from app.js imageOverrides. Keep its drawingOverride separate; preserve all source, current, and drawing files.`;
  product.qa = 'Direct side-by-side source/active raster review completed 2026-12-07. Fresh browser page render and public deployment not verified.';
}

manifest['wl002004005VisualRecheck2026-12-07'] = {
  reviewedAt: '2026-12-07',
  products,
  policy: 'No app.js mappings changed and no files were deleted. Main-image rollback is independent of the technical drawing override. Drawing dimensions are visible in the drawing assets but are not verified manufacturer specifications.',
  externalSourceCheck: 'Searches for the generic series names and QCW wording returned unrelated/other-manufacturer products; none identifies these exact WL codes or validates their drawing dimensions. Do not substitute those results.'
};

for (const product of products) {
  const existing = manifest.phases.welding.products.find(item => item.code === product.code);
  existing.visualRecheck2026_12_07 = {
    sourceSha256: product.sourceSha256,
    activeRasterSha256: product.activeRasterSha256,
    activeWrapperSha256: product.activeWrapperSha256,
    drawingSha256: product.drawingSha256,
    drawingDimensionsUnverified: product.drawingDimensions,
    difference: product.difference,
    decision: product.decision,
    qa: product.qa,
    rollback: product.rollback
  };
}

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

const handoffText = [
  '### بازبینی وفاداری WL-002 / WL-004 / WL-005 — ۷ دسامبر ۲۰۲۶',
  '- sourceهای اصلی را کنار PNGهای clean-v2 دیداری مقایسه کردم. هر سه همان خانوادهٔ کلی محصول را نشان می‌دهند، اما خروجی‌های بازسازی‌شده جزئیات واقعی را تغییر می‌دهند: WL-002 چیدمان حلقه‌های شلنگ/کنترل‌ها؛ WL-004 هندسهٔ جلوپنل/توری/دستگیره؛ WL-005 جزئیات نمایشگر، چیدمان شلنگ و تفنگ، رنگ چرخ‌ها و هندسهٔ توری. تا منبع مدل‌دقیق یا retouch وفادار پیدا نشود این تصاویر را تطبیق نهایی تلقی نکن و candidate تازه را فعال نکن.',
  '- نقشه‌ها در `app.js` جدا از عکس اصلی و با کد خودشان نگاشت شده‌اند. screenshotهای تاریخی ۵ دسامبر نمایش جداگانهٔ نقشه را نشان می‌دهند، اما رندر فعلی صفحه نیستند. اندازه‌های نوشته‌شده در نقشه‌ها به‌ترتیب WL-002: ۱۰۰۰×۶۰۰×۱۴۵۰، WL-004: ۶۰۰×۳۵۰×۶۰۰، WL-005: ۶۰۰×۳۰۰×۸۵۰ میلی‌متر است؛ هیچ‌کدام هنوز از منبع معتبر سازنده تأیید نشده و نباید به‌عنوان spec قطعی اعلام شوند.',
  '- hash منبع/PNG/SVG/نقشه، QA، تصمیم و rollback مستقل عکس/نقشه در `product-revision/CATEGORY-IMAGE-ROLLBACK.json` زیر `wl002004005VisualRecheck2026-12-07` و فیلد هر محصول ثبت است. mapping تغییر نکرده، فایل اصلی حذف نشده و چیزی منتشر نشده.',
  '- جست‌وجوی عمومی QCW و seriesهای عمومی فقط محصولات سازندگان دیگر را برگرداند؛ برای این سه کد شاهد تطبیق نبود. آن‌ها را مرجع جایگزین نکن.',
  ''
].join('\n');
const handoff = fs.readFileSync(handoffPath, 'utf8');
if (!handoff.includes('بازبینی وفاداری WL-002')) fs.writeFileSync(handoffPath, `${handoffText}${handoff}`, 'utf8');

process.stdout.write(`${JSON.stringify(products.map(({code, sourceSha256, activeRasterSha256, drawingSha256}) => ({code, sourceSha256, activeRasterSha256, drawingSha256})), null, 2)}\n`);
