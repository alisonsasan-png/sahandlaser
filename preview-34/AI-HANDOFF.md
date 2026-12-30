# AI-HANDOFF — Preview 27 (سایت هوشمند انتخاب)

تاریخ: ۱۴۰۵/۰۹/۲۸ · مبنا: `preview-19` · وضعیت: منتشرشده

## خلاصه
پیش‌نمایش ۲۷ یک کپی از پیش‌نمایش ۱۹ است که سه قابلیت «انتخاب هوشمند» به آن اضافه شده است:
1. **پیشنهاد توان بر اساس ورق** (جنس + ضخامت → توان + مدل‌های کاتالوگ)
2. **اجزای هر دستگاه** (برای هر دسته، نقش هر جزء + نکتهٔ انتخاب)
3. **راهکار بر اساس صنعت** (صنعت → فرایندها، دستگاه‌ها، مقاله)

اصل حاکم: «انتشار شواهد نه ادعا» — همهٔ اعداد ضخامت/توان با برچسب **برآورد عمومی – نیازمند تأیید فنی** نمایش داده می‌شوند.

## فایل‌های جدید
- `selection-data.js` — `window.SAHAND_SELECTION` شامل:
  - `powerTable` (۶ ستون: فولاد، استیل، آلومینیوم، مس، برنج؛ ردیف‌ها شیء `{kw, carbon, stainless, aluminum, copper, brass}`)
  - `powerMap` — ۷۰ مدل → `{cat, family, kind?, power (W), model}`؛ `kind` برای قطعات: `output` (توان خروجی سورس)، `handling` (حداکثر توان ورودی هد)، `cooling` (ردهٔ سورس پشتیبانی‌شده توسط چیلر)
  - `components` — اجزای ۸ دسته (`cutting 11, welding 8, marking 7, cleaning 6, source 4, head 4, parts 4, consumables 4`) با فیلدهای `name, role, pick`
  - `install` — الزامات نصب برای cutting/welding/marking/cleaning
  - `industries` — ۱۲ صنعت با `id, name, icon, lead, text, processes, cats, models, article`
- `selection.css` — استایل کلاس‌های `sel-*`
- `power.html` — صفحهٔ ابزار پیشنهاد توان (renderer در app.js: `#sel-power-root`)
- `industries.html` — صفحهٔ صنایع (renderer در app.js: `#sel-industries-root`؛ جزئیات با `?ind=<id>`)
- `manager-report.html` — گزارش مدیریتی این مرحله

## تغییرات در فایل‌های موجود (فقط preview-27)
- **app.js**:
  - `renderers`: افزودن `power` و `industries`
  - `header()`, `buyingHeader()`, `footer()`, `home12()`, `applications9()`: لینک به `power.html` و `industries.html`
  - `product()`: تزریق `مدل` و `توان لیزر` از `powerMap` به `specs`
  - `quoteForm()`: پشتیبانی `POWER_ADVICE` (خواندن `sessionStorage['sahand-preview-27-power']`)
- **site-extra.js**:
  - `POWER_TABLE` به ۶ ستون (مس/برنج از Transon Laser 2026) + `source`
  - ماشین‌حساب `gx-calc`: گزینه‌های `copper` و `brass` + SPEED/RATE
  - `route()`: `power` و `industries`
  - `enhance()`: `selProductExtras(site)` در مسیر product؛ ابزار توان در chooser؛ رندر power/industries؛ FAQ
  - بلوک جدید «selection layer»: `selData, selRecommend, powerToolHtml, renderPowerTool, mountWizardPower, selIndustriesHtml, selIndustryDetail, selProductExtras, selPowerTableHtml, taskMeta`
  - مسیر `industry` در `route()` + متا/JSON-LD اختصاصی هر صنعت + `POWER_FAQ` و `INDUSTRY_FAQ`
- **۱۳۱ فایل HTML** (شامل `products/` و `services/`): افزودن `<script defer src="selection-data.js">` بعد از data.js و `<link rel="stylesheet" href="selection.css">` (نسخه‌ها در دور دوم به `v=2` رسیدند)

## مسیرهای تست (سرور محلی)
```
/preview-27/power.html
/preview-27/industries.html
/preview-27/industries.html?ind=panel
/preview-27/product.html?code=CT-001
/preview-27/chooser.html
/preview-27/products.html?cat=cutting
```

## QA انجام‌شده (Chrome headless / CDP)
- ۲۹ صفحهٔ کلیدی: ۰ خطای JS، ۰ خطای کنسول
- ابزار توان: فولاد ۳mm → ۱ کیلووات (۳ مدل: CT-001/CT-002/CT-013)؛ مس ۵mm → ۳ کیلووات (۵ مدل)؛ استیل ۶mm → ۲ کیلووات
- فرم استعلام: خلاصهٔ جنس/ضخامت/توان/مدل‌ها پیش‌پر شد
- محصول CT-001: ۱۱ جزء، بخش توان، ۵ الزام نصب؛ ML-001: ۷ جزء + توان ۳۰ وات؛ CC001: ۴ جزء
- موبایل ۳۹۰px: بدون سرریز افقی

## Rollback
`git revert <commit>` — همهٔ تغییرات در یک کامیت در `preview-27`. پیش‌نمایش‌های ۱۹ تا ۲۶ دست‌نخورده‌اند. فایلی حذف نشده است.


## دور دوم (تکمیل کارهای باقی‌مانده) — نسخهٔ ۲۷٫۲
1. **کارت توان در گام ۴ ویزارد**: `app.js` در خروجی گام ۴ یک عنصر `<div id="wizard-power" data-mat data-thk>` می‌سازد و رویداد `sahand:wizard-rendered` را روی `document` می‌فرستد؛ `site-extra.js` با `mountWizardPower()` (ثبت‌شده روی همان رویداد + فراخوانی در `enhance()`) کارت را پر می‌کند. دکمهٔ استعلام با `sessionStorage["sahand-preview-27-power"]` و `data-quote="POWER_ADVICE"` کار می‌کند.
2. **صفحهٔ فرود صنعتی**: `industry.html` + مسیر `industry` در `route()`؛ عنوان/توضیحات متا و JSON-LD (`WebPage` + `BreadcrumbList`) برای هر صنعت. کارت‌های `industries.html` به `industry.html?ind=<id>` لینک می‌شوند و canonical قدیمی `industries.html?ind=` به همان صفحه منتقل می‌شود.
3. **نقشهٔ توان قطعات**: ۳۰ مدل جدید (۱۲ سورس، ۷ هد، ۱۱ چیلر) به `powerMap` اضافه شد (جمعاً ۷۰). برچسب توان در `selProductExtras` بر پایهٔ `kind` تعیین می‌شود (توان خروجی / حداکثر توان ورودی / ردهٔ سورس پشتیبانی‌شده).
4. **سئو**: دو مجموعهٔ FAQ اختصاصی (`POWER_FAQ` ۶ پرسش، `INDUSTRY_FAQ` ۵ پرسش) با JSON-LD `FAQPage`؛ canonical صفحهٔ توان و صنعت؛ JSON-LD `CollectionPage` برای فهرست صنایع.
5. **نسخهٔ کش**: در تمام ۱۳۱ فایل HTML پیش‌نمایش ۲۷، نسخهٔ `app.js` / `site-extra.js` به `27.2` و `selection-data.js` / `selection.css` به `v=2` رسید تا مرورگر نسخهٔ کهنه نشان ندهد.

### QA دور دوم (Chrome headless / CDP، سرور محلی)
- ۱۶ صفحهٔ کلیدی: ۰ خطای JS، ۰ خطای کنسول (`js:[] log:[]`)
- ویزارد برش: فولاد ۵mm → ۱ کیلووات؛ استیل ۶mm → ۲ کیلووات؛ کارت با `display:grid` واقعاً استایل می‌گیرد
- استعلام از کارت ویزارد: خلاصهٔ «جنس ورق: فولاد کربنی / ضخامت اعلامی: ۵ میلی‌متر / توان پیشنهادی (برآورد عمومی): ۱ کیلووات / مدل‌های پیشنهادی: CT-001، CT-002، CT-013»
- canonical: `power.html` خودارجاع؛ `industries.html?ind=panel` → `industry.html?ind=panel`؛ `industry.html?ind=panel` خودارجاع
- موبایل ۳۹۰px: `docW === winW` و بدون سرریز افقی در industry / power / industries / chooser / product (سورس و چیلر)

## کارهای باقی‌مانده / ایده‌ها
- تکمیل نقشهٔ توان برای سورس‌های خاص (CO₂ / UV) در صورت نیاز
- به‌روزرسانی `sitemap.xml` و `llms.txt` برای پیش‌نمایش نهایی (نسخهٔ فعلی به preview-19 اشاره می‌کند و صفحات پیش‌نمایش `noindex` هستند)
- تبدیل «برآورد عمومی» جدول توان به «تعهد فنی» با برگهٔ فنی سازندهٔ سورس
- صفحهٔ مرجع علمی برای هر خانوادهٔ دستگاه (جهت «مرجع علمی شدن سایت»)
- اعتبارسنجی بصری انسانی روی موبایل واقعی برای کارت‌های جدید

### اصلاح جانبی در همین دور (مسیرهای تودرتوی products/ و services/)
- **لایهٔ انتخاب در صفحات تودرتو اضافه شد**: ۱۰۵ فایل HTML در `products/` و `services/` (که همهٔ صفحات canonical محصولات هستند) اسکریپت `selection-data.js` و استایل `selection.css` را نداشتند؛ به همین دلیل بخش‌های «اجزای دستگاه»، «توان» و «الزامات نصب» در `products/CT-001.html` دیده نمی‌شد. اکنون هر ۱۳۱ فایل HTML پیش‌نمایش ۲۷ این دو منبع را دارند.
- **رفع ۴۰۴ فونت/تصویر در صفحات تودرتو**: آن صفحات با `<base href="../">` مسیرهایی مثل `assets/vazirmatn.woff2` را می‌خواستند که در `preview-27` وجود ندارد (این پوشه فقط در `preview-19` است). مسیر به `../preview-19/assets/...` اصلاح شد؛ نتیجه: ۰ خطای ۴۰۴ در `products/CT-001.html` و `services/laser-cutting.html`.
- روش بررسی: `Network.responseReceived` با کد ≥ ۴۰۰ در CDP؛ پیش و پس از اصلاح مقایسه شد.

## دور سوم — مرجع علمی لیزر + فایل‌های کشف‌پذیری (۲۰۲۶/۱۲/۱۹)

### چه چیزی ساخته شد
1. **صفحهٔ مرجع علمی `tech.html`**: دادهٔ ساختاریافته در `tech-data.js` (شیء جهانی `window.SAHAND_TECH`). شامل:
   - `families`: ۴ خانواده (فایبر ۱۰۷۰–۱۰۸۰nm، CO₂ ۱۰٫۶μm، UV ۳۵۵nm، سبز ۵۳۲nm) با مزایا/محدودیت/کاربرد بهینه/یادداشت
   - `co2Table`: ۷ ردیف (۴۰/۶۰/۸۰/۱۰۰/۱۳۰/۱۵۰ وات × آکریل/چوب/چرم/مقوا) + یادداشت و منبع
   - `references`: IEC 60825-1، ISO 11553-1، ISO 11146-1، ISO 12100، ANSI Z136.1، TEYU S&A، Transon Laser، کاتالوگ Raycus و RayTools (لینک‌ها فقط جایی گذاشته شدند که با درخواست ۲۰۰ تأیید شد؛ iso.org با ۴۰۳ و IEC با ۴۰۴ پاسخ داد)
   - `guides`: ۴ راهنمای فرایند (cutting/welding/marking/cleaning) — هر کدام `headline`, `intro[]`, `parameters[8]`, `materials[6]`, `defects[5]` (نشانه/علت/اقدام), `subsystems[]`, `safety[]`, `faq[3]`, `related[]`
   - `overview` (زنجیرهٔ سامانه)، `choosing` (۹ ردیف نقشهٔ تصمیم)، `indexFaq` (۴ پرسش)
2. **`tech.html`**: پوستهٔ جدید کلون‌شده از `power.html` (دارای `skip-link`، متای `noindex,follow`، مسیرهای `../preview-19/assets/...`).
3. **رندر در `site-extra.js`**: توابع `techData/techTable/techRefsHtml/techFamiliesTable/techCo2Table/techIndexHtml/techGuideHtml/selTechHtml`، `navTech()`، مسیر `tech` در `route()`، `CANON_QUERY['tech.html']='t'`، شاخهٔ `tech` در `enhance()`، پیوند «مرجع علمی لیزر» در ناوبری و فوتر.
4. **`app.js`**: رندر `<section class='shell' id='sel-tech-root'>` برای مسیر tech.
5. **`selection.css`**: قواعد `min-width:0` و `max-width` برای جدول‌ها (مهار سرریز موبایل).
6. **همهٔ ۱۳۱ فایل HTML پیش‌نمایش ۲۷** اکنون `tech-data.js?v=1` را بارگذاری می‌کنند.
7. **بازتولید کشف‌پذیری برای preview-27**: `sitemap.xml` (۱۷۱ آدرس)، `robots.txt` (جدید)، `llms.txt` (۱۷٬۶۷۵ کاراکتر)، `llms-full.txt` (۱۰۲٬۳۱۸ کاراکتر).
8. **ابزار**: `tools/build-preview27-seo.mjs` با فلگ‌های `--preview=` و `--strip-noindex`.
9. **اصلاح canonical**: `industry.html` لخت → `industries.html`؛ `tech.html` و `tech.html?t=` خودارجاع.
10. **اصلاح `h1` صفحهٔ صنعت**: از متن عمومی به نام صنعت (مثلاً «تابلو برق و اتوماسیون»).

### QA دور سوم (Chrome headless / CDP، سرور محلی ۸۱۴۲)
| صفحه | نتیجه |
|---|---|
| `tech.html` | h1 «مرجع علمی فناوری لیزر»، ۳ جدول/۱۸ ردیف، ۴ کارت راهنما، ۱۸ آیتم نصب، ۴ FAQ، nav+footer، ld=2، canonical `tech.html`، ۰ خطا |
| `tech.html?t=cutting…cleaning` | h1 = نام راهنما، ۲ جدول/۱۳ ردیف، ۶ مدل مرتبط، ۳ FAQ، ld=2، canonical `tech.html?t=…`، ۰ خطا |
| `industry.html?ind=panel` | h1 = «تابلو برق و اتوماسیون»، canonical خودارجاع |
| `industry.html` (لخت) | canonical → `industries.html` |
| موبایل ۳۹۰px | tech / tech?t / industry / industries / power / chooser / products-CT-001: بدون سرریز افقی؛ جدول‌های عریض داخل `.gx-table-wrap` |

### قواعد عملیاتی که باید حفظ شوند
- **فقط `preview-27` تغییر می‌کند**؛ پیش‌نمایش‌های ۱۹ تا ۲۶ دست‌نخورده می‌مانند.
- **هیچ فایلی حذف نمی‌شود**؛ بازگشت با `git revert <sha>`.
- برچسب «برآورد عمومی – نیازمند تأیید فنی» تا تأیید مستند فنی سازنده باقی می‌ماند (ارتقا به «مطابق برگهٔ فنی» فقط با تأیید کاربر).
- `preview-27` عمداً `noindex,follow` است؛ تنها راه مجاز برای برداشتن آن `build-preview27-seo.mjs --strip-noindex` است و فقط وقتی کاربر نسخهٔ نهایی را منتشر می‌کند.
- نوشتن فایل با `fs.writeFileSync(p, text, 'utf8')` (برای جلوگیری از BOM در PowerShell).
- درخواست‌های GitHub Pages حدود ۹۵ تا ۱۶۰ ثانیه پس از push تأخیر دارند؛ برای تأیید زنده صبر و دواکشی لازم است.
- از `git add` فقط برای `preview-27/` و `tools/build-preview27-seo.mjs` استفاده کن؛ فایل‌های ناخواستهٔ dirty (مثل `assets/opt/*.webp`، `_archive/`، `tools/_*`، `tools/research/model3d-sweep.json`، `company-connect-pilot*`، `preview-19/product-revision/node_modules/`، `preview-23/assets/`) نباید commit شوند.

### کارهای باقی‌مانده (برای تصمیم کاربر)
1. افزودن ردیف/مدل‌های CO₂ و UV به `powerMap` (اکنون فقط ماشین‌های فایبر مقدار توان دارند) — فیلد `kind` رعایت شود.
2. ارتقای برچسب «برآورد عمومی» به «مطابق برگهٔ فنی» برای مدل‌های تأییدشدهٔ Raycus — **اول باید از کاربر تأیید گرفته شود**.
3. اعتبارسنجی بصری انسانی روی موبایل واقعی.

### دور سوم (تکمیلی) — اعتبارسنجی سراسری (۲۰۲۶/۱۲/۱۹)

Sweep کامل با CDP روی سرور محلی (preview-27):
- **۹۷ صفحهٔ محصول**: ۰ خطای JS، ۰ خطای کنسول، ۰ تصویر شکسته (`img.complete && naturalWidth === 0` هیچ موردی نداشت).
- **۲۷ صفحهٔ سطح‌بالا** (شامل `tech.html`, `industry.html`, `power.html`, `products.html`, `manager-report.html`): ۰ خطا، ۰ تصویر شکسته.
- **۱۰۴ تصویر یکتای محصول** در ۸ دستهٔ واقعی (`cutting` ۱۳، `welding` ۱۳، `marking` ۹، `cleaning` ۵، `consumables` ۱۵، `parts` ۱۳، `source` ۱۲، `head` ۱۷ = ۹۷ محصول) — همه HTTP 200.
- **موجودی فایل تصویر**: بررسی فیلد `image` و `drawings` هر ۹۷ محصول پس از `decodeURIComponent` → ۰ فایل گم‌شده. (هشدار: مسیرهای `data.js` درصد-کدشده‌اند؛ برای بررسی موجودی باید decode شوند وگرنه ۲۵ مورد کاذب «گم‌شده» گزارش می‌شود.)
- **موبایل زندهٔ ۳۹۰px** روی `tech.html`, `tech.html?t=cleaning`, `industry.html?ind=panel`, `products.html?cat=cleaning`: `doc === win === 390` (بدون سرریز).
- **تأیید زندهٔ انتشار**: `robots.txt` (۳۳۸ بایت، Sitemap به preview-27)، `sitemap.xml` (۱۷۱ آدرس با مسیر preview-27؛ ۴ آدرس `tech.html?t=` و ۱۲ آدرس `industry.html?ind=`)، `llms.txt` (۱۷٬۶۸۱ بایت با ذکر preview-27)، `llms-full.txt` — همه به‌روز.
- **canonical زنده**: `tech.html`/`tech.html?t=*` خودارجاع، `industry.html?ind=panel` خودارجاع، `industries.html` خودارجاع، `power.html`/`chooser.html`/`products.html?cat=` خودارجاع.

### بک‌لاگ: وضعیت بند CO₂/UV در `powerMap`
در کاتالوگ فعلی (`data.js`، ۹۷ محصول) هیچ دستگاه CO₂ یا لیزر سبز وجود ندارد؛ تنها دستگاه UV، `ML-004` است که از قبل ردیف توان دارد (`power: 5`, `model: "UV"`). پس این بند **منتفی** است. در صورت افزودن دستگاه CO₂/سبز در آینده، ردیف توان با فیلد `kind` اضافه شود.

### باقی‌ماندهٔ واقعی
1. ارتقای برچسب «برآورد عمومی – نیازمند تأیید فنی» به «مطابق برگهٔ فنی» برای مدل‌های تأییدشدهٔ Raycus — **نیازمند تأیید کاربر**؛ مدل‌های تأییدنشده برچسب برآورد را نگه دارند.
2. اعتبارسنجی بصری انسانی روی موبایل واقعی (کارت‌های ویزارد، جدول‌های `tech.html`، تصاویر محصول).

### پشتیبان کامل روی دسکتاپ (۲۰۲۶/۱۲/۱۹)

- پوشه: `C:\Users\Sharif\Desktop\Sahand-20261219-a474f76`
- `site-a474f76.zip`: ۵٬۱۴۴ فایل (کل مخزن به جز `.git` و `node_modules`)، ۴۸۹٬۳۷۰٬۷۰۲ بایت؛ مسیرهای داخل زیپ با `/` (بدون backslash) تا روی همهٔ ابزارها باز شود.
- `SHA256.txt`: هش SHA-256 هر فایل + هش زیپ (۵٬۱۴۵ خط، UTF-8 بدون BOM).
- `RESTORE.md`: دو مسیر بازگشت — (۱) `git revert a474f76` / `git revert 6316610` و (۲) استخراج زیپ و کپی فایل‌به‌فایل بدون دست‌زدن به گیت.
- `TOMORROW.md`: برنامهٔ کار بعدی (برچسب توان Raycus، اعتبارسنجی بصری، URL مستقل صنایع، انتشار نهایی).
- `manifest.json`: فهرست فنی + نتیجهٔ اعتبارسنجی (۹۷ صفحهٔ محصول، ۲۷ صفحهٔ سطح‌بالا، موبایل ۳۹۰px).
- پشتیبان قبلی (`Sahand-20261216-49ea45c`) و `archive/` آن حذف نشدند.

نکته: زیپ در نقطهٔ `a474f76` گرفته شده است؛ commit بعدی فقط فایل‌های گزارش (`manager-report.html`، `AI-HANDOFF.md`، `NEXT-SESSION-PROMPT.md`) را تغییر می‌دهد، نه محتوای سایت.

### سنجش عینی تصاویر (پردازش پیکسلی با `sharp`) — ۱۱۷ تصویر مجموعهٔ استاندارد

| سنجه | نتیجه |
|---|---|
| پس‌زمینهٔ سفید (چهار گوشه ≥ ۲۴۸ کانال) | ۱۱۷/۱۱۷ — گوشه‌ها دقیقاً `255,255,255` |
| اندازهٔ محصول در کادر (بزرگ‌ترین ضلع) | میانگین ۸۸٬۸٪ · کمینه ۸۱٬۵٪ · بیشینه ۹۲٬۷٪ |
| تصویر با محصول کوچک‌تر از ۵۵٪ | ۰ |
| ابعاد فایل | همه ۱۲۰۰×۱۲۰۰ (غیرکارت) |
| نشان در بالا-چپ | ۱۰۰ تصویر غیرکارت دارد؛ ۱۷ تصویر کارت عمداً بدون نشان (برش کارت) |
| نگاشت | ۹۷ محصول ↔ ۹۷ رکورد `imageOverrides`؛ ۲۰ رکورد کارت؛ ۰ فایل بی‌استفاده |

اسکریپت‌های سنجش: `tools/perf/_measure-art.mjs`, `tools/perf/_measure-bg.mjs`, `tools/perf/_measure-logo.mjs`. خروجی خام: `tools/perf/_art-fill.json`.

توجه: رفتار «نشان» فقط از نظر وجود پیکسل غیرسفید در گوشهٔ بالا-چپ سنجیده شده است؛ تأیید هویت نشان جدید نسبت به قدیمی نیازمند بازبینی چشمی انسان است.

### بررسی ارم قدیمی/جدید با تطبیق الگو (۲۰۲۶/۱۲/۱۹)

| سنجه | نتیجه |
|---|---|
| ارم قدیمی | `preview-19/assets/logo.png` — ۱۹۴۱×۵۴۴ |
| ارم جدید | `preview-19/assets/repaired/brand/sahand-laser-official-2026.jpg` — ۴۳۷×۱۵۳ |
| فاصلهٔ پایهٔ دو ارم (MAD، خاکستری ۴۰×۴۰) | ۱۵۵٬۷ → کاملاً قابل تفکیک |
| ۱۱۷ تصویر استاندارد: تشخیص ارم | ۱۱۷/۱۱۷ → ارم جدید (`dNew` میانه ۲۷٬۴ در برابر `dOld` میانه ۱۴۲٬۹) |
| ۱۰۱ تصویر با نوار نشان تمیز | ۱۰۱/۱۰۱ ارم جدید · ۰ مورد ارم قدیمی |
| اندازه و جای ارم | عرض میانه ۱۵٬۸٪ عرض تصویر · فاصلهٔ چپ میانه ۳٬۴٪ → کوچک، بالا-چپ |
| رابط کاربری (۱۸ صفحهٔ کلیدی، پس از اجرای JS) | ۰ تصویر ارم قدیمی · ۰ فاوآیکون قدیمی · `og:image` همیشه ارم رسمی ۲۰۲۶ |

روش: `tools/perf/_logo-match2.mjs` و `tools/perf/_logo-pos.mjs` (با `sharp`). خروجی خام: `tools/perf/_logo-match.json`, `tools/perf/_logo-pos.json`.

نکته: `app.js` یک shim دارد (`syncOfficialBrand`) که هر `img[src="../preview-19/assets/logo.png"]`، فاوآیکون و `og:image` را در زمان اجرا به ارم رسمی تبدیل می‌کند؛ بنابراین حتی اگر فایل قدیمی جایی ارجاع داشته باشد، در صفحهٔ رندرشده دیده نمی‌شود.

### سرعت بارگذاری زنده و دو نکتهٔ باقی‌مانده (۲۰۲۶/۱۲/۱۹)

اندازه‌گیری زندهٔ GitHub Pages (Chrome، بدون کش):

| صفحه | DOMContentLoaded | load | فایل JS |
|---|---|---|---|
| `index.html` | ۵۶ms | ۱۴۰ms | ۷ |
| `products.html?cat=cutting` | ۴۱ms | ۷۹ms | ۷ |
| `tech.html` | ۳۱ms | ۵۱ms | ۷ |
| `products/CT-001.html` | ۲۵ms | ۳۶ms | ۷ |
| `atlas.html` | ۳۳ms | ۴۲ms | ۷ |
| `products.html` | ۲۴۶ms | ۳۱۸ms | ۷ |

دو مورد باقی‌مانده که تصمیم مالک را لازم دارد:
1. **[انجام‌شده] بارگذاری شرطی `tech-data.js`**: این فایل (۴۵KB) از ۱۳۱ صفحه برداشته شد و فقط در `tech.html` می‌ماند (تنها مسیر `tech` از `window.SAHAND_TECH` استفاده می‌کند). نتیجه: صفحات غیرِ tech از ۷ فایل JS به ۶ رسیدند. در `site-extra.js` یک هشدار محافظ اضافه شد و نسخهٔ کش آن به `v=27.3` رسید. تست: ۱۳۲ صفحه با ۰ خطای JS/کنسول؛ `tech.html` همچنان ۳ جدول/۱۸ ردیف و صفحه‌های راهنما ۲ جدول/۱۳ ردیف را رندر می‌کنند.
2. برای ۲۰ کد یک نسخهٔ «کارت» بدون ارم وجود دارد (`productCardImageOverrides`: `CT-013`, `ML-007`, `CP-CERAMIC`, `CP-LENS-*`, `CP-TRA`, `CN001..CN013`, `SRC-RAY-C4000S`) و در جدول‌ها استفاده می‌شود؛ بقیهٔ محصولات همان تصویر با ارم کوچک را نشان می‌دهند. نتیجه: در یک ردیف بعضی کارت‌ها ارم دارند و بعضی نه. یکدست‌سازی نیازمند تصمیم مالک است (کارت‌ها با ارم کوچک یا بدون ارم).

روش اندازه‌گیری: `performance.getEntriesByType('navigation')` و `...('resource')` در CDP روی دامنهٔ منتشرشده.


### آکادمی آموزش کارگاهی (۲۰۲۶/۱۲/۲۰)

دو جلسهٔ آموزشی کارگاهی استاد (فایل‌های PDF: `Laser-Training.pdf` و `Laser-Training-Session-2.pdf`) استخراج، بازنویسی و دسته‌بندی شد و به‌عنوان بخش «آکادمی آموزش کارگاهی» در پیش‌نمایش ۲۷ اضافه شد.

**صفحات:**
- `academy.html` — فهرست: چهار ستون دوره، کارت دو جلسه، دربارهٔ جزوه، واژه‌نامهٔ ۱۰ واژه‌ای، ۴ سرفصل جلسه‌های بعدی، ۵ پرسش متداول.
- `academy.html?s=1` — جلسهٔ ۱: برش لیزری ورق فلزی (۸ سرفصل، ۳ جدول، ۶ نکتهٔ تکمیلی، ۵ ایمنی، 6 پرسش کارآموز).
- `academy.html?s=2` — جلسهٔ ۲: جوش و حکاکی لیزری (۴ سرفصل، ۱ جدول، ۶ نکتهٔ تکمیلی، ۴ ایمنی، ۶ پرسش کارآموز).

**فایل‌های جدید:** `academy.html`، `academy-data.js` (`window.SAHAND_ACADEMY`؛ ساختار: `meta, pillars, sessions[{id, slug, no, title, subtitle, level, duration, summary, objectives, topics[{id,title,lead,points,table?}], notes, safety, questions[{q,follow}], next}], faq, nextSessions, glossary`).

**فایل‌های تغییرکرده:** `site-extra.js` (مسیر `academy`، `CANON_QUERY["academy.html"]="s"`، رندررهای `academyIndexHtml/academySessionHtml/selAcademyHtml`، شاخهٔ `enhance` با JSON-LD `CollectionPage`/`TechArticle`/`FAQPage`، `navAcademy()` و پیوند فوتر)، `app.js` (رندرر `academy` در `renderers`)، `selection.css` (قواعد `.ac-topic`/`.ac-qa`)، همهٔ HTMLها (نسخهٔ کش `site-extra.js?v=27.4`، `app.js?v=27.3`، `selection.css?v=3`)، `tools/build-preview27-seo.mjs` (خواندن `academy-data.js` + افزودن `academy.html`، `?s=1`، `?s=2` به sitemap و llms/llms-full)، و `sitemap.xml`/`llms.txt`/`llms-full.txt`.

**قیدها:** نام‌های تجاری/کدهای شنیداری کلاس (FSCUT، BLT، WSX، BM، JCZ، SUP23، A&S، Hanli، Yaskawa، Delta، Raycus) با قید «نیازمند تأیید روی پلاک/کاتالوگ» آمده‌اند؛ عدد خارج از جزوهٔ کلاس ساخته نشده. صفحه `noindex,follow` مثل بقیهٔ پیش‌نمایش ۲۷ است.

**QA محلی:** فهرست ۴ ستون/۲ جلسه/۱۰ واژه/۵ FAQ؛ `?s=1` ۸ سرفصل/۳ جدول/۶ نکته/۵ ایمنی/۶ پرسش؛ `?s=2` ۴ سرفصل/۱ جدول/۶ نکته/۶ پرسش؛ canonical با `?s=`؛ موبایل ۳۹۰px بدون سرریز؛ ۰ خطای JS/کنسول؛ رگرسیون ۶ صفحهٔ دیگر سالم.

**بازگشت:** `git revert <sha>` برای commit همین دور. هیچ فایل قبلی حذف نشده است.


### انتشار آکادمی در پیش‌نمایش‌های ۲۱ تا ۲۶ (۲۰۲۶/۱۲/۲۰، commit 65201850)

محتوای آکادمی (همان `academy-data.js`) و رندرر/مسیر آن به شش پیش‌نمایش دیگر که معماری مشترک preview-19 را دارند منتقل شد: `preview-21`، `preview-22`، `preview-23`، `preview-24`، `preview-25`، `preview-26`.
- هر پیش‌نمایش: `academy.html` (بر پایهٔ `index.html` همان پیش‌نمایش: تم/انیمیشن خودش را حفظ می‌کند)، `academy-data.js`، `academy.css`.
- `site-extra.js` هر پیش‌نمایش: مسیر `academy`، `CANON_QUERY["academy.html"]="s"`، توابع کمکی `faNum`/`techTable`/`taskMeta`، رندررهای فهرست/جلسه، شاخهٔ `enhance` با JSON-LD، `navAcademy()` و پیوند فوتر.
- `app.js` هر پیش‌نمایش: رندرر `academy`؛ نسخهٔ کش HTMLها به `site-extra.js?v=21-25` و `app.js?...-academy` به‌روز شد.
- `sitemap.xml` (افزودن `academy.html`، `?s=1`، `?s=2`)، `llms.txt` و `llms-full.txt` (بخش آکادمی)، `manager-report.html` و `AI-HANDOFF.md` هر پیش‌نمایش به‌روز شد.
- QA محلی و زنده: هر شش پیش‌نمایش، `academy.html` (۴ ستون/۲ جلسه/۵ FAQ) و `?s=1` (۸ سرفصل/۳ جدول/۶ پرسش) و `?s=2`؛ ۰ خطای JS/کنسول؛ موبایل بدون سرریز؛ صفحهٔ اصلی/محصول سالم.
- بازگشت: `git revert 65201850` (فقط افزودنی؛ هیچ فایلی حذف نشده).

---

## Preview 28 — انیمیشن سه‌بعدی آموزشی فرایند برش لیزری (۲۰۲۶/۱۲/۲۰)

- **پایه:** کپی کامل از `preview-27` + افزودن صفحهٔ `cutting-3d.html`.
- **فایل‌های جدید:** `cutting-3d.html`، `cutting-3d.css`، `cutting-3d.js`، `assets/vendor/three.min.js` (r152، UMD، کپی از preview-26).
- **منبع محتوا:** جزوهٔ جلسهٔ ۱ آکادمی (`Laser-Training.pdf`)؛ نام برندها/مدل‌ها عمومی ذکر شده و در متن آکادمی نیازمند تأیید پلاک/کاتالوگ علامت‌گذاری شده است.
- **۱۱ مرحله (STEPS در cutting-3d.js):** overview، table، source، fiber، head، chiller، controller، gantry، zaxis، cutting، summary — هر مرحله `title`، `text`، `points[]`، `duration`، `cam`، `labels[]`، `glow[]`.
- **کنترل‌ها:** دکمه‌های قبلی/بعدی/پخش‌توقف/بازنشانی نما، ۱۱ نقطهٔ مرحله، نوار پیشرفت، کشیدن ماوس = چرخش، اسکرول = زوم، کلیدها: Space (پخش/توقف)، ← (بعد)، → (قبل)؛ `prefers-reduced-motion` پخش خودکار را خاموش می‌کند.
- **اتصال:** رندرر `"cutting-3d"` در `app.js`؛ `navCutting3d()` + پیوند فوتر + دکمه‌های آکادمی در `site-extra.js`؛ توکن‌ها `app.js?v=28.1` و `site-extra.js?v=28.1` در تمام HTMLها.
- **SEO:** `node tools/build-preview27-seo.mjs --preview=preview-28` (اسکریپت حالا `cutting-3d.html` را در صورت وجود به KEY_PAGES/llms اضافه می‌کند)؛ sitemap شامل `preview-28/cutting-3d.html` و `academy.html?s=1|2`.
- **بازگشت:** `git revert <sha>` (فقط افزودنی). حذف کامل صفحه: برداشتن پیوندهای `cutting-3d.html` از `site-extra.js`/nav/footer.
- **وضعیت:** منتشرشده روی GitHub Pages (preview-28 با `noindex,follow`).

---

## Preview 28 — جزوهٔ جامع آموزش لیزر + دورهٔ پیوستهٔ سایت (۱۴۰۵/۱۰/۰۱)

### خروجی‌ها
1. **جزوهٔ جامع (PDF، ۷۶ صفحه):** `preview-28/assets/academy/جزوه-جامع-آموزش-لیزر-صنعتی.pdf` (کپی ریشهٔ مخزن: `جزوه-آموزشی-جامع-لیزر-صنعتی.pdf`) — ۱٫۲۴ مگابایت.
2. **دورهٔ پیوستهٔ وب:** `academy.html?course=complete` با دادهٔ `course-data.js` (`window.SAHAND_COURSE`) و شش نمودار SVG در `assets/academy/course/`.
3. **بخش دانلود:** بلوک «ACADEMY» در `downloads.html` (رندرر `downloads()` در `site-extra.js`) برای دانلود مستقیم جزوهٔ جامع و جزوهٔ کارگاهی مدرس.

### منابع جزوه (۱۵ PDF)
`Laser-Training.pdf` (۲ جلسه)، `Laser-Training-Session-2.pdf`، `راهنمای جامع آموزش دستگاه‌های لیزر`، `assets/academy/راهنمای-آموزش-لیزر-صنعتی.pdf` (۲۱ صفحه)، `LaserCuttingMachineUserManualSAHAND (2).pdf` (۲۹ صفحه)، `raytools manuall.pdf` (۱۰۱ صفحه، XC3000S)، و ده مستند پژوهشی در `tools/_research/` (AKM مارکینگ، BLC تمیزکاری، BM111/BRM هد، BW210/HW980 جوش، JPT/Raycus سورس).
متن استخراج‌شده در `tools/_booklet_src/*.txt`؛ نکتهٔ مهم: لایهٔ متن فارسی PDFها به ترتیب بصری (معکوس) ذخیره شده و با `tools/_vis2log.py::convert_text` به ترتیب منطقی تبدیل می‌شود.

### ابزار ساخت (اسکریپت‌های جدید، قابل اجرای مجدد)
- `tools/booklet_kit.py` — موتور سند روان (`Doc`) با صفحه‌بندی، جدول شکسته با تکرار سرسطر، پانویس شناور، کادر نکته و برگهٔ پرسش.
- `tools/booklet_content.py` — متن تألیفی فارسی (فصل‌ها، پانویس‌ها، پاسخ‌ها، منابع، فهرست قطعات، ۷ مورد «نیازمند بررسی»).
- `tools/build_booklet_full.py` — مونتاژ جزوه: `python tools/build_booklet_full.py` → `جزوه-آموزشی-جامع-لیزر-صنعتی.pdf`. شامل `sanitize()` که نویسه‌های بیرون از فونت (لامبدا/پی، زیرنویس‌ها، بالانویس‌ها، فلش‌ها) را به معادل خوانا تبدیل می‌کند.
- `tools/build_laser_course.py` — سازندهٔ دورهٔ پیوسته (`course-data.js` + نمودارهای SVG).

### QA (انجام‌شده و تأییدشده)
- ساخت: ۷۶ صفحه، بدون خطا.
- رندر و سنجش پُرشدگی (`tools/_booklet_qa3.py`): **۰ صفحهٔ مشکل‌دار**؛ میانگین ۸٫۸٪، کمینه ۲٫۵٪، بیشینه ۱۴٫۵٪.
- بررسی فونت (`tools/_check_pdf_glyphs.py`): هیچ نویسه‌ای خارج از پوشش Vazirmatn در PDF نیست → بدون مربع ناشناس.
- سایت: `node --check preview-28/site-extra.js` سالم؛ `node tools/build-preview27-seo.mjs --preview=preview-28` → ۱۲۸ فایل، sitemap ۱۷۷ نشانی، llms بازتولید.

### کش و توکن
`site-extra.js?v=28.3` → `?v=28.4` در هر ۲۹ صفحهٔ HTML؛ `academy.html` هم به همان توکن یکسان رسید. `course-data.js?v=20261222.1` مطابق نسخهٔ خودش.

### منتشر نشد (سیاست انتشار)
- نشانی و تلفن‌های چاپی دفترچه (با اطلاعات تماس فعلی سایت مغایر است).
- متن/تصویر دارای حق نشر سازندگان ثالث (فقط ارجاع به منبع).
- اعداد به‌عنوان «کمینهٔ تنظیمات/برآورد عمومی»، نه دستور قطعی برای مدل خاص.

### بازگشت (Rollback)
- `git revert <sha>` — همهٔ تغییرات افزودنی‌اند؛ هیچ فایل کاربری حذف یا جای‌گزین نشد (جزوهٔ کارگاهی مدرس با نام خودش دست‌نخورده است).

### کارهای باقی‌مانده (برای نشست بعد)
1. افزودن پیوند جزوه به `AI-HANDOFF.md` سطح ریشه و صفحات `atlas.html`/`tech.html` (دکمهٔ «جزوهٔ جامع»).
2. درج `academy.html?course=complete` در sitemap به‌صورت URL صریح (اکنون از مسیر `academy.html` پوشش داده می‌شود).
3. اصلاح ابعادی باقی‌ماندهٔ محصولات `preview-19` طبق فهرست تسک‌های پیشین (`NEXT-SESSION-PROMPT.md`).
4. تبدیل جزوه به نسخهٔ وبِ فصل‌به‌فصل (هر فصل یک صفحهٔ مستقل با نشانی قابل اشتراک).

### تکمیل همان روز — اصلاح نمودارها، تأیید زنده و ارسال ایتا
- **bugfix (commit `f7397c35`):** `preview-28/assets/academy/course/system.svg` نامعتبر بود (یک `&` خام در متن SVG) → در صفحهٔ دوره تصویر شکسته با ارتفاع ۲۷px نمایش داده می‌شد. اصلاح شد و به هر شش نمودار `width="720" height="360"` اضافه شد تا اندازهٔ ذاتی/نسبت تصویر قطعی باشد. هر شش فایل با `minidom` اعتبارسنجی شدند.
- **تأیید زنده (متن‌محور، نه فقط HTTP 200):**
  - `downloads.html` → بلوک «ACADEMY» با سه پیوند (`جزوه-جامع-آموزش-لیزر-صنعتی.pdf`، `راهنمای-آموزش-لیزر-صنعتی.pdf`، `academy.html?course=complete`)؛ ۰ خطای کنسول.
  - `academy.html?course=complete` → عنوان و ۶ درس رندر؛ هر دو دکمهٔ دانلود موجود.
  - شش نمودار SVG → `content-type: image/svg+xml`، `viewBox="0 0 720 360"`، `parsererror = 0`.
  - جزوهٔ PDF روی Pages: `content-length` = ۱٫۲۴۳٫۰۳۷ بایت، `content-type` = application/pdf.
- **ارسال ایتا:** جزوهٔ PDF و چهار نشانی در گفت‌وگوی «Saved Messages» ایتا (`web.eitaa.com/#@Seyed7091`) ارسال شد — ساعت ۱۷:۰۸، با تأیید از پیش‌دادهٔ کاربر برای همین ارسال.
- **بازگشت:** `git revert f7397c35` (و `git revert 97673071` برای دور جزوه).
- **نکته برای نشست بعدی:** پس از هر تغییر دارایی (SVG/تصویر)، کش مرورگر (Cache-Control حدود ۶۰۰ ثانیه) ممکن است نسخهٔ قدیمی را نشان دهد؛ برای تأیید، ابتدا با پارامتر بی‌کش (`?v=...`) فایل را باز کن یا تا انقضای کش صبر کن.


---

## Preview 28 — افزودن محتوای کنترلر Raytools XC3000S (۲۰۲۶/۱۲/۲۲)

- **منبع:** `C:\Users\Sharif\Downloads\raytools manuall.pdf` — Raytools XC3000S Commissioning Manual V1.2 (۱۰۱ صفحه). متن استخراج‌شده در `tools/_raytools.json`.
- **tech.html:** بخش «کنترلر و سیستم حرکت (CNC / EtherCAT)» — داده در `tech-data.js` (`controller`) و رندرر `techControllerHtml` در `site-extra.js`.
- **atlas.html:** گروه عیب‌یابی «کنترلر CNC و EtherCAT» + گروه واژه‌نامهٔ «کنترلر و حرکت (CNC)» در `site-extra.js`.
- **academy.html:** جلسهٔ ۳ (`id: "3"`, slug `controller-commissioning`) در `academy-data.js` + ستون «کنترلر و راه‌اندازی»؛ لینک `academy.html?s=3` در sitemap.
- **brands.html:** بخش «برندهای سازگار با کنترلر XC3000S» (تابع `controllerCompat` در `site-extra.js`، مسیر `brands`)، اسکریپت `tech-data.js` به brands.html اضافه شد.
- **منتشر نشد:** رمز ابزار کانفیگ، اسکرین‌شات‌های نرم‌افزار، متن کپی‌رایت Raytools.
- **کش:** `app.js?v=28.2`, `site-extra.js?v=28.2`, `tech-data.js?v=28.2`, `academy-data.js?v=28.2`.
- **بازگشت:** `git revert <sha>`.


---

## Preview 28 — افزودن محتوای دفترچهٔ راهنمای دستگاه برش لیزر فایبر سهند (۲۰۲۶/۱۲/۲۲)

- **منبع:** `C:\Users\Sharif\Downloads\LaserCuttingMachineUserManualSAHAND (2).pdf` — «راهنمای استفاده از دستگاه برش لیزر فایبر»، شرکت فن‌آوران لیزر سهند، ۲۹ صفحه، ۵ فصل. متن استخراج‌شده در `tools/_sahand_manual.json` (۲۹ صفحه) و جدول‌ها در `tools/_sahand_tables.json`.
- **tech.html:** بخش «جدول پارامتر برش دستگاه‌های سهند (۳ تا ۲۰ کیلووات)» — داده در `tech-data.js` (`cuttingParams`: `powers[]` برای ۳/۶/۱۲/۱۵/۲۰ کیلووات با `carbon`/`stainless`، `columns`، `edge`، `note`، `source`) و رندرر `techCuttingParamsHtml` در `site-extra.js` (فراخوانی در `techIndexHtml` بعد از بخش کنترلر). دکمهٔ میان‌بر در `techGuideHtml` برای `t=cutting` به `tech.html#gx-cutting-params`.
- **atlas.html:** گروه عیب‌یابی «کنترلر ارتفاع BCS100 و خطاهای دستگاه برش» (۶ مورد) + گروه واژه‌نامهٔ «نرم‌افزار برش و راه‌اندازی (CYPCUT / BCS100)» (۱۵ اصطلاح) در `site-extra.js`.
- **academy.html:** جلسهٔ ۴ (`id: "4"`, slug `operation-maintenance`) در `academy-data.js` با ۶ سرفصل، ۴ جدول، ۴ نکته، ۷ نکتهٔ ایمنی و ۶ پرسش؛ ستون جدید «راه‌اندازی، نگهداری و عیب‌یابی» و افزودن `"4"` به ستون‌های فرایند/ایمنی/کنترلر؛ ۱۴ اصطلاح جدید در واژه‌نامهٔ آکادمی؛ `next` جلسهٔ ۳ به جلسهٔ ۴ اشاره می‌کند. متن معرفی در `app.js` و `taskMeta` در `site-extra.js` به‌روز شد.
- **منتشر نشد:** نشانی/تلفن‌های چاپی دفترچه (مغایر با اطلاعات تماس فعلی سایت) و اسکرین‌شات‌های نرم‌افزار.
- **کش:** `app.js?v=28.3`, `site-extra.js?v=28.3`, `tech-data.js?v=28.3`, `academy-data.js?v=28.3` در همهٔ ۲۹ HTML؛ sitemap/llms بازتولید شد (`academy.html?s=4`).
- **بازگشت:** `git revert <sha>` (فقط افزودنی؛ هیچ فایلی حذف نشده).
- **وضعیت:** منتشرشده روی GitHub Pages (preview-28 با `noindex,follow`).

---

## Preview 28 — پیوند جزوه، فصل‌بندی دوره و جدول‌های برش در دوره (۱۴۰۵/۱۰/۰۵)

- **انجام‌شده:**
  1. **هدر:** `navBooklet()` در `site-extra.js` پیوند «جزوهٔ جامع» → `academy.html?course=complete` را در `#main-nav` همهٔ صفحات اضافه می‌کند (پس از «انیمیشن ۳بعدی»).
  2. **tech.html و atlas.html:** `bookletCta()` بخش «جزوهٔ جامع آموزش لیزر صنعتی» با دکمهٔ دانلود PDF و پیوند دورهٔ وب را درج می‌کند (`#gx-booklet-cta`).
  3. **فصل‌به‌فصل:** هر فصل نشانی مستقل دارد: `academy.html?course=complete&ch=<id>` برای شش فصل `foundation, cutting, welding, marking, cleaning, components`. در نمای کامل، فهرست دوره و «پیوند مستقیم این فصل» (`.course-permalink`) به نشانی فصل می‌روند؛ در نمای فصل فقط همان درس + `.course-chapter-nav` (فصل قبل/بعد + فهرست کامل) نمایش داده می‌شود. `headEntries()` canonical فصل را با `&ch=...` می‌سازد (فقط برای id معتبر)؛ مسیر `academy` در `enhance()` عنوان/توضیح/JSON-LD (`LearningResource`) فصل را تنظیم می‌کند. `ch` نامعتبر → نمای کامل.
  4. **جدول‌های برش در دوره:** ماژول `cutting` در `course-data.js` فیلد `"tableRef": "cuttingParams"` دارد؛ `courseCuttingParamsHtml()` در `site-extra.js` جدول‌های ۳/۶/۱۲/۱۵/۲۰ کیلووات (فولاد کربنی + مستیل + تشخیص از روی لبه) را از `tech-data.js` رندر و به `tech.html#gx-cutting-params` ارجاع می‌دهد. `tech-data.js?v=28.3` به `academy.html` اضافه شد. نسخهٔ `course-data.js` → `20261226.1`.
  5. **sitemap/llms:** `tools/build-preview27-seo.mjs` حالا `academy.html?course=complete` و شش `&ch=...` را در sitemap و llms.txt/llms-full.txt می‌آورد. sitemap بازتولید شد (۱۸۴ نشانی، lastmod 2026-12-26).
  6. **کش:** `site-extra.js?v=28.5` در ۲۸ صفحهٔ HTML (manager-report.html صفحهٔ گزارش است و نسخهٔ اسکریپت ندارد).
- **تست (CDP، سرور محلی):** هدر پیوند جزوه دارد؛ CTA در tech/atlas؛ نمای کامل ۶ درس + ۶ permalink + ۱۱ جدول در درس برش؛ نمای فصل `cutting` فقط ۱ درس + canonical `?course=complete&ch=cutting` + عنوان «برش لیزری ورق فلزی — فصل ۲ از ۶» + ۵ جدول توان؛ نمای فصل `foundation`؛ `ch=nope` → نمای کامل؛ موبایل ۳۹۰px بدون سرریز افقی؛ ۰ خطای کنسول در همهٔ صفحات بررسی‌شده.
- **commit:** `c4fbd7f2`.
- **بازگشت:** `git revert c4fbd7f2` (فقط افزودنی؛ هیچ فایلی حذف نشد).
- **کارهای بعدی پیشنهادی:** (۱) افزودن `ch` به لینک‌های درس‌های دوره از `academy.html` و `tech.html`؛ (۲) افزودن دکمهٔ «نمایش فصل کامل» در ناوبری فصل‌ها؛ (۳) افزودن جدول‌های برش به PDF جزوه در صورت بازتولید؛ (۴) گزینهٔ سرعت پخش (۰٫۵×/۱×/۱٫۵×) و تمام‌صفحه برای `cutting-3d.html`؛ (۵) انیمیشن سه‌بعدی برای جوش/حکاکی/تمیزکاری.

---

## Preview 29 — صفحهٔ محصول مهندسی V14 برای همهٔ محصولات (۱۴۰۵/۱۰/۰۵)

- **مبنا:** کپی کامل از `preview-28`. پیش‌نمایش‌های ۱۹ تا ۲۸ دست‌نخورده‌اند.
- **منبع طراحی:** چت اشتراکی مدیریت (`chatgpt.com/share/6b26257b-1c68-83ed-9a9c-576671bcdc30`) که ساختار نسخهٔ V14 صفحهٔ محصول را برای دستگاه `DZ3015S` تعریف کرده بود. فایل HTML اصلی V9–V14 روی دیسک یافت نشد؛ ساختار از متن چت بازسازی و برای همهٔ خانواده‌ها تعمیم داده شد.
- **ساختار ثابت یازده‌بخشی هر صفحهٔ محصول:** (۱) هیرو: تصویر + نشان مدل روی نوار قرمز + چهار مشخصهٔ کلیدی + CTA؛ (۲) معرفی محصول؛ (۳) شناسنامهٔ فنی با چهار محور (مشتریان هدف، شاسی، پل، زیرساخت و ایمنی)؛ (۴) اجزای دستگاه و مزایا؛ (۵) سرعت و توان برش (جدول‌ها)؛ (۶) کاربردهای صنعتی؛ (۷) راهنمای انتخاب پیش از خرید؛ (۸) ابعاد و الزامات نصب؛ (۹) خدمات و پشتیبانی؛ (۱۰) پرسش‌های متداول؛ (۱۱) استعلام خرید.
- **فایل‌های جدید:** `product-v14.css` و `product-v14.js` (رندرر هر ۸ دسته: cutting, welding, marking, cleaning, source, head, parts, consumables). داده از `data.js` + `selection-data.js` + `tech-data.js`.
- **دامنهٔ پوشش:** ۹۷ محصول؛ `product.html?code=…` و ۹۷ فایل `products/*.html` همگی `product-v14.css`/`tech-data.js`/`product-v14.js` را تزریق کرده‌اند.
- **تغییرات وابسته (فقط preview-29):** `site-extra.js` وقتی `#pv14-root` هست بلوک‌های اضافی/FAQ قدیمی را رد می‌کند؛ `app.js?v=28.3`؛ `site-extra.js?v=29.1` در ۱۳۳ فایل؛ `<link product-v14.css?v=1>` و `<script product-v14.js?v=1>` و `tech-data.js?v=28.3` در ۹۸ فایل محصول؛ sitemap/robots/llms بازتولید (۱۸۴ نشانی).
- **تست (CDP، سرور محلی، ۱۲۸۰×۹۰۰):** sweep روی همهٔ ۹۷ کد → `#pv14-root` با ۱۲ بخش، ۰ کنسول‌خطا؛ آزمون ۱۲ فایل دوقلوی `products/*.html` سبز؛ پوشش viewportهای ۱۴۴۰/۱۰۲۴/۷۶۸/۳۹۰ بدون سرریز؛ ۱۹ صفحهٔ کلیدی سایت با ۰ خطای JS. (۳ مورد `CH-S&A-…` صرفاً خطای escape در URL آزمون بود؛ با `encodeURIComponent` تأیید شد.)
- **قواعد:** اعداد با برچسب «کمینهٔ تنظیمات / برآورد عمومی — نیازمند تأیید فنی»؛ صفحات با `noindex,follow`.
- **بازگشت:** `git revert <sha>` (افزودنی محض؛ هیچ فایلی حذف نشد).


---

## Preview 30 — پیکربندی هوشمند به‌جای جدول‌های توان (۱۴۰۵/۱۰/۰۶)

- **مبنا:** کپی کامل از `preview-29`؛ `preview-19` تا `preview-29` دست‌نخورده‌اند.
- **درخواست:** «پیش‌نمایش ۳۰ دقیقاً مثل ۲۹، با این تفاوت که به‌جای جدول‌های پایین، دستگاه هوشمند شود؛ یک چیزی روی مدل سورس و توان پیش‌فرض باشد و مشتری با توجه به کارکردی که می‌خواهد، دستگاه کاستومایز‌شدهٔ خودش را ببیند.»
- **تغییر اصلی:** در هر ۹۷ صفحهٔ محصول بخش `#pv14-speed` (جدول‌های توان/سرعت) حذف و با بخش `#pv14-config` (SMART CONFIGURATOR) جایگزین شد. ساختار صفحه ۱۲ بخش شد: hero, intro, idCard, components, **config**, applications, guide, install, services, faq, related, cta.
- **فایل‌های جدید:** `product-v30.js` (کپی `product-v14.js` + موتور پیکربندی: `CFG`, `cfgCutting`, `cfgWelding`, `cfgMarking`, `cfgCleaning`, `cfgSource`, `cfgHead`, `cfgParts`, `cfgConsumables`, `cfgDefaults`, `configuratorBlock`, `bindConfigurator`) و `product-v30.css` (کپی `product-v14.css` + بخش «05 · SMART CONFIGURATOR»). `product-v14.css/js` در پوشه باقی مانده‌اند (حذف نشده) ولی ارجاعی ندارند.
- **تزریق:** `product.html` + ۹۷ فایل `products/*.html` → `product-v30.css/js?v=1` (۹۸/۹۸). `sitemap/robots/llms` با `tools/build-preview27-seo.mjs --preview=preview-30` بازتولید شد (۱۸۴ نشانی).
- **هشت دسته:** cutting (جنس+ضخامت → توان/مدل/سورس/هد/چیلر/کنترلر + جدول پارامتر برش در صورت وجود)، welding (نوع کار+جنس+ضخامت → خانوادهٔ handheld/QCW/jewelry/gantry/robot + گاز محافظ)، marking (جنس+اثر+فرم → ML-001…ML-008 + سورس فایبر/MOPA/UV)، cleaning (آلودگی+شدت → CL-001…CL-004)، source (وات → سورس + هد/چیلر)، head (کیلووات → هد، شامل CH003/CH004/CH005/CP-RAY-BM115)، parts (کیلووات → چیلر)، consumables (هد+ضخامت → نازل تک‌لایه/دولایه).
- **پیش‌فرض از خود محصول:** `cfgDefaults` از `SAHAND_SELECTION.powerMap` (توان، family، model) استفاده می‌کند؛ نشان «✓ این دستگاه با نیاز شما سازگار است» وقتی مدل پیشنهادی = محصول صفحه باشد.
- **تعامل:** `[data-cfg-field]` (input/change → رندر مجدد)، `[data-cfg-preset]`، `[data-cfg-quote]` → `sessionStorage["sahand-preview-27-power"]` + باز کردن `#quote-dialog`، `[data-add-inquiry]` → همان سبد استعلام `app.js`. خارج از بازه → کارت «فراتر از بازهٔ جدول عمومی» + دکمهٔ استعلام.
- **تست (CDP، سرور محلی):** sweep ۹۷/۹۷ کد سالم (۱۲ بخش، `#pv14-config`، بدون `#pv14-speed`، ۰ خطای JS)؛ ۷ دوقلوی `products/*.html` سالم؛ آزمون تعاملی (CT-001 استیل ۶mm → ۲kW؛ فولاد ۴۰mm → فراتر از بازه؛ پریست ۱۲mm → ۳kW + ۸ ستون پارامتر؛ کلیک استعلام → دیالوگ باز با خلاصه؛ سبد استعلام → localStorage؛ WL-001 جواهرات/چنلی/رباتیک → WL-009/WL-010/WL-008؛ ML-001 پرتابل/شیشه → ML-005/UV؛ CH002 ۱۲kW → BM115E/CH005/BM115؛ FS004 ۱۲kW → بزرگ‌ترین سورس + BM115E + چیلر ۱۲۰۰۰؛ CN001 → دولایه)؛ چیدمان ۱۴۴۰/۱۰۲۴ دو‌ستونی و ۷۶۸/۳۹۰ تک‌ستونی بدون بریدگی؛ ۸ صفحهٔ کلیدی ۰ خطای JS.
- **قواعد:** برچسب «برآورد عمومی – نیازمند تأیید فنی»؛ `noindex,follow`؛ هیچ فایلی حذف نشد.
- **بازگشت:** `git revert <sha>`.
## Preview 31 — صفحهٔ محصول مطابق مرجع مدیریت (۱۴۰۵/۱۰/۰۶)

- مبنا: کپی `preview-30`. تغییرات این کار فقط برای `preview-31` است؛ preview-19 تا preview-30 دست‌نخورده‌اند.
- قالب هر محصول: هیرو + ناوبری درون‌صفحه + ۱۰ بخش شماره‌دار (معرفی، شناسنامهٔ فنی، اجزا، عملکرد، کاربردها، راهنمای انتخاب، آماده‌سازی نصب، خدمات، FAQ، درخواست). پیکربندی‌کنندهٔ Preview 30 در این نسخه نمایش داده نمی‌شود تا ترتیب/ظاهر مطابق تصاویر مرجع مدیریت بماند.
- پوشش کد: ۹۷ محصول در `product.html` و ۹۷ فایل `products/*.html`؛ هشت خانواده (برش، جوش، مارکینگ، تمیزکاری، سورس، هد، قطعات/چیلر، نازل/مصرفی). محتوای دوزبانه در `product-content.js` و صفحه‌ساز/سبک در `product-v31.js` و `product-v31.css`.
- ویژگی‌های مطابق مرجع: شناسنامهٔ چهارمحوره؛ کارت‌های اجزا؛ جدول عملکرد برش با دو حالت «سرعت مرجع دستگاه/مقایسهٔ توان‌های مختلف» و چهار جنس (فولاد کربنی، استنلس، آلومینیوم، برنج)؛ برای جنس بدون دادهٔ تأییدشده عدد سرعت ساخته نمی‌شود؛ ۴ کارت کاربرد با SVG خطی داخلی؛ راهنمای نیاز تولید در برابر زیرساخت؛ نقشه/شماتیک نصب با تصریح تفاوت سطح کاری با ابعاد بدنه؛ خدمات، FAQ و فرم نمایشی که به سامانهٔ فروش وصل نیست.
- مشکل رندر اولیه: `powerOf` در فایل جدید تعریف نشده بود؛ تابع از `SAHAND_SELECTION.powerMap` و نام محصول اضافه شد. پس از اصلاح، مرورگر محلی در ۱۰ کد نمونه ۱۱ ناحیه را نشان داد و تب ۶kW/استنلس و پیام فرم نمایشی کار کردند. `node --check` برای فایل‌های JS موفق شد. ابزار SEO اجرا شد: ۱۲۸ صفحهٔ noindex و ۱۸۴ URL sitemap. sweep تمام ۹۷ کد و بررسی دیداری دسکتاپ هنوز باید انجام شود؛ ادعای تأیید کامل نکنید.
- آزمون تعاملی: کلیک تب توان ۶kW و استنلس جدول را با ردیف‌های متناظر عوض کرد؛ ارسال فرم فقط پیام نمایشی داد و داده‌ای ارسال نکرد.
- آزمون sweep نهایی پس از تغییرات عملکرد: تمام ۹۷ کد از مسیر `product.html?code=…` با ۱۱ ناحیه، عنوان، کارت اجزا و FAQ رندر شدند؛ ۷ مسیر مستقیم `products/*.html` (از جمله کد دارای `&`) هم تأیید شدند.
- انتشار: commit `b934e338` روی `main` push شد. بعد از آماده شدن Pages، CT-004، WL-001، ML-004، CH-S&A-6000، `products/CT-004.html` و `manager-report.html` از دامنهٔ عمومی باز شدند؛ عنوان/ساختار صفحه‌های محصول در DOM زنده بررسی شد.
- برای تکرار: سرور محلی `node tools/serve.mjs 8765 .`; نمونه `http://localhost:8765/preview-31/product.html?code=CT-004`. در لاگ مرورگر، خطاهای اولیهٔ preload خود برنامه و خطای `powerOf` پیش از اصلاح وجود داشتند؛ بعد از اصلاح در بارگذاری‌های نمونه خطای تازه‌ای ثبت نشد.
- گزارش تفصیلی کاربرپسند: `manager-report.html`, بخش Preview 31. هیچ فایلی در این مرحله حذف نشده است. برای بازگشت پس از انتشار، `git revert <sha>`.
- باقی‌ماندهٔ QA: بررسی دیداری در viewport دسکتاپ بزرگ هنوز انجام نشده است؛ محیط مرورگر فعلی در عرض موبایل (حدود ۳۲۸px) بود. انتشار عمومی انجام شده؛ اگر QA دسکتاپ باعث اصلاح شد، فقط Preview 31 تغییر کند.

## نمونهٔ تک‌صفحه‌ای CT-010 با الگوی فایل مدیریت — 2026-12-27

- دامنهٔ این مرحله فقط صفحهٔ `preview-31/products/CT-010.html` است؛ بقیهٔ صفحات محصول تغییر رفتاری نگرفته‌اند. فایل مرجع Desktop فقط خوانده شد و دست‌نخورده ماند.
- در همان بخش عملکرد، پیکربندی‌گر جنس/ضخامت به صفحه افزوده شد و به‌روزرسانی زندهٔ توان پیشنهادی، مدل‌های دستگاه، سورس، هد، چیلر، کنترلر و پارامتر شروع برش فعال است. جدول مرجع موجود هم حفظ شده است.
- برای CT-010 ده جزء توضیح‌دار نمایش داده می‌شود. لینک فروش مستقیمِ ثبت‌شده: سورس `FS006`، هد `CH001`، کنترلر `CTRL-FSCUT2000C` و چیلرهای `CC003`/`CC006`. نازل و اپتیک به دستهٔ مصرفی‌ها وصل است؛ اجزای یکپارچه‌ای که صفحهٔ فروش مستقل ندارند به فرم استعلام CT-010 وصل شده‌اند.
- سربرگ سفیدِ مرجع فقط برای CT-010 اعمال شده؛ رنگ و قالب بخش‌های دیگر دست نخورده است. کد صفحه با cache key جداگانه بارگذاری می‌شود.
- آزمون محلی: `node --check preview-31/product-v31.js` و `git diff --check` موفق؛ در مرورگر محلی ۱۰ کارت جزء، ۱۱ لینک جزء، فرم پیکربندی و تغییر توان ۳→۶ کیلووات برای فولاد کربنی ۲۰ میلی‌متر و ۱۲ کیلووات برای استنلس ۲۰ میلی‌متر بررسی شد. در viewport در دسترس ۳۲۸px سرریز افقی و خطای تازهٔ صفحه دیده نشد.
- محدودیت تطبیق داده: فایل مرجع عنوان `DZ3015S` دارد، اما رکورد کاتالوگ CT-010 در Preview 31 عنوان/مدل `4020` و `3015 pro` دارد. این نام عمداً عوض نشد تا دادهٔ محصول تأییدنشده جایگزین نشود.
- تغییر این مرحله هنوز commit یا منتشر نشده است؛ برای بازبینی محلی از `http://127.0.0.1:8765/preview-31/products/CT-010.html` استفاده کنید. پیش از انتشار، تطبیق نام مدل و بررسی دیداری دسکتاپ لازم است. بازگشت پس از commit با `git revert <sha>` انجام می‌شود.

### افزودن نمای مهندسی کلیکی و چرخشی CT-010 — 2026-12-27

- در `#pv31-parts` صفحهٔ CT-010، کارت‌های ساده با نمای مهندسی مطابق مرجع جایگزین شدند: فهرست ده‌تایی اجزا، تصویر مفهومی دستگاه، نشانگرهای کلیکی روی تصویر، شرح نقش و نکتهٔ انتخاب هر جزء و لینک فروش/استعلام.
- تصویر جدید `assets/ct010-engineering-explorer-v1.png` با ابزار تصویرسازی ساخته شد؛ هیچ فایل قبلی بازنویسی یا حذف نشد. تصویر صریحاً مفهومی است و به‌عنوان نقشهٔ CAD یا تأیید چیدمان واقعی معرفی نمی‌شود.
- تب مدل سه‌بعدی مفهومی با بارگذاری تنبل Three.js اضافه شد؛ کاربر می‌تواند مدل را آزادانه با کشیدن بچرخاند و روی قطعات مدل کلیک کند. تصویر برچسب‌دار هم جداگانه حفظ شده است؛ هیچ‌کدام مدل CAD دقیق دستگاه نیست.
- cache key صفحهٔ CT-010 به `product-v31.css?v=2` و `product-v31.js?v=4` افزایش یافت تا مرورگر نسخهٔ جدید را بار کند.
- اعتبارسنجی محلی: `node --check preview-31/product-v31.js` و `git diff --check` موفق شدند؛ مرورگر ۱۰ جزء/۱۰ نشانگر و دست‌کم یک لینک فروش برای هر جزء را دید؛ انتخاب فهرست و نشانگر، جزئیات درست را نشان داد؛ مدل WebGL بارگذاری شد و کلیک روی بستر، «میز و بستر برش» را انتخاب کرد. چرخش زاویه‌ای و drag بررسی شد. تصویر ۱۵۸۶px بار شد؛ در viewport موجود ۳۲۸px سرریز افقی و خطای تازهٔ صفحه دیده نشد. دسکتاپ بزرگ هنوز بررسی نشده است.
- این تغییر محلی است و هنوز commit/push نشده؛ بازگشت پس از commit با `git revert <sha>` امکان‌پذیر است.

### تکمیل Exploded View تعاملی و لینک اختصاصی اجزا — 2026-12-27

- نمای سه‌بعدی CT-010 اکنون ده گروه قابل‌جداشدن دارد: سورس، هد، دروازه/حرکت، کنترلر، چیلر، میز، گاز، مکنده، مصرفی‌ها و ایمنی. شماره‌های ۱ تا ۱۰ روی قطعات و خط‌های راهنما، اجزا را به فهرست توضیحات وصل می‌کنند.
- کنترل «نمای انفجاری / نمای مونتاژشده» با جداسازی نرم اضافه شد. مدل با drag می‌چرخد و کلیک روی خود قطعه یا نشان شماره‌دار، شرح همان قطعه را باز می‌کند. نشانگرهای تصویر مرجع نیز با محل اجزا در تصویر تطبیق داده شدند.
- برای اجزای دارای رکورد، لینک مستقیم به صفحهٔ محصول ثبت است: `FS006`, `CH001`, `CTRL-FSCUT2000C`, `CC003` و `CC006`. قطعات یکپارچهٔ بدون صفحهٔ مستقل، هرکدام لینک استعلام مجزا با `component` مختص همان جزء دارند؛ نازل‌ها به دستهٔ مصرفی‌ها می‌روند.
- cache key صفحهٔ CT-010 به `product-v31.css?v=3` و `product-v31.js?v=5` افزایش یافت. فایل تازه یا حذف‌شده‌ای در این گام وجود ندارد.
- اعتبارسنجی محلی: `node --check` و `git diff --check` موفق؛ صفحه ده بخش و یازده لینک دارد؛ مدل WebGL بار می‌شود؛ انتخاب جزء با کلیک و تغییر حالت انفجاری/مونتاژشده کار می‌کند؛ در مرورگر محلی خطای JavaScript تازه دیده نشد.
- این مدل، نمای انفجاری مفهومی برای معرفی نقش قطعات است؛ جای‌گذاری، ابعاد و اتصالات دقیق کارخانه‌ای بدون فایل CAD/نقشهٔ سازنده قابل تأیید نیست. انتشار در commit `856f3fe4` انجام شد؛ صفحهٔ عمومی `https://alisonsasan-png.github.io/sahandlaser/preview-31/products/CT-010.html` باز شد و عنوان تب، ۱۰ جزء، ۱۱ لینک، مدل WebGL و نبود خطای JavaScript تازه بررسی شد. بازگشت با `git revert 856f3fe4`.

## الگوی صفحهٔ مهندسی برای CT-001 — 2026-12-28

- صفحهٔ `preview-31/products/CT-001.html` مطابق الگوی مرجع تک‌میز 3015 کامل شد؛ بخش اجزا همان چیدمان فهرست/تصویر/جزئیات، نشانگرهای کلیکی، چرخش تصویر و مدل سه‌بعدی مفهومی را دارد.
- تصویر مستقل `assets/ct001-engineering-explorer-v1.png` بر پایهٔ عکس واقعی CT-001 ساخته شد. عکس اصلی محصول و دیگر فایل‌ها حفظ شدند.
- ده جزء با توضیح و نکتهٔ تطبیق ثبت شده‌اند. اجزای دارای محصول قابل فروش به صفحهٔ همان قطعه لینک دارند؛ اجزای یکپارچه به استعلام اختصاصی CT-001 می‌روند و نازل/اپتیک به دستهٔ قطعات مصرفی.
- پیکربندی‌گر هوشمند هم روی همان صفحه فعال است: پیش‌فرض فولاد کربنی ۸ میلی‌متر/۱٫۵ کیلووات؛ تغییر به ۱۲ میلی‌متر، توان ۳ کیلووات، مدل‌های متناسب، سورس/هد/چیلر/کنترلر و نقطهٔ شروع پارامتر برش را نشان می‌دهد.
- صفحهٔ CT-001 برای بارگذاری کد جدید به `product-v31.js?v=3` ارتقا یافت؛ هیچ صفحهٔ دیگر در این گام cache key تازه نگرفت.
- توان پیشنهادی این رکورد ۱٫۵ کیلووات است؛ یادداشت سورس CT-001 با همین توان هماهنگ شد. مدل CT-001 در فهرست با نام SH3015 نگه داشته شد و با DZ3015S یکی فرض نشد.
- انتشار نمای اجزا در commit `495dbe61` و پیکربندی‌گر در commit `a2190da5` انجام شد. نسخهٔ عمومی GitHub Pages با query تازه باز شد: JS نسخهٔ ۳، تصویر ۱۵۳۶px، ۱۰ جزء، ۱۰ نشانگر، ۱۱ مقصد پیوند و canvas سه‌بعدی بار شدند. پیش‌فرض ۱٫۵ کیلووات و تغییر به ضخامت ۱۲ میلی‌متر/۳ کیلووات همراه با اجزا و پارامتر آغاز برش بررسی شد. در viewport موبایل ۳۲۸px عرض سند ۳۱۳px بود و سرریز نداشت. CT-010 هم بدون تغییر رفتاری بار شد. rollback پیکربندی‌گر: `git revert a2190da5`; rollback کل صفحهٔ CT-001: `git revert a2190da5 495dbe61`.
- محدودیت: تصویر و مدل نمای آموزشی مفهومی‌اند، نه CAD یا تأیید چیدمان کارخانه. بازگشت کامل صفحه با `git revert a2190da5 495dbe61`.

## اصلاح Exploded View برای همهٔ خانواده‌ها — ۱۴۰۵/۱۰/۰۷

- بخش اجزای صفحهٔ محصول دیگر از عکس اصلی دستگاه برای تصویر اکسپلود استفاده نمی‌کند. تصویرهای مستقل و مفهومی برای برش، جوش، مارکینگ، تمیزکاری، سورس، هد، چیلر/قطعات و نازل/مصرفی در `assets/exploded-view/` قرار دارند؛ نسخهٔ JPEG برای وب و PNG اصلی هر دو حفظ شده‌اند.
- نشانگرهای شماره‌دار هر تصویر به فهرست اجزای همان خانواده وصل‌اند. انتخاب نشانگر، انتخاب از فهرست و کلیک روی خود تصویر شرح قطعه و لینک فروش/استعلام متناظر را به‌روز می‌کند. نشانگرها وضعیت `aria-pressed` دارند.
- `product.html` نسخهٔ CSS را به `product-v31.css?v=3` افزایش داد؛ نسخهٔ JS در اصلاح مسیر CT-004 به `product-v31.js?v=5` رسید. طرح کلی صفحه و عکس اصلی محصول دست‌نخورده ماند.
- بررسی محلی هشت خانواده با کدهای CT-001، WL-001، ML-001، CL-001، FS001، CH001، CC001 و CN001 انجام شد: تصویرها بار شدند، تعداد نشانگرها با اجزای صفحه برابر بود، انتخاب قطعه و کلیک روی تصویر کار کرد و در viewport موبایل ۳۲۸px سرریز افقی دیده نشد.
- محدودیت مهم: تصویرها در سطح خانواده مشترک و مفهومی‌اند؛ جزئیات یا محل دقیق قطعه در یک مدل کارخانه‌ای را اثبات نمی‌کنند. سازگاری نهایی باید با مشخصات همان مدل تأیید شود. هیچ فایل قبلی حذف نشده است.
- انتشار در زنجیرهٔ commitهای `9146324b`, `daa9e1cc`, `2fcec244` روی `main` انجام شد؛ Pages برای `2fcec244` با موفقیت تکمیل شد.
- مسیر ویژهٔ DZ3015S که از `product.html?code=CT-004` به `products/CT-004.html` می‌رود هم به تصویر مستقل برش وصل شد؛ شش نشانگر با فهرست همین صفحه هماهنگ‌اند و لینک قطعات در بخش جزئیات نمایش داده می‌شود. برای جلوگیری از کش قدیمی، URL اسکریپت اختصاصی این صفحه هم نسخه‌گذاری شد.
- هدایت `CT-004` پیش از بررسی ریشهٔ عمومی صفحه انجام می‌شود تا query عمومی نیز به پروندهٔ DZ3015S برسد، نه رکورد کاتالوگی قدیمی SH6020؛ صفحه‌های دیگر همچنان از قالب عمومی محصول استفاده می‌کنند.
- بررسی عمومی: لینک `product.html?code=CT-004` به `products/CT-004.html` رفت و تصویر اکسپلود ۱۵۳۶px، شش جزء، شش نشانگر و لینک‌های قطعه بار شدند. `product.html?code=WL-001` هم JS نسخهٔ ۵، CSS نسخهٔ ۳، تصویر مستقل جوش ۱۵۳۶px، هشت جزء/نشانگر و پیوندهای قطعات را نشان داد؛ هر دو در viewport ۳۲۸px بدون سرریز بودند.
- بازگشت کامل این قابلیت: `git revert 2fcec244 daa9e1cc 9146324b`. هیچ فایل قبلی حذف نشده است.

## اصلاح جدید — اکسپلود اختصاصی تمام مدل‌های برش و جوش — ۱۴۰۵/۱۰/۰۷

- برای ۱۳ مدل برش `CT-001` تا `CT-013` و ۱۳ مدل جوش `WL-001` تا `WL-010` و `WELD-1500/2000/3000` تصویر جداگانه در نظر گرفته شد. تصویرهای صفحات عمومی به صورت JPEG فشرده سرو می‌شوند و PNGهای مستر نگه‌داری شده‌اند؛ صفحهٔ اختصاصی `CT-004`/`DZ3015S` از تصویر WEBP موجود در HTML مرجع همان صفحه استفاده می‌کند. جزئیات در `exploded-product-manifest.json` است.
- `product-v31.js` اکنون بر اساس `p.code` تصویر مختص هر مدل را انتخاب می‌کند. صفحات برش/جوش توضیح اجزای متناسب با نوع دستگاه، نشانگرهای کلیکی، انتخاب از فهرست، کنترل چرخش و لینک قطعه/دسته دارند. ساختارهای روتاری، لوله‌بر، کابین‌دار، QCW، جواهرات، حروف کانالی و رباتیک جداگانه لحاظ شده‌اند.
- صفحهٔ اختصاصی DZ3015S در `products/CT-004.html` از تصویر مرجع داخل HTML نمونه استفاده می‌کند. شش نشانگر با اجزای نمایشی هم‌ترازند و اجزای انتخاب‌شده توضیح و لینک دارند. لینک‌های سورس ۳ کیلووات، هد BT240S، کنترلر FSCUT2000C و چیلر CWFL-3000 به صفحات فروش متناظر می‌روند؛ نسخهٔ عمومی JS برابر ۷ و اسکریپت همین صفحه برابر ۶ است.
- انتشار عمومی تأیید شد: GitHub Actions برای commitهای `0398f5e9` و `1a48ab8b` با موفقیت تمام شد. همهٔ ۲۶ تصویر معرفی‌شده در manifest از دامنهٔ Pages پاسخ ۲۰۰ دادند؛ مرورگر عمومی CT-003، CT-009، WL-005، WL-008، WL-009 و WELD-3000 را با تصویر ۱۵۳۶px و شمار درست اجزا/نشانگرها بار کرد. CT-004 به صفحهٔ DZ3015S هدایت شد؛ تصویر مرجع ۱۵۳۶px، شش نشانگر هم‌تراز و لینک‌های سورس ۳kW، هد BT240S، کنترلر FSCUT2000C و چیلر CWFL-3000 زنده‌اند. کلیک نشانگر کنترلر و چرخش در نسخهٔ عمومی آزمایش شد. فایل‌های قبلی حذف نشده‌اند؛ بازگشت کد و تصاویر با `git revert 1a48ab8b 0398f5e9` ممکن است.
- محدودیت دقت: این تصویرسازی‌ها از عکس محصول و قیدهای مدل به‌عنوان مرجع ساخته شده‌اند و نمای مفهومی بیرونی‌اند؛ CAD یا جانمایی قطعی قطعات داخلی نیستند. جزئیات و سازگاری قبل از فروش باید با نقشه/BOM سازنده تأیید شود.
- بازگشت: `git revert <commit>` مربوط به این تغییر Preview 31؛ فایل‌های قبلی حذف نشده‌اند.

## Preview 32 — نمای انفجاری با عکس واقعی کاتالوگ — ۲۰۲۶-۱۲-۲۹

- اصلاح قبلی لازم بود: چیدمان کارت‌محور، اکسپلود ویو نبود. اکنون دستگاه در مرکز و عکس‌های واقعی قطعات موجود در مخزن پیرامونش جداشده و با خطوط راهنما نمایش داده می‌شوند.
- روی هر جزء می‌توان کلیک کرد؛ فهرست، شماره روی عکس، توضیح و لینک فروش همان قطعه هم‌زمان تغییر می‌کنند. تصویر دستگاه و تصویر قطعه بزرگ‌نمایی می‌شوند.
- این قابلیت روی ۴۰ محصول دستگاهی اعمال شده: ۱۳ برش، ۱۳ جوش، ۹ مارکینگ و ۵ تمیزکاری. صفحات خود قطعات در دامنهٔ این قابلیت نیستند.
- برای قطعه‌ای که عکس واقعی ندارد، جایگاه خالی و برچسب نبود عکس نمایش داده می‌شود. تصویر ساختگی ساخته یا استفاده نشده است. تصاویر کنار دستگاه صرفاً برای شناخت اجزا هستند و تطبیق قطعه با BOM/نقشهٔ همان مدل باید جداگانه تأیید شود.
- نمای انفجاری یک ترکیب تصویری تعاملی دوبعدی است؛ فایل CAD یا جانمایی داخلی تأییدشده نیست. تصویرهای مفهومی قبلی حفظ شده‌اند اما در این ترکیب تازه استفاده نمی‌شوند.

## Preview 34 — وضعیت تحویل و ادامهٔ کار (۱۴۰۵/۱۰/۰۹)

- پوشهٔ Preview 34 در GitHub Pages منتشر شده است؛ commitهای `bbb2a6b` و `3da7366` روی `main` قرار دارند.
- نمای اکسپلود واقعی در ۴۰ صفحهٔ دستگاهی برش، جوش، مارکینگ و تمیزکاری قرار دارد؛ صفحات قطعات جدا هستند.
- فایل `real-component-photo-manifest.json` مسیر/منبع/مدل مرجع/محدودیت هر عکس را ثبت می‌کند. هیچ‌یک از عکس‌های فروشنده به‌عنوان BOM قطعی دستگاه معرفی نشود.
- به‌روزرسانی‌های جدید عکس‌های سازنده شامل JPT CL2، JPT M7، JPT SEAL 355، Sino-Galvo cleaning/marking/F-theta و JCZ LMCV4 هستند. عکس UV سه‌وات، اثبات‌کنندهٔ سورس پنج‌وات ML-004 نیست؛ لنز 1064nm برای UV قابل تعمیم نیست.
- بررسی نحوی JS و JSON موفق است. CT-004/DZ3015S در Chrome محلی بار شد. آزمون دیداری کامل همهٔ صفحات، بررسی مجوز استفادهٔ تجاری عکس‌های ثالث و تطبیق BOMها هنوز باقی‌اند.
- پوسته‌های Preview 35/36/38/39 با موتور مشترک Preview 34 ساخته و منتشر شده‌اند؛ پوستهٔ آموزشی Preview 40 و داشبورد Preview 41 هم منتشر شده‌اند. تست ایستا/رفتاری انجام شده، اما بازبینی دیداری کامل همهٔ صفحه‌ها در مرورگر هنوز لازم است.
- در ۲۰۲۶-۱۲-۳۰ فایل‌های SEO Preview 34 با `node tools/build-preview27-seo.mjs --preview=preview-34` دوباره ساخته شدند؛ ۱۸۶ URL در sitemap است و robots/llms به مسیر Preview 34 اشاره می‌کنند. ۱۲۸ صفحه هنوز noindex هستند؛ این وضعیت برای پیش‌نمایش است و مجوز index عمومی نیست.
- بکاپ snapshot کامل در `C:\SahandLaser-Work-Backup-2026-12-30\project` ساخته شد: ۶٬۲۲۲ فایل، ۲۷۷ پوشه، حدود ۱٫۳۰۴ گیگابایت؛ کپی بدون حذف و با پوشهٔ `.git` انجام شد. جزئیات بازیابی در `C:\SahandLaser-Work-Backup-2026-12-30\BACKUP-README.md` است.
- صفحهٔ `preview-40/learning-lab.html` به‌عنوان درس دیداری غنی‌تر اضافه شد: چهار صحنهٔ مجزا (برش، جوش، مارکینگ، تمیزکاری)، چهار مرحله برای هرکدام، پخش/مکث/قبل/بعد، شرح قطعات و پیوند فروش/دسته/استعلام با هشدار BOM. لینک کنترلر FSCUT به‌عنوان کنترلر مارکینگ حذف شد؛ SKU مستقل هد جوش، اسکن‌هد مارکینگ و F-theta مارکینگ در فهرست فعلی تأیید نشده‌اند.
- `preview-40/academy/sources.html` منابع رسمی Raycus QCW، JPT M7، TEYU/S&A CWFL-3000، TRUMPF دربارهٔ برش و OSHA را فهرست می‌کند. لینک‌ها منبع فناوری/خانواده‌اند و fitment دستگاه سهند را اثبات نمی‌کنند.
- `preview-34/component-fitment.html` جدول مستقل ممیزی هویت قطعات را اضافه می‌کند: برند/مدل مرجع، نوع مدرک، وضعیت نصب و کار بعدی. فیلتر خانواده‌ها دارد و هیچ تصویر مرجعی را BOM قطعی معرفی نمی‌کند.
- Builder جزوه با توضیح دقیق‌تر انتخاب گاز، تفاوت هد ورق/لوله و ارجاع سازنده به‌روزرسانی شد؛ PDF هنوز ۱۰ صفحه است. جدول ممیزی قطعات نیز اضافه شد؛ آزمون رفتاری و استاتیک validator به ۱۵۸ مورد گسترش یافت و همگی موفق‌اند. بازبینی مرورگر زنده همچنان انجام نشده است.
- PDF تازهٔ آموزش فروش با پاورقی همان صفحه تولید و QA شده: `preview-40/assets/academy/جزوه-کارشناس-فروش-لیزر.pdf`، دقیقاً ۱۰ صفحه. هر صفحه رندر شده و فونت/چیدمان/پاورقی بازبینی دیداری شده است؛ اعداد بدون تأیید مدل به‌صورت دستور عملی درج نشده‌اند.
- تلاش برای ادامهٔ کنترل Chrome محلی هنگام فوکوس نوار آدرس با خطای `focus_editable is available for macOS Accessibility elements` متوقف شد. از این پس در این نشست ادعای بررسی دیداری پس از آن نقطه نمی‌شود.
- مسیرهای مجاز Preview 34 به بعد در commitهای فوق stage و منتشر شدند؛ `preview-33/` وارد commit نشد. پاسخ عمومی ۲۰۰ برای مسیرهای اصلی Preview 34 تا 41، آزمایشگاه، منابع و PDF ثبت شده است؛ این بررسی HTTP/marker است و تأیید دیداری کامل نیست.
- بازگشت: `git revert <sha>` مربوط به commit انتشار؛ فایل‌های قدیمی حذف یا بازنویسی نشوند.
- اعتبارسنجی محلی برای هر ۴۰ صفحهٔ دستگاهی: وجود صحنه، عکس دستگاه، برابر بودن تعداد قطعات و خطوط راهنما، و نبود سرریز افقی در viewport آزمایش‌شده. تعامل انتخاب قطعه و نمایش موبایل نیز بررسی شد.
- فایل‌های تغییرکرده: `product-v32-explorer.js`, `product-v32.css`, `site-extra.js`, `products/CT-004.html`, `REAL-COMPONENT-EXPLORER.md`. فایل قبلی حذف نشد.
- برای rollback این اصلاح، commit مربوط به همین اصلاح را با `git revert <commit-sha>` بازگردانید.

## ممیزی نهایی layout — ۱۴۰۵/۱۰/۰۹

- تست سراسری `tools/qa-layout.mjs` برای ۴۰ صفحهٔ دستگاهی در desktop، tablet و mobile اجرا شد و نتیجه `ALL CLEAN` بود.
- هر ۱۲۰ ترکیب صفحه/viewport بدون خطای JavaScript، تصویر شکسته یا سرریز افقی ثبت شد.
- خطای 404 favicon در مسیر ویژهٔ `products/CT-004.html` با مسیر صحیح آیکن اصلاح شد؛ تست متمرکز CT-004 نیز در هر سه viewport پاک است.
- موارد باز باقی‌مانده همچنان شامل تأیید BOM مدل‌محور، مجوز تجاری عکس‌های ثالث و بازبینی دیداری دستی در Chrome است.
- فرم اجرایی این مرحله در `BOM-INTAKE-TEMPLATE.md` اضافه شد و از صفحهٔ `component-fitment.html` لینک دارد؛ تا تکمیل فرم، هیچ قطعه‌ای به‌عنوان قطعهٔ قطعی دستگاه معرفی نشود.
- `device-component-matrix.html` برای هر ۴۰ دستگاه برش، جوش، مارکینگ و تمیزکاری ساخته شد؛ اجزای مورد انتظار، مسیر قطعات و وضعیت «نیازمند BOM» را به‌صورت مدل‌محور نمایش می‌دهد.
- `IMAGE-LICENSE-LEDGER.md` و نسخهٔ عمومی `image-license-ledger.html` برای ۲۸ تصویر قطعات اضافه شد؛ همهٔ موارد تا ثبت اجازهٔ کتبی یا attribution معتبر در وضعیت `pending-review` هستند.
- فایل `BOM-INTAKE-40-DEVICES.csv` با یک ردیف برای هر ۴۰ دستگاه و ستون‌های سورس، هد، چیلر، کنترلر، اپتیک، پلاک، BOM و تأیید فنی آماده و از صفحهٔ ممیزی قابل دانلود شد.
- برای سازگاری GitHub Pages، فرم عمومی `bom-intake-40-devices.html` اضافه شد؛ دکمهٔ آن همان CSV را در مرورگر تولید می‌کند و تست هر سه viewport پاک است.
- ممیزی عمومی نهایی در ۳۰ دسامبر ۲۰۲۶ برای ۱۱ مسیر اصلی انجام شد؛ Preview 34، CT-004، جدول‌ها، فرم‌ها، ledger، آزمایشگاه، آکادمی، PDF و Preview 41 همگی پاسخ HTTP ۲۰۰ دادند. validator برابر `۱۵۸/۱۵۸` است.

## فهرست شواهد مدل‌ها — ۳۰ دسامبر ۲۰۲۶

- فایل `MODEL-EVIDENCE-INDEX.md` اضافه شد و منابع محلی Raycus، RayTools، TEYU S&A، Hanli، FSCUT/XC3000S، راهنمای سهند و دو جلسهٔ آموزش داخلی را به‌صورت مدل‌محور فهرست می‌کند.
- سطح هر ادعا جدا شده است: سند خانواده، نامزد ظرفیت/سازگاری، و تأیید نصب‌شده. دفترچه یا عکس سازنده بدون پلاک/BOM به‌عنوان قطعهٔ نصب‌شده ثبت نمی‌شود.
- برای CT، WL، ML و CL، اقدام بعدی روشن است: ثبت مدل کامل و suffix سورس، هد، چیلر و کنترلر از روی پلاک در CSV چهل‌دستگاهی و تأیید مسئول فنی.
- این تغییر مستنداتی است؛ هیچ تصویر، فایل محصول یا نسخهٔ قبلی حذف نشده است. بازگشت با `git revert <commit-sha>` انجام می‌شود.
- نسخهٔ ماشین‌خوان همین گزارش در `MODEL-EVIDENCE-INDEX.json` منتشر شد و از `MODEL-EVIDENCE-INDEX.html` لینک دارد.
- پس از انتشار commit `e55ccb3`، workflow گیت‌هاب با نتیجهٔ `success` پایان یافت؛ مسیر عمومی HTML و JSON با پاسخ HTTP ۲۰۰ بررسی شد.
- ماتریس تحویل ده‌مرحله‌ای در `DELIVERY-COMPLETION-MATRIX.md` و نسخهٔ عمومی `DELIVERY-COMPLETION-MATRIX.html` اضافه شد؛ این فایل مرز کار انجام‌شده و ورودی‌های لازم از شرکت را روشن می‌کند.
- اسکنر لینک استاتیک `tools/crawl-links.mjs 34` اصلاح شد تا رشته‌های `href/src` داخل JavaScript را به‌اشتباه لینک فایل تلقی نکند؛ نتیجهٔ معتبر Preview 34: `143` صفحه، `1715` لینک و `0` لینک شکسته.
- ممیزی استاتیک پیش‌نمایش‌های ۳۴، ۳۵، ۳۶، ۳۸، ۳۹، ۴۰ و ۴۱ همگی `0` لینک شکسته گزارش کردند؛ ممیزی عمومی ۱۲ مسیر کلیدی شامل PDF و آزمایشگاه آموزشی `12/12 HTTP 200` بود.
- QA عمومی جدول `MODEL-EVIDENCE-INDEX.html` در موبایل یک سرریز ۲۵۷ پیکسلی پیدا کرد؛ CSS responsive برای جدول اضافه شد و پس از انتشار باید دوباره با cache-buster بررسی شود.
- پس از commit `6b9a4e9` و انتشار موفق GitHub Pages، QA عمومی `MODEL-EVIDENCE-INDEX.html` در desktop/tablet/mobile نتیجهٔ `ALL CLEAN` داد؛ favicon نیز بدون خطای console بار شد.
- راهنمای عملی عکس‌برداری پلاک، محل نصب و نام‌گذاری فایل‌ها در `nameplate-photo-guide.html` اضافه شد تا تکمیل BOM برای همکار فنی بدون حدس انجام شود.
- پس از commit `97883c1` و انتشار موفق، QA عمومی راهنمای عکس‌برداری در desktop/tablet/mobile نتیجهٔ `ALL CLEAN` داد.
- ابزار `tools/verify-backup.mjs` اضافه شد؛ پس از همگام‌سازی اسکنر لینک و گزارش QA، هر `5914` فایل tracked در بکاپ موجود است و `missing=0`, `different=0` ثبت شد.
- ابزار `tools/validate-bom-intake.mjs` اضافه شد؛ CSV چهل‌دستگاهی را از نظر کدهای مورد انتظار، ردیف تکراری، وضعیت و الزام فیلدهای تأییدشده بررسی می‌کند.
- ممیزی BOM یک خطای واقعی پیدا کرد: CSV اولیه یک ستون اضافه داشت. `tools/normalize-bom-intake.mjs` فایل را به ۲۰ ستون صحیح تبدیل کرد و مولد دانلود HTML نیز اصلاح شد؛ اکنون `errors=0` و فقط ۴۰ ردیف `pending` باقی است.
- فرم عمومی BOM پس از انتشار commit `f812cd4` در desktop/tablet/mobile با QA نتیجهٔ `ALL CLEAN` داد؛ مولد دانلود اصلاح‌شده در HTML عمومی حاضر است.
- workflow کیفیت `.github/workflows/preview-quality.yml` اضافه شد؛ در هر push/PR، BOM، قراردادهای preview، لینک‌های Preview 34/35/36/38/39/40/41 و whitespace بررسی می‌شوند.
- اجرای واقعی workflow `Preview quality` برای commit `03112da` با نتیجهٔ `success` پایان یافت.
- اجرای بعدی همین workflow برای commit `c414265` نیز با نتیجهٔ `success` پایان یافت؛ Pages همان commit هنوز در حال انتشار است.
- اجرای نهایی workflow و Pages برای commit `5f816ab` نیز با نتیجهٔ `success` پایان یافت؛ مسیرهای کلیدی عمومی HTTP ۲۰۰ هستند.
## کاتالوگ مرجع قطعات — ۲۰۲۶-۱۲-۳۰

- صفحهٔ `preview-34/official-component-catalog.html` اضافه شد تا خانواده‌های مرجع Raycus، JPT، Hanli، TEYU/S&A، RayTools، WSX، Sino-Galvo، Friendess و JCZ را با عکس مرجع، کاربرد کوتاه و لینک رسمی نشان دهد.
- این صفحه عمداً «fitment» را قطعی نمی‌کند؛ هر مدل نصب‌شده همچنان به BOM، پلاک یا عکس مونتاژ همان دستگاه نیاز دارد.
- صفحهٔ ممیزی قطعات به این کاتالوگ لینک می‌دهد. تصاویر ثالث همچنان در دفتر مجوز با وضعیت بازبینی ثبت شده‌اند.
## ابزار اعمال BOM — ۲۰۲۶-۱۲-۳۰

- `tools/apply-bom-intake.mjs` اضافه شد. اجرای عادی فقط CSV را اعتبارسنجی و خلاصه می‌کند؛ هیچ فایلی را تغییر نمی‌دهد.
- پس از تکمیل و بازبینی CSV، اجرای `node tools/apply-bom-intake.mjs preview-34/BOM-INTAKE-40-DEVICES.csv --apply` فایل `preview-34/BOM-EVIDENCE-APPLIED.json` را می‌سازد و فقط ردیف‌های `review`، `confirmed` و `rejected` را وارد می‌کند.
- این فایل «شاهد ورودی» است و به‌تنهایی ادعای نصب قطعه نیست؛ برای وضعیت `confirmed`، مدل قطعه و تأیید فنی باید در CSV وجود داشته باشد.
## ممیزی CDP نمای انفجاری — ۲۰۲۶-۱۲-۳۰

- پس از اصلاح commit `33f8909`، صفحهٔ محصول در Previewهای 34، 35 و36 با CDP واقعی باز شد: `#pv34-parts` موجود، شش tile قطعه موجود، لینک `official-component-catalog.html` فعال و خطای JavaScript صفر بود.
- خطای favicon wrapperهای 35 و36 با commit `09feda7` اصلاح شد؛ favicon رسمی به هر سه صفحهٔ هر wrapper اضافه شد. اگر Chrome همچنان درخواست پیش‌فرض `/favicon.ico` را ثبت کند، خطا مربوط به fallback مرورگر است و محتوای favicon رسمی با HTTP 200 در دسترس است.
## ممیزی عمومی نهایی Preview 34/35/36 — ۲۰۲۶-۱۲-۳۰

- پس از انتشار commit `c73984c`، CDP عمومی هر سه مسیر محصول را بررسی کرد: نمای انفجاری فعال، ۶ قطعه، لینک کاتالوگ و favicon موجود بود.
- در بررسی شبکهٔ همان سه مسیر، `4xx` صفر، خطای JavaScript صفر و خطای resource صفر ثبت شد.
## پیوند مستقیم BOM در نمای محصول — ۲۰۲۶-۱۲-۳۰

- در commit `9770354` داخل نمای انفجاری فعال، کنار کاتالوگ قطعات لینک `bom-intake-40-devices.html` اضافه شد.
- CDP عمومی CT-001 وجود هم‌زمان نمای انفجاری، لینک کاتالوگ و لینک BOM را تأیید کرد.
