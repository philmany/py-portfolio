/* Red Flood easter egg: triple-click the header logo while at the very top. Desktop only, never saved. */
(function () {
  var brand = document.getElementById("brand");
  if (!brand) return;
  var desktop = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 900px)");
  var clicks = 0, timer = 0, sheets = [];
  function set(on) {
    if (!!window.RF === on) return;
    window.RF = on;
    if (on) sheets = ["flood-tokens.css", "flood-styles.css"].map(function (h) {
      var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/" + h;
      document.head.appendChild(l); return l;
    });
    else sheets.forEach(function (l) { l.remove(); });
    brand.querySelector("img").src = on ? "/flood-logo.svg" : "/logo.svg";
    var ava = document.querySelector(".ava"); if (ava) ava.src = on ? "/img/flood-avatar.jpg" : "/img/avatar.jpg";
    window.dispatchEvent(new CustomEvent("redflood"));
  }
  brand.addEventListener("click", function () {
    clearTimeout(timer);
    if (!desktop.matches || window.scrollY > 1) { clicks = 0; return; }
    if (++clicks === 3) { clicks = 0; set(!window.RF); return; }
    timer = setTimeout(function () { clicks = 0; }, 600);
  });
  desktop.addEventListener("change", function () { if (!desktop.matches) set(false); });
})();
