# دفتر ثبت منبع و مجوز تصاویر قطعات

این دفتر برای جلوگیری از انتشار ناخواستهٔ تصویر فروشنده یا سازنده ساخته شده است. وضعیت پیش‌فرض همهٔ ۲۸ تصویر قطعات `pending-review` است؛ وجود منبع یا عکس واقعی، مجوز استفادهٔ تجاری را ثابت نمی‌کند.

## قواعد وضعیت

| وضعیت | معنی | اجازهٔ استفاده در سایت عمومی |
|---|---|---|
| `pending-review` | منبع یا شرایط استفاده باید بررسی شود | فقط در پیش‌نمایش داخلی با برچسب مرجع |
| `permission-requested` | درخواست اجازه برای استفاده ارسال شده | تا پاسخ، فقط مرجع داخلی |
| `approved` | اجازهٔ کتبی/شرایط مجاز ثبت شده | قابل استفاده با attribution ثبت‌شده |
| `replace-needed` | مدرک کافی نیست یا استفاده مجاز نیست | جایگزینی با عکس اختصاصی لازم است |

## وضعیت فعلی

- ۲۰ تصویر از نوع artwork یا photo فروشنده هستند و هنوز مجوز تجاری مستقل ندارند.
- ۸ تصویر از صفحهٔ رسمی سازندگان JPT، Sino-Galvo و JCZ به‌عنوان مرجع ثبت شده‌اند؛ آن صفحات منبع هویت محصول‌اند و به‌تنهایی مجوز بازنشر در سایت سهند نیستند.
- تا زمان ثبت اجازه، هیچ‌کدام نباید به‌عنوان «عکس اختصاصی سهند» یا «قطعهٔ نصب‌شدهٔ قطعی» معرفی شوند.
- مسیر فایل، مدل/خانواده، نوع رسانه و منبع هر مورد در `real-component-photo-manifest.json` ثبت شده است.

## منابع رسمی برای بررسی اجازه

| خانواده | صفحهٔ مرجع | اقدام لازم |
|---|---|---|
| JPT CL2 200W | https://en.jptoe.com/products/lasers/mopa-fiber-lasers/cl2-200-300w | بررسی شرایط reuse یا درخواست اجازه |
| JPT M7 60/100W | https://en.jptoe.com/products/lasers/mopa-fiber-lasers/m7-20-100w | بررسی شرایط reuse یا درخواست اجازه |
| JPT SEAL-355 UV | https://en.jptoe.com/products/lasers/dpss-lasers/seal-355-3-5 | بررسی شرایط reuse یا درخواست اجازه |
| Sino-Galvo هد تمیزکاری | https://www.galvo-scanner.com/galvo-scanner/laser-cleaning-galvo-scanner/ | درخواست اجازه و ثبت attribution |
| Sino-Galvo اسکن‌هد | https://www.galvo-scanner.com/galvo-scanner/industrial-galvo-scanner/scan-head-for-laser-marking.html | درخواست اجازه و ثبت attribution |
| Sino-Galvo F-theta | https://www.galvo-scanner.com/laser-marking-accessories/f-theta-lens/1064nm-f-theta-lens.html | درخواست اجازه و ثبت attribution |
| JCZ LMCV4 | https://www.ezcad.com/products/lmcv4/ | درخواست اجازه و ثبت attribution |

## فرم ثبت اجازه

برای هر فایل، این اطلاعات را تکمیل کنید:

```text
file:
source_url:
owner_or_supplier:
permission_contact:
permission_date:
allowed_use: preview / commercial / attribution-required / prohibited
attribution_text:
evidence_file_or_email:
reviewer:
```

تا وقتی این بخش تکمیل نشده، تصویر باید برچسب «مرجع کاتالوگ» داشته باشد و در صفحهٔ عمومی به‌عنوان تصویر اختصاصی یا fitment قطعی نمایش داده نشود.
