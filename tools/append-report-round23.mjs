import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-19-imported-parts-photos-2026-12-16";
const HANDOFF_MARK = "## 2026-12-16 (round 23) — عکس واقعی قطعات وارداتی (پس‌زمینه سفید + ارم)";

const manifest = JSON.parse(
  readFileSync(join(ROOT, "preview-19/assets/repaired/imported-photo-20261216/manifest.json"), "utf8")
);
const ok = manifest.items.filter((i) => i.status === "ok");
const archive = ok.filter((i) => i.origin.startsWith("archive:"));
const web = ok.filter((i) => i.origin.startsWith("web:"));

const row = (i) => {
  const src = i.origin.replace(/^(archive|web):/, "");
  const host = i.origin.startsWith("web:") ? new URL(src).hostname.replace(/^www\./, "") : "آرشیو مخزن";
  return `<tr><td dir="ltr"><code>${i.code}</code></td><td>${i.origin.startsWith("web:") ? "وب" : "آرشیو"}</td><td dir="ltr">${host}</td></tr>`;
};

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">IMPORTED PARTS &middot; 2026-12-16</div><h2>عکس واقعی برای قطعات وارداتی: پس‌زمینه سفید + ارم سهند لیزر (بالا-چپ)</h2></div><p class="section-intro">درخواست: «دستگاه‌ها اختصاصی‌اند ولی قطعات وارداتی‌اند؛ محصولاتی که عکس ندارند را از اینترنت پیدا کن، پس‌زمینه را سفید کن و ارم سهند لیزر بالا-چپ باشد.»</p></div>

    <div class="panel"><h3>۱) کاری که انجام شد</h3>
      <ul>
        <li>یک پایپ‌لاین بازاستفاده‌پذیر ساخته شد: <code>tools/fetch-product-photos.mjs</code> — برای هر محصول، اول آرشیو خود مخزن (عکس هم‌نام) و در غیر آن جست‌وجوی تصویر وب را بررسی می‌کند، هر نامزد را اعتبارسنجی می‌کند (قابل‌رمزگشایی، حداقل اندازه، نسبت‌ابعاد معقول، حاشیهٔ روشن) و در نهایت یک کارت <b>۱۲۰۰×۱۲۰۰ با پس‌زمینهٔ سفید و ارم بالا-چپ</b> می‌سازد.</li>
        <li>ارم در مختصات <code>x=36, y=26</code> با عرض ۲۰۰ پیکسل قرار می‌گیرد (بدون نوشتهٔ دیگر روی تصویر). منبع ارم: <code>preview-19/assets/logo-sahand-red.jpg</code>.</li>
        <li><b>${ok.length} محصول</b> با عکس استاندارد ساخته شد: ${archive.length} مورد از آرشیو مخزن و ${web.length} مورد از وب.</li>
        <li>اتصال <code>imageOverrides</code> و <code>productCardImageOverrides</code> در <code>preview-19/app.js</code> و <code>preview-21..26/app.js</code> به فایل‌های جدید به‌روزرسانی شد (اسکریپت <code>tools/wire-imported-photos.mjs</code>).</li>
        <li>اصلاح جانبی مهم: <code>ML-007</code> قبلاً کارتِ خالی داشت؛ علت، دادهٔ PNG خرابِ درون SVG بود. اکنون عکس واقعی ثبت شد.</li>
        <li>هیچ فایل قبلی حذف نشد؛ مقادیر پیشین همهٔ overrideها در <code>rollback-overrides-20261216.json</code> ثبت شده است.</li>
      </ul></div>

    <div class="panel"><h3>۲) فهرست محصولات اصلاح‌شده</h3>
      <table><thead><tr><th>کد</th><th>منبع</th><th>مبدأ</th></tr></thead><tbody>
        ${ok.map(row).join("\n        ")}
      </tbody></table></div>

    <div class="panel"><h3>۳) راستی‌آزمایی</h3>
      <table><thead><tr><th>سنجه</th><th>دامنه</th><th>نتیجه</th></tr></thead><tbody>
        <tr><td>تصویر استاندارد ساخته‌شده</td><td>${ok.length} فایل ۱۲۰۰×۱۲۰۰</td><td>گوشه‌ها سفید (۲۵۵)، ارم در ناحیهٔ بالا-چپ، محتوای محصول موجود</td></tr>
        <tr><td>رندر کل کاتالوگ</td><td>۹۷ محصول — <code>node tools/_verify-std.mjs</code></td><td>۹۷/۹۷ سالم، ۰ خطا</td></tr>
        <tr><td><code>node tools/qa-layout.mjs</code></td><td>۷ صفحه × ۳ عرض نمایش</td><td>ALL CLEAN — صفر سرریز، صفر تصویر شکسته، صفر خطای JS</td></tr>
      </tbody></table></div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>کل این دور با یک کامیت ثبت شده است؛ <code>git revert &lt;commit&gt;</code> کافی است. علاوه بر این، نگاشت دقیق «مسیر قبلی ← مسیر جدید» در <code>preview-19/assets/repaired/imported-photo-20261216/rollback-overrides-20261216.json</code> نگهداری می‌شود تا هر محصول به‌صورت تکی هم قابل برگشت باشد.</p></div>

    <div class="panel"><h3>۵) باقی‌مانده</h3>
      <p>دو مورد که منبع تمیزی پیدا نشد و دست‌نخورده ماندند: <code>CP-LENS-BLT</code> (محافظ لنز برند BLT) و <code>MK-FIBER-GENERIC</code>. برای این‌ها می‌توان از کاتالوگ محلی روی دسکتاپ یا عکس ارسالی شما استفاده کرد.</p></div>
  </section>
`;

const stripSection = (html) =>
  html.replace(new RegExp('<section class="wrap section" id="' + SECTION_ID + '">[\\s\\S]*?</section>\\n?'), "");
let report = readFileSync(reportPath, "utf8");
report = stripSection(report).replace(/<\/body>/, section + "</body>");
writeFileSync(reportPath, report);

if (existsSync(handoffPath)) {
  let handoff = readFileSync(handoffPath, "utf8");
  const entry = [
    "",
    HANDOFF_MARK,
    "",
    "- Request: «قطعات و اینا وارداتی‌اند؛ محصولاتی که عکس ندارند را در اینترنت پیدا کن، پس‌زمینه را سفید کن و ارم سهند لیزر بالا-چپ باشد.»",
    `- Built a reusable pipeline: \`tools/fetch-product-photos.mjs\` (repo-archive first, then Bing image search; validates decodable/size/aspect/white-surround; composes 1200x1200 white card + Sahand logo at x=36,y=26). Wiring done by \`tools/wire-imported-photos.mjs\` (preview-19 bare path, preview-21..26 \`../preview-19/\` prefix).`,
    `- Standardized ${ok.length} products (${archive.length} from the repo archive, ${web.length} from the web) into \`preview-19/assets/repaired/imported-photo-20261216/<CODE>.jpg\`: S&A/Hanli chillers (6000/12000/20000 + 6000/12000), SMC ITV1050/2050, Raycus C3000S/C4000S/C6000S/QCW150, RayTools BM110/BM114E/BM115E/BM116E/BT220/BT240, FSCUT2000C/2000E/4000E, TRA, lens protectors, nozzles CN002/004/010, FS001, ML-003/006/007/008, CL-003, WL-006..010.`,
    "- Also fixed a real bug: ML-007 rendered a blank card because its SVG embedded a corrupt PNG; it now uses a real photo.",
    "- Previous override values recorded in `preview-19/assets/repaired/imported-photo-20261216/rollback-overrides-20261216.json`; nothing deleted. Whole round reverts with `git revert <commit>`.",
    "- Verified: 97/97 product images render white bg + logo (`node tools/_verify-std.mjs` — 0 failing); `node tools/qa-layout.mjs` over 7 pages x 3 viewports ALL CLEAN.",
    "- Not done (no clean source found): `CP-LENS-BLT`, `MK-FIBER-GENERIC`.",
    ""
  ].join("\n");
  const markIdx = handoff.lastIndexOf("\n" + HANDOFF_MARK);
  if (markIdx !== -1) {
    const afterIdx = handoff.indexOf("\n## ", markIdx + 1);
    handoff = handoff.slice(0, markIdx) + (afterIdx !== -1 ? handoff.slice(afterIdx) : "\n");
  }
  handoff = handoff.replace(/\s*$/, "\n") + entry;
  writeFileSync(handoffPath, handoff);
}
console.log("round-23 report appended;", ok.length, "products");
