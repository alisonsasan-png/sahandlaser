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
  - `powerMap` — ۴۰ مدل دستگاه → `{cat, family, power (W), model}`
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
  - بلوک جدید «selection layer»: `selData, selRecommend, powerToolHtml, renderPowerTool, selIndustriesHtml, selIndustryDetail, selProductExtras, selPowerTableHtml`
- **۲۲ فایل HTML**: افزودن `<script defer src="selection-data.js?v=1">` بعد از data.js و `<link rel="stylesheet" href="selection.css?v=1">`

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

## کارهای باقی‌مانده / ایده‌ها
- نمایش کارت پیشنهاد توان در گام ۴ ویزارد chooser
- صفحهٔ فرود مستقل برای هر صنعت
- JSON-LD FAQ برای صفحات جدید
- گسترش جدول برای CO₂/UV در صورت نیاز
