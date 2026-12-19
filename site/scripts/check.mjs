// Post-build checks: internal links + anchors, language pairs, hreflang, canonical, alt text, headings.
// Usage: npm run build && npm run check
import fs from "node:fs";
import path from "node:path";
import routes from "../src/_data/routes.js";

const DIST = path.resolve("dist");
const SITE = "https://guiamococha.mx";
const errors = [], warns = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith(".html"));
const urlOf = (f) => "/" + path.relative(DIST, f).replace(/index\.html$/, "").replace(/\\/g, "/");
const pages = new Map(htmlFiles.map((f) => [urlOf(f), fs.readFileSync(f, "utf8")]));
const exists = (u) => pages.has(u) || fs.existsSync(path.join(DIST, decodeURIComponent(u)));
const ids = new Map([...pages].map(([u, h]) => [u, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));

// 1. every route exists in both languages
for (const [key, r] of Object.entries(routes)) for (const l of ["es", "en"]) if (!pages.has(r[l])) errors.push(`missing page: ${key} (${l}) ${r[l]}`);

for (const [url, html] of pages) {
  const is404 = url === "/404.html";
  // 2. internal links and anchors
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const raw = m[1];
    if (/^(https?:|mailto:|tel:|data:|#$)/.test(raw)) continue;
    if (raw.startsWith("#")) { if (!ids.get(url).has(raw.slice(1))) errors.push(`${url}: missing anchor ${raw}`); continue; }
    if (!raw.startsWith("/")) { errors.push(`${url}: relative link ${raw}`); continue; }
    const [p, hash] = raw.split("#");
    const clean = p.split("?")[0];
    if (!exists(clean)) { errors.push(`${url}: broken link ${raw}`); continue; }
    if (hash && pages.has(clean) && !ids.get(clean).has(hash)) errors.push(`${url}: missing anchor ${raw}`);
  }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(",")) { const u = part.trim().split(/\s+/)[0]; if (!exists(u)) errors.push(`${url}: broken srcset ${u}`); }
  // 3. lang, canonical, hreflang
  const lang = (html.match(/<html[^>]*\slang="([^"]+)"/) || [])[1];
  const want = url.startsWith("/en/") ? "en" : "es";
  if (!(lang || "").startsWith(want)) errors.push(`${url}: html lang=${lang}, expected ${want}`);
  if (!is404) {
    const canon = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    if (canon !== SITE + url) errors.push(`${url}: canonical is ${canon}`);
    const alt = Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
    const route = Object.values(routes).find((r) => r.es === url || r.en === url);
    if (!route) errors.push(`${url}: not in routes.js`);
    else {
      if (alt.es !== SITE + route.es) errors.push(`${url}: hreflang es = ${alt.es}`);
      if (alt.en !== SITE + route.en) errors.push(`${url}: hreflang en = ${alt.en}`);
      if (alt["x-default"] !== SITE + route.es) errors.push(`${url}: hreflang x-default = ${alt["x-default"]}`);
      // the switcher must point at the twin
      const twin = want === "es" ? route.en : route.es;
      if (!html.includes(`href="${twin}"`)) errors.push(`${url}: no link to its ${want === "es" ? "en" : "es"} twin ${twin}`);
    }
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
    const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
    if (!title) errors.push(`${url}: no <title>`);
    if (title.length > 70) warns.push(`${url}: title ${title.length} chars`);
    if (desc.length < 50 || desc.length > 200) warns.push(`${url}: description ${desc.length} chars`);
    if (!/property="og:image"/.test(html)) errors.push(`${url}: no og:image`);
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch (e) { errors.push(`${url}: invalid JSON-LD (${e.message})`); } }
  }
  // 4. images: alt, dimensions, lazy
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const t = m[0];
    if (!/\salt="/.test(t)) errors.push(`${url}: img without alt ${t.slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(t) || !/\sheight="\d+"/.test(t)) errors.push(`${url}: img without width/height ${t.slice(0, 80)}`);
  }
  // 5. headings: one h1, no skipped levels
  const hs = [...html.matchAll(/<h([1-6])\b/g)].map((m) => +m[1]);
  if (hs.filter((h) => h === 1).length !== 1) errors.push(`${url}: ${hs.filter((h) => h === 1).length} h1 elements`);
  for (let i = 1; i < hs.length; i++) if (hs[i] > hs[i - 1] + 1) { warns.push(`${url}: heading jumps h${hs[i - 1]} → h${hs[i]}`); break; }
  // 6. leftovers
  if (/\[[a-z]+\]<\/a>/.test(html)) errors.push(`${url}: unresolved page-title placeholder`);
  if (/undefined|\[object Object\]|NaN/.test(html.replace(/<script[\s\S]*?<\/script>/g, ""))) errors.push(`${url}: 'undefined'/'[object Object]'/'NaN' in output`);
  if (want === "en" && /\b(Por confirmar|Leer más|Inicio)\b/.test(html.replace(/<[^>]+>/g, " "))) warns.push(`${url}: Spanish UI string on an English page`);
}
// 7. sitemap
const sm = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ""));
for (const l of locs) if (!pages.has(l)) errors.push(`sitemap: ${l} does not exist`);
for (const u of pages.keys()) if (u !== "/404.html" && !/\/(buscar|search)\/$/.test(u) && !locs.includes(u)) errors.push(`sitemap: ${u} missing`);
// 8. weight
const big = files.filter((f) => /\.(avif|webp|jpg|png)$/.test(f) && fs.statSync(f).size > 450 * 1024);
for (const f of big) warns.push(`large image ${path.relative(DIST, f)} ${(fs.statSync(f).size / 1024) | 0} kB`);

console.log(`${pages.size} HTML pages · ${locs.length} sitemap URLs · ${files.length} files · ${(files.reduce((a, f) => a + fs.statSync(f).size, 0) / 1048576).toFixed(1)} MB`);
if (warns.length) console.log(`\n${warns.length} warnings:\n` + warns.map((w) => "  - " + w).join("\n"));
if (errors.length) { console.log(`\n${errors.length} ERRORS:\n` + errors.map((w) => "  ✗ " + w).join("\n")); process.exit(1); }
console.log("\nAll checks passed.");
