/* Map page: Leaflet + OpenStreetMap tiles over the plain directory list. */
(function () {
  var el = document.getElementById("map"), list = document.getElementById("dir"), filters = document.getElementById("filters");
  if (!list) return;
  var items = [].slice.call(list.querySelectorAll("li[data-type]"));
  var colors = { landmark: "#a8461f", park: "#2f6b45", service: "#23508f", hacienda: "#a63225", community: "#8a5a00", trip: "#0f6b6b" };
  var map = null, markers = [];

  if (el && window.L) {
    el.hidden = false;
    map = L.map(el, { scrollWheelZoom: false }).setView([+el.dataset.lat, +el.dataset.lon], 14);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    items.forEach(function (li) {
      if (!li.dataset.lat) return;
      var type = li.dataset.type;
      var icon = L.divIcon({ className: "", html: '<div class="mk" style="--c:' + (colors[type] || "#a8461f") + '"></div>', iconSize: [26, 26], iconAnchor: [13, 26], popupAnchor: [0, -24] });
      var h = li.querySelector("h3"), p = li.querySelector("p");
      var m = L.marker([+li.dataset.lat, +li.dataset.lon], { icon: icon, title: li.dataset.name, alt: li.dataset.name })
        .bindPopup("<strong>" + h.innerHTML + "</strong><br>" + (p ? p.textContent : ""));
      m._type = type; markers.push(m);
    });
  }
  function apply(f) {
    var pts = [];
    items.forEach(function (li) { li.hidden = !(f === "all" ? true : li.dataset.type === f); });
    markers.forEach(function (m) {
      var show = f === "all" ? m._type !== "trip" || false : m._type === f;
      if (f === "all") show = true;
      if (show) { m.addTo(map); pts.push(m.getLatLng()); } else { m.remove(); }
    });
    if (map && pts.length) {
      if (f === "all") map.setView([+el.dataset.lat, +el.dataset.lon], 14);
      else map.fitBounds(L.latLngBounds(pts).pad(0.25), { maxZoom: 16 });
    }
  }
  if (filters) {
    filters.hidden = false;
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      filters.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      apply(b.dataset.f);
    });
  }
  apply("all");
})();
