(() => {
  const q = (s) => document.querySelector(s);
  const h1 = q("h1");
  return {
    url: location.href,
    title: document.title,
    h1: h1 ? h1.textContent.trim().slice(0, 60) : "(no h1)",
    canonical: (q('link[rel="canonical"]') || {}).href || null,
    ogUrl: (q('meta[property="og:url"]') || {}).content || null,
    robots: (q('meta[name="robots"]') || {}).content || null,
    textLen: document.body.innerText.length,
    imgs: document.images.length,
    specs: document.querySelectorAll(".spec-row, .specs tr, .detail-specs li, .spec-list li").length,
    links: document.querySelectorAll("a[href]").length,
    hasCalc: !!q(".gx-calc, [data-gx='calculator']")
  };
})()
