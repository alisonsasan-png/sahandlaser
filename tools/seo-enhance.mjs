// Idempotently enhances the production (repo-root) pages with SEO tags:
// unique title/description, canonical, Open Graph, Twitter Card, favicon,
// preconnect hints and JSON-LD (Organization / WebSite / page schema).
// Run:  node tools/seo-enhance.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const BASE = 'https://alisonsasan-png.github.io/sahandlaser/';
const OG_IMAGE = BASE + 'assets/images/og/default-cover.png';
const MARK = '<!-- seo:prod -->';
const SKIP_DIRS = new Set([
  'tools', 'node_modules', '.git', 'company-connect-pilot',
  ...readdirSync(root).filter((d) => /^preview-\d+$/.test(d)),
]);

function pagesIn(dir, acc = []) {
  for (const e of readdirSync(dir)) {
    const fp = join(dir, e);
    const st = statSync(fp);
    if (st.isDirectory()) {
      if (!SKIP_DIRS.has(e)) pagesIn(fp, acc);
    } else if (e.endsWith('.html')) {
      acc.push(fp);
    }
  }
  return acc;
}

const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tag = (s, re) => (s.match(re) || [])[1];
const strip = (s) => String(s || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const json = (o) => JSON.stringify(o);

function deriveDesc(posix, h1, title, category) {
  h1 = h1 || title;
  const fixed = {
    'products.html': 'فهرست کامل دستگاه‌ها، قطعات و تجهیزات لیزر فایبر سهند لیزر شامل برش، جوش، حکاکی، تمیزکاری، سورس، هد، چیلر و مواد مصرفی.',
    'services.html': 'خدمات تخصصی سهند لیزر شامل نصب و راه‌اندازی، تعمیر، آموزش، تأمین قطعات یدکی و خدمات برش و حکاکی لیزری.',
    'about.html': 'درباره فناوران پرتو لیزر سهند؛ تجربه در طراحی، تولید و پشتیبانی دستگاه‌های لیزر فایبر صنعتی و خدمات پس از فروش.',
    'contact.html': 'راه‌های تماس، شماره تلفن و فرم استعلام سهند لیزر برای خرید دستگاه، قطعات و دریافت خدمات فنی لیزر فایبر.',
    'downloads.html': 'دانلود نرم‌افزار CypCut و EZCad، درایورهای نصب و فایل‌های آماده برای دستگاه‌های لیزر فایبر سهند لیزر.',
    'gallery.html': 'گالری پروژه‌ها و نمونه‌های اجراشده سهند لیزر؛ دستگاه‌های برش، جوش، حکاکی و تمیزکاری لیزری در محیط صنعتی.',
    'articles.html': 'مجموعه مقاله‌های تخصصی سهند لیزر درباره برش، جوش، حکاکی و تمیزکاری لیزری و راهنمای انتخاب دستگاه.',
  };
  if (fixed[posix]) return fixed[posix];
  if (posix.startsWith('products/')) return `${h1}${category ? ' — ' + category : ''}. مشاوره، استعلام قیمت و پشتیبانی فنی سهند لیزر.`;
  if (posix.startsWith('services/')) return `${h1} — خدمات تخصصی سهند لیزر: مشاوره، اجرا و پشتیبانی فنی لیزر فایبر صنعتی.`;
  if (posix.startsWith('articles/')) return `${h1} — مقاله تخصصی سهند لیزر درباره تجهیزات و خدمات لیزر فایبر صنعتی.`;
  return `${title} — سهند لیزر؛ تجهیزات، قطعات و خدمات لیزر فایبر صنعتی.`;
}

const ORG = {
  '@type': 'Organization',
  '@id': BASE + '#org',
  name: 'فناوران پرتو لیزر سهند',
  alternateName: 'Sahand Laser',
  url: BASE,
  logo: BASE + 'assets/favicon.svg',
  image: OG_IMAGE,
  telephone: '+98 31 3132 0012',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'خیابان خیام، خیابان عطاءالملک',
    addressLocality: 'اصفهان',
    addressCountry: 'IR',
  },
  sameAs: ['https://www.instagram.com/sahandlaser/'],
};
const WEBSITE = {
  '@type': 'WebSite',
  '@id': BASE + '#website',
  url: BASE,
  name: 'سهند لیزر',
  inLanguage: 'fa-IR',
  publisher: { '@id': BASE + '#org' },
};

function breadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem', position: i + 1, name: it.name, item: it.url,
    })),
  };
}

function graphFor(posix, ctx) {
  const { url, title, desc } = ctx;
  const nodes = [ORG, WEBSITE];
  const webPage = { '@type': 'WebPage', '@id': url + '#page', url, name: title, description: desc, inLanguage: 'fa-IR', isPartOf: { '@id': BASE + '#website' }, about: { '@id': BASE + '#org' } };

  if (posix === 'index.html') {
    nodes.push(webPage);
  } else if (posix === 'contact.html') {
    nodes.push({
      '@type': 'ContactPage', '@id': url + '#page', url, name: title, description: desc,
      inLanguage: 'fa-IR', isPartOf: { '@id': BASE + '#website' },
      mainEntity: { '@type': 'Organization', '@id': BASE + '#org', contactPoint: [{ '@type': 'ContactPoint', telephone: '+98 31 3132 0012', contactType: 'sales', areaServed: 'IR', availableLanguage: ['fa'] }] },
    });
    nodes.push(breadcrumb([{ name: 'خانه', url: BASE }, { name: 'تماس و استعلام', url }]));
  } else if (posix === 'about.html') {
    nodes.push({ '@type': 'AboutPage', '@id': url + '#page', url, name: title, description: desc, inLanguage: 'fa-IR', isPartOf: { '@id': BASE + '#website' } });
    nodes.push(breadcrumb([{ name: 'خانه', url: BASE }, { name: 'درباره ما', url }]));
  } else if (/^(products\.html|services\.html|articles\.html|gallery\.html|downloads\.html)$/.test(posix)) {
    nodes.push({ '@type': 'CollectionPage', '@id': url + '#page', url, name: title, description: desc, inLanguage: 'fa-IR', isPartOf: { '@id': BASE + '#website' } });
    nodes.push(breadcrumb([{ name: 'خانه', url: BASE }, { name: title, url }]));
  } else if (posix.startsWith('products/')) {
    const p = ctx.product;
    nodes.push({
      '@type': 'Product', '@id': url + '#product', name: title, sku: p.sku, category: p.category,
      description: desc, url, inLanguage: 'fa-IR', brand: { '@type': 'Brand', name: 'سهند لیزر' },
      manufacturer: { '@id': BASE + '#org' }, image: [OG_IMAGE],
    });
    const crumbs = [{ name: 'خانه', url: BASE }, { name: 'محصولات', url: BASE + 'products.html' }];
    if (p.category) crumbs.push({ name: p.category, url: BASE + 'products.html?cat=' + (p.cat || '') });
    crumbs.push({ name: title, url });
    nodes.push(breadcrumb(crumbs));
  } else if (posix.startsWith('services/')) {
    nodes.push({ '@type': 'Service', '@id': url + '#service', name: title, description: desc, url, inLanguage: 'fa-IR', provider: { '@id': BASE + '#org' }, areaServed: 'IR', serviceType: title });
    nodes.push(breadcrumb([{ name: 'خانه', url: BASE }, { name: 'خدمات', url: BASE + 'services.html' }, { name: title, url }]));
  } else if (posix.startsWith('articles/')) {
    nodes.push({
      '@type': 'Article', '@id': url + '#article', headline: title, description: desc, url, inLanguage: 'fa-IR',
      author: { '@id': BASE + '#org' }, publisher: { '@id': BASE + '#org' }, image: [OG_IMAGE],
      mainEntityOfPage: { '@id': url + '#page' },
    });
    nodes.push(breadcrumb([{ name: 'خانه', url: BASE }, { name: 'مقالات', url: BASE + 'articles.html' }, { name: title, url }]));
  } else {
    nodes.push(webPage);
  }
  return { '@context': 'https://schema.org', '@graph': nodes };
}

function buildBlock(posix, s) {
  const depth = posix.includes('/') ? '../' : '';
  const url = BASE + (posix === 'index.html' ? '' : posix);
  const title = strip(tag(s, /<title>([\s\S]*?)<\/title>/)) || 'سهند لیزر';
  const h1 = strip(tag(s, /<h1[^>]*>([\s\S]*?)<\/h1>/));
  const category = strip(tag(s, /class="tag">([^<]*)</));
  const existingDesc = strip(tag(s, /<meta name="description" content="([^"]*)"/));
  const desc = existingDesc.length >= 40 ? existingDesc : deriveDesc(posix, h1, title, category);
  const isProduct = posix.startsWith('products/') && posix !== 'products/index.html';
  const type = isProduct ? 'product' : (posix.startsWith('articles/') ? 'article' : 'website');
  const ctx = { url, title, desc };
  if (isProduct) {
    const code = tag(s, /<span dir="ltr">([^<]*)<\/span>/) || posix.replace(/^products\//, '').replace(/\.html$/, '');
    const cat = tag(s, /products\.html\?cat=([a-z]+)/) || '';
    ctx.product = { sku: code, category, cat };
  }
  const ld = json(graphFor(posix, ctx));
  const robotsMeta = posix === 'catalog-data.html' ? '<meta name="robots" content="noindex,follow">' : '';
  return [
    MARK,
    `<link rel="canonical" href="${esc(url)}">`,
    `<link rel="icon" type="image/svg+xml" href="${depth}assets/favicon.svg">`,
    `<meta name="referrer" content="strict-origin-when-cross-origin">`,
    `<link rel="preconnect" href="https://sahandlaser.com" crossorigin>`,
    `<link rel="dns-prefetch" href="https://sahandlaser.com">`,
    robotsMeta,
    `<meta name="description" content="${esc(desc)}">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:site_name" content="سهند لیزر">`,
    `<meta property="og:locale" content="fa_IR">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${OG_IMAGE}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="سهند لیزر — راهکارهای لیزر فایبر">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(desc)}">`,
    `<meta name="twitter:image" content="${OG_IMAGE}">`,
    `<script type="application/ld+json">${ld}</script>`,
  ].filter(Boolean).join('\n');
}

let changed = 0, refreshed = 0;
for (const fp of pagesIn(root)) {
  const rel = relative(root, fp).split(sep).join('/');
  if (rel === 'products/index.html') continue; // intentional redirect stub
  const original = readFileSync(fp, 'utf8');
  let s = original;
  if (s.includes(MARK)) {
    s = s.replace(new RegExp(MARK.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\s\\S]*?(?=</head>)'), '');
    refreshed++;
  }
  const block = buildBlock(rel, s);
  s = s.replace(/<link rel="canonical"[^>]*>\s*/g, '')
       .replace(/<meta property="og:[^"]*"[^>]*>\s*/g, '')
       .replace(/<meta name="twitter:[^"]*"[^>]*>\s*/g, '')
       .replace(/<meta name="description"[^>]*>\s*/g, '');
  if (!/<\/head>/.test(s)) { console.warn('no </head>:', rel); continue; }
  s = s.replace(/<\/head>/, block + '\n</head>');
  writeFileSync(fp, s);
  changed++;
}
console.log(`SEO enhance: ${changed} pages processed (${refreshed} refreshed).`);
