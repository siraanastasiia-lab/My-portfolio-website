/* =========================================================
   NEW YEAR THEME (temporary, December 2026)
   Adds to the main page: falling snow, a turning star ornament
   instead of the hero star, a Santa hat on the avatar and a snow cap
   on "Product Designer". Styles are in holiday.css.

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
    addOrnament(hero);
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

  /* ---------- 3. Santa hat on the avatar, 4. snow cap on the label ---------- */
  function addHatAndCap(hero) {
    var intro = hero.querySelector(".hero__intro");
    if (intro) {
      intro.insertAdjacentHTML("beforeend",
        '<svg class="holiday-hat" viewBox="0 0 54 44" aria-hidden="true" focusable="false">' +
          '<path d="M6 34 C 10 16, 24 4, 40 6 C 46 7, 50 12, 48 20 C 44 16, 38 16, 36 22 L 46 34 Z" fill="#6B52F3" stroke="#1A1A1A" stroke-width="1.5" stroke-linejoin="round"/>' +
          '<path d="M3 32 C 18 28, 34 28, 50 33 L 50 41 C 34 37, 18 37, 3 41 Z" fill="#F2F2F2" stroke="#1A1A1A" stroke-width="1.5" stroke-linejoin="round"/>' +
          '<circle cx="47" cy="21" r="5.5" fill="#F2F2F2" stroke="#1A1A1A" stroke-width="1.5"/>' +
        '</svg>');
    }
    var label = hero.querySelector(".hero__label");
    if (label) {
      label.insertAdjacentHTML("beforeend",
        '<svg class="holiday-cap" viewBox="0 0 120 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
          '<path d="M2 16 C 4 6, 14 4, 22 8 C 28 2, 40 2, 46 8 C 54 3, 66 4, 72 9 C 80 2, 94 3, 100 9 C 108 5, 118 8, 118 16 C 100 21, 20 21, 2 16 Z"/>' +
        '</svg>');
    }
  }

  /* ---------- 2. Star ornament on a thread (desktop only) ---------- */
  function addOrnament(hero) {
    var hang = document.createElement("div");
    hang.className = "holiday-hang";
    hang.innerHTML =
      '<span class="holiday-hang__thread" aria-hidden="true"></span>' +
      '<span class="holiday-hang__ring" aria-hidden="true"></span>' +
      '<span class="holiday-hang__cap" aria-hidden="true"></span>' +
      '<button class="holiday-ornament" type="button" aria-label="Spin the Christmas star ornament">' +
        '<span class="holiday-ornament__halo" aria-hidden="true"></span>' +
        '<canvas width="570" height="570" aria-hidden="true"></canvas>' +
      '</button>' +
      twinkle(18, "#FFEA84", "--d: 0ms; left: -40px; top: 185px") +
      twinkle(24, "#D1FD79", "--d: 800ms; right: -42px; top: 96px") +
      twinkle(14, "#8B76FF", "--d: 1500ms; right: 4px; top: 300px");
    hero.insertBefore(hang, hero.firstChild);

    var canvas = hang.querySelector("canvas");
    var fastUntil = 0;
    hang.querySelector(".holiday-ornament").addEventListener("click", function () {
      fastUntil = performance.now() + 2400;   // spins fast for a moment
    });

    var desktop = window.matchMedia("(min-width: 64em)");
    var onScreen = true;
    var running = false;
    var star = makeStar();
    var ang = reduce ? 0.55 : 0;
    var last = performance.now();

    function frame(now) {
      running = false;
      if (!desktop.matches || !onScreen) return;   // not shown: don't draw
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce) ang += dt * (now < fastUntil ? (Math.PI * 2) / 0.7 : (Math.PI * 2) / 6);
      star.draw(canvas, ang, now);
      if (!reduce) loop();
    }
    function loop() {
      if (running) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
        if (onScreen) loop();
      }).observe(hang);
    }
    if (desktop.addEventListener) desktop.addEventListener("change", loop);
    loop();
  }

  function twinkle(size, color, style) {
    return '<svg class="holiday-twinkle" style="' + style + '" width="' + size + '" height="' + size +
      '" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="' + STAR + '" fill="' + color + '"/></svg>';
  }

  /* The 3D star: the logo star's outline in the middle, the front and back
     bulge out to a point, so it has volume. Each small face is shaded by how
     much it faces the light, which is why the shading moves as it turns. */
  function makeStar() {
    var cub = function (a, b, c, d, t) { var u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
    var quarter = [], i, j, k;
    for (i = 0; i < 12; i++) { var t = i / 12; quarter.push([cub(0, 2, 10, 23, t) / 23, cub(-23, -10, -2, 0, t) / 23]); }
    var rim = [];
    for (k = 0; k < 4; k++) quarter.forEach(function (p) { var x = p[0], y = p[1]; for (var j2 = 0; j2 < k; j2++) { var tx = x; x = -y; y = tx; } rim.push([x, y, 0]); });
    var D = 0.42, F = [0, 0, D], B = [0, 0, -D];
    var tris = [];
    for (i = 0; i < rim.length; i++) { var a = rim[i], b = rim[(i + 1) % rim.length]; tris.push([F, a, b]); tris.push([B, b, a]); }
    var tips = [rim[0], rim[12], rim[24], rim[36]];
    var keys = [[107, 82, 243], [255, 234, 132], [209, 253, 121]];   // violet → yellow → lime
    var norm = function (v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
    var L = norm([-0.45, -0.65, 0.62]), H = norm([L[0], L[1], L[2] + 1]);

    return { draw: function (cv, ang, now) {
      var ctx = cv.getContext("2d"), W = cv.width, R = W * 0.44, cx = W / 2, cy = R + 2, f = 4.2;
      var ca = Math.cos(ang), sa = Math.sin(ang), tb = 0.14, cb = Math.cos(tb), sb = Math.sin(tb);
      var rot = function (p) { var x1 = p[0] * ca + p[2] * sa, z1 = -p[0] * sa + p[2] * ca; return [x1, p[1] * cb - z1 * sb, p[1] * sb + z1 * cb]; };
      var proj = function (p) { var s = f / (f - p[2]); return [cx + p[0] * s * R, cy + p[1] * s * R]; };
      // current colour, smoothly cycling every 9 s
      var seg = (now % 9000) / 3000, i0 = Math.floor(seg), ft = 0.5 - 0.5 * Math.cos(Math.PI * (seg - i0));
      var c0 = keys[i0], c1 = keys[(i0 + 1) % 3];
      var base = [0, 1, 2].map(function (q) { return c0[q] + (c1[q] - c0[q]) * ft; });
      ctx.clearRect(0, 0, W, W);
      var faces = [];
      tris.forEach(function (tr) {
        var v = tr.map(rot);
        var e1 = [v[1][0] - v[0][0], v[1][1] - v[0][1], v[1][2] - v[0][2]], e2 = [v[2][0] - v[0][0], v[2][1] - v[0][1], v[2][2] - v[0][2]];
        var n = norm([e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]);
        var c = [(v[0][0] + v[1][0] + v[2][0]) / 3, (v[0][1] + v[1][1] + v[2][1]) / 3, (v[0][2] + v[1][2] + v[2][2]) / 3];
        if (n[0] * c[0] + n[1] * c[1] + n[2] * c[2] < 0) n = [-n[0], -n[1], -n[2]];
        if (n[0] * -c[0] + n[1] * -c[1] + n[2] * (f - c[2]) <= 0) return;   // facing away
        var diff = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]);
        var spec = Math.pow(Math.max(0, n[0] * H[0] + n[1] * H[1] + n[2] * H[2]), 40) * 0.85;
        var kk = 0.5 + 0.62 * diff;
        var col = base.map(function (ch) { return Math.min(255, Math.round(ch * kk + (255 - ch * kk) * spec)); });
        faces.push({ z: c[2], pts: v.map(proj), col: "rgb(" + col.join(",") + ")" });
      });
      faces.sort(function (p, q) { return p.z - q.z; });
      faces.forEach(function (fc) {
        ctx.beginPath(); ctx.moveTo(fc.pts[0][0], fc.pts[0][1]); ctx.lineTo(fc.pts[1][0], fc.pts[1][1]); ctx.lineTo(fc.pts[2][0], fc.pts[2][1]); ctx.closePath();
        ctx.fillStyle = fc.col; ctx.strokeStyle = fc.col; ctx.lineWidth = 0.8; ctx.fill(); ctx.stroke();
      });
      // Silver sequins along the ridges and a few twinkling glints, on the side facing you
      var facing = ca * cb;
      if (Math.abs(facing) > 0.2) {
        var apex = facing > 0 ? F : B;
        var silver = function (x, y, r) { var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, 0, x, y, r); g.addColorStop(0, "#FFFFFF"); g.addColorStop(0.5, "#D9D9D9"); g.addColorStop(1, "#9C9C9C"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };
        var sc = W / 380;
        tips.forEach(function (tip) {
          [0.3, 0.55, 0.78].forEach(function (t) {
            var p = proj(rot([apex[0] + (tip[0] - apex[0]) * t, apex[1] + (tip[1] - apex[1]) * t, apex[2] + (tip[2] - apex[2]) * t]));
            silver(p[0], p[1], (t === 0.55 ? 5 : 3.6) * sc);
          });
        });
        var cc = proj(rot(apex));
        silver(cc[0], cc[1], 7 * sc);
        [[-0.38, -0.3, 0], [0.32, 0.36, 1.9], [0.5, -0.1, 3.4]].forEach(function (g) {
          var al = Math.pow(Math.max(0, Math.sin(now / 700 + g[2])), 4) * Math.min(1, Math.abs(facing) * 2);
          if (al < 0.02) return;
          var p = proj(rot([g[0] * 0.55, g[1] * 0.55, apex[2] * 0.45])), r2 = 9 * W / 380;
          ctx.globalAlpha = al; ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.moveTo(p[0], p[1] - r2); ctx.quadraticCurveTo(p[0] + 1, p[1] - 1, p[0] + r2, p[1]); ctx.quadraticCurveTo(p[0] + 1, p[1] + 1, p[0], p[1] + r2); ctx.quadraticCurveTo(p[0] - 1, p[1] + 1, p[0] - r2, p[1]); ctx.quadraticCurveTo(p[0] - 1, p[1] - 1, p[0], p[1] - r2); ctx.fill(); ctx.globalAlpha = 1;
        });
      }
    } };
  }
})();
