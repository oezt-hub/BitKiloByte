/* Gemalte Bilder in Bewegung (30.12.2026): Das Einstiegsbild einer Lerneinheit wird im Informationsteil lebendig.
   Inhalt (tools/malanims.js): { t: "anim", kind: "mal", title, szene: SVG, start: { teil: lage }, steps: [Schritt, …], quiz }
   In der Szene: data-s = bewegliches Teil (data-c = "x y" Mitte), data-g darin = bleibt lesbar, wenn das Teil gespiegelt wird; data-k = Schild oder Zeichnung, mit data-h anfangs verborgen.
   lage = [x, y, größe, drehung, deckkraft, spiegel] – x und y sind die Mitte im Bild.
   Schritt: x Text · ort { teil: lage } · an sichtbare Schilder · f { k: Farbe } · blass (Bild tritt zurück)
            flug [{ w: teil, ueber: [[x, y], …], huepf, spiegelt, blitz }] · treff (0 bis 1): ab da erscheint das Neue.
   Jeder Schritt beschreibt den ganzen Zustand, deshalb geht es vor, zurück und zu jedem Schritt. Aussehen und Bedienung wie bei bildanim.js. */
(function (global) {
  "use strict";
  var BL = [], ruhig = global.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function html(b, fmt) {
    var n = BL.indexOf(b); if (n < 0) { BL.push(b); n = BL.length - 1; }
    b.txt = b.steps.map(function (s) { return fmt(s.x); });
    return '<figure class="anim ba ma" data-ma="' + n + '"><div class="an-head"><span class="an-ic">🎬</span><b>' + fmt(b.title) + '</b><span class="an-cnt"></span></div>' +
      '<div class="ma-st">' + b.szene + "</div>" +
      '<div class="ba-sp" aria-live="polite">' + b.txt.map(function (x) { return "<p>" + x + "</p>"; }).join("") + '<div class="ba-q"></div></div>' +
      '<div class="ba-kn no-print"><div class="ba-pk">' + b.steps.map(function (s, i) { return '<button type="button" data-ma-to="' + i + '" aria-label="Schritt ' + (i + 1) + '"><i></i></button>'; }).join("") + "</div>" +
      '<button type="button" class="btn" data-ma-v="-1">◀ Zurück</button><button type="button" class="btn primary ba-play" data-ma-v="0">⏵ Abspielen</button><button type="button" class="btn" data-ma-v="1">Weiter ▶</button></div>' +
      '<details class="an-text"><summary>Alle Schritte zum Nachlesen</summary><ol>' + b.txt.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol></details></figure>";
  }
  function weich(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2; }
  /* glatte Kurve durch alle Punkte (Catmull-Rom), gleichmäßig nach Weglänge */
  function kurve(P) {
    var Q = [], L = [0], i, k;
    for (i = 0; i < P.length - 1; i++) {
      var a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c;
      for (k = i ? 1 : 0; k <= 24; k++) { var t = k / 24, f = function (j) { return .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); }; Q.push([f(0), f(1)]); }
    }
    for (i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
    var ges = L[L.length - 1] || 1;
    return function (t) { var z = t * ges, j = 1; while (j < L.length - 1 && L[j] < z) j++; var u = (z - L[j - 1]) / ((L[j] - L[j - 1]) || 1); return [Q[j - 1][0] + (Q[j][0] - Q[j - 1][0]) * u, Q[j - 1][1] + (Q[j][1] - Q[j - 1][1]) * u]; };
  }

  function start(fig) {
    var b = BL[+fig.dataset.ma]; if (!b || fig.ma) return; fig.ma = true;
    var svg = fig.querySelector(".ma-st svg"), sp = fig.querySelector(".ba-sp"), qbox = fig.querySelector(".ba-q"), texte = sp.querySelectorAll(":scope > p");
    var S = b.steps, n = 0, laeuft = false, uhr = 0, frage = -1, beantwortet = {}, T = {}, jetzt = {}, lauf = null, bild = 0;
    svg.querySelectorAll("[data-s]").forEach(function (e) { var c = e.dataset.c.split(" "); T[e.dataset.s] = { e: e, c: [+c[0], +c[1]] }; });
    function ziel(i, w) { var o = (S[i].ort || {})[w] || (b.start || {})[w] || T[w].c, c = T[w].c; return [o[0] == null ? c[0] : o[0], o[1] == null ? c[1] : o[1], o[2] == null ? 1 : o[2], o[3] || 0, o[4] == null ? 1 : o[4], o[5] || 1]; }
    function setze(w, z) { var t = T[w]; jetzt[w] = z; t.e.setAttribute("transform", "translate(" + z[0].toFixed(1) + " " + z[1].toFixed(1) + ") rotate(" + z[3].toFixed(2) + ") scale(" + (z[2] * z[5]).toFixed(3) + " " + z[2].toFixed(3) + ") translate(" + -t.c[0] + " " + -t.c[1] + ")"); var g = t.e.querySelector("[data-g]"); if (g) g.setAttribute("transform", z[5] < 0 ? "translate(" + 2 * t.c[0] + " 0) scale(-1 1)" : ""); t.e.style.opacity = z[4]; t.e.style.visibility = z[4] < .01 ? "hidden" : ""; }
    function schilder(i) {
      var s = S[i];
      svg.querySelectorAll("[data-k]").forEach(function (e) {
        var k = e.dataset.k, c = (s.f || {})[k];
        ["w", "p", "g", "r", "aus", "weg"].forEach(function (x) { e.classList.toggle(x, x === c); });
        if (e.dataset.h != null) e.classList.toggle("da", (s.an || []).indexOf(k) >= 0);
      });
      svg.classList.toggle("blass", !!s.blass);
    }
    function fest() { cancelAnimationFrame(bild); lauf = null; svg.classList.remove("fliegt"); Object.keys(T).forEach(function (w) { setze(w, ziel(n, w)); }); schilder(n); }
    function bewege(vor) {
      var s = S[n], F = {}, dauer = 0; cancelAnimationFrame(bild);
      if (vor) (s.flug || []).forEach(function (f, i) { F[f.w] = { f: f, los: (f.los || 0) + i * (s.takt || 0) }; });
      var W = Object.keys(T).map(function (w) {
        var a = jetzt[w], z = ziel(n, w), x = F[w], o = { w: w, a: a, z: z, los: 0, d: 700 };
        if (x) { if (x.f.ab) a = o.a = ziel2(w, x.f.ab); o.f = x.f; o.los = x.los; o.d = x.f.dauer || 2100; o.k = kurve([[a[0], a[1]]].concat(x.f.ueber || [], [[z[0], z[1]]])); }
        dauer = Math.max(dauer, o.los + o.d); return o;
      });
      var hat = vor && s.flug; if (!hat) schilder(n);
      lauf = { W: W, t: 0, z: 0, dauer: dauer, treff: hat ? (s.treff == null ? .9 : s.treff) * dauer : -1 };
      svg.classList.toggle("fliegt", !!hat); los();
    }
    function ziel2(w, o) { return [o[0], o[1], o[2] == null ? 1 : o[2], o[3] || 0, o[4] == null ? 1 : o[4], o[5] || 1]; }
    function los() { if (lauf) { lauf.z = 0; bild = requestAnimationFrame(takt); } }
    function takt(z) {
      if (!lauf) return; if (!fig.isConnected) { lauf = null; return; }
      lauf.t += lauf.z ? Math.min(60, z - lauf.z) : 0; lauf.z = z;
      if (lauf.treff >= 0 && lauf.t >= lauf.treff) { lauf.treff = -1; schilder(n); }
      lauf.W.forEach(function (o) {
        var t = Math.max(0, Math.min(1, (lauf.t - o.los) / o.d)), u = weich(t), a = o.a, e = o.z, m = function (i, v) { return a[i] + (e[i] - a[i]) * v; }, p = o.k ? o.k(u) : [m(0, u), m(1, u)], f = o.f || {};
        var deck = m(4, u), sx = m(5, u);
        if (o.f) { deck = t <= 0 ? a[4] : t >= 1 ? e[4] : f.blitz ? Math.min(1, t / .08, (1 - t) / .08) : a[4] < e[4] ? a[4] + (e[4] - a[4]) * Math.min(1, t / .12) : a[4] > e[4] ? e[4] + (a[4] - e[4]) * Math.min(1, (1 - t) / .12) : a[4]; sx = f.spiegelt == null ? (u < .5 ? a[5] : e[5]) : a[5] + (e[5] - a[5]) * Math.max(0, Math.min(1, (u - f.spiegelt) / .1 + .5)); if (Math.abs(sx) < .15) sx = sx < 0 ? -.15 : .15; }
        var auf = f.huepf ? Math.abs(Math.sin(u * Math.PI * f.huepf)) : 0, g = f.bogen ? m(2, u) + (f.bogen - Math.max(a[2], e[2])) * Math.sin(Math.PI * u) : m(2, u);
        setze(o.w, [p[0], p[1] - auf * 34 * g, g, m(3, u) + (f.huepf ? Math.sin(u * Math.PI * f.huepf) * 5 : 0) + (f.dreh || 0) * Math.sin(u * Math.PI), deck, sx]);
      });
      if (lauf.t >= lauf.dauer) { fest(); rahmen(); if (laeuft) warte(); return; }
      bild = requestAnimationFrame(takt);
    }
    function hoehe() { var h = 0; texte.forEach(function (p) { h = Math.max(h, p.offsetHeight); }); if (frage >= 0) h = Math.max(h, qbox.offsetHeight); var c = getComputedStyle(sp); sp.style.height = h + parseFloat(c.paddingTop) + parseFloat(c.paddingBottom) + "px"; }
    function rahmen() {
      texte.forEach(function (p, i) { p.classList.toggle("da", i === n && frage < 0); p.toggleAttribute("aria-hidden", i !== n || frage >= 0); });
      qbox.classList.toggle("da", frage >= 0);
      fig.querySelectorAll("[data-ma-to]").forEach(function (e, i) { e.className = i === n ? "an" : i < n ? "voll" : ""; if (i === n) e.setAttribute("aria-current", "step"); else e.removeAttribute("aria-current"); });
      fig.querySelector(".an-cnt").textContent = "Schritt " + (n + 1) + " von " + S.length;
      fig.querySelector('[data-ma-v="-1"]').disabled = n === 0 && frage < 0;
      fig.querySelector('[data-ma-v="1"]').disabled = n === S.length - 1 || frage >= 0;
      var p = fig.querySelector(".ba-play"); p.disabled = frage >= 0; p.textContent = laeuft ? "⏸ Anhalten" : n === S.length - 1 && !lauf ? "↺ Von vorn" : "⏵ Abspielen";
      hoehe();
    }
    function frageHtml(k) {
      var q = b.quiz[k], a = beantwortet[k];
      qbox.innerHTML = '<div class="an-quiz"><b>🤔 Kurz vorhersagen:</b> ' + q.q + '<div class="an-qopts">' + q.opts.map(function (o, i) { return '<button type="button" class="an-qo' + (a == null ? "" : i === q.ok ? " ok" : i === a ? " bad" : "") + '" data-ma-a="' + i + '"' + (a == null ? "" : " disabled") + ">" + esc(o) + "</button>"; }).join("") + "</div>" +
        (a == null ? '<p class="an-qskip"><button type="button" class="linkbtn" data-ma-a="-1">ohne Tipp weiter</button></p>' : '<p class="an-qfb">' + (a === q.ok ? "✓ Richtig! " : "Nicht ganz. ") + esc(q.why) + ' <button type="button" class="btn small primary" data-ma-a="weiter">Weiter ▶</button></p>') + "</div>";
    }
    function geh(i) {
      var vor = i === n + 1; clearTimeout(uhr);
      if (lauf) fest();
      if (vor && b.quiz && b.quiz[i] && beantwortet[i] == null) { laeuft = false; frage = i; frageHtml(i); rahmen(); return; }
      frage = -1; n = i;
      if (ruhig.matches) { fest(); if (laeuft) warte(); } else bewege(vor);
      rahmen();
    }
    function warte() { clearTimeout(uhr); if (n === S.length - 1) { laeuft = false; rahmen(); return; } uhr = setTimeout(function () { if (fig.isConnected) geh(n + 1); }, 1800 + texte[n].textContent.length * 34); }
    function halt() { laeuft = false; clearTimeout(uhr); }
    fig.addEventListener("click", function (ev) {
      var e = ev.target.closest("[data-ma-v],[data-ma-to],[data-ma-a]"); if (!e || e.disabled) return;
      if (e.dataset.maA != null) { var a = e.dataset.maA; if (a === "weiter" || a === "-1") { if (a === "-1") beantwortet[frage] = -1; geh(frage); } else { beantwortet[frage] = +a; frageHtml(frage); hoehe(); } return; }
      if (e.dataset.maTo != null) { halt(); var i = +e.dataset.maTo; frage = -1; if (i !== n) geh(i); else { fest(); rahmen(); } return; }
      var v = +e.dataset.maV;
      if (v) { halt(); if (v < 0 && frage >= 0) { frage = -1; rahmen(); return; } if (S[n + v]) geh(n + v); return; }
      if (laeuft) { halt(); cancelAnimationFrame(bild); svg.classList.add("steht"); rahmen(); return; }
      laeuft = true; svg.classList.remove("steht");
      if (lauf) { los(); rahmen(); } else geh(n === S.length - 1 ? 0 : n + 1);
    });
    fest(); rahmen();
    if (global.ResizeObserver) new ResizeObserver(hoehe).observe(svg);
  }
  function suche() { document.querySelectorAll("figure[data-ma]").forEach(function (f) { if (!f.ma) start(f); }); }
  new MutationObserver(suche).observe(document.documentElement, { childList: true, subtree: true });
  global.MalAnim = { html: html };
})(window);
