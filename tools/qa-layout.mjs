#!/usr/bin/env node
// Dependency-free layout QA harness for the previews.
//
// Drives a real headless Chrome through the DevTools Protocol (no npm packages
// required) and reports, for each page x viewport:
//   - horizontal overflow and the elements that cause it
//   - broken / empty-src / extremely small images
//   - clipped headings (text cut off by overflow:hidden)
//   - too-small tap targets on mobile
//   - page JS errors and console errors
//   - resolved theme variables (--accent / --bg) so we can prove the theme applied
//
// Usage:
//   node tools/qa-layout.mjs [baseUrl] [path1 path2 ...]
//   QA_PORT=9333 node tools/qa-layout.mjs http://127.0.0.1:8137

import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { VIEWPORTS, launchChrome, sleep, goto, evaluate, pageErrors, scrollAll } from "./cdp.mjs";

const DEFAULT_PAGES = [
  "preview-21/index.html",
  "preview-21/products.html?cat=cutting",
  "preview-21/product.html?code=CT-001",
  "preview-22/index.html",
  "preview-22/products.html?cat=welding",
  "preview-23/index.html",
  "preview-23/products.html?cat=cleaning",
  "preview-23/contact.html"
];

const AWAIT_MS = Number(process.env.QA_WAIT_MS || 2800);

function auditPage() {
  const de = document.documentElement;
  const clientW = de.clientWidth;
  const out = {
    title: document.title,
    clientW,
    overflowX: de.scrollWidth - clientW,
    offenders: [],
    brokenImgs: [],
    emptySrcImgs: 0,
    smallImgs: 0,
    clippedText: [],
    clippedBoxes: 0,
    smallTargets: [],
    hero: null,
    theme: {
      accent: (getComputedStyle(de).getPropertyValue("--accent") || "").trim(),
      bgVar: (getComputedStyle(de).getPropertyValue("--bg") || "").trim(),
      bodyBg: getComputedStyle(document.body).backgroundColor,
      dataTheme: de.getAttribute("data-theme") || ""
    },
    layer: {
      siteExtra: !!document.querySelector('script[src*="site-extra.js"]'),
      icons: document.querySelectorAll("svg.gx-ico").length,
      terms: !!document.querySelector('[data-gx="terms"]'),
      themeCss: !!document.querySelector('link[href*="theme-2"]')
    }
  };

  const all = document.querySelectorAll("body *");
  for (let i = 0; i < all.length; i++) {
    const el = all[i];
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (r.right > clientW + 2 && r.left < clientW && cs.position !== "fixed" && out.offenders.length < 10) {
      out.offenders.push({
        tag: el.tagName,
        cls: String(el.className || "").slice(0, 40),
        right: Math.round(r.right),
        w: Math.round(r.width)
      });
    }
  }

  const imgs = document.images;
  for (let j = 0; j < imgs.length; j++) {
    const im = imgs[j];
    const src = im.currentSrc || im.getAttribute("src") || "";
    if (!src) { out.emptySrcImgs++; continue; }
    if (im.complete && im.naturalWidth === 0) {
      if (out.brokenImgs.length < 10) out.brokenImgs.push(src.slice(-90));
      continue;
    }
    const rr = im.getBoundingClientRect();
    if (rr.width > 0 && (rr.width < 40 || rr.height < 40)) out.smallImgs++;
  }

  const hero = document.querySelector(".hero img, header img, .pdp-media img, main img");
  if (hero) {
    const hr = hero.getBoundingClientRect();
    out.hero = {
      src: (hero.currentSrc || hero.getAttribute("src") || "").slice(-70),
      nat: hero.naturalWidth + "x" + hero.naturalHeight,
      box: Math.round(hr.width) + "x" + Math.round(hr.height)
    };
  }

  const cands = document.querySelectorAll("h1,h2,h3,h4,.title,.card-title,.gx-head,.p-name");
  for (let k = 0; k < cands.length; k++) {
    const c = cands[k];
    const cc = getComputedStyle(c);
    const clipX = cc.overflowX === "hidden" || cc.overflow === "hidden";
    const clipY = cc.overflowY === "hidden" || cc.overflow === "hidden";
    if (clipX && c.scrollWidth > c.clientWidth + 4 && out.clippedText.length < 8) {
      out.clippedText.push({ tag: c.tagName, txt: (c.textContent || "").trim().slice(0, 34) });
    }
    if (clipY && c.scrollHeight > c.clientHeight + 8) out.clippedBoxes++;
  }

  const targets = document.querySelectorAll("a,button,input,select,[role=button]");
  for (let m = 0; m < targets.length; m++) {
    const t = targets[m];
    const tr = t.getBoundingClientRect();
    if (tr.width === 0 || tr.height === 0) continue;
    if (tr.height < 30 && tr.width > 0 && out.smallTargets.length < 8) {
      out.smallTargets.push({
        tag: t.tagName,
        txt: (t.getAttribute("aria-label") || t.textContent || "").trim().slice(0, 20),
        box: Math.round(tr.width) + "x" + Math.round(tr.height)
      });
    }
  }
  return out;
}

async function main() {
  const argv = process.argv.slice(2);
  const base = (argv[0] || "http://127.0.0.1:8137").replace(/\/$/, "");
  const pages = argv.length > 1 ? argv.slice(1) : DEFAULT_PAGES;
  const port = Number(process.env.QA_PORT || 9333);
  const shotsDir = process.env.QA_SHOTS || "";
  if (shotsDir) { try { mkdirSync(shotsDir, { recursive: true }); } catch (e) {} }
  const browser = await launchChrome({ port });

  const results = [];
  try {
    for (const page of pages) {
      const cdp = await browser.newSession();

      for (const vp of VIEWPORTS) {
        const url = page.startsWith("http") ? page : `${base}/${page}`;
        await goto(cdp, url, { width: vp.w, height: vp.h, mobile: vp.mobile, settleMs: AWAIT_MS });

        if (!process.env.QA_EXPR && process.env.QA_SCROLL !== "0") {
          await scrollAll(cdp);
          await sleep(900);
        }

        let data;
        try {
          const expr = process.env.QA_EXPR_FILE
            ? readFileSync(process.env.QA_EXPR_FILE, "utf8")
            : process.env.QA_EXPR || "(" + auditPage.toString() + ")()";
          data = await evaluate(cdp, expr);
        } catch (e) {
          data = { error: String(e.message || e) };
        }

        const { js: consoleErrors, log: logErrors } = pageErrors(cdp);

        if (shotsDir) {
          try {
            const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
            const name = (page.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "page") + "--" + vp.label + ".png";
            writeFileSync(shotsDir + "/" + name, Buffer.from(shot.data, "base64"));
          } catch (e) { /* non-fatal */ }
        }

        results.push({
          page, viewport: vp.label, w: vp.w, h: vp.h,
          ...(data || {}),
          jsErrors: consoleErrors,
          consoleErrors: logErrors
        });
        const d = data || {};
        if (process.env.QA_EXPR || process.env.QA_EXPR_FILE) {
          console.log(JSON.stringify({ page, viewport: vp.label, data }, null, 1));
        }
        const flag = (d.overflowX || 0) > 1 ? "OVERFLOW" : "ok";
        console.log(
          `${flag.padEnd(8)} ${vp.label.padEnd(7)} ${String(d.overflowX ?? "?").padStart(4)}px  ` +
          `icons=${d.layer ? d.layer.icons : "?"} terms=${d.layer ? d.layer.terms : "?"} ` +
          `broken=${d.brokenImgs ? d.brokenImgs.length : "?"} empty=${d.emptySrcImgs ?? "?"} ` +
          `clip=${d.clippedText ? d.clippedText.length : "?"} smallT=${d.smallTargets ? d.smallTargets.length : "?"} ` +
          `jsErr=${consoleErrors.length + logErrors.length}  ${page}`
        );
      }
      cdp.close();
    }
  } finally {
    await browser.close();
  }

  if (process.env.QA_JSON !== "0") {
    writeFileSync("tools/research/qa-layout.json", JSON.stringify(results, null, 2));
  }
  const bad = results.filter((r) => (r.overflowX || 0) > 1 || (r.brokenImgs || []).length || (r.jsErrors || []).length || (r.consoleErrors || []).length);
  console.log("\n" + (bad.length === 0 ? "ALL CLEAN" : bad.length + " page/viewport combos need attention"));
}

main().catch((e) => { console.error("QA failed:", e.message); process.exit(1); });
