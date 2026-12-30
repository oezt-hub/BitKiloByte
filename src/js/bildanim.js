/* Bild-Animationen (30.12.2026): zeigen, was sich bewegt – Werte, Verweise, Zeiger, Zeilen.
   Inhalt: { t: "anim", kind: "bild", title, szene: HTML, steps: [Schritt, …], pfeile: { name: [von, nach, farbe] }, quiz: { schritt: { q, opts, ok, why } } }
   In der Szene: data-k = Kasten oder Text, data-z = Codezeile, data-m = Rahmen (Methode, Objekt), data-h = anfangs verborgen,
                 data-w = beweglich, data-p = Platz für Bewegliches, .ba-b = Bereich mit gleitender Zeilenmarkierung.
   Schritt: x Text · z markierte Zeilen · m hervorgehobene Rahmen · f { k: Farbe } · t { k: Text } · an sichtbar · ort { w: p } · pf Pfeile · flug [[Text, von, nach, Farbe]]
   Jeder Schritt beschreibt den ganzen Zustand. Deshalb geht es vor, zurück und zu jedem Schritt, und alle Wechsel laufen weich. */
(function (global) {
  "use strict";
  var BL = [], ruhig = global.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function html(b, fmt) {
    var n = BL.indexOf(b); if (n < 0) { BL.push(b); n = BL.length - 1; }
    b.txt = b.steps.map(function (s) { return fmt(s.x); });
    return '<figure class="anim ba" data-ba="' + n + '"><div class="an-head"><span class="an-ic">🎬</span><b>' + fmt(b.title) + '</b><span class="an-cnt"></span></div>' +
      '<div class="ba-st">' + b.szene + '<svg class="ba-pf" aria-hidden="true"></svg></div>' +
      '<div class="ba-sp" aria-live="polite">' + b.txt.map(function (x) { return "<p>" + x + "</p>"; }).join("") + '<div class="ba-q"></div></div>' +
      '<div class="ba-kn no-print"><div class="ba-pk">' + b.steps.map(function (s, i) { return '<button type="button" data-ba-to="' + i + '" aria-label="Schritt ' + (i + 1) + '"><i></i></button>'; }).join("") + "</div>" +
      '<button type="button" class="btn" data-ba-v="-1">◀ Zurück</button><button type="button" class="btn primary ba-play" data-ba-v="0">⏵ Abspielen</button><button type="button" class="btn" data-ba-v="1">Weiter ▶</button></div>' +
      '<details class="an-text"><summary>Alle Schritte zum Nachlesen</summary><ol>' + b.txt.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol></details></figure>";
  }

  function start(fig) {
    var b = BL[+fig.dataset.ba]; if (!b || fig.ba) return;
    var st = fig.querySelector(".ba-st"), svg = fig.querySelector(".ba-pf"), sp = fig.querySelector(".ba-sp"), qbox = fig.querySelector(".ba-q"), texte = sp.querySelectorAll(":scope > p");
    var S = b.steps, n = 0, laeuft = false, uhr = 0, flug = null, frage = -1, beantwortet = {}, K = {}, NS = "http://www.w3.org/2000/svg";
    var alle = function (s) { return Array.prototype.slice.call(st.querySelectorAll(s)); };
    fig.ba = true;

    /* Vorbereiten: alle Texte, die ein Kasten im Lauf zeigt, liegen übereinander. So bleibt der Platz gleich und der Wechsel ist ein weiches Überblenden. */
    alle("[data-k]").forEach(function (e) {
      var k = e.dataset.k, v = [e.innerHTML], t0 = e.textContent; K[k] = e; e.klasse = e.className;
      var tx = [t0]; S.forEach(function (s) { if (s.t && s.t[k] != null && tx.indexOf(s.t[k]) < 0) { tx.push(s.t[k]); v.push(esc(s.t[k])); } });
      e.texte = tx; if (tx.length > 1) { e.classList.add("ba-mt"); e.klasse = e.className; e.innerHTML = v.map(function (x, i) { return "<span" + (i ? "" : ' class="da"') + ">" + x + "</span>"; }).join(""); }
    });
    alle(".ba-b").forEach(function (e) { var m = document.createElement("i"); m.className = "ba-mark"; e.prepend(m); });
    alle("[data-w]").forEach(function (e) { e.heim = e.parentNode; });
    var PF = {}; Object.keys(b.pfeile || {}).forEach(function (p) {
      var g = document.createElementNS(NS, "g"); g.setAttribute("class", "ba-pfeil " + (b.pfeile[p][2] || "w"));
      g.innerHTML = '<path class="l" pathLength="1"/><path class="s"/>'; svg.appendChild(g); PF[p] = g;
    });

    function mass() { return fig.getBoundingClientRect().width / fig.offsetWidth || 1; } // große Bildschirme vergrößern die Seite
    function lage(e) { var r = e.getBoundingClientRect(), s = st.getBoundingClientRect(), f = mass(); return { x: (r.left - s.left) / f, y: (r.top - s.top) / f, b: r.width / f, h: r.height / f }; }
    function pfeile() {
      Object.keys(PF).forEach(function (p) {
        var a = lage(K[b.pfeile[p][0]]), z = lage(K[b.pfeile[p][1]]), x1, y1, x2, y2, d, s;
        if (!a.b || !z.b) return; PF[p].style.display = "";
        if (a.x + a.b <= z.x + 4) { x1 = a.x + a.b + 2; y1 = a.y + a.h / 2; x2 = z.x - 3; y2 = z.y + z.h / 2; var w = x2 - x1; d = "M" + x1 + " " + y1 + "C" + (x1 + w * .72) + " " + y1 + " " + (x1 + w * .6) + " " + y2 + " " + (x2 - 8) + " " + y2; s = "M" + (x2 - 10) + " " + (y2 - 6) + "L" + x2 + " " + y2 + "L" + (x2 - 10) + " " + (y2 + 6) + "Z"; }
        else if (z.x + z.b <= a.x - 4) { x1 = a.x - 2; y1 = a.y + a.h / 2; x2 = z.x + z.b + 3; y2 = z.y + z.h / 2; var v = x1 - x2; d = "M" + x1 + " " + y1 + "C" + (x1 - v * .72) + " " + y1 + " " + (x1 - v * .6) + " " + y2 + " " + (x2 + 8) + " " + y2; s = "M" + (x2 + 10) + " " + (y2 - 6) + "L" + x2 + " " + y2 + "L" + (x2 + 10) + " " + (y2 + 6) + "Z"; }
        else { x1 = a.x + a.b + 2; y1 = a.y + a.h / 2; x2 = z.x + z.b + 3; y2 = z.y + z.h / 2; var r = Math.max(x1, x2) + 16; PF[p].style.display = r > st.offsetWidth ? "none" : ""; d = "M" + x1 + " " + y1 + "C" + r + " " + y1 + " " + r + " " + y2 + " " + (x2 + 8) + " " + y2; s = "M" + (x2 + 10) + " " + (y2 - 6) + "L" + x2 + " " + y2 + "L" + (x2 + 10) + " " + (y2 + 6) + "Z"; }
        PF[p].children[0].setAttribute("d", d); PF[p].children[1].setAttribute("d", s);
      });
    }
    function marken(s) {
      alle(".ba-b").forEach(function (e) {
        var m = e.firstChild, z = Array.prototype.filter.call(e.querySelectorAll("[data-z]"), function (x) { return (s.z || []).indexOf(x.dataset.z) >= 0; })[0];
        if (!z) { m.classList.remove("da"); return; }
        if (!m.classList.contains("da")) { m.style.transition = "none"; }
        m.style.transform = "translateY(" + z.offsetTop + "px)"; m.style.height = z.offsetHeight + "px";
        if (m.style.transition) { m.offsetWidth; m.style.transition = ""; }
        m.classList.add("da");
      });
    }
    /* halten: Kästen, die noch den alten Stand zeigen, bis der fliegende Wert ankommt */
    function zeige(i, halten) {
      var s = S[i], alt = halten ? S[i - 1] : s, h = halten || [], q = function (k) { return h.indexOf(k) >= 0 ? alt : s; };
      var W = alle("[data-w]"), vor = W.map(function (e) { return e.getBoundingClientRect(); }), f = mass();
      marken(s);
      alle("[data-m]").forEach(function (e) { e.classList.toggle("an", (s.m || []).indexOf(e.dataset.m) >= 0); });
      Object.keys(K).forEach(function (k) {
        var e = K[k], u = q(k), c = (u.f || {})[k];
        e.className = e.klasse + (c ? " " + c : "") + (e.dataset.h != null && (u.an || []).indexOf(k) >= 0 ? " da" : "");
        if (e.texte.length > 1) { var t = u.t && u.t[k] != null ? e.texte.indexOf(u.t[k]) : 0; Array.prototype.forEach.call(e.children, function (x, j) { x.classList.toggle("da", j === t); x.toggleAttribute("aria-hidden", j !== t); }); }
      });
      Object.keys(PF).forEach(function (p) { PF[p].classList.toggle("da", (s.pf || []).indexOf(p) >= 0); });
      /* Bewegliches an seinen Platz setzen und den Weg dorthin zeigen */
      var um = false;
      W.forEach(function (e) { var p = (s.ort || {})[e.dataset.w], ziel = p ? st.querySelector('[data-p="' + p + '"]') : e.heim; if (e.parentNode !== ziel) { ziel.appendChild(e); um = true; } });
      if (um) W.forEach(function (e, j) {
        (e.getAnimations ? e.getAnimations() : []).forEach(function (a) { if (a.ba) a.cancel(); });
        var r = e.getBoundingClientRect(), dx = (vor[j].left - r.left) / f, dy = (vor[j].top - r.top) / f;
        if ((Math.abs(dx) > 1 || Math.abs(dy) > 1) && e.animate && !ruhig.matches) e.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 850, easing: "cubic-bezier(.45,.05,.25,1)" }).ba = true;
      });
    }
    function hoehe() { // Textfeld: so hoch wie der längste Text, für eine Frage gleitet es auf
      var h = 0; texte.forEach(function (p) { h = Math.max(h, p.offsetHeight); });
      if (frage >= 0) h = Math.max(h, qbox.offsetHeight);
      var c = getComputedStyle(sp); sp.style.height = h + parseFloat(c.paddingTop) + parseFloat(c.paddingBottom) + "px";
    }
    function rahmen() {
      texte.forEach(function (p, i) { p.classList.toggle("da", i === n && frage < 0); p.toggleAttribute("aria-hidden", i !== n || frage >= 0); });
      qbox.classList.toggle("da", frage >= 0);
      fig.querySelectorAll("[data-ba-to]").forEach(function (e, i) { if (e.closest(".ba-pk")) { e.className = i === n ? "an" : i < n ? "voll" : ""; if (i === n) e.setAttribute("aria-current", "step"); else e.removeAttribute("aria-current"); } });
      fig.querySelector(".an-cnt").textContent = "Schritt " + (n + 1) + " von " + S.length;
      fig.querySelector('[data-ba-v="-1"]').disabled = n === 0 && frage < 0;
      fig.querySelector('[data-ba-v="1"]').disabled = n === S.length - 1 || frage >= 0;
      var p = fig.querySelector(".ba-play"); p.disabled = frage >= 0; p.textContent = laeuft ? "⏸ Anhalten" : n === S.length - 1 ? "↺ Von vorn" : "⏵ Abspielen";
      hoehe();
    }
    function weg() { if (!flug) return; var F = flug; flug = null; F.forEach(function (x) { x.a.onfinish = null; x.c.classList.add("weg"); setTimeout(function () { x.c.remove(); }, 280); }); }
    function frageHtml(k) {
      var q = b.quiz[k], a = beantwortet[k];
      qbox.innerHTML = '<div class="an-quiz"><b>🤔 Kurz vorhersagen:</b> ' + q.q + '<div class="an-qopts">' + q.opts.map(function (o, i) { return '<button type="button" class="an-qo' + (a == null ? "" : i === q.ok ? " ok" : i === a ? " bad" : "") + '" data-ba-a="' + i + '"' + (a == null ? "" : " disabled") + ">" + esc(o) + "</button>"; }).join("") + "</div>" +
        (a == null ? '<p class="an-qskip"><button type="button" class="linkbtn" data-ba-a="-1">ohne Tipp weiter</button></p>' : '<p class="an-qfb">' + (a === q.ok ? "✓ Richtig! " : "Nicht ganz. ") + esc(q.why) + ' <button type="button" class="btn small primary" data-ba-a="weiter">Weiter ▶</button></p>') + "</div>";
    }
    function geh(ziel) {
      var vor = ziel === n + 1, s = S[ziel];
      clearTimeout(uhr);
      if (vor && b.quiz && b.quiz[ziel] && beantwortet[ziel] == null) { if (flug) { weg(); zeige(n); } laeuft = false; frage = ziel; frageHtml(ziel); rahmen(); return; }
      if (flug) { weg(); zeige(n); }
      frage = -1; n = ziel;
      if (!vor || !s.flug || ruhig.matches || !st.animate) { zeige(n); rahmen(); if (laeuft) warte(); return; }
      zeige(n, s.flug.map(function (x) { return x[2]; }).concat(s.halt || []));
      rahmen();
      var offen = s.flug.length;
      flug = s.flug.map(function (x, nr) {
        var c = document.createElement("span"), A = lage(K[x[1]]), B = lage(K[x[2]]); c.className = "ba-flug " + x[3]; c.textContent = x[0]; c.setAttribute("aria-hidden", "true"); st.appendChild(c);
        var w = c.offsetWidth, h = c.offsetHeight, a = [A.x + A.b / 2 - w / 2, A.y + A.h / 2 - h / 2], z = [B.x + B.b / 2 - w / 2, B.y + B.h / 2 - h / 2], P = function (p, g) { return "translate(" + p[0] + "px," + p[1] + "px) scale(" + g + ")"; };
        var an = c.animate([{ transform: P(a, 1), opacity: 0 }, { transform: P(a, 1.18), opacity: 1, offset: .16, easing: "cubic-bezier(.45,.05,.3,1)" }, { transform: P(z, 1.18), opacity: 1, offset: .86 }, { transform: P(z, 1), opacity: 1 }], { duration: 2000, delay: 450 + nr * 260, fill: "both" });
        an.onfinish = function () { if (--offen) return; weg(); zeige(n); if (laeuft) warte(); };
        return { a: an, c: c };
      });
    }
    function warte() { // Lesezeit nach Textlänge
      clearTimeout(uhr);
      if (n === S.length - 1) { laeuft = false; rahmen(); return; }
      uhr = setTimeout(function () { if (fig.isConnected) geh(n + 1); }, 2000 + texte[n].textContent.length * 38);
    }
    function halt() { laeuft = false; clearTimeout(uhr); }
    fig.addEventListener("click", function (ev) {
      var e = ev.target.closest("[data-ba-v],[data-ba-to],[data-ba-a]"); if (!e || e.disabled) return;
      if (e.dataset.baA != null) {
        var a = e.dataset.baA; if (a === "weiter" || a === "-1") { if (a === "-1") beantwortet[frage] = -1; geh(frage); } else { beantwortet[frage] = +a; frageHtml(frage); hoehe(); }
        return;
      }
      if (e.dataset.baTo != null) { halt(); frage = -1; var i = +e.dataset.baTo; if (i !== n) geh(i); else { weg(); zeige(n); rahmen(); } return; }
      var v = +e.dataset.baV;
      if (v) { halt(); if (v < 0 && frage >= 0) { frage = -1; rahmen(); return; } if (S[n + v]) geh(n + v); return; }
      if (laeuft) { halt(); if (flug) flug.forEach(function (x) { x.a.pause(); }); rahmen(); return; }
      laeuft = true;
      if (flug) { flug.forEach(function (x) { x.a.play(); }); rahmen(); } else geh(n === S.length - 1 ? 0 : n + 1);
    });
    var br = 0; function neu() { var w = st.offsetWidth; if (!w || w === br) return; br = w; if (flug) { weg(); zeige(n); if (laeuft) warte(); } st.classList.add("ruhe"); marken(S[n]); pfeile(); hoehe(); st.offsetWidth; st.classList.remove("ruhe"); }
    zeige(0); rahmen();
    if (global.ResizeObserver) new ResizeObserver(neu).observe(st); else { neu(); addEventListener("resize", neu); }
    fig.baTest = { geh: geh, schritt: function () { return n; } };
  }
  function suche() { document.querySelectorAll("figure[data-ba]").forEach(function (f) { if (!f.ba) start(f); }); }
  new MutationObserver(suche).observe(document.documentElement, { childList: true, subtree: true });
  global.BildAnim = { html: html };
})(window);
