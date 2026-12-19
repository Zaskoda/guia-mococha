// Emits /assets/search-es.json and /assets/search-en.json for the client-side search.
const strip = (s) => String(s || "").replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ").replace(/\s+/g, " ").trim();
export default class {
  data() {
    return { pagination: { data: "langs", size: 1, alias: "L" }, langs: ["es", "en"], permalink: (d) => `/assets/search-${d.L}.json`, eleventyExcludeFromCollections: true, layout: false };
  }
  render({ collections, L }) {
    const out = collections.all.filter((p) => p.data.lang === L && p.data.key && p.data.key !== "search").map((p) => {
      const html = p.templateContent || "";
      const heads = [...html.matchAll(/<(h2|h3|summary)[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => strip(m[2])).join(" · ");
      return { u: p.url, t: p.data.navTitle && p.data.key !== "home" ? p.data.title : p.data.title, d: p.data.description, h: heads, x: strip(html).slice(0, 6000) };
    });
    return JSON.stringify(out);
  }
}
