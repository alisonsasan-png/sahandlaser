# پرامپت ادامهٔ کار — Preview 27 (آخرین به‌روزرسانی: ۲۰۲۶/۱۲/۱۹)

## وضعیت فعلی
پیش‌نمایش ۲۷ (سایت هوشمند انتخاب) پایه و منتشر شده است. تا این لحظه سه دور کامل شده:
- **دور ۱**: انتخاب هوشمند — مشاور توان، اجزای دستگاه، راهکار صنعتی.
- **دور ۲**: کارت توان در گام ۴ ویزارد، صفحهٔ فرود صنعتی (`industry.html?ind=`)، نقشهٔ توان با ۷۰ مدل (سورس/هد/چیلر)، `POWER_FAQ`/`INDUSTRY_FAQ` + JSON-LD، canonical فهرست صنایع، بازتولید نسخهٔ کش ۱۳۱ فایل HTML.
- **دور ۲ (جانبی)**: افزودن لایهٔ `selection-data.js`/`selection.css` به ۱۰۵ فایل تودرتو و رفع ۴۰۴ فونت/تصویر در `products/` و `services/`.
- **دور ۳**: صفحهٔ مرجع علمی `tech.html` + دادهٔ `tech-data.js` (۴ خانواده، جدول CO₂، مراجع، ۴ راهنمای فرایند، نقشهٔ انتخاب)، بازتولید `sitemap.xml`/`robots.txt`/`llms.txt`/`llms-full.txt` برای `preview-27`، اصلاح canonical `industry.html` و `tech.html`، اصلاح `h1` صفحهٔ صنعت، مهار سرریز جدول در موبایل، افزودن `tech-data.js` به همهٔ صفحات، پیوند «مرجع علمی لیزر» در ناوبری/فوتر.

## اگر می‌خواهی ادامه بدهی، این کارها را انجام بده:
1. **[انجام‌شده / منتفی] نقشهٔ توان CO₂/UV**: بررسی شد — کاتالوگ فعلی هیچ دستگاه CO₂ یا سبز ندارد و تنها دستگاه UV (`ML-004`) از قبل ردیف توان دارد. اگر در آینده دستگاه CO₂/سبز اضافه شد، ردیف توان را با فیلد `kind` به `powerMap` در `selection-data.js` اضافه کن.
2. **ارتقای برچسب توان**: برای مدل‌های تأییدشدهٔ Raycus/Max/RECI که برگهٔ فنی سازنده داریم، برچسب «برآورد عمومی – نیازمند تأیید فنی» را به «مطابق برگهٔ فنی» ارتقا بده. **برای این کار اول از کاربر تأیید بگیر** و برای مدل‌های تأییدنشده برچسب برآورد را دست نزن.
3. **صفحهٔ فرود صنعت با URL مستقل**: اگر برای سئو لازم شد، برای هر صنعت یک فایل ثابت `<industry-id>.html` بساز (مثل `industry-panel.html`) و canonical را روی همان بگذار.
4. **محتوا**: دفترچهٔ واژه‌نامهٔ فنی را از `article.html`ها غنی‌تر کن؛ در صورت تأیید، صفحات «مرجع علمی» را به مقالات متصل کن.
5. **[انجام‌شده] بارگذاری شرطی `tech-data.js`**: فقط `tech.html` این فایل را دارد؛ بقیهٔ صفحات ۶ فایل JS. اگر صفحهٔ جدیدی به «مرجع علمی» نیاز داشت، تگ `<script defer src="tech-data.js?v=1"></script>` را به آن اضافه کن (هشدار محافظ در `site-extra.js` فراموشی را در کنسول نشان می‌دهد).
6. **[انجام‌شده] بازبینی ارم قدیمی/جدید**: با تطبیق الگو (`tools/perf/_logo-match2.mjs`, `_logo-pos.mjs`) تأیید شد ۱۱۷/۱۱۷ تصویر ارم جدید دارند، هیچ ارم قدیمی نمانده و اندازهٔ ارم کوچک و بالا-چپ است؛ رابط کاربری هم در ۱۸ صفحهٔ کلیدی هیچ ارم قدیمی نشان نمی‌دهد.
7. **اعتبارسنجی بصری انسانی**: بررسی موبایل واقعی برای کارت‌های ویزارد و جدول‌های `tech.html` (تنها موردی که سنجش ماشینی جای آن را نمی‌گیرد).
8. **QA و انتشار**: پس از هر تغییر، تست CDP روی صفحات کلیدی + موبایل ۳۹۰px، ثبت در `manager-report.html` و `AI-HANDOFF.md`، سپس commit/push و بررسی نسخهٔ زنده (حداقل ۹۵ ثانیه صبر).

## قواعد
- فقط `preview-27` را تغییر بده؛ پیش‌نمایش‌های ۱۹ تا ۲۶ دست‌نخورده بمانند.
- هیچ فایلی حذف نشود؛ برای هر تغییر امکان `git revert` حفظ شود.
- اعداد ضخامت/توان همیشه با برچسب «برآورد عمومی – نیازمند تأیید فنی» مگر تأیید فنی مستند.
- `preview-27` عمداً `noindex,follow` است؛ فقط با `node tools/build-preview27-seo.mjs --strip-noindex` و در نسخهٔ نهایی منتشرشده می‌توان آن را برداشت.
- از `git add` فقط برای مسیرهای مربوط به همان دور استفاده کن؛ فایل‌های `assets/opt/*.webp`، `_archive/`، `tools/_*`، `tools/research/model3d-sweep.json`، `company-connect-pilot*`، `preview-19/product-revision/node_modules/`، `preview-23/assets/` را commit نکن.
- نوشتن فایل‌ها با UTF-8 بدون BOM (در PowerShell با `Set-Content -Encoding utf8NoBOM` یا از طریق Node).

## پشتیبان
پشتیبان کامل سایت در `C:\Users\Sharif\Desktop\Sahand-20261219-a474f76` موجود است (`site-a474f76.zip` + `SHA256.txt` + `RESTORE.md` + `TOMORROW.md` + `manifest.json`). راهنمای بازگشت در `RESTORE.md` آن پوشه است.


## دستورهای مفید
```
cd C:\Users\Sharif\Projects\sahandlaser
git log --oneline -5
git diff --stat preview-27
node tools/build-preview27-seo.mjs            # بازتولید sitemap/robots/llms
node tools/build-preview27-seo.mjs --strip-noindex   # فقط برای نسخهٔ نهایی منتشرشده
# سرور محلی (روی ریشهٔ مخزن) و سپس:
#   http://127.0.0.1:PORT/preview-27/tech.html?t=cutting
#   http://127.0.0.1:PORT/preview-27/industry.html?ind=panel
#   http://127.0.0.1:PORT/preview-27/index.html
```

## امکان بازگشت (rollback)
هر دور یک commit جداگانه دارد؛ برای برگرداندن هر دور:
```
git log --oneline -n 8            # شناسهٔ commit دور موردنظر را پیدا کن
git revert <sha>                  # یک commit برگشتی می‌سازد (تاریخ حفظ می‌شود)
```
مسیرهای تغییرکردهٔ دور ۳: `tech.html`, `tech-data.js`, `site-extra.js`, `app.js`, `selection.css`, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, همهٔ فایل‌های HTML (نسخهٔ کش `tech-data.js`)، `tools/build-preview27-seo.mjs`.


## دور ۴ — آکادمی آموزش کارگاهی (۲۰۲۶/۱۲/۲۰)

دو جلسهٔ آموزشی کارگاهی استاد به بخش «آکادمی آموزش کارگاهی» تبدیل شد:
- `academy.html` — فهرست (چهار ستون، کارت جلسه‌ها، واژه‌نامه، جلسه‌های بعدی، FAQ).
- `academy.html?s=1` — جلسهٔ ۱: برش لیزری ورق فلزی.
- `academy.html?s=2` — جلسهٔ ۲: جوش و حکاکی لیزری.

**فایل‌های کلیدی:** `academy-data.js` (`window.SAHAND_ACADEMY`)، `academy.html`، `site-extra.js` (رندررها + مسیر `academy` + `CANON_QUERY` + `navAcademy` + پیوند فوتر)، `app.js` (رندرر `academy`)، `selection.css` (`.ac-*`)، `tools/build-preview27-seo.mjs`.

**برای ادامه:**
1. **جلسه‌های بعدی:** وقتی جزوهٔ جلسهٔ ۳ به بعد رسید، فقط یک شیء جدید به `sessions` در `academy-data.js` اضافه کن (با `id` یکتا مثل `"3"`) و `nextSessions` را به‌روز کن؛ رندرر و sitemap خودکار آن را نشان می‌دهند. اگر سرفصل جدیدی در `nextSessions` بود، از فهرست حذفش کن.
2. **تأیید نام‌ها:** نام‌های تجاری/کدهای شنیداری (FSCUT، BLT، WSX، BM، JCZ، SUP23، A&S، Hanli، Yaskawa، Delta، Raycus) باید روی پلاک/کاتالوگ تأیید و در صورت نیاز متن اصلاح شود.
3. **اتصال به بقیهٔ سایت:** در صورت تمایل، از `academy.html?s=1|2` در صفحهٔ `tech.html` یا `services/training.html` پیوند بده.
4. **انتشار نهایی:** `academy.html` هم مثل بقیهٔ پیش‌نمایش ۲۷ با `noindex,follow` است؛ فقط با `node tools/build-preview27-seo.mjs --strip-noindex` برداشته می‌شود.

**بازگشت:** `git revert <sha>` برای commit همین دور.


### انتشار آکادمی در پیش‌نمایش‌های ۲۱–۲۶ (commit 65201850)

`preview-21` … `preview-26` الان `academy.html` + `academy-data.js` + `academy.css` دارند (رندرر در `site-extra.js`، رندرر صفحه در `app.js`، پیوند ناوبری/فوتر، sitemap و llms به‌روز). آن‌ها معماری preview-19 را دارند و `selection-data.js`/`tech-data.js` ندارند؛ بنابراین صفحهٔ academy در آن‌ها فقط به `academy-data.js` وابسته است و به ابزارهای انتخاب گره نخورده. اگر خواستید به آن‌ها «مرجع فنی» هم اضافه کنید، آن یک کار جداگانه است.