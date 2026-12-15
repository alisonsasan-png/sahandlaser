#!/usr/bin/env node
// Technical-SEO / completeness audit for the previews.
//
// For every page it checks: lang/dir, title & description length, canonical,
// Open Graph + Twitter cards, robots meta, theme-color, viewport, icons/manifest,
// heading structure, JSON-LD blocks (parsed, not just counted), image alt/lazy
// coverage, link hygiene and accessible names on buttons/links.
//
// Usage: node tools/qa-seo.mjs [baseUrl] [page ...]
// Output: tools/research/qa-seo.json  + a console table

import { writeFileSync } from "node:fs";
import { launchChrome, goto, evaluate, pageErrors, sleep } from "./cdp.mjs";

const DEFAULT_PAGES = [
  "preview-21/index.html",
  "preview-21/products.html?cat=cutting",
  "preview-21/products.html?cat=welding",
  "preview-21/product.html?code=CT-001",
  "preview-21/services.html",
  "preview-21/about.html",
  "preview-21/contact.html",
  "preview-21/articles.html",
  "preview-21/downloads.html",
  "preview-21/compare.html",
  "preview-22/index.html",
  "preview-23/index.html"
];

function auditSeo() {
  const q = (s) => document.querySelector(s);
  const meta = (sel, attr) => {
    const el = q(sel);
    if (!el) return null;
    return el.getAttribute(attr || (sel.includes("link") ? "href" : "content"));
  };
  const imgs = [].slice.call(document.images);
  const lds = [].slice.call(document.querySelectorAll('script[type="application/ld+json"]'));
  const ldTypes = [];
  const ldInvalid = [];
  lds.forEach(function (s, i) {
    try {
      const j = JSON.parse(s.textContent);
      const push = (o) => {
        if (!o) return;
        if (o["@type"]) ldTypes.push(Array.isArray(o["@type"]) ? o["@type"].join("|") : o["@type"]);
        if (o["@graph"]) o["@graph"].forEach(push);
      };
      push(j);
    } catch (e) { ldInvalid.push(i + ":" + e.message); }
  });

  const anchors = [].slice.call(document.querySelectorAll("a[href]"));
  const badAnchors = anchors.filter(function (a) {
    const h = a.getAttribute("href") || "";
    return h === "" || h === "#" || /^javascript:/i.test(h);
  }).length;

  const clickables = [].slice.call(document.querySelectorAll("button, a"));
  const noName = clickables.filter(function (el) {
    const t = (el.textContent || "").trim();
    const al = (el.getAttribute("aria-label") || "").trim();
    const title = (el.getAttribute("title") || "").trim();
    const imgAlt = el.querySelector && el.querySelector("img") ? (el.querySelector("img").getAttribute("alt") || "").trim() : "";
    return !t && !al && !title && !imgAlt;
  }).length;

  // Effective level: aria-level wins over the tag, and role=presentation headings
  // (decorative menu labels) are not part of the outline at all.
  const heads = [].slice
    .call(document.querySelectorAll("h1,h2,h3,h4,h5,h6"))
    .filter(function (h) { return h.getAttribute("role") !== "presentation"; })
    .map(function (h) { return Number(h.getAttribute("aria-level")) || +h.tagName[1]; });
  let skips = 0;
  for (let i = 1; i < heads.length; i++) if (heads[i] - heads[i - 1] > 1) skips++;

  return {
    lang: document.documentElement.lang || "",
    dir: document.documentElement.dir || document.body.dir || "",
    title: document.title,
    titleLen: document.title.length,
    description: meta('meta[name="description"]') || "",
    descriptionLen: (meta('meta[name="description"]') || "").length,
    canonical: meta('link[rel="canonical"]') || "",
    robots: meta('meta[name="robots"]') || "",
    themeColor: meta('meta[name="theme-color"]') || "",
    viewport: meta('meta[name="viewport"]') || "",
    og: {
      title: meta('meta[property="og:title"]'),
      description: meta('meta[property="og:description"]'),
      image: meta('meta[property="og:image"]'),
      url: meta('meta[property="og:url"]'),
      type: meta('meta[property="og:type"]'),
      siteName: meta('meta[property="og:site_name"]'),
      locale: meta('meta[property="og:locale"]')
    },
    twitter: {
      card: meta('meta[name="twitter:card"]'),
      title: meta('meta[name="twitter:title"]'),
      image: meta('meta[name="twitter:image"]')
    },
    icons: [].slice.call(document.querySelectorAll('link[rel*="icon"], link[rel="manifest"]')).map(function (l) {
      return l.getAttribute("rel") + "=" + l.getAttribute("href");
    }),
    h1: [].slice.call(document.querySelectorAll("h1")).map(function (h) { return (h.textContent || "").trim().slice(0, 40); }),
    headingSkips: skips,
    jsonLd: { count: lds.length, types: ldTypes, invalid: ldInvalid },
    images: { total: imgs.length, noAlt: imgs.filter(function (i) { return !i.hasAttribute("alt"); }).length, emptyAlt: imgs.filter(function (i) { return i.hasAttribute("alt") && !(i.getAttribute("alt") || "").trim(); }).length, noLazy: imgs.filter(function (i) { return i.getAttribute("loading") !== "lazy"; }).length },
    links: { anchors: anchors.length, badAnchors: badAnchors },
    a11y: { clickables: clickables.length, withoutName: noName }
  };
}

function grade(page, base) {
  const issues = [];
  if (!page.lang) issues.push("missing html[lang]");
  if (!page.dir) issues.push("missing html[dir]");
  if (!page.description || page.descriptionLen < 50) issues.push("weak/missing meta description (" + page.descriptionLen + ")");
  if (page.descriptionLen > 165) issues.push("meta description too long (" + page.descriptionLen + ")");
  if (page.titleLen > 65) issues.push("title too long (" + page.titleLen + ")");
  if (!page.canonical) issues.push("missing canonical");
  if (page.canonical && !/^https?:\/\//i.test(page.canonical)) issues.push("canonical not absolute");
  if (!page.og.image) issues.push("missing og:image");
  if (page.og.image && !/^https?:\/\//i.test(page.og.image)) issues.push("og:image not absolute");
  if (!page.og.url) issues.push("missing og:url");
  if (!page.twitter.card) issues.push("missing twitter:card");
  if (page.h1.length === 0) issues.push("no h1");
  if (page.h1.length > 1) issues.push("multiple h1 (" + page.h1.length + ")");
  if (page.jsonLd.invalid.length) issues.push("invalid JSON-LD: " + page.jsonLd.invalid.join(","));
  if (!page.jsonLd.count) issues.push("no JSON-LD");
  if (page.images.noAlt) issues.push(page.images.noAlt + " image(s) without alt");
  if (page.a11y.withoutName) issues.push(page.a11y.withoutName + " clickable(s) without accessible name");
  if (page.links.badAnchors) issues.push(page.links.badAnchors + " placeholder link(s)");
  if (page.headingSkips) issues.push(page.headingSkips + " heading level skip(s)");
  if (!page.icons.length) issues.push("no favicon/manifest link");
  return issues;
}

async function main() {
  const argv = process.argv.slice(2);
  const base = (argv[0] || "http://127.0.0.1:8137").replace(/\/$/, "");
  const pages = argv.length > 1 ? argv.slice(1) : DEFAULT_PAGES;
  const browser = await launchChrome({ port: Number(process.env.QA_PORT || 9334) });
  const out = [];

  try {
    const cdp = await browser.newSession();
    for (const page of pages) {
      const url = page.startsWith("http") ? page : `${base}/${page}`;
      await goto(cdp, url, { width: 1440, height: 900, settleMs: 2200 });
      let data;
      try { data = await evaluate(cdp, "(" + auditSeo.toString() + ")()"); }
      catch (e) { data = { error: String(e.message || e) }; }
      const errs = pageErrors(cdp);
      await sleep(150);

      if (process.env.QA_SEO_HTTP === "1" && data.og && data.og.image) {
        try {
          const r = await fetch(data.og.image, { method: "HEAD" });
          data.ogImageStatus = r.status;
        } catch (e) { data.ogImageStatus = "ERR"; }
      }

      const issues = data.error ? ["page error: " + data.error] : grade(data, base);
      out.push(Object.assign({ page, url, issues, js: errs.js, console: errs.log }, data));
      console.log((issues.length ? "!" : "ok").padEnd(3) + String(issues.length).padStart(2) + "  " + page + (issues.length ? "  -> " + issues.join("; ") : ""));
    }
    cdp.close();
  } finally {
    await browser.close();
  }

  writeFileSync("tools/research/qa-seo.json", JSON.stringify(out, null, 2));
  const bad = out.filter((r) => r.issues.length);
  console.log("\n" + (bad.length ? bad.length + "/" + out.length + " pages have SEO issues" : "ALL SEO CHECKS CLEAN"));
}

main().catch((e) => { console.error("SEO audit failed:", e.message); process.exit(1); });
