// Round 19 — catalogue asset-integrity audit tool + results.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const reportPath = join(ROOT, "preview-19", "manager-report.html");
const handoffPath = join(ROOT, "preview-19", "AI-HANDOFF.md");
const SECTION_ID = "preview-21-22-23-24-round19-2026-12-15";
const HANDOFF_MARK = "## 2026-12-15 (round 19) — ممیزی یکپارچگی تصاویر و نقشه‌ها";

const section = `<section class="wrap section" id="${SECTION_ID}">
    <div class="section-head"><div><div class="kicker">ROUND 19 &middot; 2026-12-15</div><h2>دور نوزدهم — ممیزی یکپارچگی تصاویر، نقشه‌ها و صفحات</h2></div><p class="section-intro">یک ابزار خودکار نوشته شد که تمام ۹۷ محصول را بررسی می‌کند: وجود صفحهٔ محصول، وجود تصویر واقعی (با احتساب نقشهٔ <code>imageOverrides</code> که در زمان نمایش برنده می‌شود)، وجود همهٔ نقشه‌های ابعادی (با احتساب <code>drawingOverrides</code>) و کامل بودن متن ۲۰ مقاله. نتیجه: هیچ تصویر یا نقشهٔ شکسته‌ای باقی نمانده است.</p></div>

    <div class="panel"><h3>۱) نتیجهٔ ممیزی</h3>
      <table class="gx-ds-table" style="max-width:560px"><tbody>
        <tr><th>محصولات</th><td>۹۷ — همه دارای صفحهٔ مستقل</td></tr>
        <tr><th>تصویر قابل نمایش</th><td>۹۷ از ۹۷ (۸۱ مورد از طریق <code>imageOverrides</code>)</td></tr>
        <tr><th>تصویر گم‌شده</th><td>۰</td></tr>
        <tr><th>نقشهٔ ابعادی موجود</th><td>۱۹ محصول / ۲۲ نمای سالم</td></tr>
        <tr><th>نقشهٔ شکسته</th><td>۰</td></tr>
        <tr><th>محصول بدون نقشهٔ ابعادی</th><td>۷۸ (دکمهٔ «درخواست نقشهٔ فنی» فعال است)</td></tr>
        <tr><th>مقاله‌ها</th><td>۲۰ — همه دارای متن قابل استفاده</td></tr>
      </tbody></table>
      <p>نکتهٔ مهم: پیش از این، فهرست‌های دستی ۲۳ کد را «بدون تصویر» نشان می‌دادند؛ ممیزی نشان داد همهٔ آن‌ها از طریق نقشهٔ override تصویر استاندارد دارند و فقط مسیر پایهٔ <code>data.js</code> قدیمی بود. دو مورد «نقشهٔ شکسته» هم مثبت کاذب بود: یکی از <code>drawingOverrides</code> پوشش می‌گرفت و دیگری نام فایل فارسیِ percent-encoded داشت که باید decode شود.</p>
    </div>

    <div class="panel"><h3>۲) ابزار</h3>
      <p><code>node tools/audit-assets.mjs</code> — فقط‌خواندنی؛ خروجی را در <code>tools/research/asset-audit.json</code> می‌نویسد و خلاصه را چاپ می‌کند. برای هر محصول: کد، دسته، وجود صفحه، وضعیت تصویر (محلی/بیرونی/گم‌شده)، مسیر override، تعداد نقشه و نقشه‌های شکسته. پس از هر تغییر تصویری می‌توان دوباره اجرا کرد.</p>
    </div>

    <div class="panel"><h3>۳) کار باقی‌مانده (نیازمند دادهٔ واقعی)</h3>
      <p>۷۸ محصول نقشهٔ ابعادی ندارند. ساخت نقشه فقط با ابعاد واقعی مجاز است؛ برای مدل‌هایی که ابعادشان در کاتالوگ/یادداشت‌ها موجود است می‌توان نقشهٔ سه‌نما ساخت و بقیه با دکمهٔ «درخواست نقشهٔ فنی» می‌مانند.</p>
    </div>

    <div class="panel"><h3>۴) راه بازگشت (Rollback)</h3>
      <p>این دور فقط ابزار و گزارش اضافه کرده و به فایل‌های سایت دست نزده است؛ برای بازگشت کافی است <code>tools/audit-assets.mjs</code> و <code>tools/research/asset-audit.json</code> حذف شوند یا commit revert شود.</p>
    </div>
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
    "- Request: «به ترتیب شروع کن انجام بده» — ordered backlog, item: incomplete/missing product images.",
    "- New read-only tool `tools/audit-assets.mjs` → writes `tools/research/asset-audit.json`. It validates, for all 97 products: page exists, `image` resolves (local/remote), `imageOverrides` target resolves, `drawingOverrides`/`drawings` resolve (with percent-decoding), and article text completeness.",
    "- Result: 97/97 pages exist; 97/97 products render an image (81 via `imageOverrides`); 0 missing images; 19 products have dimension drawings (22 healthy views); 0 broken drawings; 78 products without drawings (honest «درخواست نقشهٔ فنی» CTA stays); 20/20 articles have usable text.",
    "- Key insight: the earlier manual list of 23 'image-less' codes was stale — all 23 are covered by `imageOverrides`. Two 'broken drawing' hits were false positives (one covered by `drawingOverrides`, one a percent-encoded Persian filename needing decode).",
    "- Remaining: 78 products lack dimension drawings — build only where real dimensions exist; otherwise keep the request CTA.",
    "- Rollback: tool + JSON are additive; delete them or revert the commit. No site files touched; preview-19 untouched except this report + handoff.",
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
console.log("round-19 report appended");
