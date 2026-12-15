// Competitor research helper: fetch pages, extract structure + SEO signals.
// Usage: node tools/research/audit.mjs urls.txt out.json
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36";

function text(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;|&rsquo;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function all(re, s, group = 1) {
  const out = [];
  for (const m of s.matchAll(re)) out.push(m[group]);
  return out;
}

async function fetchPage(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 25000);
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "User-Agent": UA, "Accept-Language": "en,fa;q=0.8" },
    });
    const html = await res.text();
    const head = html.slice(0, 200000);
    const jsonLd = all(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi, html).map((raw) => {
      try {
        const parsed = JSON.parse(raw.trim());
        const types = [];
        const walk = (node) => {
          if (!node || typeof node !== "object") return;
          if (Array.isArray(node)) return node.forEach(walk);
          if (node["@type"]) types.push(...[].concat(node["@type"]));
          for (const key of Object.keys(node)) if (key !== "@type") walk(node[key]);
        };
        walk(parsed);
        return types;
      } catch {
        return ["<invalid-json-ld>"];
      }
    }).flat();

    return {
      url,
      finalUrl: res.url,
      status: res.status,
      lang: (head.match(/<html[^>]*\blang=["']([^"']+)/i) || [])[1] || null,
      dir: /<html[^>]*\bdir=["']rtl/i.test(head) ? "rtl" : "ltr",
      title: (head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || null,
      metaDescription: (head.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)/i) || [])[1] || null,
      canonical: (head.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i) || [])[1] || null,
      hreflang: all(/<link[^>]+hreflang=["']([^"']+)["'][^>]*>/gi, head),
      ogTags: Object.fromEntries(
        all(/<meta[^>]+property=["'](og:[^"']+)["'][^>]+content=["']([^"']*)/gi, head, 0)
          .map((m) => {
            const mm = m.match(/property=["'](og:[^"']+)["'][^>]+content=["']([^"']*)/i);
            return mm ? [mm[1], mm[2]] : null;
          })
          .filter(Boolean)
      ),
      twitterCards: /name=["']twitter:card["']/i.test(head),
      jsonLdTypes: [...new Set(jsonLd)],
      h1: all(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, html).map(text).filter(Boolean).slice(0, 8),
      h2: all(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, html).map(text).filter(Boolean).slice(0, 40),
      h3: all(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, html).map(text).filter(Boolean).slice(0, 40),
      navLinks: [...new Set(all(/<nav[\s\S]*?<\/nav>/gi, html, 0).map(text).join(" | ").split(/\s{2,}|\|/))].filter((s) => s && s.length < 60).slice(0, 60),
      formCount: (html.match(/<form\b/gi) || []).length,
      inputTypes: [...new Set(all(/<input[^>]+type=["']([^"']+)/gi, html))],
      hasWhatsapp: /wa\.me|whatsapp/i.test(html),
      hasTel: /href=["']tel:/i.test(html),
      downloadLinks: (html.match(/<(?:a|button)[^>]*>(?=[^<]*\.(?:pdf|zip|dwg|dxf))/gi) || []).length,
      scriptCount: (html.match(/<script\b/gi) || []).length,
      htmlBytes: html.length,
      textSample: text(html).slice(0, 1200),
    };
  } catch (e) {
    return { url, error: String(e?.message || e) };
  } finally {
    clearTimeout(timer);
  }
}

const [, , listFile, outFile] = process.argv;
const urls = readFileSync(listFile, "utf8").split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith("#"));
const results = [];
for (const url of urls) {
  process.stderr.write(`fetch ${url}\n`);
  results.push(await fetchPage(url));
}
writeFileSync(outFile, JSON.stringify(results, null, 2));
process.stderr.write(`wrote ${outFile} (${results.length})\n`);
