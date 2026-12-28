/* =========================================================
   NEW YEAR THEME (temporary, December 2026)
   Adds to the main page: falling snow, a Santa hat on the avatar
   and a snow cap on the "Product Designer" pill. Styles are in holiday.css.

   HOW TO TURN IT OFF
   - It switches itself off on END (below): from that day on the site
     looks exactly as before, nothing to do.
   - To switch it off sooner: set ON = false.
   - To remove it for good: delete holiday.css and holiday.js, and the
     two lines that load them in the <head> of index.html
     (marked "NEW YEAR THEME").
   ========================================================= */
(function () {
  var ON = true;                 // false = theme off right away
  var START = "2026-12-01";      // first day of the theme
  var END = "2027-01-04";        // last day of the theme (included); off from Jan 5

  var today = new Date();
  var start = new Date(START + "T00:00:00");
  var end = new Date(END + "T23:59:59");
  if (!ON || today < start || today > end) return;

  document.documentElement.classList.add("holiday");

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SVG = "http://www.w3.org/2000/svg";
  var STAR = "M24 1C26 14 34 22 47 24C34 26 26 34 24 47C22 34 14 26 1 24C14 22 22 14 24 1Z";

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    var hero = document.querySelector(".hero");
    if (!hero) return;   // only the main page has the hero
    addSnow(hero);
    addHatAndCap(hero);
  });

  /* ---------- 1. Falling snow ---------- */
  function addSnow(hero) {
    if (reduce) return;
    // Stable "random" numbers, so the snow is the same on every visit
    var r = function (i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
    var count = window.innerWidth < 768 ? 24 : 46;   // fewer flakes on phones
    var layer = document.createElement("div");
    layer.className = "holiday-snow";
    layer.setAttribute("aria-hidden", "true");
    for (var i = 0; i < count; i++) {
      var star = i % 6 === 0;   // every 6th one is a tiny star
      var size = star ? Math.round(10 + r(i, 2) * 6) : Math.round(3 + r(i, 2) * 5);
      var flake = document.createElement("span");
      flake.className = "holiday-flake";
      flake.style.left = (r(i, 1) * 100).toFixed(2) + "%";
      flake.style.opacity = (0.35 + r(i, 3) * 0.55).toFixed(2);
      flake.style.animationDuration = (9 + r(i, 4) * 10).toFixed(1) + "s";
      flake.style.animationDelay = "-" + (r(i, 5) * 18).toFixed(1) + "s";
      var drift = document.createElement("span");
      drift.className = "holiday-flake__drift";
      drift.style.animationDuration = (2.5 + r(i, 6) * 3).toFixed(1) + "s";
      if (star) {
        drift.innerHTML = '<svg width="' + size + '" height="' + size + '" viewBox="0 0 48 48"><path d="' + STAR + '"/></svg>';
      } else {
        var dot = document.createElement("span");
        dot.className = "holiday-flake__dot";
        dot.style.width = dot.style.height = size + "px";
        drift.appendChild(dot);
      }
      flake.appendChild(drift);
      layer.appendChild(flake);
    }
    document.body.appendChild(layer);

    // Fade the snow out while scrolling down: full snow at the top,
    // gone once the hero has scrolled away; it comes back on the way up
    var ticking = false;
    function fade() {
      ticking = false;
      var range = Math.max(200, hero.offsetTop + hero.offsetHeight);
      var o = Math.max(0, Math.min(1, 1 - window.scrollY / range));
      layer.style.opacity = o.toFixed(3);
      layer.style.visibility = o === 0 ? "hidden" : "";   // nothing to draw when it's gone
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(fade); }
    }, { passive: true });
    fade();
  }

  /* ---------- 2. Santa hat on the avatar, 3. snow cap on the pill ---------- */
  function addHatAndCap(hero) {
    var intro = hero.querySelector(".hero__intro");
    if (intro) {
      intro.insertAdjacentHTML("beforeend",
        '<svg class="holiday-hat" viewBox="0 0 54 44" aria-hidden="true" focusable="false">' +
          '<path d="M6 34 C 10 16, 24 4, 40 6 C 46 7, 50 12, 48 20 C 44 16, 38 16, 36 22 L 46 34 Z" fill="#6B52F3" stroke="#1A1A1A" stroke-width="1.5" stroke-linejoin="round"/>' +
          '<path d="M3 32 C 18 28, 34 28, 50 33 L 50 41 C 34 37, 18 37, 3 41 Z" fill="#F2F2F2" stroke="#1A1A1A" stroke-width="1.5" stroke-linejoin="round"/>' +
          '<circle cx="47" cy="21" r="5.5" fill="#F2F2F2" stroke="#1A1A1A" stroke-width="1.5"/>' +
        '</svg>');
      intro.insertAdjacentHTML("beforeend",
        '<svg class="holiday-cap" viewBox="0 0 120 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
          '<path d="M2 16 C 4 6, 14 4, 22 8 C 28 2, 40 2, 46 8 C 54 3, 66 4, 72 9 C 80 2, 94 3, 100 9 C 108 5, 118 8, 118 16 C 100 21, 20 21, 2 16 Z"/>' +
        '</svg>');
    }
  }
})();
