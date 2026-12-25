  /* ==== v15 BEGIN ==== */
  /* ==========================================================
     Version 15 (25.12.2026): Startseite „Heute zuerst“, Auftragsbrett, Überblick mit Bildern
     – #karte      Startseite: aktuelle Lerneinheit, laufender Auftrag, das ganze Schuljahr
     – #schuljahr  Auftragsbrett: je Reihe Bild, Problem und Person, Lerneinheiten und Fachbegriffe zum Aufklappen
     – #karte-uml  bisherige Karte als Klassendiagramm (renderMapUml)
     – Überblick der Schülerversion: Problem und Person je Reihe, ein Bild nur bei der aktuellen Reihe.
       Keine Häkchen: Ein Paket kennt in SCORM 1.2 nur seinen eigenen Stand. Die Kopie im Browser (localStorage) fehlt an einem anderen Rechner
     Bild, Problem, Person und Fachbegriffe stehen in src/data/course.js im Feld „karte“ jeder Reihe.
     Eingesetzt mit tools/splice_v15.py (nicht direkt in app.js ändern). */
  function kurzId(id) { return id.split("-")[1]; }
  function reiheTitel15(r) { return r.titel.replace(/^Wenn Zeit bleibt:\s*/, ""); }
  function bild15(name, ersatz) { var I = window.IMAGES || {}; return "img/" + (I[name] || I[ersatz] || name + ".webp"); } // ohne eigenes Bild (12.2-A5) das Bild der Reihe
  /* Aktuelle Lerneinheit laut Plan. Steht dort gerade ein Puffer oder eine Wiederholung, zählt die nächste Lerneinheit. */
  function hier15() {
    if (P) { var f = folge(); for (var i = hereIdx(); i < f.length; i++) if (f[i].typ === "blatt") return { id: f[i].id, idx: i, puffer: i > hereIdx() ? entryTitle(f[hereIdx()]) : "" }; }
    var n = nextOpen(); return { id: n, idx: -1, puffer: "" };
  }
  function stand15(id, hier) {
    if (id === hier.id) return "now";
    if (P) { var f = folge(); for (var i = 0; i < f.length; i++) if (f[i].id === id && f[i].typ === "blatt") return i < hier.idx ? "past" : "next"; }
    return SB(id).st === "sitzt" ? "past" : "next";
  }
  var STAND15 = { now: "hier sind wir", past: "schon behandelt", next: "kommt noch" };
  function reserve15(id) { return sheetMeta(id).ds === "Reserve" ? ' <span class="res13" title="Nur, wenn im Schuljahr Zeit bleibt">Reserve</span>' : ""; }
  function punkte15(r, hier) {
    var past = r.blaetter.filter(function (b) { return stand15(b, hier) === "past"; }).length;
    return '<span class="s15-dots" role="img" aria-label="' + past + " von " + r.blaetter.length + ' Lerneinheiten behandelt">' + r.blaetter.map(function (b) { return '<i class="' + stand15(b, hier) + '"></i>'; }).join("") + "</span>";
  }
  function renderMap() {
    var ha = location.hash.replace(/^#\/?/, "");
    if (ha === "karte-uml") { renderMapUml(); return; }
    if (ha === "schuljahr") { renderSchuljahr15(); return; }
    renderStart15();
  }

  /* ---------- Startseite ---------- */
  function renderStart15() {
    document.title = NAME + " – Wirtschaftsinformatik";
    var hier = hier15(), meta = sheetMeta(hier.id), ro = reiheOf(hier.id), r = ro.r, k = r.karte || {}, lb = CFG.lehrkraft;
    var h = topbar([["Start", "#karte"]]) + '<main class="s15"><h1 class="sr-only">' + esc(NAME) + " Startseite</h1>";
    if (teacher() && !(S.ui && S.ui.guide)) h += '<div class="guide-banner no-print">❓ Neu in ByteBach? <button class="btn small primary" data-act="guide">Kurzanleitung öffnen</button><button class="btn small" data-act="guideno">ausblenden</button></div>';
    h += '<section class="s15-hero"><a class="s15-hb" href="#' + hier.id + '" tabindex="-1" aria-hidden="true"><img src="' + bild15("IMG-" + hier.id + "-01", k.bild) + '" alt=""></a><div class="s15-ht"><div>';
    h += '<p class="s15-k">📍 ' + (P ? "Hier sind wir" + (KLASSEN.length > 1 ? " · " + esc(S.k) : "") : "Hier geht es weiter") + "</p>";
    h += "<h2>" + esc(meta.titel) + "</h2><p class=\"s15-w\">Auftrag von " + esc((k.wer || "").replace(/^Herr /, "Herrn ")) + "</p>";
    if (lb && teacher() && meta.thema) h += '<p class="s15-th">Fachthema: ' + esc(meta.thema) + "</p>";
    if (hier.puffer) h += '<p class="s15-th">Vorher im Plan: ' + esc(hier.puffer) + "</p>";
    h += '</div><p class="s15-btns"><a class="s15-go" href="#' + hier.id + '">Lerneinheit ' + esc(kurzId(hier.id)) + " öffnen →</a>" + (P ? '<button class="btn" data-act="plan">🧭 Reihenplan</button>' : "") + "</p></div></section>";
    h += '<h2 class="s15-h">' + (r.optional ? "Zusatzauftrag" : "Laufender Auftrag") + ": " + esc(reiheTitel15(r)) + '</h2><div class="s15-steps">' + r.blaetter.map(function (b) {
      var s = stand15(b, hier);
      return '<a class="s15-st ' + s + '" href="#' + b + '"' + (s === "now" ? ' aria-current="step"' : "") + '><img src="' + bild15("IMG-" + b + "-01", k.bild) + '" alt="" loading="lazy"><span class="s15-id" title="' + STAND15[s] + '">' + (s === "past" ? "✓ " : "") + esc(kurzId(b)) + '</span><span class="s15-t">' + esc(sheetMeta(b).titel) + reserve15(b) + "</span></a>"; }).join("") + "</div>";
    h += '<div class="s15-hh"><h2 class="s15-h">Das ganze Schuljahr</h2><a class="btn" href="#schuljahr">Alle Aufträge ansehen →</a></div><div class="s15-year">';
    C.halbjahre.forEach(function (hj) { hj.reihen.forEach(function (x) {
      h += '<a class="s15-y' + (x.id === r.id ? " now" : "") + (x.optional ? " opt" : "") + '" style="--c:var(--' + x.farbe + ')" href="#schuljahr" data-r15="' + x.id + '"><small>' + esc(hj.id + " · " + (x.optional ? "Zusatz" : rLong(x))) + "</small><b>" + esc(reiheTitel15(x)) + "</b>" + punkte15(x, hier) + "</a>";
    }); });
    h += "</div>" + mapTools([], { ids: [] }) + "</main>";
    app.innerHTML = h;
  }

  /* ---------- Auftragsbrett ---------- */
  var ziel15 = null; // Reihe, die nach einem Klick auf der Startseite aufgeklappt erscheint
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("[data-r15]"); if (a) ziel15 = a.dataset.r15; }, true);
  function karte15(r, hier) {
    var k = r.karte || {}, on = r.blaetter.indexOf(hier.id) >= 0, lb = CFG.lehrkraft;
    var h = '<article class="s15-c' + (on ? " now" : "") + (r.optional ? " opt" : "") + '" id="auftrag-' + r.id + '" style="--c:var(--' + r.farbe + ')"><div class="s15-cb"><img src="' + bild15(k.bild) + '" alt="" loading="lazy">' + (on ? '<span class="s15-pin">📍 Hier sind wir</span>' : "") + "</div>";
    h += '<div class="s15-ct"><small>' + esc(rLong(r)) + "</small><h3>" + esc(reiheTitel15(r)) + "</h3><p>" + esc(k.problem) + '</p><p class="s15-w">' + esc(k.wer) + "</p>" + punkte15(r, hier) + "</div>";
    h += '<details class="s15-d"' + (ziel15 === r.id ? " open" : "") + "><summary>" + r.blaetter.length + " Lerneinheiten" + (lb ? " und Fachbegriffe" : "") + "</summary><ol>" + r.blaetter.map(function (b) {
      var s = stand15(b, hier), m = sheetMeta(b), st = SB(b).st;
      return '<li class="' + s + '"><a href="#' + b + '"><span class="mono">' + esc(kurzId(b)) + "</span><span>" + esc(m.titel) + (s === "past" ? ' <span class="s15-ok" title="' + STAND15.past + '">✓</span>' : s === "now" ? " 📍" : "") + (st !== "offen" ? ' <span class="s15-lst">' + esc(STATUS[st]) + "</span>" : "") + reserve15(b) + (lb && m.thema ? "<small>" + esc(m.thema) + "</small>" : "") + "</span></a></li>"; }).join("") + "</ol>";
    if (lb && k.begriffe) h += '<p class="s15-bg"><b>Fachbegriffe</b> ' + k.begriffe.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join(" ") + "</p>";
    return h + "</details></article>";
  }
  function renderSchuljahr15() {
    document.title = "Das ganze Schuljahr – " + NAME;
    var hier = hier15(), h = topbar([["Start", "#karte"], ["Das ganze Schuljahr", "#schuljahr"]]) + '<main class="s15"><div class="s15-hh top"><h1>Die Aufträge der wheresoft GmbH</h1><button class="btn" data-act="alle15">Alle aufklappen</button></div>';
    C.halbjahre.forEach(function (hj) {
      h += '<h2 class="s15-h">' + esc(hj.titel) + '</h2><div class="s15-board">' + hj.reihen.map(function (r) { return karte15(r, hier); }).join("") + "</div>";
    });
    h += '<p class="s15-alt no-print"><a href="#karte-uml">Bisherige Karte als Klassendiagramm ansehen</a></p></main>';
    app.innerHTML = h;
    var z = ziel15 && document.getElementById("auftrag-" + ziel15); ziel15 = null;
    window.scrollTo(0, 0);
    if (z) requestAnimationFrame(function () { z.scrollIntoView({ block: "start" }); });
  }
  ACT.alle15 = function (el) {
    var ds = document.querySelectorAll(".s15-d"), auf = !Array.prototype.every.call(ds, function (d) { return d.open; });
    ds.forEach(function (d) { d.open = auf; });
    el.textContent = auf ? "Alle zuklappen" : "Alle aufklappen";
  };

  /* ---------- Überblick der Schülerversion ---------- */
  ACT.ueberblick = function () {
    var cur = CFG.sheet || currentSheet(), h = '<div class="ueb"><div class="ueb-head"><h2>🗺️ Ihr Weg durch das Schuljahr</h2><button class="btn small" data-act="ueberzu">✕ schließen</button></div>';
    h += '<p class="tier-note">Jede Reihe ist ein Auftrag für die wheresoft GmbH. Jede Lerneinheit ist eine Unterrichtsstunde. Die Lerneinheiten öffnen Sie in Moodle, sobald Ihre Lehrkraft sie freigibt. Erledigte Lerneinheiten erkennen Sie in Moodle auf der Kursseite.</p>';
    C.halbjahre.forEach(function (hj) {
      h += '<h3 class="ueb-hj">' + esc(hj.titel) + '</h3><div class="ueb-grid ueb15">';
      hj.reihen.forEach(function (r) {
        var ls = DK.haupt[r.id] || {}, k = r.karte || {}, hier = r.blaetter.indexOf(cur) >= 0;
        h += '<div class="ueb-r' + (hier ? " hier" : "") + '" style="--c:var(--' + r.farbe + ')"><div class="ueb-rk"><b>' + esc(rLong(r)) + "</b>" + (hier ? ' <span class="ueb-pin">📍 hier sind Sie</span>' : "") + "</div>";
        if (hier) h += '<img class="ueb-img" src="img/reihen/' + r.id + '.webp" alt="" width="440" height="248">';
        h += '<div class="ueb-rt">' + esc(reiheTitel15(r)) + '</div><div class="ueb-pb">' + esc(k.problem) + '</div><div class="ueb-wer">' + esc(k.wer) + "</div>";
        if (ls.produkt) h += '<div class="ueb-prod">🏁 ' + esc(ls.produkt) + "</div>";
        h += "<ol>" + r.blaetter.map(function (b) { return "<li" + (b === cur ? ' class="cur"' : "") + '><span class="mono">' + esc(kurzId(b)) + "</span> " + esc(sheetMeta(b).titel) + reserve15(b) + "</li>"; }).join("") + "</ol></div>";
      });
      h += "</div>";
    });
    modal(h + "</div>").classList.add("ueb-back");
  };
  /* ==== v15 END ==== */
