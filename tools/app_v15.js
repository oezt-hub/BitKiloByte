  /* ==== v15 BEGIN ==== */
  /* ==========================================================
     Version 15 (25.12.2026): Startseite „Heute zuerst“, Auftragsbrett, Überblick mit Bildern
     – #karte      Startseite: ausgewählte Lerneinheit (zuerst „Hier sind wir“), ihr Auftrag, das ganze Schuljahr
     – #schuljahr  Auftragsbrett: je Reihe Bild, Problem und Person, Lerneinheiten und Fachbegriffe zum Aufklappen
     – #karte-uml  bisherige Karte als Klassendiagramm (renderMapUml)
     – Überblick der Schülerversion: Problem und Person je Reihe, ein Bild nur bei der aktuellen Reihe.
       Häkchen: alle Lerneinheiten vor der geöffneten (erledigtSolo). Was wirklich abgegeben ist, weiß nur Moodle: Ein Paket kennt in SCORM 1.2 nur seinen eigenen Stand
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

  /* ---------- Startseite ----------
     Ein Klick auf eine Lerneinheit oder eine Reihe wählt nur aus (wahl15): Der große Bereich oben passt sich an,
     erst der blaue Knopf öffnet die Lerneinheit. „Hier sind wir“ ändert sich dabei nicht. */
  var wahl15 = null; // ausgewählte Lerneinheit, null = „Hier sind wir“
  function renderStart15() {
    document.title = NAME + " – Wirtschaftsinformatik";
    var hier = hier15(), id = wahl15 || hier.id, da = id === hier.id, meta = sheetMeta(id), r = reiheOf(id).r, k = r.karte || {}, sc = (P && P.schritte[id]) || {};
    var lauf = r.blaetter.indexOf(hier.id) >= 0;
    var h = topbar([]) + '<main class="s15"><h1 class="sr-only">' + esc(NAME) + " Startseite</h1>";
    if (teacher() && !(S.ui && S.ui.guide)) h += '<div class="guide-banner no-print">❓ Neu in ByteBach? <button class="btn small primary" data-act="guide">Kurzanleitung öffnen</button><button class="btn small" data-act="guideno">ausblenden</button></div>';
    h += '<section class="s15-hero" id="s15-hero"><div class="s15-hb"><img src="' + bild15("IMG-" + id + "-01", k.bild) + '" alt=""></div><div class="s15-ht"><div>';
    h += '<p class="s15-k">' + (da ? "📍 " + (P ? "Hier sind wir" + (KLASSEN.length > 1 ? " · " + esc(S.k) : "") : "Hier geht es weiter") : "Ausgewählt: " + esc(rLong(r) + " · " + kurzId(id))) + "</p>";
    h += "<h2>" + esc(meta.titel) + reserve15(id) + "</h2>" + (sc.a ? '<p class="s15-p">„' + esc(sc.a) + "“</p>" : "") + '<p class="s15-w">Auftrag von ' + esc((k.wer || "").replace(/^Herr /, "Herrn ")) + "</p>";
    if (teacher() && meta.thema) h += '<p class="s15-th">Fachthema: ' + esc(meta.thema) + "</p>";
    if (da && hier.puffer) h += '<p class="s15-th">Vorher im Plan: ' + esc(hier.puffer) + "</p>";
    h += '</div><div class="s15-btns"><a class="s15-go" href="#' + id + '">Lerneinheit ' + esc(kurzId(id)) + ' öffnen →</a><span class="s15-b2">';
    if (!da) h += (P && planPos(id) >= 0 ? '<button class="btn" data-act="phere" data-key="' + id + '" title="Diese Lerneinheit als aktuellen Stand setzen">📍 „Hier sind wir“ setzen</button>' : "") + '<button class="btn" data-act="wahl15" data-id="' + hier.id + '">↩ Zurück zu ' + esc(kurzId(hier.id)) + "</button>";
    else if (P) h += '<button class="btn" data-act="plan">🧭 Reihenplan</button>';
    h += "</span></div></div></section>";
    h += '<h2 class="s15-h">' + (r.optional ? "Zusatzauftrag" : lauf ? "Laufender Auftrag" : "Auftrag aus " + esc(rLong(r))) + ": " + esc(reiheTitel15(r)) + '</h2><div class="s15-steps">' + r.blaetter.map(function (b) {
      var s = stand15(b, hier);
      return '<button type="button" class="s15-st ' + s + '" data-act="wahl15" data-id="' + b + '" aria-pressed="' + (b === id) + '"><img src="' + bild15("IMG-" + b + "-01", k.bild) + '" alt=""><span class="s15-id" title="' + STAND15[s] + '">' + (s === "past" ? "✓ " : s === "now" ? "📍 " : "") + esc(kurzId(b)) + '</span><span class="s15-t">' + esc(sheetMeta(b).titel) + reserve15(b) + "</span></button>"; }).join("") + "</div>";
    h += '<div class="s15-hh"><h2 class="s15-h">Das ganze Schuljahr</h2><a class="btn" href="#schuljahr">Alle Aufträge ansehen →</a></div><div class="s15-year">';
    C.halbjahre.forEach(function (hj) { hj.reihen.forEach(function (x) {
      h += '<button type="button" class="s15-y' + (x.optional ? " opt" : "") + '" style="--c:var(--' + x.farbe + ')" data-act="reihe15" data-r="' + x.id + '" aria-pressed="' + (x.id === r.id) + '"><small>' + esc(hj.id + " · " + (x.optional ? "Zusatz" : rLong(x))) + "</small><b>" + esc(reiheTitel15(x)) + "</b>" + punkte15(x, hier) + "</button>";
    }); });
    h += "</div>" + mapTools([], { ids: [] }) + "</main>";
    app.innerHTML = h;
  }
  function waehle15(id, fokus) {
    var y = window.scrollY; wahl15 = id === hier15().id ? null : id;
    renderStart15(); headerHeight(); window.scrollTo(0, y);
    var f = document.querySelector(fokus) || document.querySelector('.s15-st[aria-pressed="true"]'); if (f) f.focus({ preventScroll: true });
    var go = document.querySelector(".s15-go"), tb = document.getElementById("topbar");
    if (go && go.getBoundingClientRect().top < (tb ? tb.getBoundingClientRect().bottom : 0)) window.scrollTo({ top: 0, behavior: "smooth" }); // der große Bereich war schon nach oben weggescrollt
    say13("Ausgewählt: " + kurzId(id) + " " + sheetMeta(id).titel);
  }
  ACT.wahl15 = function (el) { waehle15(el.dataset.id, '.s15-st[data-id="' + el.dataset.id + '"]'); };
  ACT.reihe15 = function (el) { // die aktuelle Lerneinheit der Reihe, sonst ihre erste
    var r = reiheById(el.dataset.r).r, hier = hier15();
    waehle15(r.blaetter.indexOf(hier.id) >= 0 ? hier.id : r.blaetter[0], '.s15-y[data-r="' + r.id + '"]');
  };
  ["phere", "kurs"].forEach(function (a) { var alt = ACT[a]; ACT[a] = function (el) { wahl15 = null; alt(el); }; });
  window.addEventListener("hashchange", function () { wahl15 = null; }, true);

  /* ---------- Auftragsbrett ---------- */
  function karte15(r, hier) {
    var k = r.karte || {}, on = r.blaetter.indexOf(hier.id) >= 0, lb = CFG.lehrkraft;
    var h = '<article class="s15-c' + (on ? " now" : "") + (r.optional ? " opt" : "") + '" id="auftrag-' + r.id + '" style="--c:var(--' + r.farbe + ')"><div class="s15-cb"><img src="' + bild15(k.bild) + '" alt="" loading="lazy">' + (on ? '<span class="s15-pin">📍 Hier sind wir</span>' : "") + "</div>";
    h += '<div class="s15-ct"><small>' + esc(rLong(r)) + "</small><h3>" + esc(reiheTitel15(r)) + "</h3><p>" + esc(k.problem) + '</p><p class="s15-w">' + esc(k.wer) + "</p>" + punkte15(r, hier) + "</div>";
    h += '<details class="s15-d"><summary>' + r.blaetter.length + " Lerneinheiten" + (lb ? " und Fachbegriffe" : "") + "</summary><ol>" + r.blaetter.map(function (b) {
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
    window.scrollTo(0, 0);
  }
  ACT.alle15 = function (el) {
    var ds = document.querySelectorAll(".s15-d"), auf = !Array.prototype.every.call(ds, function (d) { return d.open; });
    ds.forEach(function (d) { d.open = auf; });
    el.textContent = auf ? "Alle zuklappen" : "Alle aufklappen";
  };

  /* ---------- Überblick der Schülerversion ---------- */
  ACT.ueberblick = function () {
    var cur = CFG.sheet || currentSheet(), h = '<div class="ueb"><div class="ueb-head"><h2>🗺️ Ihr Weg durch das Schuljahr</h2><button class="btn small" data-act="ueberzu">✕ schließen</button></div>';
    h += '<p class="tier-note">Jede Reihe ist ein Auftrag für die wheresoft GmbH. Jede Lerneinheit ist eine Unterrichtsstunde. Die Lerneinheiten öffnen Sie in Moodle, sobald Ihre Lehrkraft sie freigibt. <b class="ueb-ok">✓</b> heißt: Diese Lerneinheit war schon dran. Ob Sie Ihr Exit-Ticket abgegeben haben, sehen Sie in Moodle auf der Kursseite.</p>';
    C.halbjahre.forEach(function (hj) {
      h += '<h3 class="ueb-hj">' + esc(hj.titel) + '</h3><div class="ueb-grid ueb15">';
      hj.reihen.forEach(function (r) {
        var ls = DK.haupt[r.id] || {}, k = r.karte || {}, hier = r.blaetter.indexOf(cur) >= 0;
        var regel = r.blaetter.filter(function (b) { return r.optional || sheetMeta(b).ds !== "Reserve"; }), fertig = regel.length && regel.every(erledigtSolo);
        h += '<div class="ueb-r' + (hier ? " hier" : "") + '" style="--c:var(--' + r.farbe + ')"><div class="ueb-rk"><b>' + esc(rLong(r)) + "</b>" + (hier ? ' <span class="ueb-pin">📍 hier sind Sie</span>' : fertig ? ' <span class="ueb-fertig">✓ erledigt</span>' : "") + "</div>";
        if (hier) h += '<img class="ueb-img" src="img/reihen/' + r.id + '.webp" alt="" width="440" height="248">';
        h += '<div class="ueb-rt">' + esc(reiheTitel15(r)) + '</div><div class="ueb-pb">' + esc(k.problem) + '</div><div class="ueb-wer">' + esc(k.wer) + "</div>";
        if (ls.produkt) h += '<div class="ueb-prod">🏁 ' + esc(ls.produkt) + "</div>";
        h += "<ol>" + r.blaetter.map(function (b) { return "<li" + (b === cur ? ' class="cur"' : erledigtSolo(b) ? ' class="ok"' : "") + '><span class="mono">' + esc(kurzId(b)) + "</span> " + esc(sheetMeta(b).titel) + (erledigtSolo(b) ? ' <b class="ueb-ok" title="erledigt" role="img" aria-label="erledigt">✓</b>' : "") + reserve15(b) + "</li>"; }).join("") + "</ol></div>";
      });
      h += "</div>";
    });
    modal(h + "</div>").classList.add("ueb-back");
  };
  /* ==== v15 END ==== */
