# سهند لیزر — وب‌سایت

وب‌سایت ایستا (Static) شرکت **فناوران پرتو لیزر سهند** — تجهیزات، قطعات و خدمات لیزر فایبر صنعتی.
Pure static site — HTML/CSS/JS بدون فریم‌ورک و بدون وابستگی اجرایی.

- Production: <https://alisonsasan-png.github.io/sahandlaser/>
- میزبانی: GitHub Pages (انتشار از شاخه `main`، از ریشهٔ مخزن).

## ساختار پروژه

| مسیر | توضیح |
| --- | --- |
| `index.html`, `products.html`, `services.html`, `contact.html`, `about.html`, `articles.html`, `downloads.html`, `gallery.html` | صفحات اصلی سایت |
| `products/`, `services/`, `articles/`, `downloads/` | صفحات جزئیات محصول/خدمت/مقاله |
| `css/style.css` | شیوه‌نامهٔ اصلی سایت |
| `js/app.js`, `js/data.js` | رفتار صفحه (فیلتر، جست‌وجو، فرم استعلام) |
| `assets/images/` | تصاویر محصولات و نقشه‌های ابعادی |
| `assets/images/og/default-cover.png` | تصویر Open Graph پیش‌فرض |
| `assets/favicon.svg` | فاویکون |
| `robots.txt`, `sitemap.xml` | فایل‌های سئو |
| `preview-2 … preview-26/` | نسخه‌های پیش‌نمایش طراحی (noindex، مستقل از سایت اصلی) |
| `tools/` | ابزارهای توسعه/کیفیت (به سایت منتشر نمی‌شوند) |

> **نکته:** پوشه‌های `preview-*` نسخه‌های آزمایشی طراحی هستند و بخشی از سایت Production نیستند.

## اجرای محلی

نیازمندی: Node.js نسخهٔ ۱۸ یا بالاتر.

```bash
# سرو کردن سایت روی http://localhost:8080
npm run serve
```

یا با هر سرور استاتیک دیگر (مثلاً `python -m http.server`).

## اسکریپت‌ها

| دستور | کار |
| --- | --- |
| `npm run lint` | بررسی نحوی همهٔ فایل‌های JS (`node --check`) |
| `npm run build` | گیت کیفیت استاتیک: بررسی canononical، OG/Twitter، یک `h1`، `alt` تصاویر، لینک و تصویر شکسته، JSON-LD، شناسه‌های تکراری و پوشش sitemap |
| `npm test` | اجرای `lint` سپس `build` |
| `npm run seo` | تزریق/به‌روزرسانی متاتگ‌های SEO، Open Graph، Twitter و JSON-LD (idempotent) |
| `npm run sitemap` | بازتولید `sitemap.xml` از روی فایل‌های واقعی |
| `npm run assets:og` | ساخت تصویر Open Graph (نیازمند `sharp` در `tools/perf/node_modules`) |
| `npm run assets:size` | افزودن `width`/`height` به تصاویر محلی برای کاهش CLS |
| `npm run assets:paths` | اصلاح مسیر تصاویر شکسته با یافتن فایل هم‌نام در `assets/` |

## استقرار (Deploy)

انتشار خودکار با هر push به `main` توسط GitHub Pages انجام می‌شود؛ ریشهٔ مخزن همان ریشهٔ سایت است.
پس از push حدود ۶۰ تا ۹۰ ثانیه برای به‌روزرسانی Pages زمان لازم است.

## متغیرهای محیطی

سایت ایستا است و در زمان اجرا متغیر محیطی لازم ندارد. برای اجرای Lighthouse CI از فایل
`.lighthouserc.json` استفاده می‌شود (بدون متغیر محیطی).

## CI

ورک‌فلوی `.github/workflows/quality.yml` روی هر push و PR اجرا می‌شود:

1. نصب (`npm install`)
2. `lint`
3. `build`
4. Lighthouse CI با بودجه‌های SEO/Accessibility/Best-Practices/Performance

هیچ‌کدام از این مراحل نباید با خطا رد شوند.

## قواعد ویرایش

- صفحات داخل `preview-*` را دستی ویرایش نکنید مگر با آگاهی از اسکریپت‌های `tools/build-25-26.mjs` و `tools/preview-sync.cjs`.
- پیش از ارسال تغییر، `npm test` را اجرا کنید.

جزئیات کامل ممیزی و تغییرات Production-Ready در [`PRODUCTION_READINESS.md`](./PRODUCTION_READINESS.md).
