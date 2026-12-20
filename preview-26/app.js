(() => {
  'use strict';
  const officialBrandLogo = '../preview-19/assets/repaired/brand/sahand-laser-official-2026.jpg';
  const officialBrandLogoUrl = new URL(officialBrandLogo, new URL('.', document.currentScript.src)).href;
  const officialBrandStyle = document.createElement('style');
  officialBrandStyle.textContent = `.identity>.brand-mark{display:inline-block!important;position:relative!important;width:132px!important;height:40px!important;flex:0 0 132px!important;background:transparent!important;border-radius:0!important}.identity>.brand-mark svg{display:none!important}.identity>.brand-mark::before{content:""!important;position:absolute;inset:0;background:url("${officialBrandLogoUrl}") center/contain no-repeat!important}.identity>span:not(.brand-mark){position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}@media(max-width:680px){.identity>.brand-mark{width:108px!important;height:32px!important;flex-basis:108px!important}}`;
  document.head.append(officialBrandStyle);
  const syncOfficialBrand = () => {
    document.querySelectorAll('img[src="../preview-19/assets/logo.png"]').forEach(image => image.setAttribute('src', officialBrandLogo));
    document.querySelectorAll('link[rel~="icon"]').forEach(iconLink => iconLink.setAttribute('href', officialBrandLogo));
    document.querySelectorAll('meta[property="og:image"]').forEach(meta => {
      const content = meta.getAttribute('content') || '';
      if (/(?:^|\/)assets\/logo\.png(?:[?#].*)?$/.test(content)) meta.setAttribute('content', officialBrandLogo);
    });
    document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
      try {
        const data = JSON.parse(script.textContent);
        const updateLogo = value => {
          if (Array.isArray(value)) value.forEach(updateLogo);
          else if (value && typeof value === 'object') Object.entries(value).forEach(([key, child]) => {
            if (key === 'logo' && typeof child === 'string' && /\/preview-\d+\/assets\/logo\.png$/.test(child)) value[key] = new URL(officialBrandLogo, document.baseURI).href;
            else updateLogo(child);
          });
        };
        updateLogo(data);
        const serialized = JSON.stringify(data);
        if (script.textContent !== serialized) script.textContent = serialized;
      } catch {}
    });
  };
  syncOfficialBrand();
  new MutationObserver(syncOfficialBrand).observe(document.documentElement, {childList:true, subtree:true});
  document.head.insertAdjacentHTML('beforeend', '<style id="related-family-image-size">.product-information + section.section.shell > .product-grid > .product-card > .product-picture{height:260px;min-height:260px;overflow:hidden;background:#fff;padding:12px;display:flex;align-items:center;justify-content:center}.product-information + section.section.shell > .product-grid > .product-card > .product-picture > .image-frame{width:100%;height:100%;min-height:0;display:flex;align-items:center;justify-content:center;background:#fff}.product-information + section.section.shell > .product-grid > .product-card > .product-picture img{width:100%;height:100%;min-width:0;min-height:0;object-fit:contain;object-position:center}</style>');
  // Single knob for how large the product art sits inside each card frame. Lower = bigger product.
  // Revert the 2026-12-15 "bigger product art" change by raising this back toward 12-14.
  const cardArtPadding = 2;
  document.head.insertAdjacentHTML('beforeend', `<style id="product-art-fill">:root{--card-art-pad:${cardArtPadding}px}.product-card>.product-picture{padding:var(--card-art-pad)!important}.catalog-results .product-grid .product-card>.product-picture{padding:var(--card-art-pad)!important}.product-row-grid .product-card>.product-picture{padding:var(--card-art-pad)!important}.grouped-product-results .product-row-grid .product-card>.product-picture{padding:var(--card-art-pad)!important}.product-information + section.section.shell > .product-grid > .product-card > .product-picture{padding:var(--card-art-pad)!important}</style>`);
  const externalKnowledge = [
    {id:'fiber-cutting-principles',title:'راهنمای فنی انتخاب برش فایبر',kicker:'FIBER LASER CUTTING',lead:'کیفیت برش فقط به توان لیزر وابسته نیست؛ هماهنگی اپتیک، فوکوس، نازل، گاز کمکی و حرکت دستگاه نتیجه را تعیین می‌کند.',body:['برش فایبر برای ورق‌های فولادی، استنلس استیل، آلومینیوم، مس و برنج استفاده می‌شود. هنگام مقایسهٔ دستگاه‌ها، جنس و ضخامت قطعه، ابعاد میز، تیراژ و نیاز به برش لوله یا پروفیل را هم‌زمان بررسی کنید.','مزیت عملی این فرایند، نبودِ سایش ابزار و امکان رسیدن به برش تمیز با ناحیهٔ حرارتی محدود است؛ با این حال، پارامترهای واقعی باید با نمونهٔ قطعه و گاز مناسب تنظیم شوند.','برای خط تولید، میز تعویضی می‌تواند زمان جابه‌جایی ورق را کاهش دهد و در مدل‌های دارای روتاری، امکان پردازش مقاطع و قطعات استوانه‌ای به ساختار دستگاه وابسته است.']},
    {id:'laser-welding-principles',title:'جوش لیزری؛ سرعت، دقت و آماده‌سازی اتصال',kicker:'LASER WELDING',lead:'انتخاب جوش لیزری از هندسهٔ اتصال و آماده‌سازی قطعه شروع می‌شود.',body:['جوش لیزری یک فرایند غیرتماسی و قابل‌کنترل است که برای اتصال قطعات فلزی، درزهای باریک و هندسه‌های پیچیده کاربرد دارد. جنس، ضخامت، فیت‌آپ و دسترسی به محل اتصال، پیش از انتخاب توان و هد باید مشخص شوند.','تمیزی سطح و یکنواختی فاصلهٔ اتصال بر پایداری حوضچهٔ مذاب اثر می‌گذارند. برای کاهش دوباره‌کاری، ابتدا نمونهٔ واقعی را با پارامترهای کنترل‌شده آزمایش و سپس تنظیمات را به تولید منتقل کنید.','در تولید تکراری، قابلیت ثبت پارامترها، کنترل حرکت و پایش فرایند به ثبات کیفیت کمک می‌کند. دستگاه دستی، نیمه‌خودکار یا یکپارچه باید بر اساس تیراژ و شکل قطعه انتخاب شود.']},
    {id:'laser-marking-applications',title:'حکاکی و مارکینگ؛ از لوگو تا رهگیری قطعه',kicker:'LASER MARKING',lead:'برای نشانه‌گذاری پایدار، جنس سطح و اندازهٔ طرح به اندازهٔ توان منبع اهمیت دارد.',body:['مارکینگ لیزری برای لوگو، متن، شمارهٔ سریال، بارکد و کدهای رهگیری روی فلزات و برخی مواد مهندسی استفاده می‌شود. نوع سطح، پوشش، رنگ و عمق موردنظر، روش مناسب را تعیین می‌کند.','پیش از خرید دستگاه، اندازهٔ قطعه، میدان کاری لنز، سرعت خط تولید و نیاز به حکاکی عمیق یا تغییر رنگ سطح را مشخص کنید. برای قطعات متنوع، تست روی نمونهٔ واقعی از اتکا به تصویر کاتالوگ دقیق‌تر است.','در کاربردهای صنعتی، یکنواختی کنتراست، خوانایی کد و قابلیت تکرارپذیری باید معیار پذیرش باشند؛ نرم‌افزار و کنترلر نیز باید با منبع و هد انتخاب‌شده سازگار باشند.']},
    {id:'fiber-laser-industrial-uses',title:'کاربردهای صنعتی فایبر لیزر',kicker:'INDUSTRIAL APPLICATIONS',lead:'فایبر لیزر فقط برای برش ورق نیست و در چند مرحله از زنجیرهٔ تولید به کار می‌رود.',body:['در صنعت، فایبر لیزر برای برش، جوش، مارکینگ، تمیزکاری، سوراخ‌کاری، عملیات حرارتی و آماده‌سازی سطح استفاده می‌شود. انتخاب فرایند باید از نیاز قطعه و کیفیت نهایی مورد انتظار شروع شود.','در قطعات حساس، دقت، تکرارپذیری و ورودی حرارتی کم اهمیت زیادی دارد. در تولیدهای حجیم نیز سرعت، قابلیت اتوماسیون، دسترسی به قطعه و هزینهٔ نگهداری در تصمیم‌گیری مؤثر هستند.','سورس، هد، کنترلر، چیلر و گاز کمکی یک سامانهٔ به‌هم‌پیوسته‌اند؛ بنابراین ارتقای یک جزء بدون بررسی سازگاری کل دستگاه می‌تواند نتیجهٔ مورد انتظار را ایجاد نکند.']}
  ];
  function externalKnowledgeSection(){return '<section class="external-knowledge"><div class="section-heading"><div><span class="eyebrow">ENGINEERING NOTES</span><h2>یادداشت‌های فنی برای تصمیم بهتر</h2><p>خلاصه‌ای کاربردی از اصول فرایند و معیارهای انتخاب تجهیزات.</p></div></div><div class="external-knowledge-grid">'+externalKnowledge.map(a=>'<article><span class="eyebrow">'+E(a.kicker)+'</span><h3>'+E(a.title)+'</h3><p>'+E(a.lead)+'</p><a class="text-link" href="article.html?id='+a.id+'">مطالعهٔ یادداشت</a></article>').join('')+'</div></section>';}
  document.head.insertAdjacentHTML('beforeend',"<style id=\"product-knowledge-style\">.product-knowledge{margin:1.35rem 0;padding:1.25rem 1.4rem;border:1px solid var(--line,#d8e0eb);border-radius:18px;background:linear-gradient(145deg,rgba(12,36,64,.045),rgba(0,179,210,.045))}.product-knowledge h3{margin:1rem 0 .45rem;font-size:1.05rem}.product-knowledge h3:first-child{margin-top:0}.product-knowledge p{margin:.35rem 0;line-height:1.95}.product-knowledge ul{margin:.25rem 0;padding-inline-start:1.25rem;display:grid;gap:.35rem}.knowledge-tags{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:1rem}.knowledge-tag{font-size:.78rem;padding:.28rem .65rem;border-radius:999px;background:rgba(34,111,255,.1);color:var(--accent,#226fff)}</style>");
  document.head.insertAdjacentHTML('beforeend',"<style id=\"product-row-layout\">.grouped-product-results{display:flex;flex-direction:column;gap:1.25rem}.product-row-section{border-top:1px solid rgba(90,150,180,.38);padding-top:1rem}.product-row-heading{display:flex;align-items:center;gap:1rem;border-bottom:1px solid rgba(90,150,180,.38);padding:0 0 .7rem;margin-bottom:1rem}.product-row-heading h2{margin:0;color:var(--text,#eef6ff);font-size:1.05rem}.product-row-heading span{font-size:.8rem;color:var(--muted,#9eb1c2)}.product-row-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:stretch}.product-row-grid .product-card{min-width:0}.grouped-product-results .product-row-grid .product-card>.product-picture{height:260px!important;min-height:260px!important;aspect-ratio:auto!important;overflow:hidden!important;display:block!important;position:relative;background:#fff;padding:14px!important}.grouped-product-results .product-row-grid .product-card>.product-picture>.image-frame{display:flex!important;width:100%!important;height:100%!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;overflow:hidden!important;align-items:center;justify-content:center;background:#fff}.grouped-product-results .product-row-grid .product-card>.product-picture>.image-frame>img{display:block!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important;object-position:center!important;transform:none!important;padding:0!important}.grouped-product-results .product-row-grid .product-card>.product-picture .image-cta{z-index:2}.product-row-grid .product-card{height:100%;display:flex;flex-direction:column}.product-row-grid .product-content{flex:1;display:flex;flex-direction:column}.product-row-grid .product-actions{margin-top:auto}@media(max-width:1100px){.product-row-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:760px){.product-row-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:.7rem}.product-row-section>summary{font-size:.95rem}}@media(max-width:480px){.product-row-grid{grid-template-columns:1fr}.product-row-grid .product-picture{min-height:190px}}</style>");
  document.head.insertAdjacentHTML('beforeend','<style id="grouped-product-width-fix">.grouped-product-results{align-items:stretch;width:100%}.grouped-product-results>.product-row-section{width:100%;min-width:0}</style>');
  const imageOverrides = {
    'CT-012': '../preview-19/assets/repaired/uniform-scale-20261216/CT-012.jpg',
    'CT-011': '../preview-19/assets/repaired/uniform-scale-20261216/CT-011.jpg',
    'CT-008': '../preview-19/assets/repaired/uniform-scale-20261216/CT-008.jpg',
    'CT-007': '../preview-19/assets/repaired/uniform-scale-20261216/CT-007.jpg',
    'CT-006': '../preview-19/assets/repaired/uniform-scale-20261216/CT-006.jpg',
    'CT-003': '../preview-19/assets/repaired/uniform-scale-20261216/CT-003.jpg',
    'CT-001': '../preview-19/assets/repaired/uniform-scale-20261216/CT-001.jpg',
    'CP-RAY-BT240': '../preview-19/assets/repaired/uniform-scale-20261216/CP-RAY-BT240.jpg',
    'CP-RAY-BT220': '../preview-19/assets/repaired/uniform-scale-20261216/CP-RAY-BT220.jpg',
    'CP-RAY-BM116E': '../preview-19/assets/repaired/uniform-scale-20261216/CP-RAY-BM116E.jpg',
    'CP-RAY-BM115E': '../preview-19/assets/repaired/uniform-scale-20261216/CP-RAY-BM115E.jpg',
    'CT-002': '../preview-19/assets/repaired/uniform-scale-20261216/CT-002.jpg',
    'CT-005': '../preview-19/assets/repaired/uniform-scale-20261216/CT-005.jpg',
    'CN001': '../preview-19/assets/repaired/uniform-scale-20261216/CN001.jpg',
    // TODO: Restore only after a code-specific catalog source verifies each model.
    'CT-004': '../preview-19/assets/repaired/uniform-scale-20261216/CT-004.jpg',
    'CT-009': '../preview-19/assets/repaired/uniform-scale-20261216/CT-009.jpg',
    'CT-010': '../preview-19/assets/repaired/uniform-scale-20261216/CT-010.jpg',
    'CT-013': '../preview-19/assets/repaired/uniform-scale-20261216/CT-013.jpg',
    'CN006': '../preview-19/assets/repaired/uniform-scale-20261216/CN006.jpg',
    'CN007': '../preview-19/assets/repaired/uniform-scale-20261216/CN007.jpg',
    'CN013': '../preview-19/assets/repaired/uniform-scale-20261216/CN013.jpg',
    'CN009': '../preview-19/assets/repaired/uniform-scale-20261216/CN009.jpg',
    'CN008': '../preview-19/assets/repaired/uniform-scale-20261216/CN008.jpg',
    'CN011': '../preview-19/assets/repaired/uniform-scale-20261216/CN011.jpg',
    'CN012': '../preview-19/assets/repaired/uniform-scale-20261216/CN012.jpg',
    'CN010': '../preview-19/assets/repaired/uniform-scale-20261216/CN010.jpg',
    'CN003': '../preview-19/assets/repaired/uniform-scale-20261216/CN003.jpg',
    'CN002': '../preview-19/assets/repaired/uniform-scale-20261216/CN002.jpg',
    'CN004': '../preview-19/assets/repaired/uniform-scale-20261216/CN004.jpg',
    'CP-LENS-BLT': '../preview-19/assets/repaired/uniform-scale-20261216/CP-LENS-BLT.jpg',
    'CP-LENS-RAY': '../preview-19/assets/repaired/uniform-scale-20261216/CP-LENS-RAY.jpg',
    'CP-LENS-WSX': '../preview-19/assets/repaired/uniform-scale-20261216/CP-LENS-WSX.jpg',
    'CP-CERAMIC': '../preview-19/assets/repaired/uniform-scale-20261216/CP-CERAMIC.jpg',
    'CP-RAY-BM110': '../preview-19/assets/repaired/uniform-scale-20261216/CP-RAY-BM110.jpg',
    'CP-RAY-BM114E': '../preview-19/assets/repaired/uniform-scale-20261216/CP-RAY-BM114E.jpg',
    'CP-RAY-BM115': '../preview-19/assets/repaired/uniform-scale-20261216/CP-RAY-BM115.jpg',
    'CTRL-FSCUT2000C': '../preview-19/assets/repaired/uniform-scale-20261216/CTRL-FSCUT2000C.jpg',
    'CTRL-FSCUT2000E': '../preview-19/assets/repaired/uniform-scale-20261216/CTRL-FSCUT2000E.jpg',
    'CTRL-FSCUT4000E': '../preview-19/assets/repaired/uniform-scale-20261216/CTRL-FSCUT4000E.jpg',
    'CH003': '../preview-19/assets/repaired/uniform-scale-20261216/CH003.jpg',
    'CH004': '../preview-19/assets/repaired/uniform-scale-20261216/CH004.jpg',
    'CH005': '../preview-19/assets/repaired/uniform-scale-20261216/CH005.jpg',
    'CH001': '../preview-19/assets/repaired/uniform-scale-20261216/CH001.jpg',
    'CH002': '../preview-19/assets/repaired/uniform-scale-20261216/CH002.jpg',
    'FS001': '../preview-19/assets/repaired/uniform-scale-20261216/FS001.jpg',
    'FS002': '../preview-19/assets/repaired/uniform-scale-20261216/FS002.jpg',
    'FS003': '../preview-19/assets/repaired/uniform-scale-20261216/FS003.jpg',
    'FS004': '../preview-19/assets/repaired/uniform-scale-20261216/FS004.jpg',
    'FS005': '../preview-19/assets/repaired/uniform-scale-20261216/FS005.jpg',
    'FS006': '../preview-19/assets/repaired/uniform-scale-20261216/FS006.jpg',
    'CP-TRA': '../preview-19/assets/repaired/uniform-scale-20261216/CP-TRA.jpg',
    'FS007': '../preview-19/assets/repaired/uniform-scale-20261216/FS007.jpg',
    'FS008': '../preview-19/assets/repaired/uniform-scale-20261216/FS008.jpg',
    'SRC-RAY-C3000S': '../preview-19/assets/repaired/uniform-scale-20261216/SRC-RAY-C3000S.jpg',
    'SRC-RAY-C6000S': '../preview-19/assets/repaired/uniform-scale-20261216/SRC-RAY-C6000S.jpg',
    'SRC-RAY-QCW150': '../preview-19/assets/repaired/uniform-scale-20261216/SRC-RAY-QCW150.jpg',
    'CC001': '../preview-19/assets/repaired/uniform-scale-20261216/CC001.jpg',
    'CC002': '../preview-19/assets/repaired/uniform-scale-20261216/CC002.jpg',
    'CC003': '../preview-19/assets/repaired/uniform-scale-20261216/CC003.jpg',
    'CC004': '../preview-19/assets/repaired/uniform-scale-20261216/CC004.jpg',
    'CC005': '../preview-19/assets/repaired/uniform-scale-20261216/CC005.jpg',
    'CC006': '../preview-19/assets/repaired/uniform-scale-20261216/CC006.jpg',
    'CP-SMC-ITV1050': '../preview-19/assets/repaired/uniform-scale-20261216/CP-SMC-ITV1050.jpg',
    'CP-SMC-ITV2050': '../preview-19/assets/repaired/uniform-scale-20261216/CP-SMC-ITV2050.jpg',
    'CH-S&A-6000': '../preview-19/assets/repaired/uniform-scale-20261216/CH-S&A-6000.jpg',
    'CH-S&A-12000': '../preview-19/assets/repaired/uniform-scale-20261216/CH-S&A-12000.jpg',
    'CH-S&A-20000': '../preview-19/assets/repaired/uniform-scale-20261216/CH-S&A-20000.jpg',
    'CH-HANLI-6000': '../preview-19/assets/repaired/uniform-scale-20261216/CH-HANLI-6000.jpg',
    'CH-HANLI-12000': '../preview-19/assets/repaired/uniform-scale-20261216/CH-HANLI-12000.jpg',
    'CL-001': '../preview-19/assets/repaired/uniform-scale-20261216/CL-001.jpg',
    'CL-002': '../preview-19/assets/repaired/uniform-scale-20261216/CL-002.jpg',
    'CL-003': '../preview-19/assets/repaired/uniform-scale-20261216/CL-003.jpg',
    'CL-004': '../preview-19/assets/repaired/uniform-scale-20261216/CL-004.jpg',
    'CLEAN-GENERIC': '../preview-19/assets/repaired/uniform-scale-20261216/CLEAN-GENERIC.jpg',
    'ML-001': '../preview-19/assets/repaired/uniform-scale-20261216/ML-001.jpg',
    'ML-002': '../preview-19/assets/repaired/uniform-scale-20261216/ML-002.jpg',
    'ML-003': '../preview-19/assets/repaired/uniform-scale-20261216/ML-003.jpg',
    'MK-FIBER-GENERIC': '../preview-19/assets/repaired/uniform-scale-20261216/MK-FIBER-GENERIC.jpg',
    'WL-002': '../preview-19/assets/repaired/uniform-scale-20261216/WL-002.jpg',
    'WL-004': '../preview-19/assets/repaired/uniform-scale-20261216/WL-004.jpg',
    'WL-005': '../preview-19/assets/repaired/uniform-scale-20261216/WL-005.jpg',
    'WL-001': '../preview-19/assets/repaired/uniform-scale-20261216/WL-001.jpg',
    'WL-003': '../preview-19/assets/repaired/uniform-scale-20261216/WL-003.jpg',
    'ML-004': '../preview-19/assets/repaired/uniform-scale-20261216/ML-004.jpg',
    'ML-005': '../preview-19/assets/repaired/uniform-scale-20261216/ML-005.jpg',
    'ML-006': '../preview-19/assets/repaired/uniform-scale-20261216/ML-006.jpg',
    'ML-007': '../preview-19/assets/repaired/uniform-scale-20261216/ML-007.jpg',
    'ML-008': '../preview-19/assets/repaired/uniform-scale-20261216/ML-008.jpg',
    'WL-006': '../preview-19/assets/repaired/uniform-scale-20261216/WL-006.jpg',
    'WL-007': '../preview-19/assets/repaired/uniform-scale-20261216/WL-007.jpg',
    'WL-008': '../preview-19/assets/repaired/uniform-scale-20261216/WL-008.jpg',
    'WL-009': '../preview-19/assets/repaired/uniform-scale-20261216/WL-009.jpg',
    'WL-010': '../preview-19/assets/repaired/uniform-scale-20261216/WL-010.jpg',
    'WELD-1500': '../preview-19/assets/repaired/uniform-scale-20261216/WELD-1500.jpg',
    'WELD-2000': '../preview-19/assets/repaired/uniform-scale-20261216/WELD-2000.jpg',
    'WELD-3000': '../preview-19/assets/repaired/uniform-scale-20261216/WELD-3000.jpg',
    'SRC-RAY-C4000S': '../preview-19/assets/repaired/uniform-scale-20261216/SRC-RAY-C4000S.jpg'
  };
  const productCardImageOverrides = {
    'SRC-RAY-C4000S': '../preview-19/assets/repaired/uniform-scale-20261216/SRC-RAY-C4000S-card.jpg',
    'CT-013': '../preview-19/assets/repaired/uniform-scale-20261216/CT-013-card.jpg',
    'ML-007': '../preview-19/assets/repaired/uniform-scale-20261216/ML-007-card.jpg',
    'CP-CERAMIC': '../preview-19/assets/repaired/uniform-scale-20261216/CP-CERAMIC-card.jpg',
    'CN001': '../preview-19/assets/repaired/uniform-scale-20261216/CN001-card.jpg',
    'CN002': '../preview-19/assets/repaired/uniform-scale-20261216/CN002-card.jpg',
    'CN003': '../preview-19/assets/repaired/uniform-scale-20261216/CN003-card.jpg',
    'CN004': '../preview-19/assets/repaired/uniform-scale-20261216/CN004-card.jpg',
    'CN006': '../preview-19/assets/repaired/uniform-scale-20261216/CN006-card.jpg',
    'CN007': '../preview-19/assets/repaired/uniform-scale-20261216/CN007-card.jpg',
    'CN008': '../preview-19/assets/repaired/uniform-scale-20261216/CN008-card.jpg',
    'CN009': '../preview-19/assets/repaired/uniform-scale-20261216/CN009-card.jpg',
    'CN010': '../preview-19/assets/repaired/uniform-scale-20261216/CN010-card.jpg',
    'CN011': '../preview-19/assets/repaired/uniform-scale-20261216/CN011-card.jpg',
    'CN012': '../preview-19/assets/repaired/uniform-scale-20261216/CN012-card.jpg',
    'CN013': '../preview-19/assets/repaired/uniform-scale-20261216/CN013-card.jpg',
    'CP-LENS-BLT': '../preview-19/assets/repaired/uniform-scale-20261216/CP-LENS-BLT-card.jpg',
    'CP-LENS-RAY': '../preview-19/assets/repaired/uniform-scale-20261216/CP-LENS-RAY-card.jpg',
    'CP-LENS-WSX': '../preview-19/assets/repaired/uniform-scale-20261216/CP-LENS-WSX-card.jpg',
    'CP-TRA': '../preview-19/assets/repaired/uniform-scale-20261216/CP-TRA-card.jpg'
  };
  const drawingOverrides = {
    'MK-FIBER-GENERIC': ['../preview-19/assets/repaired/MK-FIBER-GENERIC-dimensions-embedded-v2.svg'],
    'ML-005': ['../preview-19/assets/repaired/ML-005-dimensions-embedded-v2.svg'],
    'WL-001': ['../preview-19/assets/repaired/welding-dimensions/WL-001-catalog-crop-v1.svg'],
    'WL-002': ['../preview-19/assets/repaired/welding-dimensions/WL-002.svg'],
    'WL-004': ['../preview-19/assets/repaired/welding-dimensions/WL-004.svg'],
    'WL-005': ['../preview-19/assets/repaired/welding-dimensions/WL-005.svg'],
    'WL-003': ['../preview-19/assets/repaired/welding-dimensions/WL-003-catalog-crop-v1.svg'],
    'WELD-2000': [],
    'WELD-3000': [],
    'ML-006': [],
    'ML-007': [],
    'CL-001': ['../preview-19/assets/repaired/cleaning-dimensions/CL-001-dimensions-v1.svg'],
    'CL-002': ['../preview-19/assets/repaired/cleaning-dimensions/CL-002-dimensions-v1.svg'],
    'CL-003': ['../preview-19/assets/repaired/cleaning-dimensions/CL-002-dimensions-v1.svg'],
    'CL-004': ['../preview-19/assets/repaired/cleaning-dimensions/CL-004-dimensions-v1.svg']
  };
  const categoryOverrides = {
    'CP-CERAMIC': 'consumables'
  };
  const specOverrides = {
    'CT-008': [['نوع لیزر', 'فایبر'], ['ساختار دستگاه', 'کابین‌دار']],
    'CT-009': [['چیدمان', 'لوله‌بر افقی'], ['سری', 'استاندارد'], ['مدل مرجع', 'QG-6024DZ'], ['مقاطع پشتیبانی‌شده', 'گرد، مربع، مستطیل، بیضی، شش‌ضلعی، مثلثی و L/C/U'], ['ابعاد کلی دستگاه (طول × عرض × ارتفاع)', '11000 × 1300 × 2400 mm']],
    'CT-012': [['مدل', '3015'], ['ساختار دستگاه', 'کابین‌دار، سری حرفه‌ای']],
    'CT-013': [['نوع لیزر', 'فایبر'], ['کاربری اصلی', 'برش لوله، سری استاندارد']],
    'WL-006': [['سری دستگاه', 'HP Series']],
    'WL-007': [['سری دستگاه', 'Modern Series']],
    'WL-008': [['شیوهٔ جوشکاری', 'لیزری رباتیک']],
    'WL-009': [['کاربرد تخصصی', 'جوشکاری جواهرات']],
    'WL-010': [['کاربرد تخصصی', 'جوشکاری حروف برجستهٔ تابلو']],
    'ML-004': [['نوع لیزر', 'فرابنفش (UV)']],
    'ML-006': [['شیوهٔ استقرار', 'در خط تولید (Inline)']],
    'ML-007': [['شیوهٔ استقرار', 'رومیزی']],
    'ML-008': [['ساختار سورس', 'MOPA']],
    'CL-001': [
      ['نوع لیزر و خنک‌کاری', 'فایبر پالسی، خنک‌کاری هوا'],
      ['ابعاد کلی دستگاه (طول × عرض × ارتفاع)', '600 × 350 × 600 mm']
    ],
    'CL-002': [
      ['نوع لیزر و خنک‌کاری', 'فایبر پالسی، خنک‌کاری آب'],
      ['ابعاد کلی دستگاه (طول × عرض × ارتفاع)', '1050 × 650 × 1100 mm']
    ],
    'CL-003': [
      ['نوع لیزر و خنک‌کاری', 'فایبر پالسی، خنک‌کاری آب'],
      ['ابعاد کلی دستگاه (طول × عرض × ارتفاع)', '1050 × 650 × 1100 mm']
    ],
    'CL-004': [
      ['نوع لیزر', 'فایبر پیوسته'],
      ['ابعاد کلی دستگاه (طول × عرض × ارتفاع)', '1000 × 600 × 1450 mm']
    ],
    'CT-010': [
      ['مدل', '4020']
    ],
    'CT-002': [
      ['برند', 'DZ LASER'],
      ['مدل', 'SH3015'],
      ['پیکربندی', 'استاندارد، دو میز'],
      ['گارانتی', '۱۲ ماه'],
      ['خدمات پس از فروش', '۱۰ سال']
    ],
    'CT-003': [
      ['برند', 'DZ LASER'],
      ['مدل', 'SH3015R'],
      ['پیکربندی', 'استاندارد، دو میز همراه با روتاری'],
      ['گارانتی', '۱۲ ماه'],
      ['خدمات پس از فروش', '۱۰ سال']
    ],
    'CT-004': [
      ['برند', 'DZ LASER'],
      ['پیکربندی', 'حرفه‌ای، تک‌میز'],
      ['توان‌های سورس قابل انتخاب طبق صفحهٔ رسمی', '۶۰۰۰ یا ۲۰۰۰۰ وات؛ توان انتخاب‌شده برای این رکورد مشخص نیست'],
      ['گارانتی', '۱۲ ماه'],
      ['خدمات پس از فروش', '۱۰ سال']
    ],
    'CT-005': [
      ['برند', 'DZ LASER'],
      ['پیکربندی', 'استاندارد، تک‌میز'],
      ['توان‌های سورس قابل انتخاب طبق صفحهٔ رسمی', '۳۰۰۰ یا ۶۰۰۰ وات؛ توان انتخاب‌شده برای این رکورد مشخص نیست'],
      ['گارانتی', '۱۲ ماه'],
      ['خدمات پس از فروش', '۱۰ سال']
    ],
    'CT-006': [
      ['برند', 'DZ LASER'],
      ['مدل', 'SH6020R'],
      ['پیکربندی', 'حرفه‌ای، دو میز همراه با روتاری'],
      ['توان سورس نصب‌شده', 'مشخص نیست؛ صفحهٔ رسمی گزینه‌های ۳ تا ۳۰ کیلووات را ذکر می‌کند'],
      ['روتاری طبق صفحهٔ رسمی', 'طول ۶ متر، قطر کارگیر تا ۳۶۰ میلی‌متر؛ گزینهٔ بزرگ‌تر قابل انتخاب است'],
      ['دقت موقعیت‌یابی X/Y', 'تا ±۰٫۰۲ میلی‌متر'],
      ['گارانتی', '۱۲ ماه'],
      ['خدمات پس از فروش', '۱۰ سال']
    ],
    'CT-007': [
      ['برند', 'DZ LASER'],
      ['توان‌های سورس قابل انتخاب در سری حرفه‌ای 6020', '۶۰۰۰ یا ۲۰۰۰۰ وات؛ توان انتخاب‌شده برای این رکورد مشخص نیست'],
      ['گارانتی', '۱۲ ماه'],
      ['خدمات پس از فروش', '۱۰ سال']
    ],
    'CT-011': [
      ['برند', 'DZ LASER'],
      ['مدل', 'SH3015R'],
      ['پیکربندی', 'استاندارد، دو میز همراه با روتاری'],
      ['گارانتی', '۱۲ ماه'],
      ['خدمات پس از فروش', '۱۰ سال']
    ],
    'WL-001': [
      ['ابعاد کلی گزارش‌شده در کاتالوگ، نیازمند تأیید پیش از سفارش', '۷۰۰ × ۳۵۰ × ۶۵۰ میلی‌متر']
    ],
    'WL-002': [
      ['ابعاد کلی گزارش‌شده در کاتالوگ، نیازمند تأیید پیش از سفارش', '۱۰۰۰ × ۶۰۰ × ۱۴۵۰ میلی‌متر']
    ],
    'WL-004': [
      ['ابعاد کلی گزارش‌شده در کاتالوگ، نیازمند تأیید پیش از سفارش', '۶۰۰ × ۳۵۰ × ۶۰۰ میلی‌متر']
    ],
    'CT-001': [
      ['طول بدنهٔ میز، طبق نقشهٔ مرجع CT-001', '۴۲۶۰ میلی‌متر'],
      ['عرض بدنهٔ میز، طبق نقشهٔ مرجع CT-001', '۲۲۶۰ میلی‌متر'],
      ['ارتفاع بدنهٔ میز بدون چرخ، طبق نقشهٔ مرجع CT-001', '۷۰۰ میلی‌متر']
    ],
    'ML-005': [
      ['ابعاد کلی اعلام‌شدهٔ دستگاه', '۶۰ × ۵۰ × ۷۰ سانتی‌متر']
    ],
    'MK-FIBER-GENERIC': [
      ['برند', 'Sahand Laser'],
      ['ابعاد کلی دستگاه، شامل ستون و سر لیزر', '۹۰ × ۷۵ × ۸۸ سانتی‌متر']
    ]
  };
  const metadataOverrides = {
    'CT-010': {
      name: 'دستگاه برش لیزر تک‌میز حرفه‌ای 4020',
      summary: 'دستگاه برش فایبر حرفه‌ای 4020 برای برش ورق فلزی.',
      detailDescription: 'برای انتخاب پیکربندی مدل 4020، جنس و ضخامت ورق را به واحد فنی اعلام کنید تا توان سورس و تجهیزات متناسب با سفارش مشخص شود.'
    }
  };
  // Rollback switch for the CT image de-duplication fix. Set to false to instantly
  // restore the previous shared CT-004/CT-010 and CT-009/CT-013 images, then bump the
  // app cache token. No files are deleted; both variants stay in the repository.
  const ctImageDeduplicationEnabled = true;
  if (!ctImageDeduplicationEnabled) {
    for (const code of ['CT-004', 'CT-009', 'CT-010', 'CT-013']) delete imageOverrides[code];
    delete productCardImageOverrides['CT-013'];
  }
  for (const product of window.SAHAND_DATA.products) {
    if (imageOverrides[product.code]) product.image = imageOverrides[product.code];
    if (drawingOverrides[product.code]) product.drawings = drawingOverrides[product.code];
    if (categoryOverrides[product.code]) product.cat = categoryOverrides[product.code];
    if (specOverrides[product.code]) product.specs = specOverrides[product.code];
    if (['CL-001', 'CL-002', 'CL-003', 'CL-004', 'CLEAN-GENERIC'].includes(product.code)) {
      product.specs = [['برند سورس لیزر', 'ریکاس (Raycus)'], ...product.specs];
      product.detailDescription = [product.detailDescription, 'تصویر این پیش‌نمایش با پردازش مولد از تصویر مرجع تهیه شده است؛ مدل بدنه و مشخصات نهایی را پیش از سفارش با دستگاه واقعی تطبیق دهید.'].filter(Boolean).join(' ');
    }
    if (metadataOverrides[product.code]) Object.assign(product, metadataOverrides[product.code]);
  }
  const D = window.SAHAND_DATA, C = window.SAHAND_CONFIG;
  const cats = [
    ['cutting','برش لیزر فایبر','برش ورق و مقاطع فلزی','cut'],
    ['welding','جوش لیزر','اتصال قطعات و مجموعه‌ها','weld'],
    ['marking','حکاکی و مارکینگ','نشان‌گذاری روی قطعه','mark'],
    ['cleaning','تمیزکاری لیزری','آماده‌سازی و پاک‌سازی سطح','clean'],
    ['source','سورس لیزر','منبع پرتو برای دستگاه','source'],
    ['head','هد و کنترلر','اپتیک، هد و کنترل حرکت','head'],
    ['parts','چیلر و قطعات','خنک‌کاری و تجهیزات جانبی','parts'],
    ['consumables','نازل و مواد مصرفی','نگهداری و تعویض قطعات','lens']
  ];
  const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const label = cat => cats.find(c => c[0] === cat)?.[1] || 'تجهیزات لیزر';
  const num = x => Number(x).toLocaleString('fa-IR');
  const norm = s => String(s).toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[\s‌-]+/g,' ');
  const href = (code) => `product.html?code=${encodeURIComponent(code)}`;
  const route = (location.pathname.includes("/products/") ? "product" : location.pathname.includes("/services/") ? "service" : null) || location.pathname.split('/').pop().replace('.html','') || 'index';
  const params = new URLSearchParams(location.search); if(route==="product"&&!params.has("code"))params.set("code",decodeURIComponent(location.pathname.split("/").pop().replace(".html",""))); if(route==="service"&&!params.has("id"))params.set("id",decodeURIComponent(location.pathname.split("/").pop().replace(".html","")));
  function updatePageMeta(title,description,imageUrl){document.title=title;const set=(selector,value)=>{let node=document.querySelector(selector);if(!node&&selector==='meta[property="og:description"]'){node=document.createElement('meta');node.setAttribute('property','og:description');document.head.appendChild(node)}if(node)node.setAttribute('content',value)};set('meta[name="description"]',description);set('meta[property="og:title"]',title);set('meta[property="og:description"]',description);if(imageUrl)set('meta[property="og:image"]',new URL(imageUrl,document.baseURI).href);}
  const counts = Object.fromEntries(cats.map(c=>[c[0],D.products.filter(p=>p.cat===c[0]).length]));
  const definitions = {
    cutting:['برش دقیق از طرح تا قطعه','برای انتخاب دستگاه برش، جنس و ضخامت ورق، ابعاد قطعه، حجم سفارش و نیاز به برش لوله یا پروفیل را مشخص کنید. تفاوت میز ثابت، میز تعویض‌شونده، روتاری و کابین در مسیر تولید و فضای نصب اثر دارد.'],
    welding:['اتصال متناسب با قطعهٔ شما','نوع اتصال، جنس قطعه، ضخامت و دسترسی به محل جوش، معیار انتخاب دستگاه هستند. برای بررسی فرایند مناسب، نمونهٔ قطعه و انتظار شما از ظاهر اتصال به کارشناس ارائه می‌شود.'],
    marking:['هویت دائمی روی محصول','متن، شماره سریال، نشان تجاری و کدهای رهگیری، بسته به جنس سطح و نوع منبع لیزر به روش‌های متفاوت نشان‌گذاری می‌شوند. انتخاب لنز و میدان کاری با ابعاد قطعه ارتباط دارد.'],
    cleaning:['آماده‌سازی سطح با لیزر','نوع آلودگی، جنس زیرلایه، مساحت کار و حساسیت سطح در انتخاب راهکار تمیزکاری مؤثرند. بررسی نمونه به انتخاب میان دستگاه‌های پالسی و پیوسته کمک می‌کند.'],
    source:['منبع پرتو؛ بخشی از یک سامانه','توان، طول موج، حالت کاری و سازگاری اپتیکی و کنترلی باید با دستگاه مقصد هماهنگ باشند. کد کامل سورس و مشخصات سامانه برای بررسی فنی اهمیت دارند.'],
    head:['کنترل و هد هماهنگ با سامانه','توان قابل تحمل، اتصال فیبر، فاصلهٔ کانونی و سازگاری نرم‌افزاری باید با سورس و کنترلر موجود بررسی شوند. نام مدل، به‌تنهایی جای بررسی سازگاری را نمی‌گیرد.'],
    parts:['تجهیز مناسب برای دستگاه موجود','مدل دستگاه، توان سورس، شرایط محیط و کد قطعهٔ فعلی، مبنای انتخاب تجهیزات جانبی است. برای چیلر، الزامات سازندهٔ سورس و هد نیز باید بررسی شوند.'],
    consumables:['جزئیات کوچک، اثر در کیفیت کار','نوع هد، قطر، شکل و کد قطعهٔ مصرفی را پیش از سفارش بررسی کنید. برای نازل، سرامیک و محافظ لنز، تطبیق اندازه و استاندارد قطعه با دستگاه ضروری است.']
  };
  const services = [
    {id:'consulting',name:'مشاوره و انتخاب دستگاه',en:'ENGINEERING CONSULTATION',cat:'cutting',text:'از نیاز خط تولید شروع می‌کنیم: جنس، ابعاد، ضخامت و ظرفیت. سپس خانوادهٔ دستگاه و گزینه‌های قابل بررسی را مشخص می‌کنیم.',items:['شرح کاربرد و فرایند فعلی','جنس، ابعاد و ضخامت قطعات','نیاز به میز تعویضی، روتاری یا کابین','فضای نصب و امکانات کارگاه']},
    {id:'installation',name:'نصب و راه‌اندازی',en:'INSTALLATION',cat:'cutting',text:'برنامه‌ریزی برای استقرار، بررسی ملزومات نصب، تنظیمات اولیه و آشنایی اپراتور با دستگاه.',items:['بررسی آماده‌بودن محل نصب','هماهنگی برق، خنک‌کاری و گاز','تنظیم و آزمون دستگاه','آشنایی اپراتور با کاربری و نگهداری']},
    {id:'repair',name:'سرویس و تعمیر دستگاه',en:'TECHNICAL SERVICE',cat:'head',text:'برای شروع عیب‌یابی، مدل دستگاه، علائم خطا و سابقهٔ سرویس را دریافت می‌کنیم. دامنهٔ کار پس از بررسی فنی تعیین می‌شود.',items:['مدل و کد دستگاه','شرح خطا و زمان بروز آن','تصویر پیام خطا یا قطعه','سوابق سرویس و تغییرات دستگاه']},
    {id:'source-repair',name:'بررسی سورس و هد لیزر',en:'SOURCE & OPTICS',cat:'source',text:'بررسی مشکلات سورس و هد با توجه به کد قطعه، وضعیت اپتیک و نشانه‌های ثبت‌شدهٔ دستگاه.',items:['کد کامل سورس و هد','خطاهای ثبت‌شده','وضعیت خنک‌کاری و محافظ لنز','هماهنگی برای ارزیابی فنی']},
    {id:'training',name:'آموزش کاربری و نگهداری',en:'OPERATOR TRAINING',cat:'marking',text:'آموزش متناسب با نوع دستگاه و سطح تجربهٔ اپراتور، از کار با نرم‌افزار تا مراقبت روزانه.',items:['آشنایی با نرم‌افزار دستگاه','شناخت تنظیمات فرایند','بازرسی و نگهداری روزانه','مرور دستورالعمل ایمنی سازنده']},
    {id:'parts',name:'تأمین قطعات و مصرفی',en:'PARTS & CONSUMABLES',cat:'parts',text:'تطبیق کد قطعات و نیاز دستگاه برای سفارش سورس، هد، چیلر و قطعات مصرفی.',items:['دریافت کد و تصویر قطعه','تطبیق با مدل دستگاه','بررسی گزینهٔ سازگار','هماهنگی سفارش و تحویل']},
    {id:'cutting',name:'خدمات برش لیزر',en:'LASER CUTTING',cat:'cutting',text:'بررسی سفارش برش بر اساس فایل نقشه، جنس و ضخامت ورق، تعداد قطعات و زمان مورد نیاز.',items:['فایل نقشه و ابعاد قطعه','نوع و ضخامت ورق','تعداد و کیفیت مورد انتظار','بررسی امکان اجرا و برنامهٔ تحویل']},
    {id:'welding',name:'خدمات جوش لیزر',en:'LASER WELDING',cat:'welding',text:'بررسی اتصال قطعات صنعتی بر اساس جنس، ضخامت، هندسهٔ اتصال و نمونهٔ قابل آزمایش.',items:['تصویر یا نمونهٔ قطعه','جنس و ضخامت دو طرف اتصال','نوع اتصال و تیراژ','ارزیابی امکان اجرای سفارش']},
    {id:'marking',name:'خدمات حکاکی و مارکینگ',en:'LASER MARKING',cat:'marking',text:'بررسی سفارش لوگو، متن، سریال و کد رهگیری بر روی قطعات با توجه به جنس سطح و اندازهٔ طرح.',items:['فایل طرح یا متن','جنس، پوشش و ابعاد قطعه','محدودهٔ حکاکی و تعداد','تست طرح روی نمونهٔ قطعه']},
    {id:'support',name:'پشتیبانی پس از تحویل',en:'AFTER-SALES SUPPORT',cat:'head',text:'ثبت و پیگیری درخواست‌های فنی، راهنمایی نگهداری و هماهنگی بررسی دستگاه.',items:['معرفی دستگاه و شمارهٔ آن','شرح درخواست','مدارک و تصاویر مرتبط','هماهنگی ادامهٔ پشتیبانی']}
  ];
  const iconPaths = {
    cut:'M4 18h16M6 18v-5h12v5M12 3v7m-3-3 3 3 3-3',
    weld:'m4 4 8 8m0-4 4 4-4 4-4-4M16 16l4 4m-3-8h4M12 17v4',
    mark:'M5 4h14v16H5zM8 9h8M8 13h8M8 17h4',
    clean:'m4 19 5-8 4 3-5 7M10 10l5-7m2 3h3m-1 4 2 1',
    source:'M4 6h16v12H4zM8 10h3m-3 4h8m0-4h1',
    head:'M8 3h8v6l-2 3v5l-2 4-2-4v-5L8 9z',
    parts:'M8 4h8l4 8-4 8H8l-4-8zM9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
    lens:'M5 12a7 7 0 1 0 14 0 7 7 0 0 0-14 0M9 9l6 6',
    search:'M3 10a7 7 0 1 0 14 0 7 7 0 0 0-14 0m12 5 6 6',
    menu:'M4 6h16M4 12h16M4 18h16',
    check:'m5 12 4 4L19 6',
    close:'m6 6 12 12M6 18 18 6',
    phone:'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c-9 3-19-7-16-16z',
    layers:'m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 5 9 5 9-5'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPaths[name]||iconPaths.layers}"/></svg>`;
  /* PERF-IMG-MAP:start */
  // Heavy source images are served from a small WebP twin (see assets/opt).
  // Keys are the exact relative strings used in data.js/app.js; values resolve
  // the same way (every page resolves against the preview folder).
  const OPT_MAP = {
    "../CP-LENS-BLT.png":"../assets/opt/8d946f809316.webp",
    "../CP-RAY-BM110.png":"../assets/opt/b9ac6616fd91.webp",
    "../CP-RAY-BM114E.png":"../assets/opt/ae0b7936fb2c.webp",
    "../CP-RAY-BM115.png":"../assets/opt/79c267540df2.webp",
    "../CP-RAY-BM115E.png":"../assets/opt/d05090670577.webp",
    "../CP-RAY-BM116E.png":"../assets/opt/1d8501575f06.webp",
    "../CP-RAY-BT220.png":"../assets/opt/7b7badacd310.webp",
    "../CP-RAY-BT240.png":"../assets/opt/556ca92ef7da.webp",
    "../CP-TRA.png":"../assets/opt/1649670cc6b8.webp",
    "../CT-001.png":"../assets/opt/d36f4b67ff4f.webp",
    "../CT-002.png":"../assets/opt/bf4ea1e9a167.webp",
    "../CT-003.png":"../assets/opt/0156ad214545.webp",
    "../CT-004.png":"../assets/opt/1c1cb2dd3666.webp",
    "../CT-005.png":"../assets/opt/2026158c1a84.webp",
    "../CT-006.png":"../assets/opt/9ae604ac0dfb.webp",
    "../CT-007.png":"../assets/opt/62d1bacc8a4b.webp",
    "../CT-008.png":"../assets/opt/5dd1a9a577e3.webp",
    "../CT-009.png":"../assets/opt/6e339e53eaa1.webp",
    "../CT-010.png":"../assets/opt/ed77420dcccc.webp",
    "../CT-011.png":"../assets/opt/870190bbd8a3.webp",
    "../CT-012.png":"../assets/opt/cd19e7fede1e.webp",
    "../CT-013.png":"../assets/opt/265b2d127fbc.webp",
    "../CTRL-FSCUT2000C.png":"../assets/opt/dfd1167b9d08.webp",
    "../CTRL-FSCUT2000E.png":"../assets/opt/0131f901066f.webp",
    "../CTRL-FSCUT4000E.png":"../assets/opt/cb0345822fd7.webp",
    "../SRC-RAY-C3000S.png":"../assets/opt/3a88f77638fe.webp",
    "../SRC-RAY-C4000S.png":"../assets/opt/6c94c8d6da88.webp",
    "../SRC-RAY-C6000S.png":"../assets/opt/ec71931d3def.webp",
    "../SRC-RAY-QCW150.png":"../assets/opt/1d3c7172145d.webp",
    "../assets/images/catalog/CL-001_0001.jpg":"../assets/opt/d8fda5d85df5.webp",
    "../assets/images/catalog/CL-002_0002.jpg":"../assets/opt/e22a37a4af43.webp",
    "../assets/images/catalog/CL-004_0003.jpg":"../assets/opt/9bbe70ccf8ec.webp",
    "../assets/images/catalog/CL-004_0004.jpg":"../assets/opt/d1c93d8f7f2f.webp",
    "../assets/images/catalog/CUT-3015-1_0008.jpg":"../assets/opt/779ca31ae014.webp",
    "../assets/images/catalog/CUT-3015-1_0010.jpg":"../assets/opt/7f48afdd01e6.webp",
    "../assets/images/catalog/CUT-3015-2_0012.jpg":"../assets/opt/dae4757d6140.webp",
    "../assets/images/catalog/CUT-3015-3_0013.jpg":"../assets/opt/1c974404d66d.webp",
    "../assets/images/catalog/CUT-6020-1_0018.jpg":"../assets/opt/3569f4fb7b4b.webp",
    "../assets/images/catalog/CUT-6020-3_0020.jpg":"../assets/opt/0cc6a48b6117.webp",
    "../assets/images/catalog/CUT-6020-6_0021.jpg":"../assets/opt/f33c64313531.webp",
    "../assets/images/catalog/CUT-tube_0024.jpg":"../assets/opt/3ea17b6e424a.webp",
    "../assets/images/catalog/MARK-DESKTOP-FIBER_0032.jpg":"../assets/opt/6943488156aa.webp",
    "../assets/images/catalog/ML-006_0038.png":"../assets/opt/66258813b247.webp",
    "../assets/images/catalog/ML-006_0039.png":"../assets/opt/99a09211ab70.webp",
    "../assets/images/catalog/ML-007_0040.png":"../assets/opt/00292c26db58.webp",
    "../assets/images/catalog/ML-007_0041.png":"../assets/opt/6ba6f7711e72.webp",
    "../assets/images/catalog/WELD-1500_0051.jpg":"../assets/opt/ff4fae8c5c47.webp",
    "../assets/images/catalog/WELD-1500_0052.jpg":"../assets/opt/d489ed1a5851.webp",
    "../assets/images/catalog/WELD-2000_0053.png":"../assets/opt/3f7a76ddec62.webp",
    "../assets/images/catalog/WELD-3000_0054.png":"../assets/opt/e1c67877b16f.webp",
    "../assets/images/catalog/WL-001_0055.jpg":"../assets/opt/171eea74c7b8.webp",
    "../assets/images/catalog/WL-001_0056.png":"../assets/opt/7f8e9acdf736.webp",
    "../assets/images/catalog/WL-002_0057.jpg":"../assets/opt/ee884e507c68.webp",
    "../assets/images/catalog/WL-003_0058.jpg":"../assets/opt/6420e29b187f.webp",
    "../assets/images/catalog/WL-003_0059.png":"../assets/opt/1f1c3c0f2e44.webp",
    "../assets/images/catalog/WL-004_0060.jpg":"../assets/opt/5c2ed65af1e0.webp",
    "../assets/images/catalog/WL-005_0061.png":"../assets/opt/54b42e9b3c99.webp",
    "../assets/images/catalog/WL-005_0062.jpg":"../assets/opt/9dbea434a18b.webp",
    "../preview-19/assets/hero-laser-welding-v1.png":"../assets/opt/d997a4cd3022.webp",
    "../preview-19/assets/repaired/FS-C4000S-HP-clean-v1.svg":"../assets/opt/a2186a267b42.svg",
    "../preview-19/assets/repaired/MK-FIBER-GENERIC-dimensions-embedded-v2.svg":"../assets/opt/47e52477b660.webp",
    "../preview-19/assets/repaired/MK-FIBER-GENERIC-main-clean-v1.svg":"../assets/opt/1391bb8c6c00.svg",
    "../preview-19/assets/repaired/ML-001-catalog-logo-small-v2.png":"../assets/opt/7acd37ebce06.webp",
    "../preview-19/assets/repaired/ML-001-catalog.png":"../assets/opt/fc421f1d2733.webp",
    "../preview-19/assets/repaired/ML-002-catalog-logo-small-v2.png":"../assets/opt/aea5f940b69e.webp",
    "../preview-19/assets/repaired/ML-002-catalog.png":"../assets/opt/13db464cf7ea.webp",
    "../preview-19/assets/repaired/ML-003-catalog-logo-small-v2.png":"../assets/opt/798d996ef146.webp",
    "../preview-19/assets/repaired/ML-003-catalog.png":"../assets/opt/6d3deec159c4.webp",
    "../preview-19/assets/repaired/ML-004-catalog-logo-small-v4.svg":"../assets/opt/e2c71ea0cdf1.svg",
    "../preview-19/assets/repaired/ML-004-catalog.png":"../assets/opt/613b3dbd8c35.webp",
    "../preview-19/assets/repaired/ML-005-catalog-logo-small-v2.png":"../assets/opt/55cbb8076b7c.webp",
    "../preview-19/assets/repaired/ML-005-catalog.png":"../assets/opt/902950b7c41f.webp",
    "../preview-19/assets/repaired/ML-005-dimensions-embedded-v2.svg":"../assets/opt/aa6e54dc5d24.webp",
    "../preview-19/assets/repaired/ML-006-clean.svg":"../assets/opt/c18ec464a115.svg",
    "../preview-19/assets/repaired/ML-007-photo-clean-v1.svg":"../assets/opt/b2a33f21dff8.svg",
    "../preview-19/assets/repaired/ML-008-generated-product-v1.png":"../assets/opt/3ea24fe1c85c.webp",
    "../preview-19/assets/repaired/category-logo-refresh/CH001-BT240S-clean-v1.png":"../assets/opt/aace145909e4.webp",
    "../preview-19/assets/repaired/category-logo-refresh/CH002-BM109-raytools-catalog-v1.svg":"../assets/opt/dbcea379a7fd.svg",
    "../preview-19/assets/repaired/category-logo-refresh/CH003-BM111-RayTools-official-composite-20261207.png":"../assets/opt/296dfbbaf786.webp",
    "../preview-19/assets/repaired/category-logo-refresh/CH004-BM114-raytools-catalog-v1.svg":"../assets/opt/e4441ca75ecb.svg",
    "../preview-19/assets/repaired/category-logo-refresh/CH005-BM115-clean-v1.svg":"../assets/opt/b6855efe81be.svg",
    "../preview-19/assets/repaired/category-logo-refresh/CP-RAY-BM110-clean-v1.png":"../assets/opt/0a16a7fd0d64.webp",
    "../preview-19/assets/repaired/category-logo-refresh/CP-RAY-BM114E-clean-v1.png":"../assets/opt/0ecbf9a6e7a3.webp",
    "../preview-19/assets/repaired/category-logo-refresh/CP-RAY-BM115-clean-v1.png":"../assets/opt/ce7f2dbaa542.webp",
    "../preview-19/assets/repaired/category-logo-refresh/CTRL-FSCUT2000C-clean-v1.png":"../assets/opt/002be0a81797.webp",
    "../preview-19/assets/repaired/category-logo-refresh/CTRL-FSCUT2000E-clean-v2.png":"../assets/opt/b559b704bd05.webp",
    "../preview-19/assets/repaired/category-logo-refresh/CTRL-FSCUT4000E-clean-v2.png":"../assets/opt/9b0e7ff0585b.webp",
    "../preview-19/assets/repaired/category-logo-refresh/FS001-RFL-P30QS-official-composite-v1.png":"../assets/opt/53b3217cdb4c.webp",
    "../preview-19/assets/repaired/category-logo-refresh/FS002-RFL-P50QB-official-composite-v1.png":"../assets/opt/7634154a7c48.webp",
    "../preview-19/assets/repaired/category-logo-refresh/FS003-catalog-clean-v2.png":"../assets/opt/c30a5db3a4f5.webp",
    "../preview-19/assets/repaired/category-logo-refresh/FS004-catalog-clean-v2.png":"../assets/opt/fb811da3df21.webp",
    "../preview-19/assets/repaired/category-logo-refresh/FS005-catalog-clean-v2.png":"../assets/opt/32ace46b3bdc.webp",
    "../preview-19/assets/repaired/category-logo-refresh/FS006-RFL-C3000S-CE-official-composite-v2.png":"../assets/opt/0eced1b7b519.webp",
    "../preview-19/assets/repaired/category-logo-refresh/FS006-RFL-C3000S-HP-clean-v1.png":"../assets/opt/fe1a661e878c.webp",
    "../preview-19/assets/repaired/category-logo-refresh/FS007-RFL-C4000S-CE-official-composite-v1.png":"../assets/opt/a2b134ef2be4.webp",
    "../preview-19/assets/repaired/category-logo-refresh/FS008-RFL-C6000S-HP-official-composite-v1.png":"../assets/opt/940657b8ced9.webp",
    "../preview-19/assets/repaired/category-logo-refresh/SRC-RAY-C4000S-HP-card-clean-v2.png":"../assets/opt/3608c06d9148.webp",
    "../preview-19/assets/repaired/category-logo-refresh/SRC-RAY-C6000S-clean-v1.png":"../assets/opt/05af485b4510.webp",
    "../preview-19/assets/repaired/category-logo-refresh/SRC-RAY-QCW150-clean-v1.png":"../assets/opt/1494542faefb.webp",
    "../preview-19/assets/repaired/category-logo-refresh/WELD-1500-clean-v2.svg":"../assets/opt/a0a5aa0c1e69.svg",
    "../preview-19/assets/repaired/category-logo-refresh/WELD-2000-clean-v2.svg":"../assets/opt/8b9aca75b06d.svg",
    "../preview-19/assets/repaired/category-logo-refresh/WELD-3000-clean-v3.svg":"../assets/opt/c8ecb02510a3.svg",
    "../preview-19/assets/repaired/category-logo-refresh/WL-001-clean-v2-embedded.svg":"../assets/opt/c7671bb0e26b.webp",
    "../preview-19/assets/repaired/category-logo-refresh/WL-002-clean-v2.svg":"../assets/opt/432e4d3cc975.svg",
    "../preview-19/assets/repaired/category-logo-refresh/WL-003-clean-v2-embedded.svg":"../assets/opt/e7bf8f5e0238.webp",
    "../preview-19/assets/repaired/category-logo-refresh/WL-004-clean-v2.svg":"../assets/opt/52618c859ee8.svg",
    "../preview-19/assets/repaired/category-logo-refresh/WL-005-clean-v2.svg":"../assets/opt/dd7a240cc048.svg",
    "../preview-19/assets/repaired/category-logo-refresh/WL-006-crop-v2.svg":"../assets/opt/5ce40985837d.svg",
    "../preview-19/assets/repaired/category-logo-refresh/WL-007.svg":"../assets/opt/efdb6008e368.svg",
    "../preview-19/assets/repaired/category-logo-refresh/WL-008.svg":"../assets/opt/ef7e4206d0db.svg",
    "../preview-19/assets/repaired/category-logo-refresh/WL-009-crop-v2.svg":"../assets/opt/899d989097cf.svg",
    "../preview-19/assets/repaired/category-logo-refresh/WL-010-crop-v2.svg":"../assets/opt/5b9da6e1aa86.svg",
    "../preview-19/assets/repaired/cleaning-dimensions/CL-001-dimensions-v1.svg":"../assets/opt/7ac715e61c68.svg",
    "../preview-19/assets/repaired/cleaning-dimensions/CL-002-dimensions-v1.svg":"../assets/opt/2749ac93f28a.svg",
    "../preview-19/assets/repaired/cleaning-dimensions/CL-004-dimensions-v1.svg":"../assets/opt/da3e075e5032.svg",
    "../preview-19/assets/repaired/cleaning-image-refresh-20261213/CL-001-clean-v2.svg":"../assets/opt/407a55e937b8.svg",
    "../preview-19/assets/repaired/cleaning-image-refresh-20261213/CL-002-clean-v2.svg":"../assets/opt/a603752ef85d.svg",
    "../preview-19/assets/repaired/cleaning-image-refresh-20261213/CL-003-clean-v2.svg":"../assets/opt/5cc8bdf18c00.svg",
    "../preview-19/assets/repaired/cleaning-image-refresh-20261213/CL-004-clean-v2.svg":"../assets/opt/e8b281f73fad.svg",
    "../preview-19/assets/repaired/cleaning-image-refresh-20261213/CLEAN-GENERIC-clean-v2.svg":"../assets/opt/f95405331009.svg",
    "../preview-19/assets/repaired/cutting-logo-refresh-20261213/CT-009-clean-v1.svg":"../assets/opt/4572dc55e2df.svg",
    "../preview-19/assets/repaired/logo-standardized/CH-HANLI-12000-v3.svg":"../assets/opt/5d7cf838d83b.svg",
    "../preview-19/assets/repaired/logo-standardized/CH-HANLI-6000-v3.svg":"../assets/opt/b6c00ef49453.svg",
    "../preview-19/assets/repaired/logo-standardized/CH-S&A-12000.svg":"../assets/opt/f6e7f72ec8bf.svg",
    "../preview-19/assets/repaired/logo-standardized/CH-S&A-20000.svg":"../assets/opt/c5adb1f03ed8.svg",
    "../preview-19/assets/repaired/logo-standardized/CH-S&A-6000.svg":"../assets/opt/6015a63f5326.svg",
    "../preview-19/assets/repaired/logo-standardized/CN012-card-product-only-v1.svg":"../assets/opt/5f43b2bcbd12.svg",
    "../preview-19/assets/repaired/logo-standardized/CN012.svg":"../assets/opt/bdd0b031c5c9.svg",
    "../preview-19/assets/repaired/logo-standardized/CP-LENS-BLT-card-product-only-v1.svg":"../assets/opt/ab3e76f3ca2f.webp",
    "../preview-19/assets/repaired/logo-standardized/CP-LENS-BLT.svg":"../assets/opt/58bf09660447.svg",
    "../preview-19/assets/repaired/logo-standardized/CP-LENS-RAY-card-product-only-v1.svg":"../assets/opt/befdc20a8609.webp",
    "../preview-19/assets/repaired/logo-standardized/CP-LENS-RAY.svg":"../assets/opt/15c2961ba00e.svg",
    "../preview-19/assets/repaired/logo-standardized/CP-LENS-WSX.svg":"../assets/opt/7ca805c074cd.svg",
    "../preview-19/assets/repaired/parts-clean/CC001-clean-v3.svg":"../assets/opt/7dadabb213ee.svg",
    "../preview-19/assets/repaired/parts-clean/CC001-clean.png":"../assets/opt/8a24a80d3f48.webp",
    "../preview-19/assets/repaired/parts-clean/CC002-clean-v3.svg":"../assets/opt/25c590a48f36.svg",
    "../preview-19/assets/repaired/parts-clean/CC002-clean.png":"../assets/opt/b48ec8087918.webp",
    "../preview-19/assets/repaired/parts-clean/CC003-clean-v2.svg":"../assets/opt/2498a4739b7a.svg",
    "../preview-19/assets/repaired/parts-clean/CC003-clean.png":"../assets/opt/74491b9b4900.webp",
    "../preview-19/assets/repaired/parts-clean/CC004-clean.png":"../assets/opt/2694f91ba892.webp",
    "../preview-19/assets/repaired/parts-clean/CC004-textfree-v2-embedded.svg":"../assets/opt/f7ff11748ed2.webp",
    "../preview-19/assets/repaired/parts-clean/CC005-clean-v2.svg":"../assets/opt/cf2a957a4f50.svg",
    "../preview-19/assets/repaired/parts-clean/CC005-clean.png":"../assets/opt/7cb44e613747.webp",
    "../preview-19/assets/repaired/parts-clean/CC006-clean-v2.svg":"../assets/opt/040dedcea10f.svg",
    "../preview-19/assets/repaired/parts-clean/CC006-clean.png":"../assets/opt/9b8b503b05b4.webp",
    "../preview-19/assets/repaired/parts-clean/CH-HANLI-12000-clean.png":"../assets/opt/d7ca981c8595.webp",
    "../preview-19/assets/repaired/parts-clean/CH-HANLI-6000-clean.png":"../assets/opt/c29eb1eecb06.webp",
    "../preview-19/assets/repaired/parts-clean/CH-S&A-12000-clean.png":"../assets/opt/e7d577fd0a30.webp",
    "../preview-19/assets/repaired/parts-clean/CH-S&A-20000-clean.png":"../assets/opt/f1c490592bad.webp",
    "../preview-19/assets/repaired/parts-clean/CH-S&A-6000-clean.png":"../assets/opt/cbdbe13ad267.webp",
    "../preview-19/assets/repaired/parts-clean/CN001-clean-v2-card-product-only-v1.svg":"../assets/opt/d1708ea75a39.svg",
    "../preview-19/assets/repaired/parts-clean/CN001-clean-v2.svg":"../assets/opt/538d51da072a.svg",
    "../preview-19/assets/repaired/parts-clean/CN002-TRA-clean-v2-card-product-only-v1.svg":"../assets/opt/d8daa953a84f.svg",
    "../preview-19/assets/repaired/parts-clean/CN002-TRA-clean-v2.svg":"../assets/opt/552621e98514.svg",
    "../preview-19/assets/repaired/parts-clean/CN003-clean-v2-card-product-only-v1.svg":"../assets/opt/efe72af68982.svg",
    "../preview-19/assets/repaired/parts-clean/CN003-clean-v2.svg":"../assets/opt/2bd014044953.svg",
    "../preview-19/assets/repaired/parts-clean/CN004-clean-v2-card-product-only-v1.svg":"../assets/opt/7d6fdccfa1fe.svg",
    "../preview-19/assets/repaired/parts-clean/CN004-clean-v2.svg":"../assets/opt/a64db49614a5.svg",
    "../preview-19/assets/repaired/parts-clean/CN006-clean-v2-card-product-only-v1.svg":"../assets/opt/d65e5e5e4130.svg",
    "../preview-19/assets/repaired/parts-clean/CN006-clean-v2.svg":"../assets/opt/8d2014a91e14.svg",
    "../preview-19/assets/repaired/parts-clean/CN007-clean-v2-card-product-only-v1.svg":"../assets/opt/d3c384b71ce4.svg",
    "../preview-19/assets/repaired/parts-clean/CN007-clean-v2.svg":"../assets/opt/2427b0f8971b.svg",
    "../preview-19/assets/repaired/parts-clean/CN008-clean-v2-card-product-only-v1.svg":"../assets/opt/c0f2bb157443.svg",
    "../preview-19/assets/repaired/parts-clean/CN008-clean-v2.svg":"../assets/opt/d5b663d74508.svg",
    "../preview-19/assets/repaired/parts-clean/CN009-clean-v2-card-product-only-v1.svg":"../assets/opt/d2220bc3bfdb.svg",
    "../preview-19/assets/repaired/parts-clean/CN009-clean-v2.svg":"../assets/opt/e0225f5f9565.svg",
    "../preview-19/assets/repaired/parts-clean/CN010-BM114S-clean-v2-card-product-only-v1.svg":"../assets/opt/320336c73156.svg",
    "../preview-19/assets/repaired/parts-clean/CN010-BM114S-clean-v2.svg":"../assets/opt/b0ff1c8d96b8.svg",
    "../preview-19/assets/repaired/parts-clean/CN011-clean-v2-card-product-only-v1.svg":"../assets/opt/86629d2172ad.svg",
    "../preview-19/assets/repaired/parts-clean/CN011-clean-v2.svg":"../assets/opt/98f608ad3afa.svg",
    "../preview-19/assets/repaired/parts-clean/CN013-product-only-v2.svg":"../assets/opt/f7f5ebc81af5.webp",
    "../preview-19/assets/repaired/parts-clean/CP-CERAMIC-card-product-only-v1.svg":"../assets/opt/829d0ab67703.svg",
    "../preview-19/assets/repaired/parts-clean/CP-CERAMIC-clean-v1.png":"../assets/opt/6e967ed53002.webp",
    "../preview-19/assets/repaired/parts-clean/CP-SMC-ITV1050.svg":"../assets/opt/302c0f68dfc9.svg",
    "../preview-19/assets/repaired/parts-clean/CP-SMC-ITV2050.svg":"../assets/opt/d22392ba9def.svg",
    "../preview-19/assets/repaired/parts-clean/CP-TRA-card-v2.png":"../assets/opt/50a7c909f387.webp",
    "../preview-19/assets/repaired/parts-clean/CP-TRA-detail-v2.png":"../assets/opt/0754fad61024.webp",
    "../preview-19/assets/repaired/parts-clean/CT-004-clean.png":"../assets/opt/46668d2625a9.webp",
    "../preview-19/assets/repaired/parts-clean/CT-010-clean.png":"../assets/opt/4e0cc8d7615b.webp",
    "../preview-19/assets/repaired/parts-clean/CT-013-card-clean-v2.png":"../assets/opt/8826739a5c5f.webp",
    "../preview-19/assets/repaired/parts-clean/CT-013-clean.svg":"../assets/opt/1b9c37b5b252.svg",
    "../preview-19/assets/repaired/welding-dimensions/WL-001-catalog-crop-v1.svg":"../assets/opt/10128e01b2c6.webp",
    "../preview-19/assets/repaired/welding-dimensions/WL-002.svg":"../assets/opt/f2926543ef25.webp",
    "../preview-19/assets/repaired/welding-dimensions/WL-003-catalog-crop-v1.svg":"../assets/opt/1cea40a59ec7.webp",
    "../preview-19/assets/repaired/welding-dimensions/WL-004.svg":"../assets/opt/395edf8d9890.webp",
    "../preview-19/assets/repaired/welding-dimensions/WL-005.svg":"../assets/opt/5756dbebdaf9.webp",
    "../preview-19/assets/welding-products/WELD-1500-main.png":"../assets/opt/676bdc830d1c.webp",
    "../preview-19/assets/welding-products/WELD-2000-main.png":"../assets/opt/3323f3b3334f.webp",
    "../preview-19/assets/welding-products/WELD-3000-main.png":"../assets/opt/ba7bcbb3dc53.webp",
    "../preview-19/assets/welding-products/WL-001-main.png":"../assets/opt/6a6e19ede58b.webp",
    "../preview-19/assets/welding-products/WL-002-main.png":"../assets/opt/b165120e84e8.webp",
    "../preview-19/assets/welding-products/WL-003-main.png":"../assets/opt/96f967f3e29d.webp",
    "../preview-19/assets/welding-products/WL-004-main.png":"../assets/opt/da188d0ffa84.webp",
    "../preview-19/assets/welding-products/WL-005-main.png":"../assets/opt/7357e8a122ca.webp",
    "../preview-19/assets/welding-products/WL-006-main.png":"../assets/opt/cdc15f12989b.webp",
    "../preview-19/assets/welding-products/WL-007-main.png":"../assets/opt/15a7e7368e20.webp",
    "../preview-19/assets/welding-products/WL-008-main.png":"../assets/opt/f34dabfffa5d.webp",
    "../preview-19/assets/welding-products/WL-009-main.png":"../assets/opt/677346c188c0.webp",
    "../preview-19/assets/welding-products/WL-010-main.png":"../assets/opt/54d2aebea4b0.webp",
  };
  /* PERF-IMG-MAP:end */
  const optimizeImage = src => (src && OPT_MAP[src]) || src;
  const isSvgSrc = src => /\.svg(?:[?#]|$)/i.test(optimizeImage(src) || '');
  function versionedImageUrl(src){const target=optimizeImage(src);const url=new URL(target,document.baseURI);if(url.origin!==location.origin)return target;url.searchParams.set('v','19-image-corrections-20261214f');return url.href;}
  function imageAsset(src,alt,eager=false){const url=versionedImageUrl(src);if(isSvgSrc(src)){const attribute=eager?'data':'data-src';return `<object class="product-art" ${attribute}="${E(url)}" type="image/svg+xml" role="img" aria-label="${E(alt)}" tabindex="-1"></object>`;}return `<img class="product-art" src="${E(url)}" alt="${E(alt)}" loading="${eager?'eager':'lazy'}" ${eager?'fetchpriority="high"':''} decoding="async">`;}
  document.head.insertAdjacentHTML('beforeend','<style id="drawing-svg-object-layout">.drawing-grid object{display:block;width:100%;height:auto;min-width:0;min-height:0;border:0;background:#fff}</style>');
  document.head.insertAdjacentHTML('beforeend','<style id="preview-svg-object-layout">.image-frame>.product-art{display:block;flex:1 1 auto;align-self:stretch;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:100%;object-fit:contain;object-position:center;background:#fff;pointer-events:none}.image-frame>object.product-art{border:0}#image-dialog>object{display:block;width:100%;height:85vh;max-height:85vh;object-fit:contain;padding:35px;border:0;background:#fff}</style>');
  function inheritedImage(p, cls='', eager=false){return `<div class="${cls} image-frame">${imageAsset(p.image,p.imageIsFamily?'نمونهٔ هم‌خانوادهٔ '+p.name:p.name,eager)}${p.imageIsFamily?'<span class="family-note">تصویر نمونه از خانوادهٔ محصول</span>':''}</div>`;}
  let selected=[];
  try {selected=JSON.parse(sessionStorage.getItem(`sahand-${C.number}-compare`)||'[]').filter(x=>D.products.some(p=>p.code===x)).slice(0,3);}catch{}
  function inheritedHeader(){return `<div class="utility"><div class="shell"><span>${E(C.signature)}</span><a href="tel:+983131320012" dir="ltr">+98 31 3132 0012</a></div></div><header class="site-header"><div class="shell topline"><a class="identity" href="index.html" aria-label="سهند لیزر؛ صفحهٔ اصلی"><span class="brand-mark">${icon('head')}</span><span>سهند لیزر<small lang="en">SAHAND LASER</small></span></a><button class="mobile-toggle icon-button" aria-label="باز کردن منو" aria-controls="main-nav" aria-expanded="false">${icon('menu')}</button><nav id="main-nav" aria-label="ناوبری اصلی"><a ${route==='index'?'aria-current="page"':''} href="index.html">خانه</a><details class="mega"><summary>محصولات</summary><div class="mega-panel"><div class="mega-intro"><span class="eyebrow">PRODUCT COLLECTION</span><h2>از کاربرد شروع کنید.</h2><p>دستگاه و قطعهٔ متناسب با کارتان را در کاتالوگ پیدا کنید.</p><a href="products.html">همهٔ محصولات</a></div><div class="mega-links">${cats.map(c=>`<a href="products.html?cat=${c[0]}">${icon(c[3])}<span>${c[1]}<small>${c[2]}</small></span><b>${num(counts[c[0]])}</b></a>`).join('')}</div></div></details><a ${route.startsWith('service')?'aria-current="page"':''} href="services.html">خدمات</a><a ${route.startsWith('article')?'aria-current="page"':''} href="articles.html">دانش لیزر</a><a href="downloads.html">دانلود</a><a href="about.html">دربارهٔ ما</a><a href="contact.html">تماس</a></nav><button class="button primary header-quote" data-quote="">مشاورهٔ انتخاب</button></div></header>`;}
  function inheritedFooter(){return `<section class="contact-band"><div class="shell"><div><span class="eyebrow">LET’S BUILD YOUR NEXT STEP</span><h2>از یک سؤال فنی شروع کنیم.</h2><p>مدل دستگاه یا نیاز تولیدتان را بگویید.</p></div><button class="button primary" data-quote="">درخواست مشاوره</button></div></section><footer class="site-footer"><div class="shell footer-grid"><div><a class="identity" href="index.html"><span class="brand-mark">${icon('head')}</span><span>سهند لیزر<small>SAHAND LASER</small></span></a><p>تجهیزات و خدمات لیزر صنعتی؛<br>از انتخاب فناوری تا پشتیبانی دستگاه.</p></div><div><h3>کاوش در سایت</h3><a href="products.html">کاتالوگ محصولات</a><a href="services.html">خدمات تخصصی</a><a href="articles.html">مقالات و راهنماها</a><a href="downloads.html">نرم‌افزار و درایور</a></div><div><h3>ارتباط با سهند</h3><a href="tel:+983131320012" dir="ltr">+98 31 3132 0012</a><a href="https://maps.app.goo.gl/CjU1bXyjebqk1hFw8" target="_blank" rel="noopener">اصفهان، خیابان خیام، خیابان عطاءالملک، بلوک ۲۴، پلاک ۳۳</a><a href="contact.html">اطلاعات تماس و مسیر دسترسی</a></div><div><h3>دریافت مشاوره</h3><p>برای انتخاب درست، اطلاعات قطعه و کاربردتان را آماده کنید.</p><button class="button secondary" data-quote="">ثبت درخواست</button></div></div><div class="shell footer-bottom"><span>© سهند لیزر</span><span dir="ltr">${E(C.signature)}</span></div></footer><div id="compare-tray" class="compare-tray" hidden></div><dialog id="quote-dialog" aria-labelledby="quote-heading"><button class="dialog-close icon-button" aria-label="بستن فرم">${icon('close')}</button><div id="quote-content"></div></dialog><dialog id="image-dialog" aria-label="تصویر کامل محصول"><button class="dialog-close icon-button" aria-label="بستن تصویر">${icon('close')}</button><img alt=""></dialog><div id="toast" role="status" class="toast" hidden></div>`;}
  function cardImage(p,cls='',eager=false){const cardProduct=productCardImageOverrides[p.code]?{...p,image:productCardImageOverrides[p.code]}:p;return image(cardProduct,cls,eager);}
  function inheritedCard(p, compact=false){return `<article class="product-card${compact?' compact':''}"><a class="product-picture" href="${href(p.code)}">${cardImage(p)}<span class="image-cta">مشاهدهٔ محصول</span></a><div class="product-content"><div class="product-meta"><span>${label(p.cat)}</span><b dir="ltr">${E(p.code)}</b></div><h3><a href="${href(p.code)}">${E(p.name)}</a></h3><div class="product-actions"><a href="${href(p.code)}">جزئیات و بررسی</a><label class="compare-control"><input type="checkbox" data-compare="${E(p.code)}" ${selected.includes(p.code)?'checked':''}> مقایسه</label></div></div></article>`;}
  function heading(eyebrow,title,description='',link=''){return `<div class="section-heading"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${description?`<p>${description}</p>`:''}</div>${link?`<a class="text-link" href="${link}">مشاهدهٔ همه</a>`:''}</div>`;}
  const categories = () => `<div class="category-grid">${cats.map(c=>`<a class="category-tile" href="products.html?cat=${c[0]}"><span class="tile-icon">${icon(c[3])}</span><div><h3>${c[1]}</h3><p>${c[2]}</p></div><span class="category-count">${num(counts[c[0]])} محصول</span></a>`).join('')}</div>`;
  function serviceCards(limit=10){return `<div class="services-grid">${services.slice(0,limit).map(s=>`<a class="service-card" href="service.html?id=${s.id}">${icon(cats.find(c=>c[0]===s.cat)?.[3])}<span class="eyebrow">${s.en}</span><h3>${s.name}</h3><p>${s.text}</p><span class="text-link">آشنایی با این خدمت</span></a>`).join('')}</div>`;}
  function articleCards(limit=30){return `<div class="articles-grid">${D.articles.slice(0,limit).map((a,i)=>`<a class="article-card" href="article.html?id=${a.id}"><div class="article-visual article-visual-${i%4}">${icon(['cut','mark','head','weld'][i%4])}<span lang="en">${['CUTTING','MARKING','ENGINEERING','LASER'][i%4]}</span></div><div><span class="eyebrow">دانش و تجربهٔ لیزر</span><h3>${E(a.title)}</h3><p>${E((a.paragraphs.find(p=>p.length>70)||a.paragraphs[0]||'').slice(0,130))}…</p><span class="text-link">مطالعهٔ مقاله</span></div></a>`).join('')}</div>`;}
  const featured = ['CT-010','WL-001','ML-002','CL-001'].map(code=>D.products.find(p=>p.code===code)).filter(Boolean);
  const cutProduct = D.products.find(p=>p.code==='CT-010');
  // Application-led purchasing journey with a request basket; no payment or invented ratings.
  const uses9=[
    {id:'cutting',name:'برش ورق و مقطع',short:'برش لیزر',en:'CUTTING',cat:'cutting',icon:'cut',lead:'از نقشهٔ قطعه تا انتخاب ساختار دستگاه.',text:'جنس و ابعاد قطعه، ضخامت، حجم کار و نیاز به برش لوله را کنار هم بررسی کنید.',needs:['جنس و ضخامت قطعه','ابعاد ورق یا مقطع','تعداد و برنامهٔ تولید'],article:'laser-cutting'},
    {id:'welding',name:'اتصال و جوش قطعات',short:'جوش لیزر',en:'WELDING',cat:'welding',icon:'weld',lead:'انتخاب فرایند از هندسهٔ اتصال شروع می‌شود.',text:'نوع اتصال، جنس دو قطعه، ضخامت و دسترسی به محل جوش، اطلاعات اولیهٔ بررسی دستگاه هستند.',needs:['جنس دو طرف اتصال','ضخامت و شکل درز','تعداد قطعات و دسترسی'],article:'laser-welding'},
    {id:'marking',name:'حکاکی و کد رهگیری',short:'حکاکی',en:'MARKING',cat:'marking',icon:'mark',lead:'نشانهٔ درست روی سطح مناسب.',text:'برای متن، لوگو یا کد رهگیری، جنس سطح، اندازهٔ طرح و روش قرارگیری قطعه را مشخص کنید.',needs:['جنس و پوشش سطح','ابعاد طرح و قطعه','متن، لوگو یا کد رهگیری'],article:'fiber-laser-marking'},
    {id:'cleaning',name:'پاک‌سازی سطح',short:'تمیزکاری',en:'CLEANING',cat:'cleaning',icon:'clean',lead:'شناخت سطح، پیش از انتخاب تمیزکاری.',text:'نوع آلودگی، جنس زیرلایه، مساحت کار و حساسیت سطح را برای بررسی راهکار آماده کنید.',needs:['نوع آلودگی یا پوشش','جنس و حساسیت زیرلایه','مساحت و تکرار کار'],article:'fiber-laser-cleaning'},
    {id:'parts',name:'قطعه و تجهیزات جانبی',short:'قطعات',en:'COMPONENTS',cat:'parts',icon:'parts',lead:'اول تطبیق با دستگاه، بعد انتخاب قطعه.',text:'کد و تصویر قطعهٔ فعلی و مدل دستگاه به بررسی سازگاری تجهیزات کمک می‌کند.',needs:['مدل و توان دستگاه','کد و عکس قطعهٔ فعلی','شرح کاربرد یا خطا'],article:'after-sales-service'}
  ];
  const materials9=[['steel','فولاد'],['stainless','استنلس استیل'],['aluminum','آلومینیوم'],['copper','مس یا برنج'],['nonmetal','غیرفلز'],['other','سایر / نیاز به بررسی']];
  const volumes9=[['sample','نمونه و سفارش محدود'],['batch','تولید نوبتی'],['continuous','تولید پیوسته'],['unknown','هنوز مشخص نیست']];
  let basket9=[];
  try{basket9=JSON.parse(localStorage.getItem('sahand-preview-12-inquiry')||'[]').filter(x=>D.products.some(p=>p.code===x.code)).slice(0,30).map(x=>({code:x.code,quantity:Math.min(99,Math.max(1,parseInt(x.quantity)||1))}));}catch{}
  let wizard9={use:uses9.some(x=>x.id===params.get('use'))?params.get('use'):'',material:'',part:'parts',width:'',length:'',thickness:'',model:'',volume:'',format:'',note:''};
  let wizardStep9=0;
  const useName9=id=>uses9.find(u=>u.id===id)?.name||'';
  const getUse9=()=>uses9.find(u=>u.id===wizard9.use);
  const formLabel9=(arr,id)=>arr.find(x=>x[0]===id)?.[1]||'مشخص نشده';
  const basketCount9=()=>basket9.length;
  const bagIcon9=()=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M5 7h14l1 14H4L5 7zM8 7V6a4 4 0 0 1 8 0v1"/></svg>';
  function buyingHeader(){return `<div class="utility"><div class="shell"><span>انتخاب تجهیزات با شناخت کاربرد</span><a href="tel:+983131320012" dir="ltr">+98 31 3132 0012</a></div></div><header class="site-header"><div class="shell topline"><a class="identity" href="index.html" aria-label="سهند لیزر؛ خانه"><span class="brand-mark">${icon('head')}</span><span>سهند لیزر<small>SAHAND LASER</small></span></a><form class="header-search" action="products.html">${icon('search')}<label class="sr-only" for="global-search">جست‌وجوی محصول</label><input id="global-search" name="q" type="search" placeholder="نام، مدل یا کد محصول را جست‌وجو کنید…"><button type="submit">جست‌وجو</button></form><a class="basket-link" href="basket.html" aria-label="سبد استعلام">${bagIcon9()}<span>سبد استعلام</span><b data-basket-count>${num(basketCount9())}</b></a><button class="mobile-toggle icon-button" aria-label="باز کردن منو" aria-controls="main-nav" aria-expanded="false">${icon('menu')}</button></div><div class="navline"><div class="shell"><nav id="main-nav" aria-label="ناوبری اصلی"><a href="index.html" ${route==='index'?'aria-current="page"':''}>خانه</a><details class="mega"><summary>محصولات</summary><div class="mega-panel"><div class="mega-intro"><span class="eyebrow">FIND YOUR EQUIPMENT</span><h2>از نیازتان شروع کنید.</h2><p>خانواده‌های دستگاه و تجهیزات جانبی را در کاتالوگ ببینید.</p><a href="chooser.html">راهنمای انتخاب دستگاه</a></div><div class="mega-links">${cats.map(c=>`<a href="products.html?cat=${c[0]}">${icon(c[3])}<span>${c[1]}<small>${c[2]}</small></span><b>${num(counts[c[0]])}</b></a>`).join('')}</div></div></details><a href="applications.html" ${route.startsWith('application')?'aria-current="page"':''}>بر اساس کاربرد</a><a href="chooser.html" ${route==='chooser'?'aria-current="page"':''}>راهنمای انتخاب</a><a href="services.html">خدمات</a><a href="articles.html">دانش لیزر</a><a href="downloads.html">دانلود</a><a href="contact.html">تماس</a></nav><button class="nav-consult" data-quote="">${icon('phone')}<span>مشاورهٔ فنی</span></button></div></div></header>`;}
  function card(p){const added=basket9.some(x=>x.code===p.code);return `<article class="product-card"><a class="product-picture" href="${href(p.code)}">${cardImage(p)}<span class="image-cta">تصویر و جزئیات کامل</span></a><div class="product-content"><div class="product-meta"><span>${label(p.cat)}</span><b dir="ltr">${E(p.code)}</b></div><h3><a href="${href(p.code)}">${E(p.name)}</a></h3><p class="card-purpose">${E(cats.find(c=>c[0]===p.cat)?.[2]||'تجهیزات لیزر')}</p><button class="button add-to-inquiry ${added?'is-added':''}" data-add-inquiry="${E(p.code)}" aria-pressed="${added}">${added?'در سبد استعلام':'+ افزودن به استعلام'}</button><div class="product-actions"><a href="${href(p.code)}">جزئیات محصول</a><label class="compare-control"><input type="checkbox" data-compare="${E(p.code)}" ${selected.includes(p.code)?'checked':''}> مقایسه</label></div></div></article>`;}
  function home9(){return `<section class="buying-hero"><div class="shell buying-hero-grid"><div class="buying-hero-copy"><span class="eyebrow">تجهیزات لیزر، متناسب با مسیر کار شما</span><h1>از نیازِ شما،<br>تا <em>انتخاب دستگاه.</em></h1><p>ابتدا بگویید چه کاری انجام می‌دهید. خانواده‌های مرتبط را ببینید، مدل‌ها را کنار هم بگذارید و درخواستتان را برای بررسی فنی بفرستید.</p><div class="button-row"><a class="button primary" href="chooser.html">شروع راهنمای انتخاب</a><a class="button secondary" href="products.html">دیدن کاتالوگ کامل</a></div><div class="hero-trust"><span>${icon('check')}شناخت کاربرد</span><span>${icon('check')}مقایسهٔ مدل‌ها</span><span>${icon('check')}استعلام یکجا</span></div><div class="hero-equipment"><div>${image(D.products.find(p=>p.code==='CT-010'),'hero-cut',true)}</div><div>${image(D.products.find(p=>p.code==='WL-001'),'hero-weld',true)}</div><span>فناوری‌های مختلف، یک مسیر انتخاب.</span></div></div><div class="quick-guide"><span class="guide-kicker">از همین‌جا شروع کنید</span><h2>دستگاه را برای چه کاری می‌خواهید؟</h2><p>نوع کاربرد را انتخاب کنید؛ ادامهٔ مسیر را با هم مرور می‌کنیم.</p><div class="quick-use-options">${uses9.map((u,i)=>`<button data-quick-use="${u.id}" aria-pressed="${i===0}"><span>${icon(u.icon)}</span><b>${u.name}</b><i aria-hidden="true"></i></button>`).join('')}</div><a class="button primary quick-start" href="chooser.html?use=cutting">ادامهٔ انتخاب تجهیزات</a><small>پیشنهاد اولیه بر اساس کاربرد است؛ مشخصات نهایی نیاز به بررسی فنی دارد.</small></div></div></section><section class="buying-summary shell"><div><strong>${num(D.products.length)}</strong><span>محصول در کاتالوگ</span></div><div><strong>${num(cats.length)}</strong><span>خانوادهٔ تجهیزات</span></div><div><strong>${num(services.length)}</strong><span>خدمت تخصصی</span></div><p>انتخاب را با نوع کار شروع کنید؛<br><b>با شناخت تجهیزات ادامه دهید.</b></p></section><section class="section shell">${heading('CHOOSE BY APPLICATION','برای کدام کار انتخاب می‌کنید؟','از قطعه و فرایندتان به خانوادهٔ تجهیزات برسید.','applications.html')}<div class="application-grid">${uses9.map(u=>applicationCard9(u)).join('')}</div></section><section class="buying-featured"><div class="shell">${heading('EXPLORE & SHORTLIST','ببینید. مقایسه کنید. استعلام بگیرید.','محصولات را به سبد استعلام اضافه کنید و نیازتان را یکجا بفرستید.','products.html')}<div class="product-grid">${featured.map(p=>card(p)).join('')}</div><a class="basket-inline-link" href="basket.html">${bagIcon9()}<span>مشاهدهٔ سبد و آماده‌سازی درخواست</span><b data-basket-count>${num(basketCount9())}</b></a></div></section><section class="section shell buying-path"><div><span class="eyebrow">A CLEAR WAY TO DECIDE</span><h2>از میان مدل‌ها<br>سردرگم نشوید.</h2><p>اطلاعات قطعه و کاربرد، گفت‌وگوی فنی را روشن‌تر می‌کند. راهنمای مرحله‌ای کمک می‌کند این اطلاعات را کنار هم بگذارید.</p><a class="button primary" href="chooser.html">باز کردن راهنمای انتخاب</a></div><div class="buying-path-list"><article><span>${icon('search')}</span><div><h3>کاربردتان را تعریف کنید</h3><p>نوع فرایند، قطعه و نیاز تولید را مشخص کنید.</p></div></article><article><span>${icon('layers')}</span><div><h3>گزینه‌ها را مرور کنید</h3><p>خانواده‌های مرتبط و مدل‌های کاتالوگ را ببینید.</p></div></article><article><span>${bagIcon9()}</span><div><h3>درخواست را یکجا بفرستید</h3><p>مدل‌های منتخب و توضیح نیازتان را برای بررسی فنی ارسال کنید.</p></div></article></div></section><section class="buying-services"><div class="shell">${heading('SUPPORT FOR YOUR WORKSHOP','خدمات کنار انتخاب شما.','','services.html')}${serviceCards(3)}</div></section><section class="section shell">${heading('BUY WITH UNDERSTANDING','پیش از انتخاب، بیشتر بدانید.','','articles.html')}${articleCards(3)}</section>`;}
  function applicationCard9(u){return `<a class="application-card" href="application.html?use=${u.id}"><span class="application-icon">${icon(u.icon)}</span><span class="eyebrow">${u.en}</span><h3>${u.name}</h3><p>${u.text}</p><span class="application-link">بررسی این کاربرد</span></a>`;}
  function applications9(){return breadcrumb('انتخاب بر اساس کاربرد')+pageIntro('APPLICATION FIRST','کار شما، نقطهٔ شروع انتخاب.','به جای شروع از نام دستگاه، از کاری که می‌خواهید انجام دهید شروع کنید.')+`<section class="shell applications-page"><div class="application-grid">${uses9.map(u=>applicationCard9(u)).join('')}</div><div class="application-help"><div><h2>کاربرد شما در این فهرست نیست؟</h2><p>شرح قطعه و فرایند مورد نظرتان را برای بررسی بفرستید.</p></div><button class="button primary" data-quote="">گفت‌وگو با کارشناس</button></div></section>`;}
  function applicationDetail9(){const u=uses9.find(u=>u.id===params.get('use'));if(!u)return notFound('کاربرد مورد نظر پیدا نشد.','applications.html','دیدن کاربردها');return breadcrumb(u.name)+`<section class="shell application-detail"><div class="application-detail-top"><div><span class="eyebrow">${u.en} / APPLICATION GUIDE</span><h1>${u.name}</h1><h2>${u.lead}</h2><p>${u.text}</p><div class="button-row"><a class="button primary" href="chooser.html?use=${u.id}">انتخاب مرحله‌ای برای این کاربرد</a><a class="button secondary" href="products.html?cat=${u.cat}">مرور خانوادهٔ محصولات</a></div></div><aside><h2>برای بررسی آماده کنید</h2>${u.needs.map(n=>`<p>${icon('check')}<span>${n}</span></p>`).join('')}<span class="small-note">تأیید سازگاری فرایند و مشخصات دستگاه با بررسی فنی انجام می‌شود.</span></aside></div><div class="application-equipment">${heading('REVIEW THE FAMILY','گزینه‌هایی برای آشنایی اولیه.','این مدل‌ها از خانوادهٔ کاربرد انتخاب‌شده هستند؛ فیلتر ظرفیت یا تأیید سازگاری فنی انجام نشده است.','products.html?cat='+u.cat)}<div class="product-grid">${D.products.filter(p=>p.cat===u.cat).slice(0,4).map(p=>card(p)).join('')}</div></div><div class="application-reading"><div><span class="eyebrow">ادامهٔ مطالعه</span><h2>شناخت فرایند، پیش از انتخاب دستگاه.</h2></div><a class="button secondary" href="article.html?id=${u.article}">مطلب مرتبط</a></div></section>`;}
  function chooser9(){return breadcrumb('راهنمای انتخاب')+`<section class="shell chooser-intro"><span class="eyebrow">GUIDED EQUIPMENT SELECTION</span><h1>نیازتان را روشن‌تر کنید.</h1><p>این راهنما خانوادهٔ مرتبط را بر اساس نوع کاربرد نشان می‌دهد؛ اطلاعات فنی شما برای بررسی کارشناس همراه درخواست قرار می‌گیرد.</p></section><section class="shell chooser-layout"><aside class="chooser-sidebar"><h2>مسیر انتخاب</h2><ol class="wizard-steps">${['نوع کاربرد','قطعه و متریال','نیاز تولید','نتیجهٔ اولیه'].map((s,i)=>`<li data-wizard-step="${i}"><span>${num(i+1)}</span><div><b>${s}</b><small>${['چه کاری انجام می‌دهید؟','با چه قطعه‌ای کار می‌کنید؟','گردش کارتان چگونه است؟','مرور گزینه‌ها و درخواست'][i]}</small></div></li>`).join('')}</ol><div class="wizard-sidebar-note">${icon('head')}<p>نام مدل به‌تنهایی کافی نیست. توان، ابعاد و پیکربندی باید با قطعه و شرایط کار تطبیق داده شوند.</p></div></aside><div class="wizard-main"><div class="wizard-progress" role="progressbar" aria-label="پیشرفت راهنمای انتخاب" aria-valuemin="1" aria-valuemax="4" aria-valuenow="1"><span></span></div><div id="wizard-screen"></div></div></section>`;}
  function wizardSummary9(){const u=getUse9();return [u?'کاربرد: '+u.name:'',wizard9.use==='parts'?'خانوادهٔ قطعه: '+label(wizard9.part):'متریال: '+formLabel9(materials9,wizard9.material),wizard9.thickness?'ضخامت اعلامی: '+wizard9.thickness+' میلی‌متر':'',wizard9.width?'عرض اعلامی: '+wizard9.width+' میلی‌متر':'',wizard9.length?'طول اعلامی: '+wizard9.length+' میلی‌متر':'',wizard9.model?'مدل دستگاه موجود: '+wizard9.model:'','حجم کار: '+formLabel9(volumes9,wizard9.volume),wizard9.format?'توضیح گردش کار: '+wizard9.format:'',wizard9.note?'توضیحات: '+wizard9.note:''].filter(Boolean);}
  function wizardContent9(){
    const u=getUse9();
    if(wizardStep9===0)return `<form id="wizard-form"><span class="wizard-step-label">گام ${num(1)} از ${num(4)}</span><h2 tabindex="-1" class="wizard-heading">چه کاری می‌خواهید انجام دهید؟</h2><p>کاربرد اصلی را انتخاب کنید. در ادامه دربارهٔ قطعه و شرایط کار می‌پرسیم.</p><fieldset class="wizard-use-grid"><legend class="sr-only">نوع کاربرد</legend>${uses9.map(x=>`<label class="choice-tile"><input type="radio" name="use" value="${x.id}" ${wizard9.use===x.id?'checked':''} required><span class="choice-tile-body">${icon(x.icon)}<span><b>${x.name}</b><small>${x.text}</small></span></span></label>`).join('')}</fieldset><div class="wizard-navigation"><span>گزینه‌های مرتبط در پایان نمایش داده می‌شوند.</span><button type="submit" class="button primary">ادامه</button></div></form>`;
    if(wizardStep9===1)return `<form id="wizard-form"><span class="wizard-step-label">گام ${num(2)} از ${num(4)}</span><h2 tabindex="-1" class="wizard-heading">${wizard9.use==='parts'?'دربارهٔ قطعه و دستگاه فعلی':'دربارهٔ قطعه و متریال'}</h2><p>${u.text}</p>${wizard9.use==='parts'?`<fieldset class="material-options"><legend>کدام خانوادهٔ تجهیزات را بررسی می‌کنید؟</legend>${[['parts','چیلر و تجهیزات جانبی'],['source','سورس لیزر'],['head','هد و کنترلر'],['consumables','قطعات مصرفی']].map(x=>`<label><input type="radio" name="part" value="${x[0]}" ${wizard9.part===x[0]?'checked':''} required><span>${x[1]}</span></label>`).join('')}</fieldset><label class="wizard-field">مدل دستگاه یا کد قطعهٔ فعلی<input name="model" value="${E(wizard9.model)}" maxlength="160" placeholder="در صورت اطلاع وارد کنید"></label>`:`<fieldset class="material-options"><legend>جنس اصلی قطعه چیست؟</legend>${materials9.map(x=>`<label><input type="radio" name="material" value="${x[0]}" ${wizard9.material===x[0]?'checked':''} required><span>${x[1]}</span></label>`).join('')}</fieldset><div class="dimension-fields"><label>ضخامت <small>میلی‌متر</small><input name="thickness" type="number" inputmode="decimal" min="0.01" max="100000" step="any" value="${E(wizard9.thickness)}" placeholder="اختیاری"></label><label>عرض قطعه <small>میلی‌متر</small><input name="width" type="number" inputmode="decimal" min="0.01" max="100000" step="any" value="${E(wizard9.width)}" placeholder="اختیاری"></label><label>طول قطعه <small>میلی‌متر</small><input name="length" type="number" inputmode="decimal" min="0.01" max="100000" step="any" value="${E(wizard9.length)}" placeholder="اختیاری"></label></div><p class="field-hint">این اعداد به درخواست شما اضافه می‌شوند؛ از آن‌ها برای تأیید ظرفیت مدل‌ها استفاده نمی‌شود.</p>`}<div class="wizard-navigation"><button type="button" class="button secondary" data-wizard-back>مرحلهٔ قبل</button><button type="submit" class="button primary">ادامه</button></div></form>`;
    if(wizardStep9===2)return `<form id="wizard-form"><span class="wizard-step-label">گام ${num(3)} از ${num(4)}</span><h2 tabindex="-1" class="wizard-heading">کار شما چگونه پیش می‌رود؟</h2><p>نوع و تکرار سفارش، به شناخت شرایط استفاده از دستگاه کمک می‌کند.</p><fieldset class="volume-options"><legend>حجم و تکرار کار</legend>${volumes9.map(x=>`<label><input type="radio" name="volume" value="${x[0]}" ${wizard9.volume===x[0]?'checked':''} required><span>${x[1]}</span></label>`).join('')}</fieldset><label class="wizard-field">${wizard9.use==='cutting'?'ورق، لوله یا هر دو؟':wizard9.use==='marking'?'چگونه قطعه را قرار می‌دهید؟':'نیاز ویژهٔ فرایند'}<input name="format" value="${E(wizard9.format)}" maxlength="200" placeholder="${wizard9.use==='cutting'?'مثلاً ورق و گاهی پروفیل':wizard9.use==='marking'?'مثلاً روی میز یا در خط تولید':'در صورت نیاز توضیح دهید'}"></label><label class="wizard-field">توضیح تکمیلی<textarea name="note" rows="3" maxlength="1000" placeholder="نوع سفارش، نیاز خاص یا سؤال فنی…">${E(wizard9.note)}</textarea></label><div class="wizard-navigation"><button type="button" class="button secondary" data-wizard-back>مرحلهٔ قبل</button><button type="submit" class="button primary">دیدن نتیجهٔ اولیه</button></div></form>`;
    const needsReview=wizard9.material==='nonmetal'&&['cutting','welding'].includes(wizard9.use),cat=wizard9.use==='parts'?wizard9.part:u.cat;
    const choices=needsReview?[]:D.products.filter(p=>p.cat===cat).slice(0,6);
    return `<div class="wizard-result"><span class="wizard-step-label">گام ${num(4)} از ${num(4)}</span><span class="result-symbol">${icon(needsReview?'head':'check')}</span><h2 tabindex="-1" class="wizard-heading">${needsReview?'این کاربرد به بررسی تخصصی نیاز دارد.':'خانوادهٔ مرتبط با کاربرد شما'}</h2><p>${needsReview?'برای قطعهٔ غیرفلزی، از این کاتالوگ برش یا جوش فایبر، مدل مناسبی تأیید نمی‌کنیم. اطلاعات قطعه را برای بررسی راهکار به کارشناس بفرستید.':`بر اساس نوع کاربرد، خانوادهٔ «${label(cat)}» برای آشنایی اولیه نمایش داده شده است. توان، ضخامت و ظرفیت این مدل‌ها با نیاز شما تطبیق داده نشده‌اند.`}</p><div class="wizard-result-summary"><h3>آنچه برای بررسی اعلام کردید</h3>${wizardSummary9().map(t=>`<p>${E(t)}</p>`).join('')}</div><div class="button-row"><button class="button primary" data-quote="GUIDED_SELECTION">ارسال نیاز برای بررسی فنی</button><button class="button secondary" data-wizard-restart>ویرایش پاسخ‌ها</button></div>${choices.length?`<div class="wizard-result-products"><h3>مدل‌هایی برای مرور اولیه</h3><div class="product-grid">${choices.map(p=>card(p)).join('')}</div><a class="text-link" href="products.html?cat=${cat}">همهٔ محصولات این خانواده</a></div>`:''}</div>`;
  }
  function basketPage9(){return breadcrumb('سبد استعلام')+pageIntro('YOUR EQUIPMENT SHORTLIST','مدل‌های منتخب، در یک درخواست.','تعداد و یادداشت سفارش را مشخص کنید؛ این سبد برای استعلام است و پرداخت اینترنتی انجام نمی‌دهد.')+`<section class="shell basket-layout" id="basket-content">${basketContent9()}</section>`;}
  function basketContent9(){if(!basket9.length)return `<div class="empty-basket"><span>${bagIcon9()}</span><h2>سبد استعلام هنوز خالی است.</h2><p>از کاتالوگ، محصولاتی را که می‌خواهید بررسی کنید به این فهرست اضافه کنید.</p><a class="button primary" href="products.html">دیدن کاتالوگ محصولات</a><a class="text-link" href="chooser.html">کمک برای انتخاب خانوادهٔ دستگاه</a></div>`;
    return `<div class="basket-items"><div class="basket-heading"><h2>${num(basket9.length)} مدل منتخب</h2><a class="text-link" href="products.html">ادامهٔ بررسی محصولات</a></div>${basket9.map(item=>{const p=D.products.find(p=>p.code===item.code);return `<article class="basket-item" data-basket-item="${E(p.code)}"><a class="basket-item-image" href="${href(p.code)}">${image(p)}</a><div class="basket-item-info"><span class="eyebrow">${label(p.cat)}</span><h3><a href="${href(p.code)}">${E(p.name)}</a></h3><span class="basket-item-code" dir="ltr">${E(p.code)}</span><button class="remove-inquiry" data-remove-inquiry="${E(p.code)}">حذف از سبد</button></div><div class="quantity-control"><span>تعداد درخواستی</span><div><button data-quantity="${E(p.code)}" data-change="-1" aria-label="کاهش تعداد ${E(p.code)}">−</button><output aria-label="تعداد ${E(p.code)}">${num(item.quantity)}</output><button data-quantity="${E(p.code)}" data-change="1" aria-label="افزایش تعداد ${E(p.code)}">+</button></div></div></article>`;}).join('')}<label class="basket-note">توضیح مشترک برای این درخواست<textarea id="basket-note" rows="3" maxlength="1500" placeholder="کاربرد، مشخصات قطعه یا سؤال شما…">${E(readBasketNote9())}</textarea></label></div><aside class="basket-summary"><span class="eyebrow">INQUIRY REQUEST</span><h2>آمادهٔ بررسی فنی</h2><div><span>تعداد مدل‌ها</span><b>${num(basket9.length)}</b></div><div><span>مجموع تعداد درخواستی</span><b>${num(basket9.reduce((n,x)=>n+x.quantity,0))}</b></div><p>قیمت، موجودی و سازگاری محصولات پس از بررسی درخواست اعلام می‌شود.</p><button class="button primary" data-quote="INQUIRY_BASKET">تکمیل مشخصات و ارسال</button><a class="button secondary" href="products.html">افزودن محصول دیگر</a><small>ارسال از طریق واتساپ، ایتا یا بله انجام می‌شود.</small></aside>`;
  }
  function readBasketNote9(){try{return sessionStorage.getItem('sahand-preview-12-basket-note')||'';}catch{return '';}}
  function writeBasketNote9(value){try{sessionStorage.setItem('sahand-preview-12-basket-note',value);}catch{}}
  function quoteForm(code='',embedded=false){let context=[];if(code==='INQUIRY_BASKET'){context=basket9.map(x=>{const p=D.products.find(p=>p.code===x.code);return `${p.code} — ${p.name} — تعداد: ${x.quantity}`;});if(readBasketNote9())context.push('یادداشت درخواست: '+readBasketNote9());}else if(code==='GUIDED_SELECTION'){context=wizardSummary9();}else return inheritedQuoteForm(code,embedded);
    let html=inheritedQuoteForm('',embedded);const value=context.join('\n');html=html.replace('<input type="hidden" name="product" value="">','<input type="hidden" name="product" value="'+E(value)+'">');html=html.replace('<div class="form-grid">','<div class="inquiry-context"><h3>خلاصهٔ درخواست شما</h3>'+context.map(t=>'<p>'+E(t)+'</p>').join('')+'</div><div class="form-grid">');return html;
  }
  function saveBasket9(){try{localStorage.setItem('sahand-preview-12-inquiry',JSON.stringify(basket9));}catch{}document.querySelectorAll('[data-basket-count]').forEach(x=>x.textContent=num(basketCount9()));document.querySelectorAll('[data-add-inquiry]').forEach(b=>{const added=basket9.some(x=>x.code===b.dataset.addInquiry);b.classList.toggle('is-added',added);b.setAttribute('aria-pressed',String(added));b.textContent=added?'در سبد استعلام':'+ افزودن به استعلام';});}
  function setupBuying9(){
    try{const saved=JSON.parse(sessionStorage.getItem('sahand-preview-12-guided')||'null');if(saved&&uses9.some(x=>x.id===saved.use)&&!params.get('use'))wizard9={...wizard9,...saved};}catch{}
    document.addEventListener('click',e=>{
      const quick=e.target.closest('[data-quick-use]');if(quick){document.querySelectorAll('[data-quick-use]').forEach(b=>b.setAttribute('aria-pressed',String(b===quick)));document.querySelector('.quick-start').href='chooser.html?use='+quick.dataset.quickUse;}
      const add=e.target.closest('[data-add-inquiry]');if(add){const p=D.products.find(p=>p.code===add.dataset.addInquiry);if(!p)return;if(basket9.some(x=>x.code===p.code)){location.href='basket.html';return;}if(basket9.length>=30){toast('تا ۳۰ مدل را در یک درخواست قرار دهید.');return;}basket9.push({code:p.code,quantity:1});saveBasket9();toast('محصول به سبد استعلام اضافه شد.');}
      const remove=e.target.closest('[data-remove-inquiry]');if(remove){basket9=basket9.filter(x=>x.code!==remove.dataset.removeInquiry);saveBasket9();document.getElementById('basket-content').innerHTML=basketContent9();document.querySelector('.basket-heading h2,.empty-basket h2')?.setAttribute('tabindex','-1');document.querySelector('.basket-heading h2,.empty-basket h2')?.focus();}
      const qty=e.target.closest('[data-quantity]');if(qty){const item=basket9.find(x=>x.code===qty.dataset.quantity);if(item){item.quantity=Math.max(1,Math.min(99,item.quantity+Number(qty.dataset.change)));saveBasket9();document.getElementById('basket-content').innerHTML=basketContent9();document.querySelector(`[data-quantity="${CSS.escape(item.code)}"][data-change="${qty.dataset.change}"]`)?.focus();}}
      if(e.target.closest('[data-wizard-back]')){captureWizard9();wizardStep9=Math.max(0,wizardStep9-1);renderWizard9(true);}
      if(e.target.closest('[data-wizard-restart]')){wizardStep9=0;renderWizard9(true);}
    });
    document.addEventListener('input',e=>{if(e.target.id==='basket-note')writeBasketNote9(e.target.value);});
    document.addEventListener('submit',e=>{if(e.target.id!=='wizard-form')return;e.preventDefault();if(!e.target.reportValidity())return;captureWizard9();wizardStep9=Math.min(3,wizardStep9+1);renderWizard9(true);});
    function captureWizard9(){const form=document.getElementById('wizard-form');if(form){const d=new FormData(form);for(const key of ['use','material','part','width','length','thickness','model','volume','format','note'])if(d.has(key))wizard9[key]=String(d.get(key));}try{sessionStorage.setItem('sahand-preview-12-guided',JSON.stringify(wizard9));}catch{}}
    function renderWizard9(focus=false){const screen=document.getElementById('wizard-screen');screen.innerHTML=wizardContent9();document.querySelectorAll('[data-wizard-step]').forEach(el=>{const n=Number(el.dataset.wizardStep);el.classList.toggle('is-current',n===wizardStep9);el.classList.toggle('is-complete',n<wizardStep9);if(n===wizardStep9)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});const bar=document.querySelector('.wizard-progress');bar.setAttribute('aria-valuenow',String(wizardStep9+1));bar.querySelector('span').style.width=((wizardStep9+1)/4*100)+'%';if(focus){screen.querySelector('.wizard-heading')?.focus({preventScroll:true});screen.scrollIntoView({block:'start',behavior:'smooth'});}saveBasket9();}
    if(route==='chooser')renderWizard9();
    if(route==='product'){const p=D.products.find(p=>p.code===params.get('code'));if(p){const add=document.createElement('button');add.className='button add-to-inquiry detail-inquiry-add';add.dataset.addInquiry=p.code;add.textContent='+ افزودن به سبد استعلام';document.querySelector('.detail-copy .button-row')?.prepend(add);}}
    saveBasket9();
  }

  // Independent digital exhibition, cinematic film room and interactive engineering atlas.
  const film8 = [
    {id:'cutting',name:'برش؛ از حرکت تا قطعه',en:'THE CUTTING PROCESS',url:'https://sahandlaser.com/wp-content/uploads/2025/06/cutting.mp4',text:'فیلم فرایند برش، منتشرشده در صفحهٔ دستگاه برش سایت سهند لیزر.'},
    {id:'line',name:'نگاهی به خط محصول',en:'THE PRODUCT LINE',url:'https://sahandlaser.com/wp-content/uploads/2025/08/product-line.mp4',text:'نمایی از خط محصول در محتوای تصویری سهند لیزر.'},
    {id:'head',name:'از نزدیک؛ هد BLT310',en:'INSIDE THE CUTTING HEAD',url:'https://sahandlaser.com/wp-content/uploads/2025/08/BLT310_Shanghai-Friendess-Electronic-Technology.mp4',text:'ویدئوی معرفی هد BLT310؛ برای آشنایی با یکی از اجزای سامانهٔ برش.'}
  ];
  const poster8='https://sahandlaser.com/wp-content/uploads/2025/08/first-baner-1_807400.jpg';
  const atlasParts8=[
    {id:'source',name:'سورس لیزر',en:'LASER SOURCE',x:15,y:57,cat:'source',lead:'جایی که پرتو تولید می‌شود.',text:'سورس، انرژی الکتریکی را به تابش لیزر تبدیل می‌کند. نوع کار، جنس قطعه و فرایند تولید در انتخاب خانواده و حالت کاری منبع اثر دارند.',check:['نوع فرایند و حالت کاری منبع','سازگاری اتصال فیبر و هد','الزامات برق و خنک‌کاری'],icon:'source'},
    {id:'fiber',name:'مسیر انتقال پرتو',en:'BEAM DELIVERY',x:42,y:24,cat:'source',lead:'انتقال انرژی، تا محل فرایند.',text:'در سامانهٔ فایبر، فیبر انتقال و اتصال‌های اپتیکی، مسیر رسیدن پرتو از منبع به هد را فراهم می‌کنند. مشخصات این مسیر باید با منبع و هد سازگار باشد.',check:['نوع اتصال و رابط اپتیکی','سازگاری با سورس و هد','رعایت الزامات سازنده برای نصب'],icon:'layers'},
    {id:'head',name:'هد و اپتیک',en:'FOCUS & PROCESS',x:61,y:41,cat:'head',lead:'هدایت و متمرکزکردن پرتو.',text:'هد، اجزای اپتیکی و نازل در شکل‌گیری فرایند روی قطعه نقش دارند. در برش، تطبیق هد با توان و نوع منبع و انتخاب اجزای اپتیکی مناسب اهمیت دارد.',check:['توان قابل تحمل و نوع اتصال','فاصلهٔ کانونی و اپتیک سازگار','نازل و قطعات مصرفی مرتبط'],icon:'head'},
    {id:'bed',name:'میز و سامانهٔ حرکت',en:'MOTION & WORK AREA',x:63,y:69,cat:'cutting',lead:'مسیر طرح، روی سطح کار.',text:'شاسی، میز و محورهای حرکت، ساختار اجرای مسیر برش را تشکیل می‌دهند. ابعاد قطعه، روش بارگذاری و نیاز به برش مقطع در انتخاب تک‌میز، دومیز یا روتاری مؤثر است.',check:['ابعاد و وزن قطعه','روش بارگذاری و گردش کار','نیاز به میز دوم، کابین یا روتاری'],icon:'cut'},
    {id:'control',name:'کنترل و نرم‌افزار',en:'CONTROL SYSTEM',x:84,y:44,cat:'head',lead:'از فایل طرح تا فرمان حرکت.',text:'کنترلر و نرم‌افزار، مسیر و تنظیمات فرایند را مدیریت می‌کنند. سازگاری با سخت‌افزار، نوع دستگاه و الزامات کاربری، بخشی از بررسی فنی است.',check:['سازگاری کنترلر با دستگاه','فرمت فایل و گردش کار نرم‌افزاری','هماهنگی با سامانهٔ حرکت و هد'],icon:'mark'},
    {id:'cooling',name:'خنک‌کاری',en:'THERMAL MANAGEMENT',x:24,y:82,cat:'parts',lead:'مدیریت گرما، در کنار فرایند.',text:'چیلر و مدار خنک‌کاری باید با الزامات سورس و هد و شرایط محیط نصب تطبیق داده شوند. انتخاب صرفاً بر اساس نام یا ظاهر دستگاه کافی نیست.',check:['الزامات سازندهٔ سورس و هد','شرایط محیط و محل نصب','مشخصات مدار و ظرفیت مورد نیاز'],icon:'parts'}
  ];
  const playIcon8=()=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m9 5 10 7-10 7z"/></svg>';
  function exhibitionHeader(){return `<div class="utility"><div class="shell"><span>سهند لیزر / نمایشگاه تجهیزات صنعتی</span><a href="tel:+983131320012" dir="ltr">+98 31 3132 0012</a></div></div><header class="site-header"><div class="shell topline"><a class="identity" href="index.html" aria-label="صفحهٔ اصلی سهند لیزر"><span class="brand-mark">${icon('head')}</span><span>سهند لیزر<small lang="en">SAHAND LASER</small></span></a><button class="mobile-toggle icon-button" aria-label="باز کردن منو" aria-controls="main-nav" aria-expanded="false">${icon('menu')}</button><nav id="main-nav" aria-label="ناوبری اصلی"><a href="index.html" ${route==='index'?'aria-current="page"':''}>خانه</a><a href="showroom.html" ${route==='showroom'?'aria-current="page"':''}>نمایشگاه</a><a href="atlas.html" ${route==='atlas'?'aria-current="page"':''}>اطلس فنی</a><details class="mega"><summary>محصولات</summary><div class="mega-panel"><div class="mega-intro"><span class="eyebrow">THE EQUIPMENT COLLECTION</span><h2>هر کاربرد،<br>یک مسیر.</h2><a href="products.html">کاتالوگ کامل</a></div><div class="mega-links">${cats.map(c=>`<a href="products.html?cat=${c[0]}">${icon(c[3])}<span>${c[1]}<small>${c[2]}</small></span><b>${num(counts[c[0]])}</b></a>`).join('')}</div></div></details><a href="films.html" ${route==='films'?'aria-current="page"':''}>فیلم‌ها</a><a href="services.html">خدمات</a><a href="contact.html">تماس</a></nav><button class="button primary header-quote" data-quote="">گفت‌وگوی فنی</button></div></header>`;}
  function intro8(kicker,title,description){return `<div class="section-heading"><div><span class="eyebrow">${kicker}</span><h2>${title}</h2></div><p>${description}</p></div>`;}
  function exhibition8(full=false){
    const cat=counts[params.get('cat')]?params.get('cat'):'cutting';
    const ps=D.products.filter(p=>p.cat===cat),p=ps[0];
    return `<section class="exhibition ${full?'exhibition-full':''}" id="exhibition" data-showroom><div class="shell">${intro8('THE DIGITAL SHOWROOM','از نزدیک ببینید.','خانواده را انتخاب کنید؛ بین مدل‌ها حرکت کنید و جزئیات هر دستگاه را ببینید.')}<div class="exhibition-tabs" aria-label="خانواده‌های نمایشگاه">${cats.slice(0,full?8:4).map(c=>`<button data-exhibit-cat="${c[0]}" aria-pressed="${cat===c[0]}">${icon(c[3])}<span>${c[1]}</span></button>`).join('')}</div><div class="exhibition-body"><div class="exhibition-stage"><div class="stage-ruler"><span>SAHAND / EQUIPMENT VIEW</span><span id="exhibit-code">${E(p.code)}</span></div><button class="exhibit-image zoom-image" id="exhibit-zoom" data-zoom="${E(p.image)}" data-alt="${E(p.name)}" aria-label="نمایش تصویر کامل محصول">${image(p,'',true)}</button><div class="stage-controls"><button class="icon-button" data-exhibit-prev aria-label="مدل قبلی">‹</button><span id="exhibit-position" role="status" aria-live="polite">${num(1)} / ${num(ps.length)}</span><button class="icon-button" data-exhibit-next aria-label="مدل بعدی">›</button><span class="stage-caption">تصویر کامل / بدون برش</span></div></div><div class="exhibit-copy"><span class="eyebrow" id="exhibit-category">${label(p.cat)}</span><h3 id="exhibit-name">${E(p.name)}</h3><p id="exhibit-description">${definitions[p.cat][1]}</p><label class="model-selector">انتخاب مدل<select id="exhibit-select">${ps.map(p=>`<option value="${E(p.code)}">${E(p.code)} — ${E(p.name)}</option>`).join('')}</select></label><div class="exhibit-actions"><a class="button primary" id="exhibit-details" href="${href(p.code)}">بررسی کامل محصول</a><button class="button secondary" id="exhibit-quote" data-quote="${E(p.code)}">استعلام این مدل</button></div><a id="exhibit-all" class="text-link" href="products.html?cat=${p.cat}">تمام مدل‌های این خانواده</a><div class="exhibit-annotation">${icon('layers')}<span>مدل و تصویر را بررسی کنید؛ پیکربندی نهایی بر اساس نیاز پروژه انتخاب می‌شود.</span></div></div></div></div></section>`;
  }
  function atlas8(full=false){return `<section class="atlas-section ${full?'atlas-full':''}" id="engineering-atlas" data-atlas><div class="shell">${intro8('INSIDE THE SYSTEM','دستگاه، یک سامانه است.','اجزا را لمس کنید. نقش هر بخش و نکات مهم برای بررسی آن را بشناسید.')}<div class="atlas-layout"><div class="atlas-drawing"><div class="atlas-topline"><span>SYSTEM ARCHITECTURE</span><span>FIBER LASER CUTTING</span></div><div class="blueprint"><svg class="machine-schematic" viewBox="0 0 900 520" role="img" aria-labelledby="schematic-title"><title id="schematic-title">نمای شماتیک اجزای سامانهٔ برش فایبر</title><defs><pattern id="engineering-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0v30" fill="none" stroke="currentColor" stroke-opacity=".1"/></pattern><linearGradient id="machine-fill" x2="0" y2="1"><stop stop-color="#21322e"/><stop offset="1" stop-color="#101c1a"/></linearGradient></defs><rect width="900" height="520" fill="url(#engineering-grid)"/><g fill="url(#machine-fill)" stroke="#8fa99b" stroke-width="1.5"><path d="m345 278 282-73 140 89-285 91z"/><path d="m345 278 137 107v80l-137-106z"/><path d="m482 385 285-91v80l-285 91z"/><path d="m345 310 137 103 285-89" fill="none"/><path d="m370 275 123 92 243-78-114-69z"/><path d="m465 230 18-5 148 100-18 6z"/><path d="M465 230v-98l18-5v98M613 331v-98l18-6v98"/><path d="m465 132 148 101 18-6-148-100z"/><path d="m520 151 34 24v65l-17 17-17-27z"/><path d="m520 230 17 12 17-2M537 257v31"/><path d="m90 245 80-12 42 26v112l-81 13-41-27zM90 245l41 27 81-13M131 272v112"/><path d="M101 278h18m-18 15h18m-18 15h18m26-17 50-8m-50 21 50-8m-50 21 50-8" fill="none"/><path d="m175 405 88-20 48 30v73l-88 20-48-30zM175 405l48 30 88-20M223 435v73"/><path d="m748 193 62-16 34 23v72l-63 17-33-24zM748 193l33 24 63-17M781 217v72"/><path d="m756 201 25 17 52-14v39l-52 15-25-18z" fill="#243c32"/><path d="M799 280v95m-23 11 43-12M373 360v50m105 56v30m246-99v32" fill="none"/></g><g stroke="#536e63" stroke-width="1" fill="none"><path d="m390 276 121 84m-90-92 121 84m-90-92 121 84m-90-92 121 84m-90-92 121 84m-90-92 121 84"/><path d="M80 460H20V70h840v390h-25" stroke-dasharray="5 7"/></g><path class="fiber-route" d="M170 233V120q0-50 70-50h180q117 0 117 80" fill="none" stroke="#d8fb78" stroke-width="3" stroke-dasharray="7 9"/><path class="beam-route" d="M537 288v37" stroke="#d8fb78" stroke-width="4"/><circle cx="537" cy="325" r="6" fill="#d8fb78"/><path d="M270 390V348h115" fill="none" stroke="#5aaecb" stroke-width="2" stroke-dasharray="5 7"/></svg>${atlasParts8.map((part,i)=>`<button class="atlas-hotspot" style="--x:${part.x}%;--y:${part.y}%" data-part="${part.id}" aria-label="${part.name}" aria-pressed="${i===0}" aria-controls="atlas-detail"><span class="hotspot-dot"></span><span class="hotspot-label">${part.name}</span></button>`).join('')}</div><p class="schematic-caption">نمای شماتیک برای آشنایی با اجزا؛ نقشهٔ ابعادی یا پیکربندی یک مدل مشخص نیست.</p><div class="atlas-part-nav" aria-label="اجزای دستگاه">${atlasParts8.map((p,i)=>`<button data-part="${p.id}" aria-pressed="${i===0}">${p.name}</button>`).join('')}</div></div><div class="atlas-detail" id="atlas-detail" aria-live="polite">${partDetail8(atlasParts8[0])}</div></div>${full?`<div class="atlas-related">${heading('SYSTEM COMPONENTS','تجهیزات مرتبط با این سامانه.','','products.html')}<div class="product-grid">${['FS006','CH003','CC003','CTRL-FSCUT2000E'].map(c=>D.products.find(p=>p.code===c)).filter(Boolean).map(p=>card(p)).join('')}</div></div>`:''}</div></section>`;}
  function partDetail8(p){return `<span class="atlas-part-symbol">${icon(p.icon)}</span><span class="eyebrow">${p.en}</span><h3>${p.name}</h3><h4>${p.lead}</h4><p>${p.text}</p><div class="part-checks"><b>چه چیزهایی بررسی می‌شود؟</b>${p.check.map(t=>`<span>${icon('check')}${t}</span>`).join('')}</div><a class="button secondary" href="products.html?cat=${p.cat}">مشاهدهٔ تجهیزات مرتبط</a>`;}
  function filmCards8(){return film8.map((f,i)=>`<button class="film-card" data-film="${f.id}"><div class="film-card-art film-card-${i}">${playIcon8()}<span>${f.en}</span></div><div><span class="eyebrow">فیلم و معرفی</span><h3>${f.name}</h3><p>${f.text}</p><span class="film-watch">تماشای فیلم</span></div></button>`).join('');}
  function home8(){return `<section class="cinema-hero"><div class="cinema-backdrop"><video id="hero-film" muted playsinline preload="none" poster="${poster8}" aria-label="فیلم فرایند برش لیزر"><source src="${film8[0].url}" type="video/mp4"></video></div><div class="cinema-shade"></div><div class="cinema-topline shell"><span>ENGINEERING LIGHT.<br>SHAPING INDUSTRY.</span><span class="cinema-edition">SAHAND<br>EXPERIENCE</span></div><div class="cinema-content shell"><span class="eyebrow">نمایشگاه دیجیتال سهند لیزر</span><h1>نور را مهندسی کن.<br><em>تولید را شکل بده.</em></h1><p>دستگاه را ببینید، سازوکارش را بشناسید و برای کاربرد خودتان بررسی کنید. سفری از فناوری لیزر تا قطعهٔ نهایی.</p><div class="button-row"><a class="button primary" href="showroom.html">ورود به نمایشگاه</a><button class="button cinematic-play" data-hero-play aria-pressed="false">${playIcon8()}<span>پخش فیلم برش</span></button></div><p id="hero-video-status" role="status" class="video-status"></p></div><div class="cinema-bottom shell"><div><span class="scene-rule"></span><span>فرایند برش فایبر</span></div><a href="atlas.html">کاوش در اجزای دستگاه</a><a href="#exhibition" class="scroll-hint">ادامهٔ تجربه<span></span></a></div></section><section class="experience-intro shell"><p class="eyebrow">SEE IT. UNDERSTAND IT. CHOOSE IT.</p><h2>قبل از انتخاب،<br>واقعاً بشناسید.</h2><p>از نمایش کامل مدل‌ها تا بررسی نقش سورس، هد و سامانهٔ حرکت؛ اینجا تجهیزات را در کنار فرایند تولید می‌بینید.</p><div class="experience-paths"><a href="showroom.html">${icon('layers')}<span><b>دیدن دستگاه‌ها</b><small>نمایشگاه تصویری مدل‌ها</small></span></a><a href="atlas.html">${icon('head')}<span><b>شناخت سامانه</b><small>اطلس تعاملی اجزا</small></span></a><a href="films.html">${playIcon8()}<span><b>دیدن فرایند</b><small>فیلم‌های دستگاه و تجهیزات</small></span></a></div></section>${exhibition8()}${atlas8()}<section class="film-section shell">${intro8('MOTION TELLS THE STORY','فناوری را در حرکت ببینید.','فرایند تولید را از نزدیک ببینید.')}<div class="film-grid">${filmCards8()}</div><a class="text-link" href="films.html">ورود به اتاق فیلم</a></section><section class="experience-services"><div class="shell">${intro8('FROM EXPLORATION TO OPERATION','از شناخت، تا شروع کار.','انتخاب تجهیزات، راه‌اندازی و پشتیبانی فنی؛ ادامهٔ مسیر در کنار شما.')}<div class="service-ribbon"><a href="service.html?id=consulting"><span>${icon('search')}</span><h3>بررسی کاربرد</h3><p>شروع از قطعه، متریال و ظرفیت تولید.</p></a><a href="service.html?id=installation"><span>${icon('cut')}</span><h3>نصب و راه‌اندازی</h3><p>هماهنگی استقرار و آغاز کار با دستگاه.</p></a><a href="service.html?id=support"><span>${icon('parts')}</span><h3>همراهی فنی</h3><p>نگهداری، سرویس و تأمین تجهیزات مرتبط.</p></a></div></div></section><section class="section shell">${heading('THE LASER JOURNAL','دانش پشت فناوری.','','articles.html')}${articleCards(3)}</section>`;}
  function showroomPage8(){return breadcrumb('نمایشگاه دیجیتال')+`<section class="experience-page-intro shell"><span class="eyebrow">THE EQUIPMENT EXHIBITION</span><h1>تجهیزات را از نزدیک بشناسید.</h1><p>یک خانواده را انتخاب کنید و مدل‌ها را با تصویر کامل و مسیر مستقیم به جزئیات محصول ببینید.</p></section>`+exhibition8(true);}
  function atlasPage8(){return breadcrumb('اطلس فنی')+`<section class="experience-page-intro shell"><span class="eyebrow">THE ENGINEERING ATLAS</span><h1>پشت هر فرایند، یک سامانه است.</h1><p>در این نمای تعاملی، نقش اجزای یک سامانهٔ برش فایبر را مرور کنید.</p></section>`+atlas8(true);}
  function filmsPage8(){return breadcrumb('اتاق فیلم')+`<section class="experience-page-intro shell"><span class="eyebrow">THE FILM ROOM</span><h1>تماشای فرایند.<br>شناختِ فناوری.</h1><p>فیلم‌های دستگاه، خط محصول و اجزای فنی را در همین سایت ببینید.</p></section><section class="shell film-library">${film8.map((f,i)=>`<article class="film-library-item"><div class="library-video"><video controls playsinline preload="none" poster="${poster8}" aria-label="${f.name}"><source src="${f.url}" type="video/mp4"></video></div><div><span class="eyebrow">${f.en}</span><h2>${f.name}</h2><p>${f.text}</p><a class="text-link" href="${i===2?'atlas.html':'showroom.html'}">${i===2?'شناخت اجزای دستگاه':'دیدن خانوادهٔ دستگاه‌ها'}</a></div></article>`).join('')}</section>`;}
  function setupExperience8(){
    const dialog=document.createElement('dialog');dialog.id='film-dialog';dialog.setAttribute('aria-labelledby','film-dialog-title');dialog.innerHTML=`<div class="film-dialog-top"><h2 id="film-dialog-title"></h2><button type="button" class="icon-button film-close" aria-label="بستن فیلم">${icon('close')}</button></div><video controls playsinline preload="metadata"></video><p class="film-dialog-status" role="status"></p>`;document.body.appendChild(dialog);
    let movieFocus=null;dialog.addEventListener('close',()=>{const v=dialog.querySelector('video');v.pause();v.removeAttribute('src');v.load();movieFocus?.focus();});dialog.querySelector('.film-close').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
    dialog.querySelector('video').addEventListener('error',()=>{dialog.querySelector('.film-dialog-status').innerHTML='بارگذاری فیلم انجام نشد. <a href="films.html">فیلم را در اتاق فیلم باز کنید.</a>';});
    document.addEventListener('click',async e=>{
      const f=e.target.closest('[data-film]');if(f){const film=film8.find(x=>x.id===f.dataset.film);if(!film)return;movieFocus=f;dialog.querySelector('h2').textContent=film.name;dialog.querySelector('.film-dialog-status').innerHTML=E(film.text)+' <a href="'+E(film.url)+'" target="_blank" rel="noopener">باز کردن فیلم اصلی</a>';const v=dialog.querySelector('video');v.src=film.url;dialog.showModal();if(v.canPlayType('video/mp4; codecs="avc1.42E01E"')){try{await v.play();}catch{/* Native controls and the direct film link remain available. */}}return;}
      const h=e.target.closest('[data-hero-play]');if(h){const v=document.getElementById('hero-film');if(!v.canPlayType('video/mp4; codecs="avc1.42E01E"')){document.getElementById('hero-video-status').innerHTML='برای این مرورگر، <a href="'+film8[0].url+'" target="_blank" rel="noopener">فیلم اصلی را باز کنید</a> یا به <a href="films.html">اتاق فیلم</a> بروید.';return;}if(v.paused){h.disabled=true;document.getElementById('hero-video-status').textContent='در حال آماده‌سازی فیلم…';try{await Promise.race([v.play(),new Promise((_,reject)=>setTimeout(()=>reject(new Error('loading timeout')),12000))]);h.setAttribute('aria-pressed','true');h.querySelector('span').textContent='توقف فیلم';document.getElementById('hero-video-status').textContent='';}catch{document.getElementById('hero-video-status').innerHTML='برای دیدن فیلم به <a href="films.html">اتاق فیلم</a> بروید.';}finally{h.disabled=false;}}else{v.pause();h.setAttribute('aria-pressed','false');h.querySelector('span').textContent='ادامهٔ فیلم';}return;}
      const part=e.target.closest('[data-part]');if(part){const p=atlasParts8.find(x=>x.id===part.dataset.part);document.querySelectorAll('[data-part]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.part===p.id)));document.getElementById('atlas-detail').innerHTML=partDetail8(p);}
    });
    const showroom=document.querySelector('[data-showroom]');if(showroom){let family=counts[params.get('cat')]?params.get('cat'):'cutting';let models=D.products.filter(p=>p.cat===family),current=0;const select=document.getElementById('exhibit-select');
      function showModel(){const p=models[current];document.getElementById('exhibit-code').textContent=p.code;document.getElementById('exhibit-position').textContent=num(current+1)+' / '+num(models.length);document.getElementById('exhibit-category').textContent=label(p.cat);document.getElementById('exhibit-name').textContent=p.name;document.getElementById('exhibit-description').textContent=definitions[p.cat][1];const zoom=document.getElementById('exhibit-zoom');zoom.innerHTML=image(p,'',true);zoom.dataset.zoom=p.image;zoom.dataset.alt=p.name;document.getElementById('exhibit-details').href=href(p.code);document.getElementById('exhibit-quote').dataset.quote=p.code;document.getElementById('exhibit-all').href='products.html?cat='+p.cat;select.value=p.code;}
      showroom.addEventListener('click',e=>{const c=e.target.closest('[data-exhibit-cat]');if(c){family=c.dataset.exhibitCat;models=D.products.filter(p=>p.cat===family);current=0;select.innerHTML=models.map(p=>`<option value="${E(p.code)}">${E(p.code)} — ${E(p.name)}</option>`).join('');showroom.querySelectorAll('[data-exhibit-cat]').forEach(b=>b.setAttribute('aria-pressed',String(b===c)));if(route==='showroom'){const u=new URL(location.href);u.searchParams.set('cat',family);history.replaceState(null,'',u);}showModel();}if(e.target.closest('[data-exhibit-prev]')){current=(current-1+models.length)%models.length;showModel();}if(e.target.closest('[data-exhibit-next]')){current=(current+1)%models.length;showModel();}});
      select.addEventListener('change',()=>{current=models.findIndex(p=>p.code===select.value);showModel();});
    }
    document.querySelectorAll('.library-video').forEach(box=>{const video=box.querySelector('video'),link=document.createElement('a');link.className='direct-film-link';link.href=video.querySelector('source').src;link.target='_blank';link.rel='noopener';link.textContent='باز کردن فیلم اصلی';box.nextElementSibling.appendChild(link);});
    document.querySelectorAll('video').forEach(v=>{v.addEventListener('play',()=>document.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause();}));});
    if(route==='product'){const p=D.products.find(p=>p.code===params.get('code'));if(p){const link=document.createElement('a');link.className='technical-atlas-link';link.href='atlas.html';link.innerHTML=icon('head')+'<span>این سامانه چگونه کار می‌کند؟<small>کاوش در اطلس فنی تجهیزات</small></span>';document.querySelector('.detail-copy')?.appendChild(link);}}
  }

  // Presentation adapted from the downloaded Industrial Services HTML template.
  function header(){return `<div class="topbar"><div class="container topbar-inner"><p>مهندسی، تجهیزات و پشتیبانی لیزر صنعتی</p><div class="visible-flags">${[["fa","فارسی"],["en","English"],["ar","العربية"],["tr","Türkçe"]].map(([k,v])=>`<button data-language="${k}" aria-label="${v}" title="${v}"><img src="../preview-19/assets/flag-${k}.svg" alt="${v}"></button>`).join("")}</div><a href="tel:+983131320012" dir="ltr">031 3132 0012</a></div></div><header class="site-header"><div class="container nav-wrap"><a class="brand" href="index.html" aria-label="خانه سهند لیزر"><img src="../preview-19/assets/repaired/brand/sahand-laser-official-2026.jpg" alt="سهند لیزر"><span class="brand-text">سهند لیزر<small>SAHAND LASER</small></span></a><button class="mobile-toggle icon-button" aria-label="باز کردن منو" aria-expanded="false" aria-controls="main-nav">${icon('menu')}</button><nav id="main-nav" class="nav-links" aria-label="منوی اصلی"><a href="index.html">خانه</a><details class="mega"><summary>محصولات</summary><div class="mega-panel"><div class="mega-intro"><span class="eyebrow">LASER SYSTEMS</span><h2>تجهیزات برای خط تولید شما</h2><a href="products.html">همهٔ محصولات</a><a href="chooser.html">راهنمای انتخاب</a></div><div class="mega-links">${cats.map(c=>`<a href="products.html?cat=${c[0]}">${icon(c[3])}<span>${c[1]}<small>${c[2]}</small></span><b>${num(counts[c[0]])}</b></a>`).join('')}</div></div></details><a href="services.html">خدمات</a><a href="showroom.html">نمایشگاه</a><a href="gallery.html">نمونه‌کارها</a><a href="articles.html">دانش لیزر</a><a href="about.html">درباره ما</a><a href="contact.html">تماس</a></nav><div class="header-tools"><a class="basket-link icon-button" href="basket.html" aria-label="سبد استعلام">${bagIcon9()}<b data-basket-count>${num(basketCount9())}</b></a><button class="icon-button" id="theme-switch" aria-label="تغییر تم روز و شب"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10Z"/></svg></button><details class="language-tools"><summary class="icon-button" aria-label="انتخاب زبان"><img id="active-flag" src="../preview-19/assets/flag-fa.svg" alt="فارسی"></summary><div class="flag-options">${[['fa','فارسی'],['en','English'],['ar','العربية'],['tr','Türkçe']].map(([k,v])=>`<button data-language="${k}" aria-label="${v}" title="${v}"><img src="../preview-19/assets/flag-${k}.svg" alt="${v}"></button>`).join('')}</div></details></div></div></header>`;}
  function footer(){return `<section class="contact-band"><div class="shell"><div><span class="eyebrow">ENGINEERING YOUR NEXT STEP</span><h2>دستگاه مناسب، از شناخت کار شما شروع می‌شود.</h2><p>جنس قطعه، ابعاد و مسیر تولیدتان را با ما در میان بگذارید.</p></div><button class="button primary" data-quote="">درخواست مشاوره</button></div></section><footer class="site-footer"><div class="shell footer-grid"><div><a class="brand" href="index.html"><img src="../preview-19/assets/repaired/brand/sahand-laser-official-2026.jpg" alt="سهند لیزر"></a><p>تجهیزات و خدمات لیزر صنعتی؛<br>از انتخاب فناوری تا پشتیبانی تولید.</p><a href="tel:+983131320012" dir="ltr">031 3132 0012</a><a href="tel:+989125855548" dir="ltr">0912 585 5548</a></div><div><h3>تجهیزات و انتخاب</h3><a href="products.html">محصولات</a><a href="chooser.html">راهنمای انتخاب</a><a href="compare.html">مقایسه محصولات</a><a href="basket.html">سبد استعلام</a><a href="atlas.html">اطلس فنی</a></div><div><h3>تجربه و پشتیبانی</h3><a href="services.html">خدمات</a><a href="articles.html">مقالات</a><a href="downloads.html">دانلودها</a><a href="films.html">فیلم‌ها</a><a href="brands.html">برندها و مشتریان</a></div><div><h3>ارتباط با سهند</h3><a target="_blank" rel="noopener" href="https://maps.app.goo.gl/CjU1bXyjebqk1hFw8">اصفهان، خیابان خیام، خیابان عطاءالملک، بلوک ۲۴، پلاک ۳۳</a><a href="contact.html">تماس و مسیر دسترسی</a><div class="footer-social">${[['whatsapp','https://wa.me/989125855548','واتساپ'],['eitaa','https://eitaa.com/sahandlaser_sale','ایتا'],['bale','https://ble.ir/sahandlaser_sale','بله']].map(([k,u,t])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${t}">${brandIcon(k)}</a>`).join('')}</div></div></div><div class="shell footer-bottom"><span>© سهند لیزر — تمام حقوق محفوظ است.</span><span lang="en">SAHAND LASER / INDUSTRIAL ENGINEERING</span></div></footer><div id="compare-tray" class="compare-tray" hidden></div><dialog id="quote-dialog" aria-labelledby="quote-heading"><button class="dialog-close icon-button" aria-label="بستن فرم">${icon('close')}</button><div id="quote-content"></div></dialog><dialog id="image-dialog" aria-label="تصویر کامل"><button class="dialog-close icon-button" aria-label="بستن تصویر">${icon('close')}</button><img alt=""></dialog><div id="toast" class="toast" role="status" hidden></div>`;}
  function brandIcon(name){if(name==='whatsapp')return inheritedBrandIcon(name);return `<img class="messenger-icon" src="../preview-19/assets/${name==='eitaa'?'eitaa.ico':'bale.ico'}" alt="" width="24" height="24">`;}
  function image(p,cls='',eager=false){if(!p)return '';return `<div class="image-frame ${cls}">${imageAsset(p.image,p.name,eager)}</div>`;}
  function home12(){return `<section class="hero portfolio-hero" id="hero"><div class="hero__bg"><img src="../preview-19/assets/hero-laser-welding-v1.png" alt="جوشکاری لیزری در محیط صنعتی" loading="eager" fetchpriority="high"></div><div class="hero__overlay"></div><div class="container hero__content"><span class="hero__tag">SAHAND LASER / INDUSTRIAL SOLUTIONS</span><h1 class="hero__title">دقت در فناوری.<br><span class="accent">قدرت در تولید.</span></h1><p class="hero__desc">از برش ورق تا جوش دقیق و نشان‌گذاری قطعه؛ دستگاه، اجزا و خدمات را متناسب با مسیر تولیدتان انتخاب کنید.</p><div class="hero__actions"><a class="btn btn--primary btn--lg" href="products.html">مشاهده تجهیزات</a><a class="btn btn--outline btn--lg" href="chooser.html">راهنمای انتخاب دستگاه</a></div><div class="portfolio-hero-links"><a href="products.html?cat=cutting">برش فایبر</a><a href="products.html?cat=welding">جوش لیزر</a><a href="products.html?cat=marking">حکاکی و مارکینگ</a></div></div><div class="hero__scroll"><span>کاوش در تجهیزات</span><span class="hero__scroll-line"></span></div><div class="hero__accent"></div></section><section class="section section--dark"><div class="container"><div class="section-header"><span class="section-label">THE LASER COLLECTION</span><h2 class="section-title">فناوری لیزر، برای کار واقعی شما.</h2><p class="section-subtitle">از دستگاه کامل تا اجزای تخصصی؛ تجهیزات را با شناخت کاربردتان انتخاب کنید.</p></div><div class="portfolio-category-grid">${cats.map(c=>{const p=D.products.find(p=>p.cat===c[0]);return `<a class="portfolio-category" href="products.html?cat=${c[0]}"><div class="portfolio-category__image">${image(p)}</div><div class="portfolio-category__text"><span>${icon(c[3])}</span><h3>${c[1]}</h3><p>${c[2]}</p><small>${num(counts[c[0]])} محصول</small></div></a>`}).join('')}</div></div></section><section class="section section--darker"><div class="container"><div class="section-header"><span class="section-label">ENGINEERING & SUPPORT</span><h2 class="section-title">همراه دستگاه، خدمات مهندسی.</h2></div><div class="services-grid">${services.slice(0,6).map(s=>`<a class="service-card" href="service.html?id=${s.id}"><div class="service-card__icon">${icon(cats.find(c=>c[0]===s.cat)?.[3])}</div><h3 class="service-card__title">${s.name}</h3><p class="service-card__text">${s.text}</p><span class="service-card__link">آشنایی با این خدمت</span></a>`).join('')}</div></div></section><section class="section section--dark"><div class="container">${heading('THE LASER JOURNAL','دانش پشت فناوری.','','articles.html')}${articleCards(3)}</div></section><section class="section section--darker"><div class="container"><div class="section-header"><span class="section-label">TECHNOLOGY PARTNERS</span><h2 class="section-title">برندهای قابل عرضه</h2></div>${logoGrid11(D.brands)}<div class="section-footer"><a class="btn btn--outline" href="brands.html">مشتریان و برندهای همکار</a></div></div></section>`;}

  function productKnowledge(p){
    const list=(p.applications||[]).map(x=>'<li>'+E(x)+'</li>').join('');
    const tags=(p.keywords||[]).map(x=>'<span class="knowledge-tag">'+E(x)+'</span>').join('');
    return '<section class="product-knowledge"><h3>کاربردهای متداول</h3><ul>'+list+'</ul><h3>نکتهٔ فرایندی</h3><p>'+E(p.processNote||'')+'</p><h3>معیارهای انتخاب و تطبیق</h3><p>'+E(p.selectionCriteria||'')+'</p><div class="knowledge-tags">'+tags+'</div></section>';
  }
  function machine3d(p){
    const cats3d=['cutting','welding','marking','cleaning'];
    if(!cats3d.includes(p.cat)) return '';
    return `<section class="section shell model3d-section" id="model3d"><span class="eyebrow">3D VIEWER</span><h2>مدل سه‌بعدی دستگاه</h2><p class="model3d-lead">این مدل بر پایهٔ ساختار و ابعاد واقعی همین دستگاه ساخته شده است. برای چرخاندن، با ماوس یا انگشت بکشید (یا وقتی نمایشگر انتخاب شده، با کلیدهای جهت‌دار)؛ با چرخ ماوس بزرگ‌نمایی کنید و از دکمه‌ها برای نماهای استاندارد، نمایش سیمی، نمایش ابعاد، چرخش خودکار، تمام‌صفحه، دانلود مدل و بازنشانی استفاده کنید. مدل فقط روی دستگاه‌های جوش، برش، حکاکی و تمیزکاری نمایش داده می‌شود.</p><div class="model3d-frame" data-model3d-code="${E(p.code)}" data-model3d-cat="${E(p.cat)}" dir="ltr"><div class="model3d-canvas"></div><div class="model3d-toolbar"></div><div class="model3d-badge"></div><div class="model3d-hint">کشیدن یا کلیدهای جهت‌دار: چرخش &bull; چرخ ماوس: بزرگ‌نمایی</div><div class="model3d-loading">در حال ساخت مدل سه‌بعدی…</div></div><p class="model3d-note">این مدل شماتیک مهندسی است و برای درک ساختار، تناسبات و اجزای اصلی دستگاه ساخته شده است؛ در سفارش نهایی، آرایش اجزا بر پایهٔ پیکربندی محصول تحویل می‌شود.</p></section>`;
  }
  function productComponents(p){
    if(!['cutting','welding','marking'].includes(p.cat)) return '';
    const info={cutting:['اجزای کلیدی دستگاه برش','سورس فایبر، هد برش، کنترلر حرکت، میز کار و چیلر باید بر اساس توان، ضخامت و ظرفیت تولید با هم هماهنگ باشند.','سورس فایبر','هد برش','کنترلر و میز کار'],welding:['اجزای کلیدی دستگاه جوش','سورس لیزر، هد جوش، سیستم خنک‌کاری و متعلقات گاز و سیم باید با جنس قطعه و روش جوشکاری سازگار انتخاب شوند.','سورس لیزر','هد جوش','خنک‌کاری و متعلقات'],marking:['اجزای کلیدی دستگاه حکاکی','سورس مارکینگ، هد اسکن، لنز، کنترلر و میز یا پایهٔ قطعه، کیفیت و سرعت نشانه‌گذاری را تعیین می‌کنند.','سورس مارکینگ','هد اسکن و لنز','کنترلر و میز قطعه']}[p.cat];
    return '<section class="section shell product-components"><div class="section-heading"><div><span class="eyebrow">KNOW YOUR MACHINE</span><h2>'+info[0]+'</h2><p>'+info[1]+'</p></div><a class="button secondary" href="atlas.html">اطلس فنی اجزا</a></div><div class="component-grid">'+info.slice(2).map((x,i)=>'<article class="component-card"><span class="component-number">0'+(i+1)+'</span><h3>'+x+'</h3><p>تطبیق این بخش با مدل، توان و کاربرد دستگاه پیش از انتخاب اهمیت دارد.</p></article>').join('')+'</div></section>';
  }
  function product(){const p=D.products.find(p=>p.code===params.get('code'));if(!p)return notFound('محصول مورد نظر پیدا نشد.','products.html','مشاهده محصولات');updatePageMeta(p.name+' | سهند لیزر',(p.name+'؛ '+p.summary).slice(0,160),versionedImageUrl(p.image));
    const def=definitions[p.cat],power=p.name.match(/(\d+)\s*وات/),model=p.name.match(/(?:SH\d+[A-Z]?|CWFL-\d+|HL-\d+|RFL-[\w/-]+|FSCUT\w+|BM\w+|BT\w+|ITV\d+|QG-[\w-]+)/i);
    const specs=[['کد محصول',p.code],['نوع دستگاه',label(p.cat)],...(model?[['مدل',model[0]]]:[]),...(power?[['توان لیزر',power[1]+' W']]:[]),...p.specs.filter(([k])=>!/توان نام/.test(k))];
    return breadcrumb(label(p.cat),'products.html?cat='+p.cat)+`<section class="shell product-detail"><div class="detail-media"><div class="detail-image">${image(p,'',true)}<button class="image-zoom" data-zoom="${E(p.image)}" data-alt="${E(p.name)}">مشاهده تصویر کامل</button></div><div class="image-label"><span dir="ltr">${E(p.code)}</span><span>SAHAND LASER</span></div></div><div class="detail-copy"><a class="eyebrow" href="products.html?cat=${p.cat}">${label(p.cat)}</a><h1>${E(p.name)}</h1><p class="detail-lead">${E(p.summary)}</p><dl class="spec-list">${specs.map(([k,v])=>`<div><dt>${E(k)}</dt><dd dir="${/(ابعاد|طول|عرض|ارتفاع)/.test(k)?'ltr':'auto'}">${E(v)}</dd></div>`).join('')}</dl><div class="button-row"><button class="button primary" data-quote="${E(p.code)}">استعلام این محصول</button><label class="button secondary compare-control"><input type="checkbox" data-compare="${E(p.code)}">مقایسه</label></div></div></section><section class="section shell product-information"><div class="tab-buttons" role="tablist" aria-label="اطلاعات محصول"><button role="tab" id="description-tab" aria-selected="true" aria-controls="description-panel" data-tab="description">توضیحات محصول</button><button role="tab" id="selection-tab" aria-selected="false" aria-controls="selection-panel" data-tab="selection" tabindex="-1">کاربرد و انتخاب</button><button role="tab" id="support-tab" aria-selected="false" aria-controls="support-panel" data-tab="support" tabindex="-1">خدمات مرتبط</button></div><div role="tabpanel" id="description-panel" aria-labelledby="description-tab"><h2>${def[0]}</h2><p>${E(p.summary)}</p><p>${E(p.detailDescription||def[1])}</p>${productKnowledge(p)}<p>برای ${label(p.cat)}، هماهنگی دستگاه با جنس و اندازهٔ قطعه، نحوهٔ استقرار در کارگاه و برنامهٔ تولید اهمیت دارد. در کنار انتخاب دستگاه، دسترسی به آموزش، نگهداری و قطعات مصرفی را هم در برنامهٔ بهره‌برداری در نظر بگیرید.</p></div><div role="tabpanel" id="selection-panel" aria-labelledby="selection-tab" hidden><h2>انتخاب متناسب با خط تولید</h2><p>${E(p.selectionCriteria||def[1])}</p><a class="button secondary" href="chooser.html?use=${p.cat}">راهنمای انتخاب</a></div><div role="tabpanel" id="support-panel" aria-labelledby="support-tab" hidden><h2>خدمات مرتبط</h2>${serviceCards(3)}</div></section>${p.drawings.length?`<section class="section shell drawings-section"><span class="eyebrow">TECHNICAL VIEWS</span><h2>نقشه و نمای ابعادی</h2><div class="drawing-grid">${p.drawings.map(u=>`<button data-zoom="${E(u)}" data-alt="نقشه ${E(p.name)}"><img src="${E(u)}" alt="نقشه و نمای ابعادی ${E(p.name)}" loading="lazy"></button>`).join('')}</div></section>`:''}${machine3d(p)}${productComponents(p)}<section class="section shell">${heading('RELATED EQUIPMENT','در همین خانواده','','products.html?cat='+p.cat)}<div class="product-grid">${D.products.filter(x=>x.cat===p.cat&&x.code!==p.code).slice(0,4).map(x=>card(x)).join('')}</div></section>`;
  }
  function serviceDetail(){const aliases={'source-head-repair':'source-repair','machine-repair':'repair','spare-parts':'parts','laser-cutting':'cutting','marking-engraving':'marking'};if(aliases[params.get('id')])params.set('id',aliases[params.get('id')]);const s=services.find(s=>s.id===params.get('id'));if(!s)return notFound('خدمت مورد نظر پیدا نشد.','services.html','مشاهده خدمات');document.title=s.name+' | سهند لیزر';return inheritedServiceDetail()+`<section class="section shell"><div class="process-grid">${[['ثبت نیاز','اطلاعات دستگاه یا فایل قطعه را همراه درخواست ارسال کنید.'],['بررسی فنی','شرایط دستگاه، ملزومات کار و دامنهٔ خدمت بررسی می‌شود.'],['برنامه‌ریزی اجرا','زمان، محل و مراحل انجام خدمت با شما هماهنگ می‌شود.'],['تحویل و پیگیری','نتیجهٔ کار و راهنمای بهره‌برداری مرور می‌شود.']].map(([t,d])=>`<article><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></section>`;}
  function logoGrid11(items){const localLogos={'raytools ok':'../preview-19/assets/repaired/brand-partners/raytools.png','wavelength-opto-electronic':'../preview-19/assets/repaired/brand-partners/wavelength-opto-electronic.png','raycus':'../preview-19/assets/repaired/brand-partners/raycus.png','1280px-IPG_Photonics_logo.svg':'../preview-19/assets/repaired/brand-partners/ipg-photonics.png'};return `<div class="logo-grid">${items.map(p=>{const src=localLogos[p.name]||p.url;return `<figure>${src?`<img src="${E(src)}" alt="${E(p.name)}" loading="lazy">`:`<span class="brand-word">${E(p.name)}</span>`}<figcaption>${E(p.name.replace(/1280px-|_preview_rev_1|\.svg|LOGO/gi,''))}</figcaption></figure>`}).join('')}</div>`;}
  function brands11(){return breadcrumb('برندها و مشتریان')+pageIntro('WORKING TOGETHER','فناوری در کنار اعتماد.','تجهیزات و همکاری‌هایی در مسیر تولید صنعتی.')+`<section class="section shell"><h2>برندهای قابل عرضه</h2>${logoGrid11(D.brands)}</section><section class="section shell"><h2>برندهایی که به ما اعتماد کرده‌اند</h2>${logoGrid11(D.clients)}</section>`;}
  function gallery11(){return breadcrumb('نمونه‌کارها')+pageIntro('FROM IDEA TO PART','نتیجه را روی قطعه ببینید.','نمونه‌هایی از حکاکی و نشان‌گذاری لیزری سهند لیزر.')+`<section class="section shell"><div class="project-grid">${D.projects.map(p=>`<article><button data-zoom="${E(p.image)}" data-alt="${E(p.title)}"><img src="${E(p.image)}" alt="${E(p.title)}" loading="lazy"></button><h2>${E(p.title)}</h2></article>`).join('')}</div><div class="button-row"><button class="button primary" data-quote="marking">درخواست بررسی نمونه‌کار</button><a class="button secondary" href="films.html">فیلم فرایندها</a></div></section>`;}
  function media11(){const videoNames={'machines':'دستگاه‌های برش لیزر','cutting':'فرایند برش فایبر','product line':'خط محصولات','Tube Pipe Laser Cutting Machine':'برش لوله و پروفیل','BLT310_Shanghai Friendess Electronic Technology':'هد برش BLT310'};return breadcrumb('فیلم‌ها')+pageIntro('LASER IN MOTION','فرایند را در حرکت ببینید.','آشنایی تصویری با دستگاه‌ها و فناوری لیزر صنعتی.')+`<section class="section shell film-grid">${D.videos.map(f=>`<article class="film-library-item"><video controls playsinline preload="none" aria-label="${E(videoNames[f.title]||f.title)}"><source src="${E(f.url)}" type="video/mp4"></video><h2>${E(videoNames[f.title]||f.title)}</h2><a class="text-link" target="_blank" rel="noopener" href="${E(f.url)}">مشاهده فیلم</a></article>`).join('')}</section>`;}
  function setup11(){document.querySelector('#theme-switch').addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('sahand11-theme',t)}catch{}});
    document.querySelectorAll('.nav-links>a').forEach(a=>{if(new URL(a.href).pathname===location.pathname)a.setAttribute('aria-current','page')});
    // Public metadata is generated with exact product identity, without invented prices.
    if(route==='product'){const p=D.products.find(p=>p.code===params.get('code'));if(p){const imageMeta=document.querySelector('meta[property="og:image"]');if(imageMeta)imageMeta.setAttribute('content',new URL(versionedImageUrl(p.image),document.baseURI).href);const script=document.createElement('script');script.type='application/ld+json';script.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Product',name:p.name,sku:p.code,image:new URL(versionedImageUrl(p.image),document.baseURI).href,description:p.summary,brand:{'@type':'Brand',name:'Sahand Laser'}});document.head.append(script)}}
    if(route==='about'){const s=document.createElement('section');s.className='section shell';s.innerHTML='<h2>برندهای قابل عرضه</h2>'+logoGrid11(D.brands)+'<a class="button secondary" href="brands.html">مشتریان و برندهای همکار</a>';document.querySelector('main').append(s)}
  }

  function home(){return home12();

    let hero='';
    if(C.number===3) hero=`<section class="hero hero-forge shell"><div class="hero-copy"><span class="eyebrow">${C.signature}</span><h1>قدرت لیزر.<br>دقتِ <em>مهندسی.</em></h1><p>برای قطعه‌ای که در ذهن دارید، دستگاه و فرایند مناسب را پیدا کنید. برش، جوش، حکاکی و تمیزکاری؛ کنار یک تیم فنی.</p><div class="button-row"><a class="button primary" href="products.html">کاوش در تجهیزات</a><a class="button secondary" href="services.html">خدمات مهندسی</a></div><div class="hero-footnote"><span>تجهیزات صنعتی</span><i></i><span>انتخاب مبتنی بر کاربرد</span></div></div><div class="hero-machine"><div class="drawing-cross cross-a"></div><div class="drawing-cross cross-b"></div><span class="machine-label">FIBER LASER / CUTTING SYSTEM</span>${image(cutProduct,'hero-image',true)}<div class="machine-caption"><span>تک‌میز حرفه‌ای ۳۰۱۵</span><a href="${href(cutProduct.code)}">بررسی دستگاه</a></div></div></section><div class="word-strip"><span>برش</span><span>جوش</span><span>حکاکی</span><span>تمیزکاری</span><span>پشتیبانی</span></div>`;
    if(C.number===4) hero=`<section class="hero hero-studio shell"><div class="hero-copy"><span class="eyebrow">${C.signature}</span><h1>فناوری دقیق،<br><em>انتخاب روشن.</em></h1><p>یک کاتالوگ برای تمام مسیر تولید. دستگاه، قطعه و خدمات را با توجه به نیاز واقعی کارگاه خود بشناسید.</p><a class="button primary" href="products.html">کشف مجموعهٔ محصولات</a></div><div class="studio-stage"><span class="vertical-caption">DESIGNED FOR YOUR WORKSHOP</span>${image(cutProduct,'hero-image',true)}<div class="stage-note"><span>${icon('cut')}</span><div><b>برش فایبر</b><small>از نقشه تا قطعهٔ نهایی</small></div></div></div><div class="studio-categories">${cats.slice(0,4).map(c=>`<a href="products.html?cat=${c[0]}">${icon(c[3])}<b>${c[1]}</b><span>${num(counts[c[0]])} مدل</span></a>`).join('')}</div></section>`;
    if(C.number===5) hero=`<section class="hero hero-lab shell"><div class="lab-copy"><span class="eyebrow">${C.signature}</span><h1>انتخاب تجهیزات،<br><em>به روش مهندسی.</em></h1><p>از فناوری شروع کنید. خانواده‌ها را مقایسه کنید و مدل‌های مناسب کاربردتان را در یک میزکار ببینید.</p><form class="hero-search" action="products.html"><label class="sr-only" for="home-search">جست‌وجوی مدل</label>${icon('search')}<input id="home-search" name="q" placeholder="مدل، کد یا نام محصول…"><button class="button primary">جست‌وجو</button></form><div class="quick-links"><a href="products.html?cat=cutting">برش فایبر</a><a href="products.html?cat=source">سورس لیزر</a><a href="products.html?cat=parts">چیلر و قطعات</a></div></div><div class="lab-panel"><div class="panel-title"><span>میزکار انتخاب محصول</span>${icon('layers')}</div><div class="lab-grid">${cats.slice(0,6).map(c=>`<a href="products.html?cat=${c[0]}">${icon(c[3])}<b>${c[1]}</b><small>${num(counts[c[0]])} محصول</small></a>`).join('')}</div><div class="panel-bottom">جست‌وجو · فیلتر خانواده · مقایسهٔ مدل‌ها</div></div></section>`;
    if(C.number===6) hero=`<section class="hero hero-origin shell"><div class="origin-intro"><span class="eyebrow">${C.signature}</span><h1>تولید بهتر،<br>از <em>انتخاب بهتر.</em></h1><p>شناخت کاربرد، نقطهٔ آغاز انتخاب دستگاه است. همراه شما هستیم تا فناوری مناسب را برای کارتان پیدا کنید.</p><div class="button-row"><a class="button primary" href="products.html">انتخاب تجهیزات</a><button class="button secondary" data-quote="">گفت‌وگو با کارشناس</button></div></div><div class="origin-stage">${image(featured[1],'hero-image',true)}<div class="origin-card"><span class="eyebrow">WELDING SYSTEMS</span><h2>فناوری در خدمت کار.</h2><a href="products.html?cat=welding">آشنایی با جوش لیزر</a></div></div></section><section class="origin-principles shell"><p>بر پایهٔ کاربرد</p><p>با نگاه به فرایند تولید</p><p>همراه با خدمات فنی</p></section>`;
    if(C.number===7) hero=`<section class="hero hero-signal shell"><div class="signal-top"><span class="eyebrow">${C.signature}</span><a href="products.html" class="text-link">کاتالوگ تجهیزات</a></div><div class="signal-headline"><h1>ایده را<br><em>به تولید برسان.</em></h1><div><p>برش، اتصال، نشان‌گذاری و آماده‌سازی سطح. فناوری‌های لیزر را برای مرحلهٔ بعدی کسب‌وکارتان کشف کنید.</p><button class="button primary" data-quote="">پیدا کردن راهکار</button></div></div><div class="signal-feature">${image(cutProduct,'hero-image',true)}<div class="signal-caption"><span class="eyebrow">CUTTING COLLECTION</span><h2>دقت در هر مسیر.</h2><a class="button secondary" href="products.html?cat=cutting">مجموعهٔ برش لیزر</a></div></div></section>`;
    const catalogSection=`<section class="section shell">${heading('EXPLORE THE COLLECTION','برای کدام بخش از تولید؟','از میان خانواده‌های تجهیزات، مسیر مورد نیازتان را انتخاب کنید.','products.html')}${categories()}</section>`;
    const productsSection=`<section class="section featured-section"><div class="shell">${heading('PRODUCT SPOTLIGHT','از نزدیک ببینید.','چند انتخاب از خانواده‌های مختلف محصولات سهند لیزر.','products.html')}<div class="product-grid">${featured.map(p=>card(p)).join('')}</div></div></section>`;
    const processSection=`<section class="section shell process-section"><div class="process-intro"><span class="eyebrow">FROM NEED TO SOLUTION</span><h2>یک مسیر مشخص،<br>تا راهکار مناسب.</h2><p>پیش از انتخاب دستگاه، باید قطعه و شرایط تولید را شناخت.</p><button class="button secondary" data-quote="">شروع گفت‌وگوی فنی</button></div><div class="process-list"><article><span>${icon('search')}</span><div><h3>شناخت نیاز</h3><p>کاربرد، جنس، ضخامت و حجم کار را مشخص می‌کنیم.</p></div></article><article><span>${icon('layers')}</span><div><h3>بررسی تجهیزات</h3><p>خانواده، مدل و گزینه‌های سازگار با پروژه را مرور می‌کنیم.</p></div></article><article><span>${icon('check')}</span><div><h3>هماهنگی اجرا</h3><p>درخواست فنی، استعلام و ملزومات نصب را پیگیری می‌کنیم.</p></div></article></div></section>`;
    return hero+(C.number===6?productsSection+catalogSection:catalogSection+productsSection)+processSection+`<section class="section service-section"><div class="shell">${heading('ENGINEERING & SUPPORT','فراتر از یک دستگاه.','خدمات برای انتخاب، کاربری و نگهداری تجهیزات.','services.html')}${serviceCards(3)}</div></section><section class="section shell">${heading('LASER JOURNAL','قبل از انتخاب، بیشتر بدانید.','','articles.html')}${articleCards(3)}</section>`;
  }
  function breadcrumb(name){return `<div class="shell breadcrumb"><a href="index.html">خانه</a><span>/</span><span>${E(name)}</span></div>`;}
  function pageIntro(en,title,text){return `<section class="page-intro shell"><span class="eyebrow">${en}</span><h1>${title}</h1><p>${text}</p></section>`;}
  function catalog(){return breadcrumb('محصولات')+pageIntro('PRODUCT CATALOG','تجهیزات را با کاربردتان تطبیق دهید.','جست‌وجوی مدل، انتخاب خانواده و مقایسهٔ محصولات؛ همه در یک کاتالوگ.')+`<div class="shell catalog-layout"><aside class="filter-panel"><h2>خانوادهٔ محصولات</h2><div class="category-filters"><button data-cat="all" class="filter-button">همهٔ محصولات <span>${num(D.products.length)}</span></button>${cats.map(c=>`<button data-cat="${c[0]}" class="filter-button">${icon(c[3])}${c[1]}<span>${num(counts[c[0]])}</span></button>`).join('')}</div><div class="filter-help"><b>نیاز به راهنمایی دارید؟</b><p>کاربرد خود را بگویید تا خانوادهٔ مناسب را پیدا کنیم.</p><button class="button secondary" data-quote="">مشاورهٔ انتخاب</button></div></aside><section class="catalog-results" aria-label="فهرست محصولات"><div class="catalog-toolbar"><label class="search-field">${icon('search')}<span class="sr-only">جست‌وجوی محصولات</span><input id="product-search" type="search" placeholder="نام، کد یا مدل محصول…" value="${E(params.get('q')||'')}"></label><label class="sort-field"><span class="sr-only">ترتیب محصولات</span><select id="sort"><option value="default">ترتیب کاتالوگ</option><option value="name">نام محصول</option><option value="code">کد محصول</option></select></label><button class="icon-button" id="view-toggle" aria-label="نمایش فهرستی محصولات" aria-pressed="false">${icon('menu')}</button></div><div id="subtypes" class="subtype-filters" hidden></div><div class="result-heading"><span id="result-count" role="status" aria-live="polite"></span><span id="active-category"></span></div><div id="product-results" class="product-grid"></div></section></div>`;}
  const catalogSpec = p => {
    if(p.cat==='welding') return {family:'جوش فایبر دستی', models:'DZ-1000H / DZ-1500H / DZ-2000H / DZ-3000H', power:'۱۰۰۰ تا ۳۰۰۰ وات', notes:['محدودهٔ جوش گسترده','نیاز کم به پرداخت ثانویه','ساختار جمع‌وجور و قابل جابه‌جایی','خنک‌کاری آبی داخلی در مدل‌های درج‌شده','گاز محافظ N₂ / آرگون','مدولاسیون پالسی و پیوسته']};
    if(p.cat==='cutting'){
      const n=norm(p.name);
      if(n.includes('لوله')||n.includes('pipe')) return {family:'برش لوله و مقاطع', models:'DZ-6022QG / DZ-6036QG / DZ-6036QHG', power:'۱ تا ۶ کیلووات', working:'طول کاری ۶۰۰۰ میلی‌متر', notes:['پشتیبانی از لوله‌های گرد، مربع و مستطیل','اصلاح خودکار تغییر شکل لوله','چاک‌های با کیفیت برای پردازش لوله','امکان بارگذاری نیمه‌خودکار یا خودکار','تغذیه و تخلیهٔ خودکار در سری سنگین']};
      if(n.includes('کابین')||n.includes('enclosed')) return {family:'برش کابین‌دار و میز تعویض‌شونده', models:'DZ-3015FB / DZ-4020FB / DZ-6020FB', power:'۱ تا ۸ کیلووات', working:'ابعاد کاری ۳۰۰۰×۱۵۰۰ تا ۶۰۰۰×۲۰۰۰ میلی‌متر', notes:['محافظت کاملاً محصور و ایمنی بالاتر','میز تعویض‌شونده برای کاهش زمان بارگذاری','جمع‌آوری خودکار گردوغبار','بدنه و تخت جوش‌کاری‌شدهٔ پایدار']};
      if(n.includes('فرمت')||n.includes('6025')||n.includes('8025')||n.includes('12025')) return {family:'برش فرمت بزرگ و پرتوان', models:'DZ-6025FB / DZ-8025FB / DZ-12025FB / DZ-13030F', power:'۸ تا ۳۰ کیلووات', working:'ابعاد کاری ۶۰۰۰×۲۵۰۰ تا ۱۳۰۰۰×۳۰۰۰ میلی‌متر', notes:['فرمت پردازش بسیار بزرگ','تخت بخش‌بندی‌شدهٔ گنتری','مناسب ورق‌های ضخیم','جمع‌آوری گردوغبار با فشار منفی و تقسیم‌بندی خودکار']};
      if(n.includes('ترکیبی')||n.includes('روتاری')||n.includes('دومیز')) return {family:'برش ترکیبی ورق و لوله', models:'DZ-3015FT / DZ-4015FT / DZ-4020FT / DZ-6015FT / DZ-6020FT / DZ-6025FT', power:'۱ تا ۶ کیلووات', working:'ابعاد کاری ۳۰۰۰×۱۵۰۰ تا ۶۰۰۰×۲۵۰۰ میلی‌متر', notes:['برش هم‌زمان ورق و لوله','تخت جوش‌کاری‌شدهٔ پایدار','چاک مناسب برای انواع لوله','عملکرد ساده و نگهداری کم‌هزینه']};
      return {family:'برش تک‌میز فایبر', models:'DZ-3015F / DZ-4015F / DZ-4020F / DZ-6015F / DZ-6020F / DZ-6025F', power:'۱ تا ۶ کیلووات', working:'ابعاد کاری ۳۰۰۰×۱۵۰۰ تا ۶۰۰۰×۲۵۰۰ میلی‌متر', notes:['تخت فلزی جوش‌کاری‌شده با پایداری و دقت بالا','پروفیل آلومینیومی با ساختار ضدفشردگی','عملکرد و نگهداری ساده','انتخاب کابین یکپارچه یا مستقل در برخی پیکربندی‌ها']};
    }
    return null;
  };

  function inheritedProduct(){
    const p=D.products.find(x=>x.code===params.get('code'));
    if(!p)return notFound('محصول مورد نظر پیدا نشد.','products.html','بازگشت به محصولات');
    updatePageMeta(p.name+' | سهند لیزر',(p.name+'؛ '+p.summary).slice(0,160),versionedImageUrl(p.image));
    const def=definitions[p.cat], power=p.name.match(/(\d[\d,]*)\s*وات/), models=p.name.match(/(?:SH|CWFL-|HL-|BM|BT|FSCUT|RFL-|ITV|QCW|QG-|3015|6020)[A-Z\d./-]*/gi);
    const summary=/تأیید|کانفیگ دقیق قبل|خانواده محصول توسط/.test(p.summary)?def[1]:p.summary;
    const catalog=catalogSpec(p);
    const specs=[['کد محصول',p.code],['خانواده',label(p.cat)],['نام محصول',p.name]];
    if(catalog){if(catalog.family)specs.push(['خانوادهٔ کاتالوگ',catalog.family]);if(catalog.models)specs.push(['مدل‌های کاتالوگ',catalog.models]);if(catalog.power)specs.push(['بازهٔ توان درج‌شده',catalog.power]);if(catalog.working)specs.push(['محدودهٔ کاری درج‌شده',catalog.working]);}
    if(power)specs.push(['توان درج‌شده در مدل',power[1]+' وات']);
    if(models)specs.push(['مدل درج‌شده', [...new Set(models)].join(' / ')]);
    return breadcrumb(p.name)+`<section class="shell product-detail"><div class="detail-visual"><button class="zoom-image" data-zoom="${E(p.image)}" data-alt="${E(p.name)}" aria-label="نمایش تصویر کامل ${E(p.name)}">${image(p,'detail-image',true)}<span>مشاهدهٔ تصویر در اندازهٔ کامل</span></button><div class="detail-image-caption"><span>${label(p.cat)}</span><span dir="ltr">${E(p.code)}</span></div></div><div class="detail-copy"><a class="eyebrow" href="products.html?cat=${p.cat}">${label(p.cat)}</a><h1>${E(p.name)}</h1><p class="detail-lead">${E(summary)}</p><dl class="spec-list">${specs.map(s=>`<div><dt>${E(s[0])}</dt><dd dir="${/(ابعاد|طول|عرض|ارتفاع)/.test(s[0])?'ltr':'auto'}">${E(s[1])}</dd></div>`).join('')}</dl><div class="button-row"><button class="button primary" data-quote="${E(p.code)}">استعلام این محصول</button><label class="button secondary compare-control"><input type="checkbox" data-compare="${E(p.code)}" ${selected.includes(p.code)?'checked':''}> افزودن به مقایسه</label></div><p class="small-note">برای بررسی مشخصات و پیکربندی این مدل، نیاز و شرایط کارتان را همراه درخواست ارسال کنید.</p></div></section><section class="section shell product-information"><div class="tab-buttons" role="tablist" aria-label="اطلاعات محصول"><button role="tab" id="description-tab" aria-selected="true" aria-controls="description-panel" data-tab="description">معرفی و کاربرد</button><button role="tab" id="selection-tab" aria-selected="false" aria-controls="selection-panel" data-tab="selection" tabindex="-1">راهنمای انتخاب</button><button role="tab" id="support-tab" aria-selected="false" aria-controls="support-panel" data-tab="support" tabindex="-1">خدمات مرتبط</button></div><div role="tabpanel" id="description-panel" aria-labelledby="description-tab"><h2>${def[0]}</h2><p>${E(summary)}</p><p>${def[1]}</p>${catalog?`<div class="catalog-spec-card"><h3>اطلاعات استخراج‌شده از کاتالوگ</h3><p class="small-note">این اطلاعات برای معرفی خانوادهٔ محصول است و انتخاب نهایی باید با بررسی فنی انجام شود.</p><ul>${catalog.notes.map(n=>`<li>${E(n)}</li>`).join('')}</ul></div>`:''}</div><div role="tabpanel" id="selection-panel" aria-labelledby="selection-tab" hidden><h2>اطلاعات لازم برای انتخاب</h2><p>${def[1]}</p><a class="text-link" href="contact.html?product=${encodeURIComponent(p.code)}">ارسال نیاز برای بررسی فنی</a></div><div role="tabpanel" id="support-panel" aria-labelledby="support-tab" hidden><h2>خدمات این خانواده</h2>${serviceCards(3)}</div></section><section class="section shell">${heading('RELATED PRODUCTS','در همین خانواده','','products.html?cat='+p.cat)}<div class="product-grid">${D.products.filter(x=>x.cat===p.cat&&x.code!==p.code).slice(0,4).map(x=>card(x)).join('')}</div></section>`;
  }
  function inheritedServiceDetail(){const s=services.find(x=>x.id===params.get('id'));if(!s)return notFound('خدمت مورد نظر پیدا نشد.','services.html','همهٔ خدمات');return breadcrumb(s.name)+`<section class="shell service-detail"><div class="service-hero"><span class="service-big-icon">${icon(cats.find(c=>c[0]===s.cat)?.[3])}</span><div><span class="eyebrow">${s.en}</span><h1>${s.name}</h1><p>${s.text}</p><button class="button primary" data-quote="${s.id}">درخواست این خدمت</button></div></div><div class="service-body"><article><h2>برای شروع، چه اطلاعاتی لازم است؟</h2><p>اطلاعات دقیق‌تر، بررسی درخواست و هماهنگی با کارشناس را ساده‌تر می‌کند.</p><ul class="check-list">${s.items.map(i=>`<li>${icon('check')}${i}</li>`).join('')}</ul><h2>چگونه درخواست ثبت کنید؟</h2><p>فرم درخواست را تکمیل و پیام آماده‌شده را برای واحد فروش یا پشتیبانی ارسال کنید. پس از بررسی اطلاعات، دربارهٔ دامنهٔ کار و هماهنگی بعدی گفت‌وگو می‌شود.</p></article><aside class="service-aside"><h2>تجهیزات مرتبط</h2><p>${label(s.cat)}</p><a class="button secondary" href="products.html?cat=${s.cat}">دیدن محصولات</a><a href="contact.html" class="text-link">اطلاعات تماس</a></aside></div></section><section class="section shell">${heading('MORE SERVICES','خدمات دیگر سهند','','services.html')}${serviceCards(3)}</section>`;}
  function articleDetail(){const external=externalKnowledge.find(x=>x.id===params.get('id'));if(external){document.title=external.title+' | دانش لیزر سهند';return breadcrumb('دانش لیزر')+'<article class="article-detail shell"><div class="article-intro"><span class="eyebrow">'+E(external.kicker)+'</span><h1>'+E(external.title)+'</h1><p>'+E(external.lead)+'</p></div><div class="reading-layout"><aside><h2>در ادامه</h2><a href="products.html">مشاهدهٔ تجهیزات</a><a href="applications.html">کاربردهای لیزر</a><button class="button primary" data-quote="">درخواست مشاوره</button></aside><div class="reading-content">'+external.body.map(p=>'<p>'+E(p)+'</p>').join('')+'<div class="reading-end"><h2>موضوع پروژهٔ شما چیست؟</h2><p>برای انتخاب فرایند یا دستگاه، اطلاعات قطعه و نیاز تولیدتان را آماده کنید.</p><a class="button secondary" href="contact.html">تماس با ما</a></div></div></div></article>';}const a=D.articles.find(x=>x.id===params.get('id'));if(!a)return notFound('مقاله پیدا نشد.','articles.html','بازگشت به مقاله‌ها');document.title=a.title+' | دانش لیزر سهند';return breadcrumb('دانش لیزر')+`<article class="article-detail shell"><div class="article-intro"><span class="eyebrow">SAHAND / LASER JOURNAL</span><h1>${E(a.title)}</h1><p>مطلبی از مجموعهٔ دانش و تجربهٔ سهند لیزر</p></div><div class="reading-layout"><aside><h2>در ادامه</h2><a href="products.html">مشاهدهٔ تجهیزات</a><a href="services.html">خدمات مرتبط</a><button class="button primary" data-quote="">درخواست مشاوره</button></aside><div class="reading-content">${a.paragraphs.map(p=>`<p>${E(p)}</p>`).join('')}<div class="reading-end"><h2>موضوع پروژهٔ شما چیست؟</h2><p>برای انتخاب دستگاه یا بررسی فرایند، با کارشناسان سهند گفت‌وگو کنید.</p><a class="button secondary" href="contact.html">تماس با ما</a></div></div></div></article>`;}
  function inheritedBrandIcon(name){if(name==='whatsapp')return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2.25a9.7 9.7 0 0 0-8.42 14.52L2.3 21.7l5.1-1.25A9.7 9.7 0 1 0 12 2.25Zm0 17.7a8 8 0 0 1-4.08-1.12l-.29-.17-3.03.74.77-2.95-.19-.3A8 8 0 1 1 12 19.95Zm4.39-5.97c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-1.4-.7-2.32-1.25-3.25-2.83-.24-.41.24-.38.69-1.28.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.68 2.57 4.07 3.6.57.25 1.02.4 1.37.51.58.18 1.1.15 1.51.09.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>';if(name==='eitaa')return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2.25a9.75 9.75 0 1 0 0 19.5 9.75 9.75 0 0 0 0-19.5Zm5.7 6.05-2.8 7.72c-.21.55-.62.69-1.25.39l-1.76-1.3-.85.82c-.1.1-.19.19-.39.19l.14-1.8 3.28-2.97c.14-.13-.03-.2-.22-.08l-4.06 2.56-1.75-.55c-.56-.18-.57-.56.12-.83l6.84-2.64c.48-.17.9.12.7.49Z"/></svg>';return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2.25a9.75 9.75 0 1 0 0 19.5 9.75 9.75 0 0 0 0-19.5Zm5.19 6.16-2.06 7.48c-.15.53-.55.66-1.1.41l-3.02-2.23-1.46 1.4c-.16.16-.3.29-.62.29l.22-3.08 5.6-5.06c.24-.22-.05-.34-.37-.12l-6.93 4.37-2.98-.93c-.65-.2-.66-.65.14-.95l11.65-4.49c.54-.2 1.01.13.93.91Z"/></svg>';}
  function inheritedQuoteForm(code='',embedded=false){const p=D.products.find(p=>p.code===code),s=services.find(s=>s.id===code);return `<form class="inquiry-form" ${embedded?'id="contact-form"':''}><span class="eyebrow">TELL US ABOUT YOUR PROJECT</span><h2 ${!embedded?'id="quote-heading"':''}>درخواست مشاوره و استعلام</h2><p>${p?E(p.name):s?s.name:'مشخصات و نیاز خود را برای کارشناس ارسال کنید.'}</p><input type="hidden" name="product" value="${E(p?p.code:s?s.name:code)}"><div class="form-grid"><label>نام و نام خانوادگی<input name="name" autocomplete="name" required maxlength="100"></label><label>شمارهٔ تماس<input name="phone" type="tel" autocomplete="tel" required inputmode="tel" dir="ltr" maxlength="25" minlength="7"></label><label>شهر<input name="city" autocomplete="address-level2" required maxlength="100"></label><label>نوع درخواست<select name="type"><option>خرید دستگاه</option><option>خرید قطعه</option><option ${s?'selected':''}>خدمات فنی</option><option>مشاوره</option></select></label><label class="full">آدرس<input name="address" autocomplete="street-address" required maxlength="300"></label><label class="full">شرح نیاز<textarea name="message" rows="3" maxlength="2000" placeholder="جنس، ابعاد، ضخامت، تیراژ یا شرح خطا…"></textarea></label></div><p class="form-hint">ارسال در پیام‌رسان انجام می‌شود. برای ایتا و بله، متن آماده را کپی و در گفت‌وگو جای‌گذاری کنید.</p><div class="channel-buttons"><button type="submit" class="button whatsapp" name="channel" value="wa">${brandIcon('whatsapp')}<span>ارسال با واتساپ</span></button><button type="submit" class="button secondary" name="channel" value="eitaa">${brandIcon('eitaa')}<span>آماده‌سازی برای ایتا</span></button><button type="submit" class="button secondary" name="channel" value="bale">${brandIcon('bale')}<span>آماده‌سازی برای بله</span></button></div><div class="message-output" hidden><label>متن آمادهٔ ارسال<textarea rows="7" readonly></textarea></label><div class="button-row"><button type="button" class="button secondary copy-message">کپی متن</button><a class="button primary channel-link" target="_blank" rel="noopener">باز کردن پیام‌رسان</a></div><p role="status"></p></div></form>`;}
  function contact(){return breadcrumb('تماس')+pageIntro('CONTACT SAHAND','دربارهٔ پروژه‌تان بگویید.','برای مشاوره، استعلام محصول یا درخواست خدمات، با ما در ارتباط باشید.')+`<section class="shell contact-layout"><aside class="contact-details"><h2>راه‌های ارتباطی</h2><div><span class="eyebrow">دفتر</span><a class="contact-number" href="tel:+983131320012" dir="ltr">031 3132 0012</a></div><div><span class="eyebrow">فروش و مشاوره</span><a class="contact-number" href="tel:+989125855548" dir="ltr">0912 585 5548</a></div><div><span class="eyebrow">مسیر دسترسی</span><p>اصفهان، خیابان خیام، خیابان عطاءالملک، بلوک ۲۴، پلاک ۳۳</p><a class="button secondary" target="_blank" rel="noopener" href="https://maps.app.goo.gl/CjU1bXyjebqk1hFw8">نمایش موقعیت در نقشه</a></div><div class="map-art" aria-hidden="true">${icon('head')}<b>SAHAND LASER</b><span>ISFAHAN / IRAN</span></div></aside><div>${quoteForm(params.get('product')||'',true)}</div></section>`;}
  function about(){return breadcrumb('دربارهٔ سهند')+pageIntro('ABOUT SAHAND','لیزر را به زبانِ کاربرد می‌شناسیم.','سهند لیزر؛ تجهیزات و خدمات برای فرایندهای صنعتی.')+`<section class="shell about-layout"><div class="about-picture">${image(cutProduct,'',true)}</div><article><h2>از شناخت فرایند تا انتخاب تجهیزات</h2><p>سهند لیزر در حوزهٔ تجهیزات و خدمات لیزر صنعتی فعالیت می‌کند. خانواده‌های برش فایبر، جوش، حکاکی و مارکینگ، تمیزکاری و قطعات در کاتالوگ مجموعه قرار دارند.</p><p>برای انتخاب دستگاه باید جنس قطعه، حجم تولید، فضای کارگاه و مسیر توسعهٔ کار را کنار هم دید. به همین دلیل، گفت‌وگوی فنی بخشی از مسیر انتخاب است.</p><h2>خدمات در کنار تجهیزات</h2><p>نصب و راه‌اندازی، آموزش، سرویس و تعمیر و تأمین قطعات، از زمینه‌های خدمات مجموعه هستند. برای بررسی درخواست، اطلاعات مدل و نیاز پروژه را با کارشناسان در میان بگذارید.</p><a class="button primary" href="services.html">آشنایی با خدمات</a></article></section>`;}
  function downloadPage(){return breadcrumb('دانلود')+pageIntro('SOFTWARE & DRIVERS','ابزارهای کار با دستگاه.','نرم‌افزار و درایور را بر اساس کنترلر دستگاه انتخاب کنید. پیش از نصب، سازگاری نسخه و تنظیمات دستگاه را بررسی کنید.')+`<section class="shell downloads-section">${['CypCut','EZCad','EZCad Driver'].map(name=>`<article class="download-group"><h2>${E(name)}</h2><div class="download-list">${D.downloads.filter(d=>d.name===name).map(d=>`<a href="${E(d.url)}" target="_blank" rel="noopener"><span class="download-mark">${icon('layers')}</span><div><b>${E(d.name)}</b><span dir="ltr">${E(d.version)}</span></div><span dir="ltr">${E(d.size)}</span><span class="text-link">دریافت فایل</span></a>`).join('')}</div></article>`).join('')}</section>`;}
  function comparePage(){const codes=params.get('codes')?.split(',')||selected;const ps=codes.map(c=>D.products.find(p=>p.code===c)).filter(Boolean).slice(0,3);return breadcrumb('مقایسه')+pageIntro('PRODUCT COMPARISON','مدل‌ها را کنار هم ببینید.','مشخصات درج‌شده و خانوادهٔ محصولات برای بررسی اولیه نمایش داده می‌شوند.')+(ps.length?`<section class="shell compare-page"><div class="compare-grid" style="--compare-cols:${ps.length}">${ps.map(p=>`<article>${image(p)}<span class="eyebrow">${label(p.cat)}</span><h2>${E(p.name)}</h2><dl><div><dt>کد محصول</dt><dd dir="ltr">${E(p.code)}</dd></div><div><dt>خانواده</dt><dd>${label(p.cat)}</dd></div></dl><p>${definitions[p.cat][1]}</p><a class="button secondary" href="${href(p.code)}">جزئیات محصول</a><button class="button primary" data-quote="${E(p.code)}">استعلام</button></article>`).join('')}</div></section>`:`<div class="shell empty-state">برای مقایسه، در کاتالوگ تا سه محصول را انتخاب کنید.<a class="button primary" href="products.html">باز کردن کاتالوگ</a></div>`);}
  function notFound(message,url,text){return `<section class="shell empty-state"><h1>${message}</h1><a href="${url}" class="button primary">${text}</a></section>`;}
  const renderers={academy:()=>breadcrumb('آکادمی آموزش')+pageIntro('WORKSHOP ACADEMY','آکادمی آموزش کارگاهی لیزر','جزوهٔ ویرایش‌شدهٔ جلسه‌های آموزشی کارگاهی: شناخت اجزای دستگاه برش لیزری ورق فلزی، جوش دستی و حکاکی لیزری — با جدول‌های فنی، نکات ایمنی و پرسش‌های خودآزمایی.')+'<section class="shell" id="sel-academy-root"></section>',index:home,showroom:showroomPage8,atlas:atlasPage8,films:media11,media:media11,gallery:gallery11,brands:brands11,chooser:chooser9,applications:applications9,application:applicationDetail9,basket:basketPage9,products:catalog,product,services:()=>breadcrumb('خدمات')+pageIntro('ENGINEERING SERVICES','خدمات برای تمام مسیر کار.','از بررسی نیاز و نصب تا نگهداری و سفارش قطعه؛ هر درخواست از شناخت دستگاه شروع می‌شود.')+`<section class="section shell">${serviceCards()}</section>`,service:serviceDetail,articles:()=>breadcrumb('دانش لیزر')+pageIntro('LASER JOURNAL','دانش کاربردی، تصمیم آگاهانه.','مقاله‌ها و مطالب سهند لیزر دربارهٔ فناوری‌ها، کاربردها و خدمات.')+`<section class="section shell">${articleCards()}</section><section class="section shell">${externalKnowledgeSection()}</section>`,article:articleDetail,about,contact,downloads:downloadPage,compare:comparePage};
  renderers.index=()=>home12().replace('../preview-19/assets/hero-laser-welding-v1.png','../preview-19/assets/hero-laser-cutting-v2.webp?v=19-home-hero-20261214a').replace('جوشکاری لیزری در محیط صنعتی','برش لیزری در محیط صنعتی');
  document.body.className=`theme-${C.number} page-${route}`;
  document.querySelector('#site').innerHTML=header()+`<main id="main" tabindex="-1">${(renderers[route]||renderers.index)()}</main>`+footer();
  if(route==='product')document.querySelectorAll('.drawing-grid img').forEach(img=>{if(!/\.svg(?:[?#]|$)/i.test(img.getAttribute('src')||''))return;const object=document.createElement('object');object.className='drawing-art';object.type='image/svg+xml';object.data=versionedImageUrl(img.getAttribute('src'));object.setAttribute('role','img');object.setAttribute('aria-label',img.alt);img.replaceWith(object);});
  function syncTray(){const tray=document.querySelector('#compare-tray');tray.hidden=!selected.length;if(selected.length)tray.innerHTML=`<span>${num(selected.length)} محصول برای مقایسه</span><a class="button primary" href="compare.html?codes=${encodeURIComponent(selected.join(','))}">مقایسهٔ محصولات</a><button class="icon-button" data-clear-compare aria-label="پاک کردن فهرست مقایسه">${icon('close')}</button>`;document.querySelectorAll('[data-compare]').forEach(x=>x.checked=selected.includes(x.dataset.compare));try{sessionStorage.setItem(`sahand-${C.number}-compare`,JSON.stringify(selected));}catch{}}
  syncTray();
  setupBuying9();
  if(route==="atlas"||route==="showroom")setupExperience8();
  setup11();
  function toast(text){const el=document.querySelector('#toast');el.textContent=text;el.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.hidden=true,4500);}
  document.addEventListener('change',e=>{if(e.target.matches('[data-compare]')){const code=e.target.dataset.compare;if(e.target.checked){if(selected.length===3){e.target.checked=false;toast('حداکثر سه محصول را برای مقایسه انتخاب کنید.');return;}selected.push(code);}else selected=selected.filter(c=>c!==code);syncTray();}});
  let lastFocus=null;
  document.addEventListener('click',e=>{
    const quote=e.target.closest('[data-quote]');if(quote){lastFocus=quote;const d=document.querySelector('#quote-dialog');document.querySelector('#quote-content').innerHTML=quoteForm(quote.dataset.quote);d.showModal();return;}
    if(e.target.closest('.dialog-close')){e.target.closest('dialog').close();return;}
    const zoom=e.target.closest('[data-zoom]');if(zoom){lastFocus=zoom;const d=document.querySelector('#image-dialog'),img=d.querySelector('img');if(isSvgSrc(zoom.dataset.zoom)){img.hidden=true;let obj=d.querySelector('object');if(!obj){obj=document.createElement('object');obj.type='image/svg+xml';obj.setAttribute('role','img');d.append(obj);}obj.data=versionedImageUrl(zoom.dataset.zoom);obj.setAttribute('aria-label',zoom.dataset.alt);obj.hidden=false;}else{const obj=d.querySelector('object');if(obj)obj.hidden=true;img.hidden=false;img.src=versionedImageUrl(zoom.dataset.zoom);img.alt=zoom.dataset.alt;}d.showModal();return;}
    if(e.target.closest('[data-clear-compare]')){selected=[];syncTray();}
    const mobile=e.target.closest('.mobile-toggle');if(mobile){const on=mobile.getAttribute('aria-expanded')!=='true';mobile.setAttribute('aria-expanded',String(on));document.querySelector('#main-nav').classList.toggle('is-open',on);}
    const tab=e.target.closest('[data-tab]');if(tab){document.querySelectorAll('[data-tab]').forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;document.getElementById(t.dataset.tab+'-panel').hidden=!on;});}
    const copy=e.target.closest('.copy-message');if(copy){const o=copy.closest('.message-output');navigator.clipboard?.writeText(o.querySelector('textarea').value).then(()=>o.querySelector('[role=status]').textContent='متن کپی شد؛ در گفت‌وگوی پیام‌رسان جای‌گذاری کنید.').catch(()=>o.querySelector('[role=status]').textContent='متن را انتخاب و دستی کپی کنید.');}
  });
  document.querySelectorAll('dialog').forEach(d=>{d.addEventListener('close',()=>lastFocus?.focus());d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();}});});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('.mega')?.removeAttribute('open');const m=document.querySelector('.mobile-toggle');m.setAttribute('aria-expanded','false');document.querySelector('#main-nav').classList.remove('is-open');}if(e.target.matches('[data-tab]')&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const tabs=[...document.querySelectorAll('[data-tab]')];let n=tabs.indexOf(e.target);n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(n+(e.key==='ArrowLeft'?1:-1)+tabs.length)%tabs.length;tabs[n].click();tabs[n].focus();}});
  document.addEventListener('click',e=>{const mega=document.querySelector('.mega');if(mega&&!mega.contains(e.target))mega.open=false;});
  document.addEventListener('submit',e=>{if(!e.target.matches('.inquiry-form'))return;e.preventDefault();const f=e.target;if(!f.reportValidity())return;const d=new FormData(f),ch=e.submitter?.value||'wa';const message=`درخواست از سهند لیزر\n${d.get('product')?'محصول یا خدمت: '+d.get('product')+'\n':''}نام: ${d.get('name')}\nتلفن: ${d.get('phone')}\nشهر: ${d.get('city')}\nآدرس: ${d.get('address')}\nنوع درخواست: ${d.get('type')}\nشرح نیاز: ${d.get('message')||'—'}`;if(ch==='wa'){window.open('https://wa.me/989125855548?text='+encodeURIComponent(message),'_blank','noopener');return;}const o=f.querySelector('.message-output');o.hidden=false;o.querySelector('textarea').value=message;o.querySelector('a').href=ch==='eitaa'?'https://eitaa.com/sahandlaser_sale':'https://ble.ir/sahandlaser_sale';o.querySelector('[role=status]').textContent='متن را کپی کنید و سپس پیام‌رسان را باز کنید.';o.scrollIntoView({block:'nearest',behavior:'smooth'});});
  document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&e.target.dataset.fallback&&!e.target.dataset.usedFallback){e.target.dataset.usedFallback='1';e.target.src=e.target.dataset.fallback;return;}if(e.target.tagName==='IMG'&&e.target.closest('.image-frame')){const f=e.target.closest('.image-frame');f.classList.add('image-unavailable');f.innerHTML=`<span>${icon('layers')}<span>برای دریافت تصویر این مدل، با ما تماس بگیرید.</span></span>`;}},true);
  if(route==='products'){
    let cat=counts[params.get('cat')]?params.get('cat'):'all',sub='all',listView=false;
    const search=document.getElementById('product-search'),sort=document.getElementById('sort');
    const types=[['all','همهٔ مدل‌ها'],['single','تک‌میز'],['double','دومیز'],['rotary','روتاری'],['cabin','کابین‌دار'],['tube','لوله‌بر']];
    const isType=(p,type)=>{const n=norm(p.name);return type==='all'||(type==='single'&&/تک ?میز/.test(n))||(type==='double'&&/دو ?میز/.test(n))||(type==='rotary'&&/روتاری/.test(n))||(type==='cabin'&&/کابین/.test(n))||(type==='tube'&&/لوله/.test(n));};
    const family=(p)=>{
      const n=norm(p.name+' '+(p.subcategory||''));
      if(p.cat==='cutting'){if(/کابین/.test(n))return 'کابین‌دار';if(/روتاری/.test(n))return 'دومیز و روتاری';if(/دو ?میز/.test(n))return 'دومیز';return 'تک‌میز';}
      if(p.cat==='marking'){if(/uv|یو ?وی/.test(n))return 'حکاکی UV';if(/پرتابل|portable/.test(n))return 'فایبر پرتابل';if(/رومیزی|desktop|میزدار/.test(n))return 'فایبر رومیزی';if(/mopa|موپا/.test(n))return 'فایبر MOPA';return 'حکاکی و مارکینگ';}
      if(p.cat==='welding')return /دستی|handheld|پرتابل/.test(n)?'جوش لیزر دستی و پرتابل':'دستگاه‌های جوش لیزر';
      return label(p.cat);
    };
    const groupTitle=(key)=>key;
    const CAT_EN={cutting:'fiber laser cutting machine',welding:'laser welding machine',marking:'laser marking engraving',cleaning:'laser cleaning machine',source:'laser source raycus max',head:'laser head raytools controller optics',parts:'chiller compressor parts',consumables:'nozzle lens consumables'};
    function groupedMarkup(ps){
      const order=cat==='all'?['cutting','welding','marking','cleaning','source','head','parts','consumables']:[cat];
      const sections=[];
      order.forEach(c=>{
        const inCat=ps.filter(p=>p.cat===c); if(!inCat.length)return;
        const groups=new Map();
        inCat.forEach(p=>{const k=family(p);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(p);});
        groups.forEach((items,k)=>sections.push('<section class="product-row-section"><div class="product-row-heading"><h2>'+E(k)+'</h2><span>'+num(items.length)+' محصول</span></div><div class="product-row-grid">'+items.map(p=>card(p)).join('')+'</div></section>'));
      });
      return sections.join('')||'<div class="empty-state"><h2>محصولی با این عبارت پیدا نشد.</h2><p>نام یا کد کوتاه‌تری جست‌وجو کنید.</p><button class="button secondary" data-reset>پاک کردن فیلترها</button></div>';
    }
    function apply(){
      let ps=D.products.filter(p=>(cat==='all'||p.cat===cat)&&(cat!=='cutting'||isType(p,sub))&&(!search.value.trim()||norm(p.name+' '+p.code+' '+label(p.cat)+' '+(p.summary||'')+' '+(p.subcategory||'')+' '+(CAT_EN[p.cat]||'')).includes(norm(search.value.trim()))));
      if(sort.value==='name')ps.sort((a,b)=>a.name.localeCompare(b.name,'fa'));if(sort.value==='code')ps.sort((a,b)=>a.code.localeCompare(b.code));
      const results=document.getElementById('product-results');results.classList.toggle('list-view',listView);results.classList.add('grouped-product-results');results.innerHTML=groupedMarkup(ps);
      document.getElementById('result-count').textContent=num(ps.length)+' محصول';document.getElementById('active-category').textContent=cat==='all'?'تمام خانواده‌ها':label(cat);const categoryName=cat==='all'?'محصولات لیزر':label(cat);updatePageMeta(categoryName+' | سهند لیزر','مشاهده، بررسی و مقایسهٔ '+categoryName+' سهند لیزر و ثبت درخواست بررسی فنی.');
      document.querySelectorAll('[data-cat]').forEach(b=>{const on=b.dataset.cat===cat;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));});
      const subs=document.getElementById('subtypes');subs.hidden=cat!=='cutting';subs.innerHTML=types.map(t=>'<button class="'+(sub===t[0]?'is-active':'')+'" aria-pressed="'+(sub===t[0])+'" data-sub="'+t[0]+'">'+t[1]+'</button>').join('');
      const u=new URL(location.href);if(cat==='all')u.searchParams.delete('cat');else u.searchParams.set('cat',cat);if(search.value)u.searchParams.set('q',search.value);else u.searchParams.delete('q');history.replaceState(null,'',u);syncTray();
    }
    document.addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b){cat=b.dataset.cat;sub='all';apply();}const s=e.target.closest('[data-sub]');if(s){sub=s.dataset.sub;apply();}if(e.target.closest('[data-reset]')){cat='all';sub='all';search.value='';apply();}if(e.target.closest('#view-toggle')){listView=!listView;document.getElementById('view-toggle').setAttribute('aria-pressed',String(listView));apply();}});
    search.addEventListener('input',apply);sort.addEventListener('change',apply);apply();
  }
  const lazySvgRoot=document.getElementById('site');
  if(lazySvgRoot){
    const lazySvgObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const object=entry.target;object.data=object.dataset.src;delete object.dataset.src;lazySvgObserver.unobserve(object);}}),{rootMargin:'350px'}):null;
    const watchLazySvg=node=>{if(node.nodeType!==1)return;const objects=[];if(node.matches?.('object[data-src]'))objects.push(node);objects.push(...(node.querySelectorAll?.('object[data-src]')||[]));objects.forEach(object=>{if(lazySvgObserver)lazySvgObserver.observe(object);else{object.data=object.dataset.src;delete object.dataset.src;}});};
    watchLazySvg(lazySvgRoot);
    new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(watchLazySvg))).observe(lazySvgRoot,{childList:true,subtree:true});
  }
  })();
