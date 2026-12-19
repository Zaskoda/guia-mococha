import routes from "./src/_data/routes.js";
import { readFileSync } from "node:fs";
import markdownIt from "markdown-it";
import { yearWheel, distanceRings } from "./lib/widgets.js";

const load = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const SITE = load("./src/_data/site.json");

function langOf(ctx, explicit) {
  if (explicit === "es" || explicit === "en") return explicit;
  if (ctx?.ctx?.lang) return ctx.ctx.lang;
  const p = ctx?.page?.inputPath || "";
  return p.includes("/en/") ? "en" : "es";
}
function haversine(a, b) {
  const R = 6371, rad = (x) => (x * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export default function (cfg) {
  cfg.addPassthroughCopy({ "src/assets": "assets" });
  cfg.addPassthroughCopy({ "src/static": "/" });
  cfg.setLibrary("md", markdownIt({ html: true, typographer: false, linkify: false }));

  // ---------- filters ----------
  // Pick the right language from {es, en} objects (plain strings pass through).
  cfg.addFilter("t", function (v, lang) {
    if (v == null) return "";
    if (typeof v === "object" && !Array.isArray(v)) { const l = langOf(this, lang); return v[l] ?? v.es ?? ""; }
    return v;
  });
  // URL of a page by key in the current (or given) language. Accepts "key#anchor".
  cfg.addFilter("href", function (key, lang) {
    const [k, hash] = String(key).split("#");
    const r = routes[k];
    if (!r) throw new Error(`href: unknown page key "${k}" in ${this?.page?.inputPath}`);
    return r[langOf(this, lang)] + (hash ? "#" + hash : "");
  });
  cfg.addFilter("abs", (path) => SITE.url + path);
  cfg.addFilter("km", (p, from) => (p && p.lat != null ? haversine(from || SITE.plaza, p) : null));
  cfg.addFilter("round", (n, d = 0) => (n == null ? "" : Number(n).toFixed(d)));
  cfg.addFilter("json", (v) => JSON.stringify(v));
  cfg.addFilter("jsonld", (v) => JSON.stringify(v).replace(/</g, "\\u003c"));
  cfg.addFilter("fecha", function (iso, lang) {
    const l = langOf(this, lang);
    const d = new Date(iso + "T12:00:00Z");
    return new Intl.DateTimeFormat(l === "es" ? "es-MX" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d);
  });
  cfg.addFilter("byLang", (items, lang) => items.filter((i) => i.data.lang === lang && i.data.key));
  cfg.addFilter("children", (items, parentKey, lang) =>
    items.filter((i) => i.data.lang === lang && i.data.key && routes[i.data.key]?.parent === parentKey)
      .sort((a, b) => Object.keys(routes).indexOf(a.data.key) - Object.keys(routes).indexOf(b.data.key)));
  cfg.addFilter("findKey", (items, key, lang) => items.find((i) => i.data.lang === lang && i.data.key === key));
  cfg.addFilter("ptitle", (items, key, lang) => { const p = items.find((i) => i.data.lang === lang && i.data.key === key); return p ? p.data.navTitle || p.data.title : "[" + key + "]"; });
  cfg.addFilter("where", (arr, prop, val) => (arr || []).filter((x) => (Array.isArray(x[prop]) ? x[prop].includes(val) : x[prop] === val)));
  cfg.addFilter("trail", (key) => { const out = []; let r = routes[key]; while (r) { out.unshift(r.key); r = r.parent ? routes[r.parent] : null; } return out; });
  cfg.addFilter("stripTags", (s) => String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
  cfg.addFilter("nextAug15", () => { const now = new Date(); let y = now.getUTCFullYear(); if (now > new Date(Date.UTC(y, 7, 15))) y++; return `${y}-08-15`; });

  // ---------- shortcodes ----------
  const images = () => load("./src/_data/images.json");
  const credits = () => load("./src/_data/credits.json");
  function picture(id, lang, { sizes = "(min-width: 900px) 720px, 100vw", cls = "", eager = false, alt } = {}) {
    const im = images()[id];
    if (!im) throw new Error(`img: unknown image "${id}"`);
    const set = (ext) => im.widths.map((w) => `/assets/img/${id}-${w}.${ext} ${w}w`).join(", ");
    const a = alt ?? im.alt[lang] ?? "";
    return `<picture><source type="image/avif" srcset="${set("avif")}" sizes="${sizes}"><source type="image/webp" srcset="${set("webp")}" sizes="${sizes}"><img src="/assets/img/${id}.jpg" width="${im.w}" height="${im.h}" alt="${esc(a)}"${cls ? ` class="${cls}"` : ""} ${eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'}></picture>`;
  }
  cfg.addShortcode("img", function (id, sizes, cls, eager) {
    return picture(id, langOf(this), { sizes: sizes || undefined, cls: cls || "", eager: !!eager });
  });
  // Figure with caption + credit. variant: "" | "wide" | "side" | "tall"
  cfg.addShortcode("fig", function (id, caption, variant) {
    const lang = langOf(this);
    const im = images()[id]; if (!im) throw new Error(`fig: unknown image "${id}"`);
    const c = credits()[im.credit] || {};
    const credit = c.short ? (typeof c.short === "object" ? c.short[lang] : c.short) : "";
    const sizes = variant === "wide" ? "(min-width: 1100px) 1040px, 100vw" : variant === "side" || variant === "tall" ? "(min-width: 900px) 360px, 100vw" : "(min-width: 900px) 720px, 100vw";
    return `<figure class="fig${variant ? " fig--" + variant : ""}">${picture(id, lang, { sizes })}<figcaption>${caption ? `<span>${caption}</span> ` : ""}<a class="fig__credit" href="${routes.credits[lang]}#${im.credit}">${esc(credit)}</a></figcaption></figure>`;
  });
  cfg.addShortcode("icon", (name, cls) => `<svg class="icon${cls ? " " + cls : ""}" aria-hidden="true" focusable="false"><use href="/assets/icons.svg#${name}"/></svg>`);
  // Honest placeholder for facts still to be confirmed locally.
  cfg.addShortcode("tbd", function (text) {
    const lang = langOf(this);
    return `<span class="tbd"><span class="tbd__tag">${lang === "es" ? "Por confirmar" : "To be confirmed"}</span> ${text || ""}</span>`;
  });

  cfg.addShortcode("yearwheel", function (events, seasons, monthsShort, title, sub) {
    return yearWheel({ lang: langOf(this), events, seasons, monthsShort, title, sub });
  });
  cfg.addShortcode("rings", function (trips, aria, sea) {
    return distanceRings({ lang: langOf(this), trips, plaza: SITE.plaza, label: { aria, sea } });
  });

  cfg.addGlobalData("routes", routes);
  cfg.addGlobalData("buildDate", () => new Date().toISOString().slice(0, 10));

  return {
    dir: { input: "src", output: "dist", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md", "11ty.js"],
  };
}
