// Build-time SVG widgets: they are plain inline SVG, so they work without JavaScript.
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const t = (v, lang) => (v && typeof v === "object" ? v[lang] ?? v.es : v);
const pol = (cx, cy, r, deg) => { const a = (deg * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
const f = (n) => n.toFixed(1);
function sector(cx, cy, r0, r1, a0, a1) {
  const [x0, y0] = pol(cx, cy, r1, a0), [x1, y1] = pol(cx, cy, r1, a1), [x2, y2] = pol(cx, cy, r0, a1), [x3, y3] = pol(cx, cy, r0, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${f(x0)} ${f(y0)}A${r1} ${r1} 0 ${large} 1 ${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${r0} ${r0} 0 ${large} 0 ${f(x3)} ${f(y3)}Z`;
}

/** Year wheel: months on the outside, fiesta dots, then one ring per season. */
export function yearWheel({ lang, events, seasons, monthsShort, title, sub }) {
  const C = 260, out = [];
  out.push(`<svg class="wheel" viewBox="0 0 520 520" role="img" aria-label="${esc(title)}">`);
  for (let m = 0; m < 12; m++) {
    const a0 = m * 30 - 90 + 0.8, a1 = (m + 1) * 30 - 90 - 0.8;
    out.push(`<path class="m" data-month="${m + 1}" d="${sector(C, C, 196, 244, a0, a1)}"/>`);
    const [lx, ly] = pol(C, C, 220, m * 30 - 75);
    out.push(`<text class="lbl" x="${f(lx)}" y="${f(ly)}">${esc(monthsShort[m].toUpperCase())}</text>`);
  }
  // fiesta dots
  const perMonth = {};
  for (const e of events) for (const m of e.months) {
    const k = (perMonth[m] = (perMonth[m] || 0) + 1);
    const [x, y] = pol(C, C, 182 - 0, (m - 1) * 30 - 75 + (k - 1) * 9 - 4);
    out.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${e.big ? 7 : 4.5}" fill="${e.type === "nearby" ? "#23508f" : e.type === "family" ? "#c98a12" : "#a63225"}"><title>${esc(t(e.name, lang))} · ${esc(t(e.when, lang))}</title></circle>`);
  }
  // season rings
  seasons.forEach((s, i) => {
    const r1 = 164 - i * 19, r0 = r1 - 14;
    let from = s.from, to = s.to; if (to < from) to += 12;
    const a0 = (from - 1) * 30 - 90 + 1, a1 = to * 30 - 90 - 1;
    out.push(`<path d="${sector(C, C, r0, r1, a0, a1)}" fill="${s.color}"><title>${esc(t(s.desc, lang))}</title></path>`);
    const mid = (a0 + a1) / 2, id = `wr-${s.id}`;
    // label along the arc; flip on the lower half so it stays readable
    const rr = (r0 + r1) / 2, span = 26, lower = ((mid % 360) + 360) % 360 > 0 && ((mid % 360) + 360) % 360 < 180;
    const [sx, sy] = pol(C, C, rr, lower ? mid + span : mid - span), [ex, ey] = pol(C, C, rr, lower ? mid - span : mid + span);
    out.push(`<path id="${id}" d="M${f(sx)} ${f(sy)}A${rr} ${rr} 0 0 ${lower ? 0 : 1} ${f(ex)} ${f(ey)}" fill="none"/>`);
    out.push(`<text class="ring-lbl" dy="3"><textPath href="#${id}" startOffset="50%" text-anchor="middle">${esc(t(s.label, lang).toUpperCase())}</textPath></text>`);
  });
  out.push(`<text class="hub1" x="${C}" y="${C - 2}">${esc(title)}</text><text class="hub2" x="${C}" y="${C + 16}">${esc(sub)}</text>`);
  out.push(`</svg>`);
  return out.join("");
}

/** Distance rings: destinations by true bearing and straight-line distance from the plaza. */
export function distanceRings({ lang, trips, plaza, label }) {
  const W = 640, H = 540, cx = 330, cy = 268, S = 4.7; // px per km
  const xy = (lat, lon) => [cx + (lon - plaza.lon) * Math.cos((plaza.lat * Math.PI) / 180) * 111.32 * S, cy - (lat - plaza.lat) * 110.57 * S];
  const out = [`<svg class="rings" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label.aria)}">`];
  const coast = [[21.25, -90.2], [21.283, -89.663], [21.294, -89.608], [21.33, -89.4], [21.341, -89.263], [21.37, -88.9]].map(([a, b]) => xy(a, b));
  out.push(`<path class="sea" d="M0 0H${W}V${f(coast[coast.length - 1][1])}${coast.slice().reverse().map(([x, y]) => `L${f(x)} ${f(y)}`).join("")}L0 ${f(coast[0][1])}Z"/>`);
  out.push(`<text class="sealbl" x="${W / 2}" y="26" text-anchor="middle">${esc(label.sea)}</text>`);
  for (const km of [10, 20, 30, 40, 50]) {
    out.push(`<circle class="ring" cx="${cx}" cy="${cy}" r="${km * S}"/>`);
    const [lx, ly] = pol(cx, cy, km * S, 118);
    out.push(`<text class="ringlbl" x="${f(lx + 3)}" y="${f(ly + 3)}">${km} km</text>`);
  }
  for (const d of trips) {
    if (d.lat == null) continue;
    const [x, y] = xy(d.lat, d.lon);
    const west = d.lp === "w", below = d.lp === "s";
    out.push(`<circle class="dot dot--${d.kind}" cx="${f(x)}" cy="${f(y)}" r="5.5"/>`);
    out.push(below
      ? `<text class="name" x="${f(x)}" y="${f(y + 18)}" text-anchor="middle">${esc(t(d.name, lang))}</text>`
      : `<text class="name" x="${f(x + (west ? -9 : 9))}" y="${f(y + 4)}" text-anchor="${west ? "end" : "start"}">${esc(t(d.name, lang))}</text>`);
  }
  out.push(`<circle cx="${cx}" cy="${cy}" r="8" fill="#f2b531" stroke="#2a2420" stroke-width="2.5"/><text class="home" x="${cx}" y="${cy - 14}">Mocochá</text>`);
  out.push(`<path d="M${W - 34} 70v-34m0 0-6 10m6-10 6 10" stroke="#766a5f" stroke-width="1.8" fill="none"/><text class="ringlbl" x="${W - 34}" y="84" text-anchor="middle">N</text>`);
  out.push(`</svg>`);
  return out.join("");
}
