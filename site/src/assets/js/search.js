/* Tiny client-side search over a prebuilt JSON index. Without JS the page still lists every page. */
(function () {
  var form = document.getElementById("searchform"), input = document.getElementById("q"), out = document.getElementById("results"), status = document.getElementById("searchstatus");
  if (!form || !window.SEARCH) return;
  form.hidden = false;
  var idx = null;
  var norm = function (s) { return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function run() {
    var q = norm(input.value.trim()); out.innerHTML = ""; status.textContent = "";
    if (q.length < 2 || !idx) return;
    var terms = q.split(/\s+/), res = [];
    idx.forEach(function (p) {
      var score = 0, t = norm(p.t), d = norm(p.d), h = norm(p.h), x = norm(p.x);
      for (var i = 0; i < terms.length; i++) {
        var w = terms[i], s = 0;
        if (t.indexOf(w) > -1) s += 10; if (h.indexOf(w) > -1) s += 5; if (d.indexOf(w) > -1) s += 3; if (x.indexOf(w) > -1) s += 1;
        if (!s) { score = 0; break; } score += s;
      }
      if (score) {
        var pos = x.indexOf(terms[0]), snip = pos > -1 ? p.x.slice(Math.max(0, pos - 70), pos + 130) : p.d;
        res.push({ p: p, score: score, snip: (pos > 70 ? "…" : "") + snip + "…" });
      }
    });
    res.sort(function (a, b) { return b.score - a.score; });
    status.textContent = res.length ? res.length + " " + SEARCH.n + " «" + input.value.trim() + "»" : SEARCH.none + " «" + input.value.trim() + "»";
    out.innerHTML = res.slice(0, 20).map(function (r) { return '<li><a href="' + r.p.u + '">' + esc(r.p.t) + "</a><p>" + esc(r.snip) + "</p></li>"; }).join("");
  }
  fetch(SEARCH.index).then(function (r) { return r.json(); }).then(function (j) {
    idx = j; var q = new URLSearchParams(location.search).get("q"); if (q) { input.value = q; run(); }
  });
  input.addEventListener("input", run);
  form.addEventListener("submit", function (e) { e.preventDefault(); run(); history.replaceState(null, "", "?q=" + encodeURIComponent(input.value)); });
})();
