(() => {
  'use strict';

  const CATEGORIES = [
    { id: 'cutting', name: 'برش لیزر فایبر', short: 'برش فایبر', hint: 'برش ورق و مقاطع فلزی', icon: 'cut' },
    { id: 'welding', name: 'جوش لیزر', short: 'جوش لیزری', hint: 'اتصال قطعات و مجموعه‌ها', icon: 'weld' },
    { id: 'marking', name: 'حکاکی و مارکینگ', short: 'مارکینگ', hint: 'نشان‌گذاری و رهگیری قطعه', icon: 'mark' },
    { id: 'cleaning', name: 'تمیزکاری لیزری', short: 'تمیزکاری', hint: 'آماده‌سازی و پاک‌سازی سطح', icon: 'clean' },
    { id: 'source', name: 'سورس لیزر', short: 'سورس', hint: 'منبع پرتو و قطعات جایگزین', icon: 'source' },
    { id: 'head', name: 'هد و کنترلر', short: 'هد و کنترل', hint: 'اپتیک، هد و کنترل حرکت', icon: 'head' },
    { id: 'parts', name: 'چیلر و قطعات', short: 'قطعات', hint: 'خنک‌کاری و تجهیزات جانبی', icon: 'parts' },
    { id: 'consumables', name: 'نازل و مواد مصرفی', short: 'مصرفی', hint: 'قطعات مصرفی و نگهداری', icon: 'consumable' }
  ];
  const SERVICES = [
    { id: 'consulting', name: 'مشاوره و انتخاب تجهیزات', en: 'ENGINEERING CONSULTATION', icon: 'search', text: 'از کاربرد، جنس و هندسهٔ قطعه شروع می‌کنیم تا گزینه‌های قابل بررسی برای فرایند شما روشن شوند.', items: ['نوع فرایند و خروجی مورد انتظار', 'جنس، ابعاد و ضخامت قطعه', 'تیراژ و مسیر فعلی تولید', 'محدودیت فضا و امکانات کارگاه'] },
    { id: 'installation', name: 'نصب و راه‌اندازی', en: 'INSTALLATION & START-UP', icon: 'bolt', text: 'هماهنگی استقرار دستگاه، زیرساخت‌های موردنیاز و آماده‌سازی آغاز کار با توجه به مدل انتخاب‌شده.', items: ['بررسی محل و مسیر استقرار', 'هماهنگی برق، خنک‌کاری و گاز', 'تنظیمات آغازین مطابق مستند سازنده', 'آشنایی اپراتور با کاربری و مراقبت'] },
    { id: 'repair', name: 'سرویس و تعمیر دستگاه', en: 'TECHNICAL SERVICE', icon: 'wrench', text: 'برای شروع عیب‌یابی، مدل دستگاه، شرح نشانه‌ها و سابقهٔ سرویس را کنار هم قرار می‌دهیم.', items: ['کد و مدل کامل دستگاه', 'پیام خطا و زمان بروز آن', 'تصویر قطعه یا پنل مرتبط', 'سوابق سرویس و تغییرات انجام‌شده'] },
    { id: 'source-repair', name: 'بررسی سورس و هد لیزر', en: 'SOURCE & OPTICS', icon: 'source', text: 'بررسی سازگاری و وضعیت سورس، هد و اپتیک با اتکا به کد مدل و شرایط کارکرد سامانه.', items: ['کد کامل سورس و هد', 'وضعیت خنک‌کاری و محافظ لنز', 'خطاهای ثبت‌شدهٔ سیستم', 'هماهنگی ارزیابی بر مبنای مدل'] },
    { id: 'training', name: 'آموزش کاربری و نگهداری', en: 'OPERATOR TRAINING', icon: 'book', text: 'مرور کاربری و مراقبت روزانه متناسب با نوع دستگاه، نرم‌افزار و تجربهٔ اپراتور.', items: ['آشنایی با گردش کار دستگاه', 'شناخت تنظیمات ثبت‌شده', 'بازرسی و نگهداری روزانه', 'مرور دستورالعمل ایمنی سازنده'] },
    { id: 'parts', name: 'تأمین قطعات و مصرفی', en: 'PARTS & CONSUMABLES', icon: 'parts', text: 'تطبیق کد قطعه و مدل دستگاه پیش از پیشنهاد قطعه، سورس، هد، چیلر یا مصرفی.', items: ['دریافت کد و تصویر قطعه', 'تطبیق با مدل دستگاه و هد', 'بررسی مشخصات اتصال', 'هماهنگی گزینه و سفارش'] }
  ];
  const ROOT = document.getElementById('site');
  const LOGO = '../preview-19/assets/repaired/brand/sahand-laser-official-2026.jpg';
  const PHONE = '+983131320012';
  const MOBILE = '+989125855548';
  const WA = '989125855548';
  const ADDRESS = 'اصفهان، خیابان خیام، خیابان عطاءالملک، بلوک ۲۴، پلاک ۳۳';
  const MAP_URL = 'https://maps.app.goo.gl/CjU1bXyjebqk1hFw8';
  const KEYS = { basket: 'sahand20-inquiry-list', compare: 'sahand20-compare-list' };
  const E = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  const icon = (name, cls = '') => {
    const paths = {
      arrow: '<path d="M19 12H5m0 0 6 6m-6-6 6-6"/>',
      chevron: '<path d="m9 18 6-6-6-6"/>',
      search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.3 4.3"/>',
      bag: '<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
      phone: '<path d="M6.5 3.5h3l1.4 4-2 1.6a14 14 0 0 0 6 6l1.6-2 4 1.4v3c0 1-1 1.7-2 1.6C10 18.4 5.6 14 4.9 5.5c-.1-1  .6-2 1.6-2Z"/>',
      pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/>',
      cut: '<path d="m4 20 7-7m2-2 7-7M7 7l10 10M4 4l4 4m8 8 4 4"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="5" r="2"/>',
      weld: '<path d="M12 2v5m0 10v5m10-10h-5M7 12H2m17.1-7.1-3.5 3.5M8.4 15.6l-3.5 3.5m14.2 0-3.5-3.5M8.4 8.4 4.9 4.9"/><circle cx="12" cy="12" r="3"/>',
      mark: '<path d="M5 4h14v16H5zM8 8h8M8 12h5M8 16h7"/>',
      clean: '<path d="M4 18 18 4m-5 0h5v5M4 12v6h6"/><path d="m7 7 2 2m-1 5 2 2m5-9 2 2"/>',
      source: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v3m0 16v3m11-11h-3M4 12H1"/>',
      head: '<path d="M5 4h14v6H5zM8 10v6m8-6v6M6 16h12v4H6z"/>',
      parts: '<path d="M4 7h16v10H4zM8 4v3m8-3v3m-8 10v3m8-3v3"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/>',
      consumable: '<path d="M7 3h10l3 6-8 12L4 9l3-6Z"/><path d="M7 3 12 9l5-6M4 9h16"/>',
      wrench: '<path d="M14 6a5 5 0 0 0-6 6L3 17l4 4 5-5a5 5 0 0 0 6-6l-3 3-4-4 3-3Z"/>',
      bolt: '<path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z"/>',
      book: '<path d="M4 5a3 3 0 0 1 3-3h13v18H7a3 3 0 0 0-3 3V5Z"/><path d="M4 17a3 3 0 0 1 3-3h13M8 6h8"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      compare: '<path d="M8 4H4v16h4m8-16h4v16h-4M9 8h6m-6 4h6m-6 4h6"/>',
      link: '<path d="M10 13a5 5 0 0 0 7.1 0l2-2A5 5 0 0 0 12 3.9l-1.2 1.2m3.2 5a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.2-1.2"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>'
    };
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.source}</svg>`;
  };
  const getList = key => { try { const value = JSON.parse(localStorage.getItem(key) || '{}'); return value && typeof value === 'object' ? value : {}; } catch { return {}; } };
  const saveList = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { toast('ذخیرهٔ فهرست در این مرورگر ممکن نیست.'); } };
  const basket = () => getList(KEYS.basket);
  const compareList = () => Array.isArray(getList(KEYS.compare)) ? getList(KEYS.compare) : [];
  const basketCount = () => Object.values(basket()).reduce((sum, qty) => sum + Math.max(0, Number(qty) || 0), 0);
  const toast = message => { const el = document.getElementById('toast'); if (!el) return; el.textContent = message; el.hidden = false; clearTimeout(toast.timer); toast.timer = setTimeout(() => { el.hidden = true; }, 2600); };
  const categoryById = id => CATEGORIES.find(category => category.id === id) || { id, name: 'تجهیزات لیزر صنعتی', short: 'تجهیزات', hint: '', icon: 'source' };
  const pageName = () => (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  const query = new URLSearchParams(location.search);
  let D = window.SAHAND_DATA || { products: [], articles: [], downloads: [], projects: [], videos: [], brands: [] };
  let products = D.products || [];
  let compareSelection = new Set(compareList());

  function asset(path) {
    if (!path) return '';
    if (/^(?:https?:|data:|blob:)/i.test(path)) return path;
    if (path.startsWith('assets/')) return `../preview-19/${path}`;
    return path;
  }
  function image(path, alt, cls = '') {
    return path ? `<img class="${E(cls)}" src="${E(asset(path))}" alt="${E(alt)}" loading="lazy" decoding="async" data-image>` : `<div class="no-image">${icon('source')}<span>تصویر در دسترس نیست</span></div>`;
  }
  function phoneHref(value) { return `tel:${value.replace(/[^+\d]/g, '')}`; }
  function productByCode(code) { return products.find(product => product.code === code); }
  function productsInCategory(id) { return products.filter(product => product.cat === id); }
  function categoryCount(id) { return productsInCategory(id).length; }
  function categoryImage(category) { return productsInCategory(category.id)[0]?.image; }
  function nav() {
    const menuLinks = CATEGORIES.map(category => `<a href="products.html?cat=${E(category.id)}"><span>${E(category.name)}<small>${E(category.hint)}</small></span><b>${categoryCount(category.id).toLocaleString('fa-IR')}</b></a>`).join('');
    return `<div class="topbar"><div class="container topbar-inner"><p>راهکار لیزر صنعتی، با شروع از قطعه و فرایند شما</p><div class="topbar-contact"><a href="${phoneHref(PHONE)}">۰۳۱ ۳۱۳۲ ۰۰۱۲</a><a href="${phoneHref(MOBILE)}">۰۹۱۲ ۵۸۵ ۵۵۴۸</a></div></div></div><header class="site-header"><div class="container nav-wrap"><a class="brand" href="index.html" aria-label="سهند لیزر؛ خانه"><img src="${LOGO}" alt="لوگوی سهند لیزر" width="150" height="46"><span class="brand-name">فناوری لیزر<small>INDUSTRIAL SOLUTIONS</small></span></a><button class="icon-button mobile-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="main-nav" aria-label="باز کردن منوی اصلی">${icon('menu')}</button><nav class="main-nav" id="main-nav" aria-label="منوی اصلی"><a href="index.html">خانه</a><details class="nav-products"><summary>تجهیزات</summary><div class="mega-menu">${menuLinks}</div></details><a href="applications.html">کاربردها</a><a href="services.html">خدمات</a><a href="articles.html">دانش لیزر</a><a href="about.html">درباره ما</a><a href="contact.html">تماس</a></nav><div class="nav-actions"><a class="icon-button nav-basket" href="basket.html" aria-label="فهرست استعلام">${icon('bag')}<b data-basket-count>${basketCount().toLocaleString('fa-IR')}</b></a><button class="button button-primary button-small" type="button" data-quote>مشاورهٔ فنی</button></div></div></header>`;
  }
  function footer() {
    return `<section class="quote-band"><div class="container quote-band-inner"><div><span class="eyebrow" style="color:#ffd0d4">با شناخت فرایند شما</span><h2>قدم بعدی را با یک گفت‌وگوی فنی شروع کنیم.</h2><p>کاربرد، جنس قطعه و پرسش‌های فنی‌تان را برای کارشناس بفرستید.</p></div><button class="button button-light" type="button" data-quote>${icon('phone')} درخواست مشاوره و استعلام</button></div></section><footer class="site-footer"><div class="container footer-grid"><div><a class="footer-brand" href="index.html"><img src="${LOGO}" alt="سهند لیزر" loading="lazy"></a><p>تجهیزات و خدمات لیزر صنعتی؛ از شناخت کاربرد و انتخاب تا نصب، آموزش و پشتیبانی.</p><a class="footer-phone" href="${phoneHref(PHONE)}">۰۳۱ ۳۱۳۲ ۰۰۱۲</a><a class="footer-phone" href="${phoneHref(MOBILE)}">۰۹۱۲ ۵۸۵ ۵۵۴۸</a></div><div><h3>تجهیزات</h3><a href="products.html">همهٔ محصولات</a><a href="chooser.html">راهنمای انتخاب</a><a href="compare.html">مقایسهٔ محصولات</a><a href="basket.html">فهرست استعلام</a><a href="brands.html">برندها</a></div><div><h3>دانش و خدمات</h3><a href="services.html">خدمات فنی</a><a href="applications.html">راهکارها بر اساس کاربرد</a><a href="articles.html">دانش لیزر</a><a href="gallery.html">نمونه‌کارها</a><a href="downloads.html">مرکز دانلود</a></div><div><h3>ارتباط با سهند</h3><a href="${MAP_URL}" target="_blank" rel="noopener">${ADDRESS}</a><a href="contact.html">تماس و مسیر دسترسی</a><a href="https://wa.me/${WA}" target="_blank" rel="noopener">گفت‌وگو در واتساپ</a><a href="https://eitaa.com/sahandlaser_sale" target="_blank" rel="noopener">ایتا</a><a href="https://ble.ir/sahandlaser_sale" target="_blank" rel="noopener">بله</a></div></div><div class="container footer-bottom"><span>© سهند لیزر — تمام حقوق محفوظ است.</span><span>اطلاعات فنی را پیش از سفارش با مدل دستگاه و نیاز خط تولید تطبیق دهید.</span></div></footer><dialog class="quote-dialog" id="quote-dialog" aria-labelledby="quote-title"><div class="quote-dialog-head"><div><span class="eyebrow">TALK TO AN ENGINEER</span><h2 id="quote-title">درخواست مشاوره و استعلام</h2></div><button class="icon-button" type="button" data-dialog-close aria-label="بستن">${icon('close')}</button></div><div id="quote-form-slot"></div></dialog><dialog class="lightbox" id="lightbox" aria-label="نمایش تصویر بزرگ"><button class="icon-button" type="button" data-lightbox-close aria-label="بستن تصویر">${icon('close')}</button><img alt=""></dialog><div class="toast" id="toast" role="status" aria-live="polite" hidden></div>`;
  }
  function quoteForm(code = '', embedded = false) {
    const product = productByCode(code);
    const prefix = embedded ? 'contact-' : 'quote-';
    return `<form class="form-card inquiry-form" data-inquiry><input type="hidden" name="product" value="${E(product ? `${product.code} — ${product.name}` : '')}"><h2>${embedded ? 'شرح نیاز شما' : 'چه کاری برای شما انجام دهیم؟'}</h2><p>با چند مشخصهٔ اولیه، درخواست را برای کارشناس آماده کنید. متن فقط پس از بازکردن پیام‌رسان و تأیید شما ارسال می‌شود.</p><div class="form-grid"><label>نام و نام خانوادگی<input name="name" autocomplete="name" required maxlength="100" placeholder="نام شما"></label><label>شمارهٔ تماس<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required minlength="7" maxlength="25" dir="ltr" placeholder="09…"></label><label>شهر<input name="city" autocomplete="address-level2" required maxlength="100" placeholder="شهر محل فعالیت"></label><label>نوع درخواست<select name="type"><option>مشاورهٔ انتخاب دستگاه</option><option>استعلام خرید دستگاه</option><option>استعلام قطعه یا مصرفی</option><option>نصب و راه‌اندازی</option><option>سرویس یا تعمیر</option><option>آموزش</option></select></label><label class="full">شرکت یا کارگاه <span class="tag">اختیاری</span><input name="company" autocomplete="organization" maxlength="120" placeholder="نام مجموعه"></label><label class="full">شرح کاربرد یا مسئله<textarea name="message" rows="4" maxlength="1500" placeholder="فرایند، جنس و ضخامت قطعه، تیراژ یا شرح خطا را بنویسید…"></textarea></label></div><p class="form-hint">اطلاعات این فرم روی سایت ذخیره نمی‌شود؛ متن درخواست در همین مرورگر آماده می‌شود.</p><button class="button button-primary" type="submit">آماده‌کردن پیام واتساپ ${icon('arrow')}</button><div class="form-output" data-message-output hidden><strong>پیام آماده است</strong><p>پیش از ارسال، متن را بررسی کنید؛ واتساپ در صفحهٔ جداگانه باز می‌شود.</p><textarea rows="6" readonly aria-label="متن آمادهٔ درخواست"></textarea><div class="form-output-actions"><button class="button button-outline button-small" type="button" data-copy-message>کپی متن</button><a class="button button-primary button-small" data-wa-link target="_blank" rel="noopener">بازکردن واتساپ</a></div></div></form>`;
  }
  function categoryCard(category) {
    const count = categoryCount(category.id);
    return `<a class="category-card" href="products.html?cat=${E(category.id)}"><div class="category-card__image">${image(categoryImage(category), `${category.name}؛ تصویر محصول`)}</div><div class="category-card__bottom"><div><h3>${E(category.name)}</h3><p>${E(category.hint)}</p></div><span class="category-card__count">${count.toLocaleString('fa-IR')} محصول</span><span class="category-card__arrow">${icon('arrow')}</span></div></a>`;
  }
  function productCard(product) {
    const category = categoryById(product.cat);
    const hasSpecs = Array.isArray(product.specs) && product.specs.length > 0;
    return `<article class="product-card"><a class="product-card__visual" href="product.html?code=${encodeURIComponent(product.code)}" aria-label="جزئیات ${E(product.name)}">${image(product.image, product.name)}<span class="product-code">${E(product.code)}</span></a><div class="product-card__body"><span class="product-card__cat">${E(category.short)}</span><h3><a href="product.html?code=${encodeURIComponent(product.code)}">${E(product.name)}</a></h3><p class="product-card__summary">${E(product.summary || 'برای بررسی کاربرد و مشخصات سازگار با نیازتان، جزئیات محصول را ببینید.')}</p><div class="product-card__actions"><button class="button button-outline button-small" type="button" data-add-code="${E(product.code)}">افزودن به استعلام</button><button class="icon-button" type="button" data-compare-code="${E(product.code)}" aria-label="افزودن ${E(product.name)} به مقایسه" title="مقایسه">${icon('compare')}</button></div><div class="product-card__foot"><span>${icon(hasSpecs ? 'check' : 'clock')} ${hasSpecs ? 'اطلاعات ثبت‌شده' : 'نیازمند تطبیق فنی'}</span><a href="product.html?code=${encodeURIComponent(product.code)}">جزئیات ${icon('chevron')}</a></div></div></article>`;
  }
  function sectionHeading(eyebrow, title, text = '', link = '') {
    return `<div class="section-head"><div><span class="eyebrow">${E(eyebrow)}</span><h2>${E(title)}</h2>${text ? `<p>${E(text)}</p>` : ''}</div>${link ? `<a class="text-link" href="${E(link)}">مشاهدهٔ همه ${icon('arrow')}</a>` : ''}</div>`;
  }
  function homePage() {
    const featured = ['CT-002', 'WL-003', 'ML-001', 'FS001', 'CN001', 'CP-RAY-BM110'].map(productByCode).filter(Boolean);
    const projects = (D.projects || []).slice(0, 3);
    const leadProject = projects[0];
    return `<main id="main"><section class="hero"><div class="hero-image" role="img" aria-label="دستگاه مارکینگ لیزری سهند لیزر"></div><div class="container hero-grid"><div class="hero-copy"><span class="eyebrow">SAHAND LASER / INDUSTRIAL ENGINEERING</span><h1>برای تولید دقیق‌تر،<br><span>از فناوری درست</span> شروع کنید.</h1><p>تجهیزات و خدمات لیزر صنعتی برای برش، جوش، مارکینگ و آماده‌سازی سطح؛ انتخابی که با شناخت قطعه، فرایند و مسیر تولید شما شکل می‌گیرد.</p><div class="hero-actions"><a class="button button-primary" href="products.html">دیدن تجهیزات ${icon('arrow')}</a><a class="button button-ghost" href="chooser.html">راهنمای انتخاب</a></div><div class="hero-meta"><span><i></i> کاتالوگ تخصصی تجهیزات</span><span><i></i> مشاوره بر پایهٔ کاربرد</span></div></div><div class="hero-side"><div class="hero-art-mark" aria-hidden="true">LASER<br>ENGINEERING</div><div class="hero-note"><strong>از قطعهٔ واقعی شروع می‌کنیم</strong><span>جنس، هندسه و خروجی مورد انتظار را مبنای بررسی قرار دهید.</span></div></div></div><div class="hero-bottom"><div class="container hero-bottom-inner"><span>برای انتخاب، مدل دستگاه و مشخصات قطعه را آماده کنید.</span><a href="contact.html">گفت‌وگو با کارشناس ${icon('arrow')}</a></div></div></section><section class="trust-strip"><div class="container trust-grid"><div class="trust-item"><span class="trust-icon">${icon('search')}</span><div><strong>شروع از کاربرد</strong><span>فرایند و نیاز تولید را روشن کنید</span></div></div><div class="trust-item"><span class="trust-icon">${icon('check')}</span><div><strong>تطبیق مدل و مشخصات</strong><span>کد محصول و سازگاری را بررسی کنید</span></div></div><div class="trust-item"><span class="trust-icon">${icon('bolt')}</span><div><strong>راه‌اندازی و آموزش</strong><span>خدمات در مسیر کار با دستگاه</span></div></div><div class="trust-item"><span class="trust-icon">${icon('wrench')}</span><div><strong>تأمین و پشتیبانی</strong><span>قطعه، مصرفی و سرویس فنی</span></div></div></div></section><section class="section section-white"><div class="container">${sectionHeading('LASER TECHNOLOGY / 08 FAMILIES','از کدام فرایند شروع کنیم؟','خانواده‌های اصلی تجهیزات را بر اساس کاری که قرار است انجام دهید پیدا کنید.','products.html')}<div class="category-grid">${CATEGORIES.map(categoryCard).join('')}</div></div></section><section class="section"><div class="container">${sectionHeading('A CLOSER LOOK','گزیده‌ای از تجهیزات','برای مشاهدهٔ اطلاعات ثبت‌شده، کاربردها و مستندات هر مدل وارد صفحهٔ محصول شوید.','products.html')}<div class="home-products">${featured.slice(0, 3).map(product => `<a class="home-product" href="product.html?code=${encodeURIComponent(product.code)}">${image(product.image, product.name)}<span class="home-product__text"><small>${E(product.code)} / ${E(categoryById(product.cat).short)}</small><h3>${E(product.name)}</h3><span>جزئیات فنی و راهنمای انتخاب ${icon('arrow')}</span></span></a>`).join('')}</div><div class="product-grid" style="margin-top:16px">${featured.slice(3).map(productCard).join('')}</div></div></section><section class="section section-navy"><div class="container">${sectionHeading('HOW WE WORK','یک انتخاب مهندسی، مرحله‌به‌مرحله','هر پروژه از شناخت فرایند شروع می‌شود؛ بعد دستگاه، پیکربندی و پشتیبانی را با همان نیاز می‌سنجیم.')}<div class="process-grid"><article class="process-step"><b>01</b><h3>شناخت قطعه</h3><p>جنس، ابعاد، ضخامت، سطح و هندسهٔ قطعه را مشخص می‌کنیم.</p></article><article class="process-step"><b>02</b><h3>تعریف فرایند</h3><p>نوع کار، کیفیت مورد انتظار، تیراژ و محدودیت تولید را می‌سنجیم.</p></article><article class="process-step"><b>03</b><h3>تطبیق تجهیزات</h3><p>مدل، سورس، هد، کنترل و ملزومات را در کنار هم بررسی می‌کنیم.</p></article><article class="process-step"><b>04</b><h3>همراهی فنی</h3><p>مسیر نصب، آموزش، نگهداری و تأمین قطعه را روشن می‌کنیم.</p></article></div></div></section><section class="section section-white"><div class="container">${sectionHeading('SERVICE & SUPPORT','همراهی فراتر از انتخاب دستگاه','از بررسی نیاز تا نگهداری؛ خدمات را متناسب با مدل و شرایط کار هماهنگ کنید.','services.html')}<div class="service-grid">${SERVICES.slice(0, 3).map(serviceCard).join('')}</div></div></section>${leadProject ? `<section class="section section-soft"><div class="container">${sectionHeading('FROM THE WORKSHOP','کاربرد لیزر را در عمل ببینید','نمونه‌های ثبت‌شده و ویدئوهای فرایند را مرور کنید.','gallery.html')}<div class="home-products"><a class="home-product" href="gallery.html">${image(leadProject.image, leadProject.title)}<span class="home-product__text"><small>نمونه‌کار ثبت‌شده</small><h3>${E(leadProject.title)}</h3><span>دیدن نمونه‌کارها ${icon('arrow')}</span></span></a><a class="home-product" href="showroom.html">${image(categoryImage(categoryById('welding')), 'تجهیزات جوش لیزری')}<span class="home-product__text"><small>در کاتالوگ سهند</small><h3>محصول، فرایند و اجزای سامانه</h3><span>رفتن به نمایشگاه ${icon('arrow')}</span></span></a><a class="home-product" href="applications.html">${image(categoryImage(categoryById('cutting')), 'تجهیزات برش لیزر فایبر')}<span class="home-product__text"><small>راهکارها</small><h3>فرایند مناسب را بر اساس کاربرد پیدا کنید</h3><span>بررسی کاربردها ${icon('arrow')}</span></span></a></div></div></section>` : ''}<section class="section"><div class="container">${sectionHeading('LASER KNOWLEDGE','دانش فنی، کنار انتخاب تجهیزات','یادداشت‌ها و اطلاعات فرایند را بخوانید و پرسش‌های فنی را با کارشناس مطرح کنید.','articles.html')}<div class="journal-grid">${(D.articles || []).slice(0, 3).map(articleCard).join('')}</div></div></section></main>`;
  }
  function serviceCard(service) {
    return `<a class="service-card" href="service.html?id=${encodeURIComponent(service.id)}"><span class="service-card__icon">${icon(service.icon)}</span><span class="eyebrow">${E(service.en)}</span><h3>${E(service.name)}</h3><p>${E(service.text)}</p><span class="text-link">آشنایی با خدمت ${icon('arrow')}</span></a>`;
  }
  function articleCard(article) {
    const intro = article.paragraphs?.[0] || 'مرور کاربردها، فرایندها و تجهیزات لیزر صنعتی.';
    return `<article class="journal-card"><span class="journal-card__meta">دانش لیزر / راهنمای فرایند</span><h3>${E(article.title)}</h3><p>${E(intro)}</p><a class="text-link" href="article.html?id=${encodeURIComponent(article.id)}">ادامهٔ مطلب ${icon('arrow')}</a></article>`;
  }
  function pageHero(eyebrow, title, description, crumbs = []) {
    return `<section class="page-hero"><div class="container">${breadcrumbs(crumbs)}<span class="eyebrow">${E(eyebrow)}</span><h1>${E(title)}</h1><p>${E(description)}</p></div></section>`;
  }
  function breadcrumbs(items) {
    if (!items?.length) return '';
    return `<nav class="breadcrumbs" aria-label="مسیر صفحه"><a href="index.html">خانه</a>${items.map(item => `<span aria-hidden="true">/</span>${item.href ? `<a href="${E(item.href)}">${E(item.name)}</a>` : `<span aria-current="page">${E(item.name)}</span>`}`).join('')}</nav>`;
  }
  function productsPage() {
    const active = CATEGORIES.find(category => category.id === query.get('cat'));
    const title = active ? active.name : 'کاتالوگ تجهیزات لیزر';
    const description = active ? `${active.hint}؛ محصولات را بر اساس مدل و کد بررسی کنید و برای تطبیق فنی مشاوره بگیرید.` : 'مدل‌ها را با نام، خانواده یا کد محصول جست‌وجو کنید؛ مشخصات موجود و مسیر استعلام در صفحهٔ هر محصول است.';
    return `<main id="main">${pageHero('EQUIPMENT CATALOG',title,description,[{name:'تجهیزات',href:'products.html'},...(active?[{name:active.name}]:[])])}<section class="section section-white"><div class="container"><div class="category-pills" aria-label="فیلتر خانوادهٔ محصول"><a class="category-pill" aria-pressed="${!active}" href="products.html">همهٔ خانواده‌ها <small>${products.length.toLocaleString('fa-IR')}</small></a>${CATEGORIES.map(category => `<a class="category-pill" aria-pressed="${active?.id === category.id}" href="products.html?cat=${E(category.id)}">${E(category.short)} <small>${categoryCount(category.id).toLocaleString('fa-IR')}</small></a>`).join('')}</div><div class="catalog-tools"><label class="search-field">${icon('search')}<span class="sr-only">جست‌وجوی محصول</span><input id="catalog-search" type="search" value="${E(query.get('q') || '')}" placeholder="نام، مدل یا کد محصول…" autocomplete="off"></label><label class="sr-only" for="catalog-sort">مرتب‌سازی محصولات</label><select id="catalog-sort"><option value="featured">ترتیب کاتالوگ</option><option value="name">نام محصول</option><option value="code">کد محصول</option></select><span class="catalog-count" id="catalog-count" aria-live="polite"></span></div><div id="catalog-results" class="product-grid" data-active-category="${E(active?.id || '')}"></div></div></section></main>`;
  }
  function productPage() {
    const product = productByCode(query.get('code'));
    if (!product) return `<main id="main">${pageHero('PRODUCT / NOT FOUND','این محصول پیدا نشد','کد محصول را از کاتالوگ انتخاب کنید تا اطلاعات درست نمایش داده شود.',[{name:'تجهیزات',href:'products.html'},{name:'محصول پیدا نشد'}])}<section class="section"><div class="container"><a class="button button-primary" href="products.html">بازگشت به کاتالوگ</a></div></section></main>`;
    const category = categoryById(product.cat);
    document.title = `${product.name} | سهند لیزر`;
    const siblings = productsInCategory(product.cat).filter(item => item.code !== product.code).slice(0, 4);
    const specs = (product.specs || []).filter(spec => Array.isArray(spec) && spec.length >= 2);
    const apps = product.applications || [];
    const attachments = product.drawings || [];
    return `<main id="main"><section class="section"><div class="container">${breadcrumbs([{name:'تجهیزات',href:'products.html'},{name:category.name,href:`products.html?cat=${category.id}`},{name:product.code}])}<div class="detail-layout"><div class="detail-media"><div class="detail-main-image">${image(product.image, product.name)}</div>${attachments.length ? `<div class="detail-thumbs" aria-label="تصاویر تکمیلی">${attachments.map((path,index) => `<button class="detail-thumb" type="button" data-image-open="${E(asset(path))}" data-image-alt="${E(`${product.name} — تصویر تکمیلی ${index+1}`)}">${image(path, `${product.name}؛ تصویر تکمیلی ${index+1}`)}</button>`).join('')}</div>` : ''}</div><div class="detail-copy"><div class="detail-code-line"><span class="tag tag-red">${E(category.name)}</span><span class="tag">کد ${E(product.code)}</span></div><h1>${E(product.name)}</h1><p>${E(product.summary || 'برای دریافت اطلاعات تکمیلی و تطبیق با کاربردتان، با کارشناس فنی گفت‌وگو کنید.')}</p><div class="detail-actions"><button class="button button-primary" type="button" data-add-code="${E(product.code)}">افزودن به فهرست استعلام ${icon('bag')}</button><button class="button button-outline" type="button" data-quote="${E(product.code)}">مشاوره دربارهٔ این مدل</button><button class="icon-button" type="button" data-compare-code="${E(product.code)}" aria-label="افزودن به مقایسه">${icon('compare')}</button></div>${specs.length ? `<div class="spec-box"><h2>اطلاعات فنی ثبت‌شده</h2><div class="spec-list">${specs.map(spec => `<div class="spec-item"><span>${E(spec[0])}</span><strong>${E(spec[1])}</strong></div>`).join('')}</div><p class="spec-caveat">برای انتخاب نهایی، مشخصات دقیق نسخه و سازگاری آن با سامانهٔ شما باید پیش از سفارش تطبیق داده شود.</p></div>` : `<div class="spec-box"><h2>دریافت مشخصات مدل</h2><p>اطلاعات عددی این مدل در کاتالوگ ثبت نشده است. برای جلوگیری از حدس در مشخصات، کد محصول و نیاز خط تولید را برای کارشناس بفرستید.</p><button class="button button-outline button-small" type="button" data-quote="${E(product.code)}">درخواست برگهٔ مشخصات</button></div>`}<section class="detail-block"><h2>کاربردها</h2><ul class="check-list">${apps.map(item => `<li>${E(item)}</li>`).join('') || `<li>کاربرد دقیق را با جنس قطعه و فرایند خود تطبیق دهید.</li>`}</ul></section><section class="detail-block"><h2>نکتهٔ فنی</h2><p>${E(product.detailDescription || product.selectionCriteria || 'سازگاری محصول با دستگاه موجود، شرایط کار و نیاز تولید باید پیش از سفارش بررسی شود.')}</p>${product.processNote ? `<p>${E(product.processNote)}</p>` : ''}</section>${product.selectionCriteria ? `<section class="detail-block"><h2>پیش از انتخاب بررسی کنید</h2><p>${E(product.selectionCriteria)}</p></section>` : ''}</div></div>${attachments.length ? `<section class="detail-block" style="margin-top:55px"><h2>تصاویر تکمیلی این محصول</h2><p>فایل‌های زیر به‌عنوان پیوست در کاتالوگ ثبت شده‌اند؛ ابعاد یا مشخصات را فقط در صورت درج معتبر در فایل سازنده قطعی بدانید.</p><div class="attachment-grid">${attachments.map((path,index) => `<button class="attachment-card" type="button" data-image-open="${E(asset(path))}" data-image-alt="${E(`${product.code}؛ پیوست فنی ${index+1}`)}">${image(path, `${product.code}؛ پیوست فنی ${index+1}`)}<span>پیوست فنی ${index+1} · نمایش بزرگ</span></button>`).join('')}</div></section>` : ''}</div></section>${siblings.length ? `<section class="section section-white"><div class="container">${sectionHeading('SAME PRODUCT FAMILY','محصولات همین خانواده','مدل‌های دیگر را ببینید و بر اساس مشخصات موردنیاز مقایسه کنید.')}<div class="product-grid">${siblings.map(productCard).join('')}</div></div></section>` : ''}</main>`;
  }
  function servicesPage() {
    return `<main id="main">${pageHero('ENGINEERING & SUPPORT','خدمات فنی و مهندسی','همراهی در مسیر انتخاب، نصب، آموزش و نگهداری تجهیزات؛ با بررسی شرایط واقعی هر دستگاه.',[{name:'خدمات'}])}<section class="section section-white"><div class="container"><div class="service-grid">${SERVICES.map(serviceCard).join('')}</div></div></section><section class="section"><div class="container">${sectionHeading('PREPARE FOR A BETTER ANSWER','برای شروع بررسی چه چیزهایی آماده کنیم؟','اطلاعات دقیق‌تر، بررسی سازگاری و مسیر پاسخ‌گویی را روشن‌تر می‌کند.')}<div class="process-grid" style="grid-template-columns:repeat(3,1fr)"><article class="process-step"><b>01</b><h3>مدل و کد دستگاه</h3><p>نام کامل، کد مدل و در صورت امکان تصویر پلاک دستگاه.</p></article><article class="process-step"><b>02</b><h3>شرح کاربرد یا خطا</h3><p>فرایند موردنیاز یا نشانه‌هایی که پیش از درخواست مشاهده کرده‌اید.</p></article><article class="process-step"><b>03</b><h3>شرایط محل کار</h3><p>فضای نصب و زیرساخت‌های مرتبط را هنگام مشاوره مطرح کنید.</p></article></div></div></section></main>`;
  }
  function servicePage() {
    const service = SERVICES.find(item => item.id === query.get('id')) || SERVICES[0];
    document.title = `${service.name} | سهند لیزر`;
    return `<main id="main">${pageHero(service.en,service.name,service.text,[{name:'خدمات',href:'services.html'},{name:service.name}])}<section class="section section-white"><div class="container detail-layout"><div><span class="eyebrow">WHAT TO PREPARE</span><h2 style="margin:10px 0 14px">برای بررسی سریع‌تر</h2><ul class="check-list">${service.items.map(item => `<li>${E(item)}</li>`).join('')}</ul><div class="article-callout">دامنه و امکان انجام خدمت پس از بررسی مدل دستگاه، وضعیت فنی و نیاز شما مشخص می‌شود.</div><button class="button button-primary" type="button" data-quote="service:${E(service.id)}">درخواست هماهنگی ${icon('arrow')}</button></div><div class="spec-box"><span class="eyebrow">ENGINEERING SUPPORT</span><h2 style="margin:10px 0">اطلاعات را با جزئیات واقعی بفرستید.</h2><p>${E(service.text)}</p><p>مدل دستگاه، کد قطعه و تصویر پیام خطا را در متن درخواست اضافه کنید. کارشناس می‌تواند بر اساس شواهد دقیق‌تر راهنمایی کند.</p><a class="text-link" href="contact.html">اطلاعات تماس و مسیر دسترسی ${icon('arrow')}</a></div></div></section></main>`;
  }
  function applicationsPage() {
    return `<main id="main">${pageHero('START WITH THE PROCESS','راهکار را بر اساس کاربرد پیدا کنید','نوع عملیات، جنس و هندسهٔ قطعه نقطهٔ شروع انتخاب است؛ توان، تجهیزات جانبی و سازگاری را بعد از آن بررسی کنید.',[{name:'کاربردها'}])}<section class="section section-white"><div class="container"><div class="category-grid">${CATEGORIES.slice(0,4).map(categoryCard).join('')}</div><div class="spec-box" style="margin-top:24px"><h2>برای ارزیابی اولیه این موارد را مشخص کنید</h2><div class="process-grid" style="grid-template-columns:repeat(4,1fr);margin-top:16px"><article class="process-step"><b>01</b><h3>متریال</h3><p>جنس، پوشش و وضعیت سطح قطعه.</p></article><article class="process-step"><b>02</b><h3>ابعاد و هندسه</h3><p>ورق، قطعهٔ سه‌بعدی، لوله یا مجموعه.</p></article><article class="process-step"><b>03</b><h3>خروجی مطلوب</h3><p>ظاهر، دقت، کیفیت اتصال یا کدخوانی.</p></article><article class="process-step"><b>04</b><h3>ظرفیت تولید</h3><p>تیراژ، شیفت و مسیر فعلی ساخت.</p></article></div></div></div></section></main>`;
  }
  function chooserPage() {
    const options = CATEGORIES.slice(0,4).map((category,index) => `<label><input type="radio" name="process" value="${E(category.id)}" ${index===0?'checked':''}><span><strong>${E(category.name)}</strong><small>${E(category.hint)}</small></span></label>`).join('');
    return `<main id="main">${pageHero('A PRACTICAL START','راهنمای شروع انتخاب','این راهنما مسیر بررسی را پیشنهاد می‌کند؛ انتخاب نهایی به اطلاعات قطعه، مواد، شرایط تولید و تطبیق فنی وابسته است.',[{name:'راهنمای انتخاب'}])}<section class="section section-white"><div class="container"><form class="selection-panel" id="chooser-form"><label style="grid-column:1/-1;border:0;padding:0;cursor:default"><span><strong>کدام کار به تجهیزات شما نزدیک‌تر است؟</strong><small>یک فرایند را انتخاب کنید تا محصولات مرتبط نمایش داده شوند.</small></span></label>${options}<div class="selection-results"><h2>قبل از تماس این اطلاعات را آماده کنید</h2><p>جنس و ضخامت قطعه، ابعاد، تیراژ، سطح یا درز موردنظر و محدودیت فضای کارگاه را یادداشت کنید.</p><button class="button button-primary" type="submit">نمایش تجهیزات مرتبط ${icon('arrow')}</button><p id="chooser-result" role="status" aria-live="polite"></p></div></form></div></section></main>`;
  }
  function aboutPage() {
    return `<main id="main">${pageHero('SAHAND LASER','مهندسی لیزر، با نگاه به کار واقعی','سهند لیزر تجهیزات و خدمات مرتبط با فناوری لیزر صنعتی را برای نیازهای تولید بررسی و عرضه می‌کند.',[{name:'دربارهٔ ما'}])}<section class="section section-white"><div class="container detail-layout"><div><span class="eyebrow">HOW WE THINK</span><h2 style="margin:11px 0 16px">اول نیاز، بعد دستگاه.</h2><p>انتخاب تجهیزات صنعتی با دیدن عدد توان یا نام مدل به‌تنهایی کامل نمی‌شود. جنس و هندسهٔ قطعه، کیفیت مورد انتظار، چرخهٔ کاری و امکانات محل نصب باید در کنار هم سنجیده شوند.</p><p>این وب‌سایت خانواده‌های محصول، اطلاعات ثبت‌شده و خدمات فنی را گرد هم می‌آورد تا گفت‌وگو با کارشناس از اطلاعات کاربردی‌تری شروع شود.</p><a class="button button-primary" href="applications.html">دیدن راهکارها بر اساس کاربرد</a></div><div class="spec-box"><span class="eyebrow">OUR WORKING PRINCIPLES</span><h2 style="margin:10px 0 14px">اصول همراهی فنی</h2><ul class="check-list"><li>بررسی درخواست بر مبنای کاربرد و قطعه</li><li>تفکیک اطلاعات ثبت‌شده از مشخصات تأییدنشده</li><li>تطبیق مدل و سازگاری تجهیزات پیش از سفارش</li><li>توجه به نصب، آموزش، نگهداری و قطعات</li></ul></div></div></section><section class="section"><div class="container">${sectionHeading('FIND SAHAND LASER','مسیر ارتباط با مجموعه','برای هماهنگی بازدید یا پیگیری حضوری، پیش از مراجعه تماس بگیرید.')}<div class="contact-layout"><div class="contact-card"><h2>راه‌های ارتباطی</h2>${contactRows()}<a class="button button-outline button-block" href="${MAP_URL}" target="_blank" rel="noopener">بازکردن مسیر در نقشه ${icon('pin')}</a></div><div class="contact-card"><h2>خدمات و فرایندها</h2><div class="category-grid" style="grid-template-columns:1fr 1fr">${CATEGORIES.slice(0,4).map(category => `<a class="category-card" style="min-height:170px" href="products.html?cat=${E(category.id)}"><div><h3>${E(category.name)}</h3><p>${E(category.hint)}</p></div><span class="category-card__count">${categoryCount(category.id).toLocaleString('fa-IR')} محصول</span></a>`).join('')}</div></div></div></div></section></main>`;
  }
  function contactRows() {
    return `<div class="contact-row"><span class="contact-row__icon">${icon('phone')}</span><div><strong>تلفن دفتر</strong><a href="${phoneHref(PHONE)}" dir="ltr">۰۳۱ ۳۱۳۲ ۰۰۱۲</a></div></div><div class="contact-row"><span class="contact-row__icon">${icon('phone')}</span><div><strong>تماس و واتساپ</strong><a href="${phoneHref(MOBILE)}" dir="ltr">۰۹۱۲ ۵۸۵ ۵۵۴۸</a><a href="https://wa.me/${WA}" target="_blank" rel="noopener">گفت‌وگو در واتساپ</a></div></div><div class="contact-row"><span class="contact-row__icon">${icon('pin')}</span><div><strong>نشانی</strong><a href="${MAP_URL}" target="_blank" rel="noopener">${ADDRESS}</a></div></div>`;
  }
  function contactPage() {
    return `<main id="main">${pageHero('CONTACT & CONSULTATION','با اطلاعات کاربردی شروع کنیم','برای استعلام، انتخاب مدل یا پیگیری خدمات، راه تماس مناسب را انتخاب کنید.',[{name:'تماس'}])}<section class="section"><div class="container contact-layout"><div class="contact-card"><h2>راه‌های ارتباطی</h2>${contactRows()}<a class="button button-outline button-block" href="${MAP_URL}" target="_blank" rel="noopener">مسیر دسترسی در نقشه ${icon('pin')}</a><div class="article-callout">برای درخواست فنی، کد مدل دستگاه و تصویر پلاک یا پیام خطا به ارزیابی کمک می‌کند.</div></div><div>${quoteForm('',true)}</div></div></section></main>`;
  }
  function articlesPage() {
    const entries = D.articles || [];
    return `<main id="main">${pageHero('LASER KNOWLEDGE','دانش و راهنمای لیزر','مطالب موجود را به‌عنوان نقطهٔ شروع بخوانید و نکته‌های وابسته به مدل یا فرایند را با سازنده و کارشناس تطبیق دهید.',[{name:'دانش لیزر'}])}<section class="section section-white"><div class="container"><div class="journal-grid">${entries.map(articleCard).join('') || `<p>مطلبی در دسترس نیست.</p>`}</div></div></section></main>`;
  }
  function articlePage() {
    const article = (D.articles || []).find(item => item.id === query.get('id'));
    if (!article) return `<main id="main">${pageHero('LASER KNOWLEDGE','مطلب پیدا نشد','از فهرست دانش لیزر یکی از مطالب را انتخاب کنید.',[{name:'دانش لیزر',href:'articles.html'}])}<section class="section"><div class="container"><a class="button button-primary" href="articles.html">فهرست مطالب</a></div></section></main>`;
    document.title = `${article.title} | دانش لیزر سهند`;
    return `<main id="main">${pageHero('LASER KNOWLEDGE','دانش لیزر',article.title,[{name:'دانش لیزر',href:'articles.html'},{name:article.title}])}<section class="section section-white"><article class="article-content"><span class="eyebrow">راهنمای فرایند</span><h2>${E(article.title)}</h2>${(article.paragraphs || []).map(paragraph => `<p>${E(paragraph)}</p>`).join('')}<div class="article-callout">شرایط، مواد مصرفی و پارامترها باید با مدل دستگاه و مستندات سازنده تطبیق داده شوند؛ یک تنظیم یکسان برای همهٔ قطعات نتیجهٔ یکسانی نمی‌دهد.</div><a class="button button-primary" href="contact.html">پرسش از کارشناس ${icon('arrow')}</a></article></section></main>`;
  }
  function galleryPage() {
    const projects = D.projects || [];
    return `<main id="main">${pageHero('APPLICATION GALLERY','نمونه‌کارهای ثبت‌شده','تصاویر این بخش از مجموعهٔ رسانه‌های ثبت‌شده در کاتالوگ آمده‌اند؛ پیش از استفادهٔ تجاری یا انتساب پروژه، جزئیات را با مجموعه تطبیق دهید.',[{name:'نمونه‌کارها'}])}<section class="section section-white"><div class="container"><div class="gallery-grid">${projects.map(project => `<figure class="gallery-card">${image(project.image, project.title)}<figcaption>${E(project.title)}</figcaption></figure>`).join('') || `<div class="empty-state"><h2>نمونه‌کاری ثبت نشده است</h2><p>برای دیدن تجهیزات، به کاتالوگ مراجعه کنید.</p><a class="button button-primary" href="products.html">کاتالوگ تجهیزات</a></div>`}</div></div></section></main>`;
  }
  function showroomPage() {
    const videos = D.videos || [];
    return `<main id="main">${pageHero('EQUIPMENT SHOWROOM','فرایند را ببینید؛ بعد جزئیات را بسنجید','ویدئوهای ثبت‌شده در کاتالوگ را مرور کنید. نوع مدل، تجهیزات و شرایط کار را پیش از مقایسهٔ نتیجه تطبیق دهید.',[{name:'نمایشگاه'}])}<section class="section section-white"><div class="container"><div class="video-grid">${videos.map(video => `<article class="video-card"><video controls preload="none" playsinline aria-label="${E(video.title)}"><source src="${E(video.url)}" type="video/mp4">مرورگر شما از پخش ویدئو پشتیبانی نمی‌کند.</video><h3>${E(video.title)}</h3></article>`).join('') || `<p>ویدئویی در دسترس نیست.</p>`}</div></div></section></main>`;
  }
  function brandsPage() {
    const brands = D.brands || [];
    return `<main id="main">${pageHero('COMPONENT MAKERS','برندهای ثبت‌شده در کاتالوگ','نام سازنده به‌تنهایی کافی نیست؛ سری، مدل، رابط و سازگاری قطعه را پیش از سفارش تطبیق دهید.',[{name:'برندها'}])}<section class="section section-white"><div class="container"><div class="brand-cloud">${brands.map(brand => { const clean = brand.name.replace(/\.(?:svg|png|jpg).*$/i,'').replace(/^\d+px-/,'').replace(/[-_]+/g,' '); return `<div class="brand-chip">${brand.url ? `<img src="${E(brand.url)}" alt="${E(clean)}" loading="lazy" data-image>` : E(clean)}</div>`; }).join('')}</div></div></section></main>`;
  }
  function downloadsPage() {
    const downloads = D.downloads || [];
    return `<main id="main">${pageHero('SOFTWARE & DOCUMENTS','مرکز دانلود','فایل‌ها از فهرست موجود کاتالوگ نمایش داده می‌شوند. نسخه و سازگاری نرم‌افزار را با کنترلر دستگاه خود بررسی کنید.',[{name:'دانلود'}])}<section class="section section-white"><div class="container"><div class="product-grid">${downloads.map(item => `<article class="service-card"><span class="service-card__icon">${icon('book')}</span><span class="eyebrow">${E(item.version || 'فایل کاتالوگ')}</span><h3>${E(item.name || 'فایل دانلود')}</h3><p>حجم ثبت‌شده: ${E(item.size || 'ثبت نشده')}</p><a class="button button-outline button-small" href="${E(item.url || '#')}" target="_blank" rel="noopener">رفتن به منبع دانلود ${icon('arrow')}</a></article>`).join('')}</div><div class="article-callout" style="margin-top:22px">پیش از نصب، منبع فایل و سازگاری نسخه با کنترلر، سیستم‌عامل و مجوز نرم‌افزار را بررسی کنید.</div></div></section></main>`;
  }
  function basketPage() {
    const current = basket();
    const entries = Object.entries(current).map(([code, qty]) => ({ product: productByCode(code), qty: Number(qty) || 0 })).filter(row => row.product && row.qty > 0);
    return `<main id="main">${pageHero('YOUR INQUIRY LIST','فهرست استعلام','محصول‌های موردنظر را کنار هم نگه دارید و فهرست را در پیام آمادهٔ واتساپ بررسی کنید.',[{name:'فهرست استعلام'}])}<section class="section section-white"><div class="container"><div class="form-card" id="basket-content">${entries.length ? `<div>${entries.map(row => `<div class="basket-item"><a href="product.html?code=${encodeURIComponent(row.product.code)}">${image(row.product.image,row.product.name)}</a><div><h3><a href="product.html?code=${encodeURIComponent(row.product.code)}">${E(row.product.name)}</a></h3><small>${E(row.product.code)} · ${E(categoryById(row.product.cat).name)}</small></div><div class="basket-controls"><button type="button" data-qty="-1" data-code="${E(row.product.code)}" aria-label="کم‌کردن تعداد">−</button><span>${row.qty.toLocaleString('fa-IR')}</span><button type="button" data-qty="1" data-code="${E(row.product.code)}" aria-label="افزایش تعداد">+</button><button type="button" data-remove-code="${E(row.product.code)}" aria-label="حذف از فهرست">${icon('close')}</button></div></div>`).join('')}</div><form class="inquiry-form" data-inquiry style="margin-top:23px"><input type="hidden" name="product" value="${E(entries.map(row=>`${row.product.code} × ${row.qty}`).join('، '))}"><h2>آماده‌سازی پیام استعلام</h2><div class="form-grid"><label>نام و نام خانوادگی<input name="name" autocomplete="name" required maxlength="100"></label><label>شمارهٔ تماس<input name="phone" type="tel" inputmode="tel" required minlength="7" maxlength="25" dir="ltr"></label><label>شهر<input name="city" autocomplete="address-level2" required maxlength="100"></label><label>نوع درخواست<select name="type"><option>استعلام محصولات انتخاب‌شده</option><option>مشاورهٔ فنی</option></select></label><label class="full">توضیحات<textarea name="message" rows="3" maxlength="1200" placeholder="کاربرد، مشخصات قطعه یا پرسش خود را بنویسید"></textarea></label></div><p class="form-hint">قیمت یا زمان تحویل در این فهرست ثبت نمی‌شود؛ پس از بررسی مدل و پیکربندی از کارشناس استعلام بگیرید.</p><button class="button button-primary" type="submit">آماده‌کردن پیام واتساپ</button><div class="form-output" data-message-output hidden><strong>پیام آماده است</strong><textarea rows="6" readonly></textarea><div class="form-output-actions"><button class="button button-outline button-small" type="button" data-copy-message>کپی متن</button><a class="button button-primary button-small" data-wa-link target="_blank" rel="noopener">بازکردن واتساپ</a></div></div></form>` : `<div class="empty-state"><h2>فهرست شما هنوز خالی است</h2><p>در کاتالوگ محصولات روی «افزودن به استعلام» بزنید تا مدل‌ها اینجا کنار هم قرار بگیرند.</p><a class="button button-primary" href="products.html">رفتن به کاتالوگ</a></div>`}</div></div></section></main>`;
  }
  function comparePage() {
    const selected = compareList().map(productByCode).filter(Boolean).slice(0, 4);
    if (!selected.length) return `<main id="main">${pageHero('PRODUCT COMPARISON','مقایسهٔ محصولات','تا چهار محصول را از کاتالوگ به فهرست مقایسه اضافه کنید.',[{name:'مقایسه'}])}<section class="section section-white"><div class="container"><div class="empty-state"><h2>هنوز محصولی برای مقایسه انتخاب نشده</h2><p>از کارت هر محصول روی آیکون مقایسه بزنید.</p><a class="button button-primary" href="products.html">مرور محصولات</a></div></div></section></main>`;
    const specs = [...new Set(selected.flatMap(product => (product.specs || []).map(spec => spec[0])))];
    return `<main id="main">${pageHero('PRODUCT COMPARISON','مقایسهٔ محصولات','فقط اطلاعات ثبت‌شده برای هر مدل نمایش داده می‌شود؛ خانهٔ خالی یعنی در دادهٔ موجود مشخصه‌ای ثبت نشده است.',[{name:'مقایسه'}])}<section class="section section-white"><div class="container"><div class="compare-scroll"><table class="compare-table"><thead><tr><th>مدل</th>${selected.map(product => `<th><a href="product.html?code=${encodeURIComponent(product.code)}">${E(product.code)}<br>${E(product.name)}</a><br><button class="button button-outline button-small" data-remove-compare="${E(product.code)}" type="button">حذف از مقایسه</button></th>`).join('')}</tr></thead><tbody><tr><th>خانواده</th>${selected.map(product => `<td>${E(categoryById(product.cat).name)}</td>`).join('')}</tr><tr><th>کاربرد ثبت‌شده</th>${selected.map(product => `<td>${E((product.applications || []).join('؛ ') || 'ثبت نشده')}</td>`).join('')}</tr>${specs.map(key => `<tr><th>${E(key)}</th>${selected.map(product => `<td>${E((product.specs || []).find(spec => spec[0] === key)?.[1] || 'ثبت نشده')}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p style="margin-top:13px">مقایسهٔ نهایی باید بر اساس مشخصات سازنده و سازگاری با سامانهٔ شما انجام شود.</p></div></section></main>`;
  }
  function atlasPage() {
    return `<main id="main">${pageHero('TECHNICAL ATLAS / LASER ENGINEERING','اطلس فنی لیزر','مرجع فنی سهند لیزر: فیزیک پرتو، جدول‌های راهنمای فرایند، انتخاب گاز کمکی، مقایسهٔ فناوری‌ها، ایمنی و استانداردها، به‌همراه واژه‌نامهٔ فنی.',[{name:'اطلس فنی'}])}<section class="section section-white"><div class="container"><p>این صفحه یک مرجع فنی برای انتخاب و بهره‌برداری از تجهیزات لیزر صنعتی است. اعداد و جدول‌های زیر راهنمای اولیه‌اند و سفارش نهایی باید با بررسی فنی تأیید شود.</p></div></section></main>`;
  }
  function renderRoute() {
    const route = pageName();
    const pages = {
      index: homePage, products: productsPage, product: productPage,
      services: servicesPage, service: servicePage, applications: applicationsPage,
      chooser: chooserPage, about: aboutPage, contact: contactPage,
      articles: articlesPage, article: articlePage, gallery: galleryPage,
      showroom: showroomPage, brands: brandsPage, downloads: downloadsPage,
      basket: basketPage, compare: comparePage, atlas: atlasPage
    };
    const render = pages[route] || homePage;
    ROOT.innerHTML = `${nav()}${render()}${footer()}`;
    const activeLink = [...document.querySelectorAll('.main-nav>a')].find(link => link.getAttribute('href') === `${route}.html`);
    if (activeLink) activeLink.setAttribute('aria-current','page');
    if (route === 'products') updateCatalog();
    document.querySelectorAll('[data-basket-count]').forEach(el => { el.textContent = basketCount().toLocaleString('fa-IR'); });
  }
  function normalized(value) { return String(value || '').toLocaleLowerCase('fa').replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[\s‌_-]+/g, ' ').trim(); }
  function updateCatalog() {
    const input = document.getElementById('catalog-search');
    const host = document.getElementById('catalog-results');
    const count = document.getElementById('catalog-count');
    if (!host || !input || !count) return;
    const selectedCategory = host.dataset.activeCategory || '';
    const search = normalized(input.value);
    const sort = document.getElementById('catalog-sort')?.value || 'featured';
    const results = products.filter(product => (!selectedCategory || product.cat === selectedCategory) && (!search || normalized([product.name, product.code, product.summary, categoryById(product.cat).name].join(' ')).includes(search)));
    if (sort === 'name') results.sort((a,b) => a.name.localeCompare(b.name,'fa'));
    if (sort === 'code') results.sort((a,b) => a.code.localeCompare(b.code,'en'));
    count.textContent = `${results.length.toLocaleString('fa-IR')} محصول`;
    host.innerHTML = results.length ? results.map(productCard).join('') : `<div class="empty-state" style="grid-column:1/-1"><h2>محصولی با این عبارت پیدا نشد</h2><p>نام خانواده یا کد مدل را کوتاه‌تر وارد کنید.</p><button class="button button-outline" type="button" data-clear-search>پاک‌کردن جست‌وجو</button></div>`;
  }
  function addToBasket(code) {
    const item = productByCode(code);
    if (!item) return;
    const current = basket(); current[code] = Math.max(0, Number(current[code]) || 0) + 1; saveList(KEYS.basket,current);
    document.querySelectorAll('[data-basket-count]').forEach(el => el.textContent = basketCount().toLocaleString('fa-IR'));
    toast(`${item.name} به فهرست استعلام اضافه شد.`);
  }
  function toggleCompare(code) {
    const list = compareList();
    const index = list.indexOf(code);
    if (index >= 0) list.splice(index,1);
    else if (list.length >= 4) { toast('برای مقایسه حداکثر چهار محصول انتخاب کنید.'); return; }
    else list.push(code);
    saveList(KEYS.compare,list); compareSelection = new Set(list);
    toast(index >= 0 ? 'محصول از مقایسه برداشته شد.' : 'محصول به فهرست مقایسه اضافه شد.');
  }
  function openQuote(code = '') {
    const slot = document.getElementById('quote-form-slot');
    const dialog = document.getElementById('quote-dialog');
    if (!slot || !dialog) return;
    const productCode = code.startsWith('service:') ? '' : code;
    slot.innerHTML = quoteForm(productCode);
    if (code.startsWith('service:')) {
      const service = SERVICES.find(item => item.id === code.slice(8));
      const hidden = slot.querySelector('[name="product"]');
      if (hidden && service) hidden.value = `خدمت: ${service.name}`;
    }
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open','');
  }
  function prepareMessage(form) {
    const data = new FormData(form);
    const message = [
      'درخواست از وب‌سایت سهند لیزر',
      data.get('product') ? `محصول یا خدمت: ${data.get('product')}` : '',
      `نام: ${data.get('name')}`,
      `تلفن: ${data.get('phone')}`,
      data.get('company') ? `مجموعه: ${data.get('company')}` : '',
      `شهر: ${data.get('city')}`,
      `نوع درخواست: ${data.get('type')}`,
      `شرح نیاز: ${data.get('message') || '—'}`
    ].filter(Boolean).join('\n');
    const output = form.querySelector('[data-message-output]');
    output.hidden = false;
    output.querySelector('textarea').value = message;
    output.querySelector('[data-wa-link]').href = `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;
    output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function contactRowFallback(img) {
    img.hidden = true;
    if (img.closest('.brand-chip')) img.closest('.brand-chip').textContent = img.alt || 'برند';
    else if (img.closest('.gallery-card')) img.closest('.gallery-card').hidden = true;
    else {
      const frame = img.closest('.product-card__visual,.category-card__image,.detail-main-image,.detail-thumb,.attachment-card,.home-product');
      if (frame && !frame.querySelector('.no-image')) frame.insertAdjacentHTML('beforeend', `<div class="no-image">${icon('source')}<span>تصویر در دسترس نیست</span></div>`);
    }
  }
  function handleImageError(event) {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || !img.hasAttribute('data-image') || img.dataset.failed) return;
    img.dataset.failed = 'true'; contactRowFallback(img);
  }
  document.addEventListener('error', handleImageError, true);
  document.addEventListener('input', event => { if (event.target.id === 'catalog-search') updateCatalog(); });
  document.addEventListener('change', event => { if (event.target.id === 'catalog-sort') updateCatalog(); });
  document.addEventListener('click', event => {
    const target = event.target.closest('button,a');
    if (!target) return;
    if (target.hasAttribute('data-menu-toggle')) {
      const menu = document.getElementById('main-nav'); const open = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open',open); target.setAttribute('aria-expanded',String(open)); return;
    }
    if (target.hasAttribute('data-quote')) { event.preventDefault(); openQuote(target.dataset.quote || ''); return; }
    if (target.hasAttribute('data-dialog-close')) { document.getElementById('quote-dialog')?.close(); return; }
    if (target.hasAttribute('data-lightbox-close')) { document.getElementById('lightbox')?.close(); return; }
    if (target.hasAttribute('data-add-code')) { addToBasket(target.dataset.addCode); return; }
    if (target.hasAttribute('data-compare-code')) { toggleCompare(target.dataset.compareCode); return; }
    if (target.hasAttribute('data-remove-compare')) { const list=compareList().filter(code=>code!==target.dataset.removeCompare);saveList(KEYS.compare,list);renderRoute();return; }
    if (target.hasAttribute('data-clear-search')) { const input=document.getElementById('catalog-search');if(input){input.value='';updateCatalog();input.focus();}return; }
    if (target.hasAttribute('data-remove-code')) { const current=basket();delete current[target.dataset.removeCode];saveList(KEYS.basket,current);renderRoute();return; }
    if (target.hasAttribute('data-qty')) { const current=basket();const code=target.dataset.code;current[code]=Math.max(0,(Number(current[code])||0)+Number(target.dataset.qty));if(!current[code])delete current[code];saveList(KEYS.basket,current);renderRoute();return; }
    if (target.hasAttribute('data-image-open')) { const lightbox=document.getElementById('lightbox');const img=lightbox?.querySelector('img');if(img){img.src=target.dataset.imageOpen;img.alt=target.dataset.imageAlt||'';lightbox.showModal?.();}return; }
    if (target.hasAttribute('data-copy-message')) { const text=target.closest('[data-message-output]').querySelector('textarea').value;navigator.clipboard?.writeText(text).then(()=>toast('متن درخواست کپی شد.')).catch(()=>toast('متن را انتخاب و کپی کنید.')); }
  });
  document.addEventListener('submit', event => {
    if (event.target.matches('[data-inquiry]')) { event.preventDefault();if(event.target.reportValidity())prepareMessage(event.target);return; }
    if (event.target.id === 'chooser-form') { event.preventDefault();const form=event.target;const selected=form.querySelector('[name="process"]:checked')?.value||'cutting';const category=categoryById(selected);const result=form.querySelector('#chooser-result');result.innerHTML=`پیشنهاد شروع: <a class="text-link" href="products.html?cat=${E(selected)}">${E(category.name)} — دیدن ${categoryCount(selected).toLocaleString('fa-IR')} محصول ${icon('arrow')}</a>`; }
  });
  document.addEventListener('click', event => {
    const dialog=event.target;
    if(dialog instanceof HTMLDialogElement && dialog.open && dialog.classList.contains('lightbox') && dialog===event.target)dialog.close();
    if(dialog instanceof HTMLDialogElement && dialog.open && dialog.id==='quote-dialog' && dialog===event.target)dialog.close();
  });

  async function start() {
    if (!window.SAHAND_DATA) { ROOT.innerHTML = `<main class="section"><div class="container empty-state"><h1>کاتالوگ بارگذاری نشد</h1><p>صفحه را تازه‌سازی کنید یا از راه تماس با سهند لیزر در ارتباط باشید.</p><a class="button button-primary" href="tel:${PHONE}">تماس</a></div></main>`; return; }
    try {
      const response = await fetch('../preview-19/product-revision/product-inventory.json', { cache: 'no-cache' });
      if (response.ok) {
        const inventory = await response.json();
        const byCode = new Map((inventory.products || []).map(row => [row.code,row]));
        for (const product of D.products || []) {
          const row = byCode.get(product.code);
          if (!row) continue;
          product.image = row.effectiveImage || row.dataImage || product.image;
          product.drawings = row.effectiveDrawings || row.dataDrawings || product.drawings || [];
          product.cat = row.category || product.cat;
        }
      }
    } catch { /* Keep the catalog's bundled product paths when the audit inventory is unavailable. */ }
    products = D.products || [];
    renderRoute();
    const params = new URLSearchParams(location.search);
    if (pageName() === 'products' && params.get('q')) { const search=document.getElementById('catalog-search'); if(search)search.focus({preventScroll:true}); }
  }
  start();
})();
