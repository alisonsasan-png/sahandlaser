// Query DuckDuckGo's HTML endpoint and print candidate result URLs.
// Usage: node tools/research/search.mjs "query" [max]
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36";

const query = process.argv[2] || "";
const max = Number(process.argv[3] || 20);

function decode(u) {
  try {
    const i = u.indexOf("uddg=");
    if (i >= 0) return decodeURIComponent(u.slice(i + 5).split("&")[0]);
  } catch {}
  return u;
}

const res = await fetch("https://html.duckduckgo.com/html/?q=" + encodeURIComponent(query), {
  headers: { "User-Agent": UA, "Accept-Language": "fa,en;q=0.8" },
});
const html = await res.text();
const rows = [];
for (const m of html.matchAll(/<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
  const url = decode(m[1]);
  const title = m[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  if (!/duckduckgo\.com\/y\.js|ad_domain/.test(url)) rows.push({ title, url });
}
for (const r of rows.slice(0, max)) console.log(`${r.url}\t${r.title}`);
if (!rows.length) console.log("(no results) status=" + res.status + " len=" + html.length);
