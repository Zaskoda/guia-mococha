/* Guía Mocochá — small progressive enhancements. Everything works without this file. */
(function () {
  var lang = (document.documentElement.lang || "es").slice(0, 2);
  var now = new Date();
  var m = now.getMonth(), d = now.getDate();

  // Seasonal label in the top bar.
  var seasons = [
    { test: m === 9 && d >= 25 || m === 10 && d <= 2, es: "Hanal Pixán · días de muertos", en: "Hanal Pixán · days of the dead", c: "#e8842c" },
    { test: m === 7, es: "Agosto · mes de la fiesta del pueblo", en: "August · the town fiesta month", c: "#f2b531" },
    { test: m === 11 && d >= 12 || m === 0 && d <= 6, es: "Posadas y Navidad · temporada seca", en: "Christmas season · dry season", c: "#d8503f" },
    { test: m === 8 && d >= 10 && d <= 16, es: "Fiestas patrias · temporada de lluvias", en: "Independence days · rainy season", c: "#3f9a5c" },
    { test: m >= 5 && m <= 9, es: "Temporada de lluvias y huracanes", en: "Rainy & hurricane season", c: "#58a6d8" },
    { test: m === 3 || m === 4, es: "Temporada seca · los meses de más calor", en: "Dry season · the hottest months", c: "#f2b531" },
    { test: true, es: "Temporada seca", en: "Dry season", c: "#d9a441" }
  ];
  var label = document.getElementById("season-label");
  if (label) {
    for (var i = 0; i < seasons.length; i++) if (seasons[i].test) {
      label.textContent = seasons[i][lang] || seasons[i].es;
      var dot = document.querySelector(".season__dot"); if (dot) dot.style.background = seasons[i].c;
      break;
    }
  }

  // Calendar: highlight the current month on the wheel and in the list.
  document.querySelectorAll('[data-month="' + (m + 1) + '"]').forEach(function (el) { el.classList.add("is-now"); });
  document.querySelectorAll("[data-months]").forEach(function (el) {
    if ((" " + el.getAttribute("data-months") + " ").indexOf(" " + (m + 1) + " ") > -1) {
      el.classList.add("is-now");
      var t = el.querySelector("[data-now-tag]"); if (t) t.hidden = false;
    }
  });

  // Photo lightbox (links fall back to opening the large image).
  var links = document.querySelectorAll("a[data-lightbox]");
  if (links.length) {
    var box = document.createElement("div");
    box.className = "lightbox"; box.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
    box.innerHTML = '<button type="button">' + (lang === "es" ? "Cerrar ✕" : "Close ✕") + '</button><div><img alt=""><p></p></div>';
    document.body.appendChild(box);
    var img = box.querySelector("img"), cap = box.querySelector("p"), btn = box.querySelector("button"), last = null, idx = 0;
    function show(i) {
      idx = (i + links.length) % links.length; var a = links[idx];
      img.src = a.href; img.alt = a.getAttribute("data-alt") || ""; cap.textContent = a.getAttribute("data-caption") || "";
    }
    function close() { box.hidden = true; img.removeAttribute("src"); if (last) last.focus(); }
    links.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault(); last = a; show(i); box.hidden = false; btn.focus();
      });
    });
    btn.addEventListener("click", close);
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(idx + 1);
      if (e.key === "ArrowLeft") show(idx - 1);
    });
  }

  // Open the matching answer when arriving at /where-do-i/#task.
  function openTarget() {
    var id = location.hash.slice(1); if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === "DETAILS") el.open = true;
  }
  window.addEventListener("hashchange", openTarget); openTarget();
})();
