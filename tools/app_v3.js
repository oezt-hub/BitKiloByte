  /* ==========================================================
     Version 3: roter Faden, Stundenaufbau mit Problemeinstieg und Präsentation,
     45-Minuten-Fassung, fixierte Kopfzeile mit Fortschritt, Kurse WG12a/WG12b
     (Diese Funktionen ersetzen gleichnamige frühere Fassungen.)
     ========================================================== */
  var DK = window.DIDAKTIK || { haupt: {}, blatt: {} };
  S.p.d = S.p.d === 45 ? 45 : 90;
  (function () { var q = new URLSearchParams(location.search); if (q.get("d") === "45") S.p.d = 45; })();
  var KLASSEN = P && P.klassen ? Object.keys(P.klassen) : [];
  function initKurs() {
    S.plans = S.plans || {};
    if (!S.k || KLASSEN.indexOf(S.k) < 0) S.k = KLASSEN[0] || "";
    if (S.plan) { if (S.k && !S.plans[S.k]) S.plans[S.k] = S.plan; delete S.plan; }
    S.ui = S.ui || {};
  }
  initKurs();
  function PS() { initKurs(); if (!S.k) return {}; S.plans[S.k] = S.plans[S.k] || {}; return S.plans[S.k]; }
  function KL() { return (P && P.klassen && P.klassen[S.k]) || {}; }
  function dk(id) { return (DK.blatt && DK.blatt[id]) || {}; }
  function tri(a) { return !a ? a : typeof a === "string" ? a : a.length >= 3 ? { e: a[0], s: a[1], f: a[2] } : { e: a[0], s: a[1], f: a[1] }; }
  function lsOf(rid) { return Object.assign({}, (P && P.lernsituationen[rid]) || {}, DK.haupt[rid] || {}); }
  function applyDK(id, sh) { var d = dk(id); sh._id = id; if (d.tls) sh.situation = tri(d.tls); }
  function D45() { return S.p.d === 45; }

  /* ---------- Plan je Kurs ---------- */
  function planBel() {
    var b = Object.assign({}, P ? P.belegung : {}), k = KL().bel || {}, o = PS().bel || {};
    [k, o].forEach(function (src) { Object.keys(src).forEach(function (x) { if (src[x] === null) delete b[x]; else b[x] = src[x]; }); });
    return b;
  }
  function hereSW() { if (!P) return null; return PS().here || autoSW(); }
  function setBel(id, weeks) { var ps = PS(); ps.bel = ps.bel || {}; ps.bel[id] = weeks && weeks.length ? (weeks.length === 1 ? weeks[0] : weeks) : null; save(); }
  function zusatzAll() {
    var out = {}; if (!P) return out;
    var base = P.zusatz || {}, kl = KL().zusatz || {}, own = PS().zus || {};
    for (var sw = 1; sw <= 40; sw++) {
      var v = own[sw] != null ? own[sw] : kl[sw] != null ? kl[sw] : base[sw];
      if (v && v.length) out[sw] = v.map(function (x, i) { return Object.assign({ sw: sw, key: sw + "-" + i }, x); });
    }
    return out;
  }
  function zusatzIn(sw) { return zusatzAll()[sw] || []; }
  function notizen(sw) { return [P.wochenNotiz && P.wochenNotiz[sw], KL().notiz && KL().notiz[sw]].filter(Boolean); }
  function reiheItems(r) {
    var ds = reiheDS(r), z = zusatzAll(), items = ds.planned.map(function (x) { return { typ: "blatt", id: x.id, w: x.w, i: x.i }; });
    Object.keys(z).forEach(function (sw) { z[sw].forEach(function (x) { if (x.r === r.id) items.push({ typ: "zusatz", z: x, w: +sw, i: -1 }); }); });
    items.sort(function (a, b) { return a.w - b.w || a.i - b.i; });
    return items;
  }
  function itemState(it, hsw) {
    var ws = it.typ === "blatt" ? weeksOf(it.id) : [it.w];
    return ws.indexOf(hsw) >= 0 ? "now" : Math.max.apply(null, ws) < hsw ? "past" : "next";
  }
  function milestones(rid) {
    var ls = lsOf(rid), hsw = hereSW();
    return (ls.fertig || []).map(function (f) {
      var w = weeksOf(f.id), st = !w.length ? "res" : w.indexOf(hsw) >= 0 ? "now" : Math.max.apply(null, w) < hsw || SB(f.id).st === "sitzt" ? "done" : "open";
      return { id: f.id, t: f.t, st: st };
    });
  }
  function fertigList(rid, curId) {
    return '<ol class="ls-fertig">' + milestones(rid).map(function (m) {
      var ic = m.id === curId ? "➜" : m.st === "done" ? "✓" : m.st === "now" ? "📍" : m.st === "res" ? "＋" : "○";
      return '<li class="' + m.st + (m.id === curId ? " cur" : "") + '"><span class="ic">' + ic + '</span><a href="#' + m.id + '"><code>' + esc(m.id.split("-")[1]) + "</code></a> " + esc(m.t) + (m.st === "res" ? ' <span class="tier-note">(Vertiefung)</span>' : "") + "</li>";
    }).join("") + "</ol>";
  }

  /* ---------- Ablauf der Stunde ---------- */
  var PH_LABEL = { S: "Einstieg", E: "Anknüpfen", I: "Information", A: "Erarbeitung", V: "Präsentation", K: "Sicherung", R: "Reflexion" };
  var PHASES = [
    { key: "S", label: "Einstieg: Situation und Problem" }, { key: "E", label: "Anknüpfen" }, { key: "I", label: "Information" },
    { key: "A", label: "Erarbeitung" }, { key: "V", label: "Präsentation und Auswertung" }, { key: "K", label: "Sicherung" }, { key: "R", label: "Reflexion" }];
  function sheetKind(id) { return /-S\d$/.test(id) ? "S" : /-R$/.test(id) ? "R" : /-P$/.test(id) ? "P" : /-D$/.test(id) ? "D" : "K"; }
  function ablauf(id, sh) {
    var T = { K: { 90: [10, 5, 20, 35, 10, 5, 5], 45: [5, 3, 10, 17, 5, 3, 2] }, S: { 90: [5, 5, 5, 55, 10, 5, 5], 45: [3, 2, 3, 27, 5, 3, 2] },
      R: { 90: [5, 10, 10, 45, 10, 5, 5], 45: [3, 5, 5, 22, 5, 3, 2] }, P: { 90: [10, 0, 30, 40, 0, 5, 5], 45: [5, 0, 15, 20, 0, 3, 2] }, D: { 90: [5, 0, 40, 40, 0, 0, 5], 45: [3, 0, 20, 20, 0, 0, 2] } };
    var keys = ["S", "E", "I", "A", "V", "K", "R"], m = T[sheetKind(id)][S.p.d].slice(), d = dk(id);
    var has = { S: true, E: !!((sh.einstieg || []).length || (sh.ichkann || []).length), I: !!(sh.info || []).length, A: !!(sh.aufgaben || []).length,
      V: !!(d.praes || d.fehler), K: !!((sh.quiz || []).length || d.kern), R: true };
    var out = [], spare = 0;
    keys.forEach(function (k, i) { if (!m[i]) return; if (!has[k]) { spare += m[i]; return; } out.push({ k: k, l: PH_LABEL[k], m: m[i] }); });
    var a = out.filter(function (x) { return x.k === "A"; })[0] || out.filter(function (x) { return x.k === "I"; })[0];
    if (a) a.m += spare;
    return out;
  }
  function mins(id, sh, k) { var x = ablauf(id, sh).filter(function (s) { return s.k === k; })[0]; return x ? x.m : 0; }
  function timeline(id, sh) {
    var steps = ablauf(id, sh), total = steps.reduce(function (s, x) { return s + x.m; }, 0);
    return '<div class="timeline">' + steps.map(function (s, i) {
      return '<a class="tl-' + (i % 7) + '" href="#' + id + "-" + s.k + '" data-act="jump" data-to="' + id + "-" + s.k + '" data-ph="' + s.k + '" style="flex:' + s.m + '">' + esc(s.l) + "<small>" + s.m + " Min.</small></a>"; }).join("") +
      '</div><div class="timeline-note">' + (D45() ? "Einzelstunde" : "Doppelstunde") + ": " + total + " Minuten. Ihr Aufgabenpfad heute: ca. " + pathMinutes(id, sh) + " Min.</div>";
  }

  /* ---------- Kopfzeile ---------- */
  function wsBrand() {
    return '<a class="ws-brand" href="#wheresoft" title="Die Beispielfirma dieses Kurses"><img src="img/wheresoft.png" alt="" width="30" height="30"><span>wheresoft GmbH<small>Beispielfirma</small></span></a>';
  }
  function kursSeg() {
    if (KLASSEN.length < 2) return "";
    return '<span class="seg kurs-seg" role="group" aria-label="Kurs">' + KLASSEN.map(function (k) {
      return '<button data-act="kurs" data-k="' + k + '" aria-pressed="' + (S.k === k) + '" title="Plan und Fortschritt für ' + k + '">' + k + "</button>"; }).join("") + "</span>";
  }
  function topbar(crumbs, id) {
    var solo = CFG.mode === "scorm" && CFG.sheet;
    var h = '<header class="topbar no-print' + (S.ui.hc ? " compact" : "") + '" id="topbar"><div class="hb-row1">';
    if (solo) h += '<span class="brand">' + logo() + "<span>" + esc(NAME) + "<small>" + esc(CFG.sheet) + "</small></span></span>";
    else h += '<a class="brand" href="#karte">' + logo() + "<span>" + esc(NAME) + "<small>Wirtschaftsinformatik · WG12</small></span></a>";
    h += wsBrand();
    h += '<nav class="crumbs" aria-label="Pfad">' + (crumbs || []).map(function (c, i, arr) {
      return (i ? '<span class="sep">›</span>' : "") + (i === arr.length - 1 ? '<span class="here">' + esc(c[0]) + "</span>" : '<a href="' + c[1] + '">' + esc(c[0]) + "</a>");
    }).join("") + '</nav><span class="spacer"></span>';
    if (window.SCORM && SCORM.active() && SCORM.studentName()) h += '<span class="hello">Hallo, ' + esc(SCORM.studentName()) + "</span>";
    if (!solo) h += kursSeg();
    if (teacher()) h += '<span class="teacher-flag">Lehrkraft</span>';
    if (!solo) {
      if (P) h += '<button class="iconbtn" data-act="plan" title="Reihenplan öffnen">🧭 <span class="hide-sm">Plan</span></button>';
      if (MS) h += '<a class="iconbtn hide-xs" href="#sql" title="SQL-Labor: die Datenbank wheresoft im Browser">🗄️ <span class="hide-sm">SQL</span></a>';
      if (teacher()) h += '<a class="iconbtn hide-xs" href="#klausur" title="Klausur generieren">📄 <span class="hide-sm">Klausur</span></a>';
      h += '<a class="iconbtn hide-xs" href="#karte" title="Zur Lernlandkarte">🗺️ <span class="hide-sm">Karte</span></a>';
      h += '<a class="iconbtn" href="#einstellungen" title="Einstellungen">⚙️</a>';
    }
    h += '<img class="schullogo hide-sm" src="img/schullogo.png" alt="Berufskolleg Bachstraße">';
    h += '<button class="iconbtn hb-collapse" data-act="hbcollapse" title="' + (S.ui.hc ? "Kopfzeile ausklappen" : "Kopfzeile einklappen") + '" aria-label="Kopfzeile ein- oder ausklappen">' + (S.ui.hc ? "▾" : "▴") + "</button></div>";
    if (id && !S.ui.hc) h += '<div class="hb-row2">' + controls(id) + "</div>";
    if (P && !solo && !S.ui.hc) h += '<div class="hb-row3">' + progressBar(id) + "</div>";
    if (P && !solo && S.ui.ls && !S.ui.hc) h += lsPanel(id);
    return h + "</header>";
  }
  function controls(id) {
    function seg(key, labels, title, vals) {
      vals = vals || [1, 2, 3];
      return '<span class="ctl"><span>' + title + '</span><span class="seg" role="group" aria-label="' + title + '">' + vals.map(function (v) {
        return '<button data-act="pref" data-k="' + key + '" data-v="' + v + '" aria-pressed="' + (S.p[key] === v) + '">' + labels[v] + "</button>"; }).join("") + "</span></span>";
    }
    var DUR = {}; DUR[90] = "90 Min."; DUR[45] = "45 Min.";
    var h = '<div class="controls no-print">' + planButton(id) + seg("n", NIV, "Niveau") + seg("s", SPR, "Sprache") + seg("u", UMF, "Umfang") + seg("d", DUR, "Dauer", [90, 45]);
    if (teacher()) h += clockHtml(id);
    return h + "</div>";
  }
  function curReihe(id) {
    var ro = id && reiheOf(id); if (ro) return ro.r;
    var hs = hereSheets(), r0 = hs.ids[0] && reiheOf(hs.ids[0]);
    return r0 ? r0.r : C.halbjahre[0].reihen[0];
  }
  var hbItems = [];
  function progressBar(id) {
    var r = curReihe(id), items = reiheItems(r), hsw = hereSW(), ls = lsOf(r.id), st = id ? stepOf(id) : null;
    hbItems = items;
    var nB = items.filter(function (x) { return x.typ === "blatt"; }).length, kNow = 0;
    items.forEach(function (x) { if (x.typ === "blatt" && itemState(x, hsw) !== "next") kNow++; });
    var lab = id && st && st.k ? "Schritt " + st.k + " von " + st.n : id && st ? "Vertiefung" : "Stand: " + kNow + " von " + nB;
    var h = '<div class="hb-prog" style="--c:var(--' + r.farbe + ')">';
    h += '<button class="hb-ls" data-act="lstoggle" aria-expanded="' + !!S.ui.ls + '" title="Haupt-Lernsituation ein- oder ausblenden"><span class="hb-r">' + (r.nr ? "R" + r.nr : "B") + "</span><span class=\"hb-lt\">" + esc(ls.titel || r.titel) + "</span> " + (S.ui.ls ? "▴" : "▾") + "</button>";
    h += '<div class="hb-track" role="list">' + items.map(function (it, i) {
      var s = itemState(it, hsw), cur = it.typ === "blatt" && it.id === id, lb = it.typ === "blatt" ? it.id.split("-")[1] : it.z.typ === "wdh" ? "⟲" : "◌";
      var aria = it.typ === "blatt" ? it.id + " " + sheetMeta(it.id).titel : (it.z.typ === "wdh" ? "Wiederholung" : "Puffer") + ": " + it.z.t;
      return '<button role="listitem" class="hb-seg ' + s + (cur ? " cur" : "") + (it.typ !== "blatt" ? " z" : "") + (it.typ === "blatt" && SB(it.id).st === "sitzt" ? " ok" : "") + '" data-act="hbseg" data-i="' + i + '" aria-label="' + esc(aria) + '"><span>' + esc(lb) + "</span></button>";
    }).join("") + '<span class="hb-fin" title="Handlungsprodukt: ' + esc(ls.produkt || "") + '">🏁</span></div>';
    h += '<span class="hb-txt">' + esc(lab) + "</span>";
    return h + "</div>";
  }
  function segInfo(it) {
    var hsw = hereSW(), s = itemState(it, hsw), stl = { past: "erledigt", now: "diese Woche", next: "kommt noch" }[s];
    if (it.typ !== "blatt") {
      var z = it.z;
      return '<div class="pop-k">' + (z.typ === "wdh" ? "⟲ Wiederholung" : "◌ Puffer") + " · SW " + it.w + " · " + esc(weekLabel(it.w, true)) + (z.tag ? " · " + esc(z.tag) : "") + (z.min ? " · " + z.min + " Min." : "") + "</div><b>" + esc(z.t) + "</b>" +
        (z.ids && z.ids.length ? '<div class="pop-l">Wiederholt: ' + z.ids.map(function (x) { return '<a href="#' + x + '">' + esc(x.split("-")[1] + " " + sheetMeta(x).titel) + "</a>"; }).join(", ") + "</div>" : "") +
        notizen(it.w).map(function (n) { return '<div class="pop-n">' + esc(n) + "</div>"; }).join("") + '<div class="pop-s ' + s + '">' + stl + "</div>";
    }
    var id = it.id, sc = (P.schritte || {})[id] || {}, w = weeksOf(id), ms = null;
    milestones(reiheOf(id).r.id).forEach(function (m) { if (m.id === id) ms = m; });
    var h = '<div class="pop-k">' + esc(id) + " · SW " + w.join(", ") + " · " + esc(w.map(function (x) { return weekLabel(x, true); }).join(", ")) + "</div><b>" + esc(sheetMeta(id).titel) + "</b>";
    if (sc.a) h += '<div class="pop-l">❓ Teilproblem: „' + esc(sc.a) + "“</div>";
    if (ms) h += '<div class="pop-l">🏁 Meilenstein: ' + esc(ms.t) + "</div>";
    if (sc.vh && sc.vh.length) h += '<div class="pop-l">' + vhChips(sc.vh) + "</div>";
    if (sc.k && sc.k.length) h += '<div class="pop-l pop-komp">' + sc.k.map(function (k) { var c = P.kompetenzen[k]; return c ? "<span><b>" + k + "</b> " + esc(c.text) + "</span>" : ""; }).join("") + "</div>";
    notizen(w[0]).forEach(function (n) { h += '<div class="pop-n">' + esc(n) + "</div>"; });
    h += '<div class="pop-s ' + s + '">' + stl + " · Lernstand: " + STATUS[SB(id).st] + '</div><a class="btn small primary" href="#' + id + '">Blatt öffnen</a>';
    return h;
  }
  var hbPop = null, hbPin = false;
  function showSegPop(btn, pin) {
    var it = hbItems[+btn.dataset.i]; if (!it) return;
    if (!hbPop) { hbPop = document.createElement("div"); hbPop.className = "hb-pop"; hbPop.setAttribute("role", "tooltip"); document.body.appendChild(hbPop);
      hbPop.addEventListener("mouseleave", function () { if (!hbPin) hideSegPop(); }); }
    hbPop.innerHTML = segInfo(it); hbPop.style.display = "block"; hbPin = !!pin;
    var r = btn.getBoundingClientRect(), w = Math.min(360, window.innerWidth - 16);
    hbPop.style.width = w + "px";
    hbPop.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px";
    hbPop.style.top = (r.bottom + 8) + "px";
  }
  function hideSegPop() { if (hbPop) hbPop.style.display = "none"; hbPin = false; }
  document.addEventListener("mouseover", function (e) {
    var b = e.target.closest && e.target.closest(".hb-seg");
    if (b && !hbPin && matchMedia("(hover: hover)").matches) showSegPop(b, false);
    else if (!b && hbPop && !hbPin && !(e.target.closest && e.target.closest(".hb-pop"))) hideSegPop();
  });
  document.addEventListener("click", function (e) { if (hbPop && hbPin && !(e.target.closest && (e.target.closest(".hb-pop") || e.target.closest(".hb-seg")))) hideSegPop(); }, true);
  window.addEventListener("scroll", function () { if (hbPop && !hbPin) hideSegPop(); }, { passive: true });
  function lsPanel(id) {
    var r = curReihe(id), ls = lsOf(r.id);
    var h = '<div class="hb-lspanel" style="--c:var(--' + r.farbe + ')"><div class="lsp-in"><div><div class="ls-kicker">' + (r.nr ? "Reihe " + r.nr : "Begleiter") + " · Haupt-Lernsituation · " + esc(ls.auftraggeber || "") + "</div><b>" + esc(ls.titel || r.titel) + "</b><p>" + fmt(tri(ls.kurz)) + "</p>";
    if (ls.problem) h += '<p class="lsp-prob">❓ ' + fmt(tri(ls.problem)) + "</p>";
    h += '<p class="lsp-prod">🏁 ' + esc(ls.produkt || "") + '</p><button class="btn small" data-act="plan">Ganze Lernsituation im Reihenplan</button></div><div><div class="ls-kicker">Fertig ist es, wenn …</div>' + fertigList(r.id, id) + "</div></div></div>";
    return h;
  }
  ACT.hbseg = function (el) { if (hbPin && hbPop && hbPop.style.display === "block" && hbPop.dataset.i === el.dataset.i) { hideSegPop(); return; } showSegPop(el, true); if (hbPop) hbPop.dataset.i = el.dataset.i; };
  ACT.lstoggle = function () { S.ui.ls = !S.ui.ls; save(); rerenderKeep(); };
  ACT.hbcollapse = function () { S.ui.hc = !S.ui.hc; save(); rerenderKeep(); };
  ACT.kurs = function (el) { S.k = el.dataset.k; save(); toast("Kurs " + S.k + ": Plan und Fortschritt"); rerenderKeep(); if (document.getElementById("planbox")) drawPlan(); };
  function rerenderKeep() { var id = currentSheet(); if (id) renderSheetKeep(id); else { var y = window.scrollY; route(); window.scrollTo(0, y); } }
  function headerHeight() {
    var tb = document.getElementById("topbar"); if (!tb) return;
    document.documentElement.style.setProperty("--header-h", tb.offsetHeight + "px");
  }
  window.addEventListener("resize", headerHeight);

  /* ---------- Stundenuhr (Lehrkraft) ---------- */
  var clock = null;
  try { clock = JSON.parse(sessionStorage.getItem("bb-clock")); } catch (e) { clock = null; }
  function clockState(id) {
    if (!clock || clock.id !== id || clock.d !== S.p.d) return null;
    var sh = D[id], el = (Date.now() - clock.t0) / 60000, acc = 0, steps = ablauf(id, sh);
    for (var i = 0; i < steps.length; i++) { acc += steps[i].m; if (el < acc) return { ph: steps[i], rest: Math.ceil(acc - el), next: steps[i + 1], left: Math.ceil(steps.reduce(function (s, x) { return s + x.m; }, 0) - el) }; }
    return { ph: null, rest: 0, left: 0 };
  }
  function clockHtml(id) {
    var c = clockState(id);
    if (!c) return '<button class="btn small clockbtn" data-act="clock" title="Stundenuhr: zeigt Phase und Restzeit, z. B. am Beamer">▶ Stunde starten</button>';
    return '<button class="btn small clockbtn on" data-act="clock" title="Stundenuhr anhalten">' + (c.ph ? "⏱ " + esc(c.ph.l) + " · noch " + c.rest + " Min." + (c.next ? " · dann " + esc(c.next.l) : "") : "⏱ Stunde beendet") + " ■</button>";
  }
  ACT.clock = function () {
    var id = currentSheet(); if (!id) return;
    clock = clockState(id) ? null : { id: id, t0: Date.now(), d: S.p.d };
    try { sessionStorage.setItem("bb-clock", JSON.stringify(clock)); } catch (e) { /* */ }
    renderSheetKeep(id);
  };
  setInterval(function () {
    var id = currentSheet(), b = document.querySelector(".clockbtn.on");
    if (!id || !b) return;
    var tmp = document.createElement("div"); tmp.innerHTML = clockHtml(id); b.replaceWith(tmp.firstChild);
    markPhase(id);
  }, 20000);
  function markPhase(id) {
    var c = clockState(id);
    document.querySelectorAll(".timeline a").forEach(function (a) { a.classList.toggle("now", !!(c && c.ph && a.dataset.ph === c.ph.k)); });
  }

  /* ---------- Blatt ---------- */
  function renderSheet(id, anchor) {
    var meta = sheetMeta(id), sh = prepare(id);
    document.title = id + " " + meta.titel + " – " + NAME;
    if (!sh) return renderPlaceholder(id);
    linked = { _h: id.slice(0, 4) };
    var st = SB(id), lk = LK[id];
    var h = topbar(crumbsFor(id), id) + "<main>";
    h += printHead(id, meta.titel);
    h += '<div class="page-head"><h1>' + esc(meta.titel) + "</h1>" + pid(id) + "</div>";
    h += '<div class="chips"><span class="chip ' + (meta.art === "K" ? "k" : meta.art === "V" ? "v" : "s") + '">' + ({ K: "Kern", V: "Vertiefung", S: "Selbstlernblatt" }[meta.art] || meta.art) + "</span>";
    h += '<span class="chip">' + (D45() ? "Einzelstunde · 45 Min." : "Doppelstunde · 90 Min.") + "</span>";
    if (teacher()) { var fw0 = P ? weeksOf(id) : []; h += '<span class="chip">' + esc(S.k) + ": " + (fw0.length ? "SW " + fw0.join(", ") + " · " + esc(fw0.map(function (x) { return weekLabel(x); }).join(", ")) : "Vertiefung / Reserve") + "</span>"; }
    h += '<span class="seg status-seg no-print" role="group" aria-label="Lernstand">' + ["offen", "ueben", "sitzt"].map(function (s) {
      return '<button data-act="status" data-s="' + s + '" aria-pressed="' + (st.st === s) + '">' + STATUS[s] + "</button>"; }).join("") + "</span>" + headActions(id) + "</div>";
    h += '<div class="sheet-layout"><nav class="toc" id="toc" aria-label="Inhalt dieses Blatts">' + tocHtml(id) + "</nav><div class=\"sheet-body\">";
    if (teacher() && lk) h += teacherPanel(id, sh, lk);
    h += sectionStart(id, sh);
    h += sectionEinstieg(id, sh);
    h += sectionInfo(id, sh);
    h += sectionTasks(id, sh);
    h += sectionPraes(id, sh);
    h += sectionQuiz(id, sh);
    h += sectionReflexion(id, sh);
    h += pager(id);
    h += "</div></div></main>";
    h += '<button class="iconbtn toc-fab no-print" data-act="toc">☰ Inhalt</button>';
    app.innerHTML = h;
    afterRender(id);
    headerHeight(); markPhase(id);
    if (anchor) { var el = document.getElementById(anchor); if (el) setTimeout(function () { el.scrollIntoView({ block: "start" }); el.classList.add("flash"); }, 30); }
    else window.scrollTo(0, 0);
  }
  function renderPlaceholder(id) {
    var meta = sheetMeta(id), ro = reiheOf(id);
    var h = topbar(crumbsFor(id)) + "<main>";
    h += '<div class="page-head"><h1>' + esc(meta.titel) + "</h1>" + pid(id) + "</div>";
    h += '<section class="block"><div class="block-head"><h2>Dieses Blatt wird gerade aufbereitet</h2></div><p>Das Arbeitsblatt können Sie als Word-Datei herunterladen.</p>';
    if (dl(id)) h += '<p><a class="btn primary" href="' + dl(id) + '" download>⬇ Arbeitsblatt ' + esc(id) + " herunterladen (Word)</a></p>";
    if (ro) h += "<p>Es gehört zur <b>Reihe " + esc(ro.r.nr) + ": " + esc(ro.r.titel) + "</b>.</p>";
    h += "</section>" + pager(id) + "</main>";
    app.innerHTML = h; afterRender(null); headerHeight(); window.scrollTo(0, 0);
  }

  /* Einstieg: Haupt-Lernsituation, Teil-Lernsituation, Problem, Lösungsidee, Weg */
  function reiheStart(id, rid, ls) {
    var r = reiheById(rid).r;
    return '<div class="ls-start" style="--c:var(--' + r.farbe + ')" id="' + id + '-S-H"><div class="ls-kicker">' + (r.nr ? "Reihe " + r.nr : "Begleiter") + " · Haupt-Lernsituation · Start der Reihe " + pid(id + "-S-H") + "</div>" +
      '<div class="ls-start-grid"><div><h3>' + esc(ls.titel || r.titel) + '</h3><p>' + fmt(tri(ls.lage)) + "</p>" +
      (ls.problem ? '<div class="ls-problem">❓ <b>Das Hauptproblem:</b> ' + fmt(tri(ls.problem)) + "</div>" : "") +
      (ls.auftrag ? "<p><b>Ihr Auftrag:</b> " + fmt(tri(ls.auftrag)) + "</p>" : "") +
      '<div class="ls-produkt">🏁 Am Ende der Reihe übergeben Sie: <b>' + esc(ls.produkt || "") + "</b></div></div>" +
      '<div><div class="ls-kicker">Fertig ist es, wenn …</div>' + fertigList(rid, id) + '<p class="tier-note">Jede Stunde löst ein Teilproblem. Heute beginnt der Weg.</p></div></div></div>';
  }
  function lsReminder(id, rid, ls, st) {
    var r = reiheById(rid).r, ms = milestones(rid), i = -1;
    ms.forEach(function (m, j) { if (m.id === id) i = j; });
    var prev = ms.slice(0, Math.max(0, i)).filter(function (m) { return m.st !== "res"; }).pop(), next = ms.slice(i + 1).filter(function (m) { return m.st !== "res"; })[0];
    var h = '<div class="ls-mini" style="--c:var(--' + r.farbe + ')" id="' + id + '-S-H"><div class="ls-kicker">' + (r.nr ? "Reihe " + r.nr : "Begleiter") + " · Haupt-Lernsituation " + pid(id + "-S-H") + "</div>";
    h += "<b>" + esc(ls.titel || r.titel) + "</b> · 🏁 " + esc(ls.produkt || "") + '<p class="ls-kurz">' + fmt(tri(ls.kurz)) + "</p>";
    h += '<div class="ls-stand">' + (prev ? '<span class="done">✓ <b>Geschafft:</b> ' + esc(prev.t) + "</span>" : "") + (i >= 0 ? '<span class="cur">➜ <b>Heute' + (st.k ? " (Schritt " + st.k + " von " + st.n + ")" : "") + ":</b> " + esc(ms[i].t) + "</span>" : '<span class="cur">➜ <b>Heute:</b> Vertiefung</span>') + (next ? '<span class="open">○ <b>Danach:</b> ' + esc(next.t) + "</span>" : '<span class="open">🏁 <b>Danach:</b> Übergabe des Handlungsprodukts</span>') + "</div>";
    h += '<details class="more"><summary>Ganze Haupt-Lernsituation</summary><p>' + fmt(tri(ls.lage)) + "</p>" + (ls.problem ? '<p class="ls-problem">❓ ' + fmt(tri(ls.problem)) + "</p>" : "") + fertigList(rid, id) + "</details>";
    return h + "</div>";
  }
  function sectionStart(id, sh) {
    var d = dk(id), st = P ? stepOf(id) : null, rid = st && st.ro.r.id, ls = rid ? lsOf(rid) : null;
    var h = '<section class="block" id="' + id + '-S">' + sectionHead(id, "S", "Einstieg", d.frage ? "Situation und Problem" : "Überblick", mins(id, sh, "S"));
    if (ls && ls.titel) h += st.k === 1 || (!st.k && reiheDS(st.ro.r).planned.length === 0) ? reiheStart(id, rid, ls) : lsReminder(id, rid, ls, st);
    h += '<div class="situation"><div>' + (sh.situation ? '<p id="' + id + '-S-T"><span class="tls">Teil-Lernsituation</span> ' + fmt(sh.situation) + "</p>" : "");
    if (d.frage) {
      h += '<div class="problem" id="' + id + '-S-P"><div class="pb-q"><span class="pb-k">Problem</span>' + fmt(tri(d.frage)) + " " + pid(id + "-S-P") + "</div>";
      h += '<p class="pb-how">' + (D45() ? "1 Minute allein nachdenken · Ideen im Plenum sammeln" : "1 Minute allein nachdenken · 2 Minuten mit Ihrer Partnerin oder Ihrem Partner austauschen · Ideen im Plenum sammeln") + "</p>";
      h += '<div class="item"><div class="q">Unsere Lösungsidee:</div><textarea class="ans" data-k="S.idee" placeholder="Was könnte die wheresoft GmbH tun?" style="min-height:52px">' + esc(val(id, "S.idee")) + "</textarea></div>";
      if (teacher() && d.ideen) h += '<details class="teacher-sol"><summary class="tt">Erwartbare Ideen der Lernenden</summary><ul>' + d.ideen.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul></details>";
      h += '<details class="reveal" id="' + id + '-S-W"' + (SB(id).a["S.weg"] ? " open" : "") + ' data-act="revealweg"><summary>💡 So gehen wir heute vor</summary>' + (d.weg ? "<p>" + fmt(tri(d.weg)) + "</p>" : "");
      if (sh.ziel) h += '<div class="goal"><b>🎯 Ziel der Stunde:</b> ' + fmt(sh.ziel) + "</div>";
      h += "</details></div>";
    } else if (sh.ziel) h += '<div class="goal"><b>🎯 Ziel:</b> ' + fmt(sh.ziel) + "</div>";
    h += '<p style="margin:14px 0 4px;font-weight:600">So läuft die ' + (D45() ? "Einzelstunde" : "Doppelstunde") + ":</p>" + timeline(id, sh) + "</div>";
    h += "<div>" + (sh.bild ? renderBlock(id, { t: "img", id: sh.bild.id, alt: sh.bild.alt, prompt: sh.bild.prompt, cap: sh.bild.cap }) : "") + "</div></div>";
    return h + "</section>";
  }
  document.addEventListener("toggle", function (e) {
    if (!e.target.matches || !e.target.matches("details.reveal")) return;
    var id = currentSheet(); if (!id) return;
    SB(id).a["S.weg"] = e.target.open ? 1 : 0; save();
  }, true);

  function sectionEinstieg(id, sh) {
    var ein = (sh.einstieg || []).slice(0, D45() ? 2 : 99);
    if (!ein.length && !(sh.ichkann || []).length) return '<section class="block" id="' + id + '-E" hidden></section>';
    var h = '<section class="block" id="' + id + '-E">' + sectionHead(id, "E", "Anknüpfen", "Was wissen Sie schon?", mins(id, sh, "E"));
    if (ein.length) {
      h += '<h3 class="sub" style="margin-top:0">Vorwissen aktivieren ' + pid(id + "-E-W") + "</h3><p style=\"margin-top:0\">Was brauchen Sie, um das Problem zu lösen? Beantworten Sie die Fragen allein und vergleichen Sie dann mit Ihrer Sitznachbarin oder Ihrem Sitznachbarn.</p>";
      if (sh.einstiegIntro) h += renderBlocks(id, sh.einstiegIntro);
      h += renderTask(id, { id: "E", plain: true, items: ein, hints: [], solution: sh.einstiegLsg || null });
    }
    if (sh.ichkann && sh.ichkann.length) {
      h += '<h3 class="sub">Wo stehen Sie? ' + pid(id + "-E-SE") + "</h3><p style=\"margin-top:0\">Schätzen Sie sich ehrlich ein. Daraus ergibt sich Ihre Empfehlung für die Erarbeitung, und am Ende schauen Sie noch einmal drauf.</p>";
      h += selfAssess(id, sh, "pre");
    }
    return h + "</section>";
  }
  function einstiegTask(sh) { return { id: "E", plain: true, items: (sh.einstieg || []).slice(0, D45() ? 2 : 99), hints: [], solution: sh.einstiegLsg || null }; }

  function sectionInfo(id, sh) {
    var h = '<section class="block" id="' + id + '-I">' + sectionHead(id, "I", "Erarbeitung", "Information", mins(id, sh, "I"));
    if (S.p.s === 1 && sh.begriffe && sh.begriffe.length) {
      h += '<div class="box wort"><span class="bt">Wortspeicher für heute</span><dl class="wortspeicher">' + sh.begriffe.map(function (b) {
        return "<dt>" + esc(b) + "</dt><dd>" + esc(C.glossar[b] || "") + "</dd>"; }).join("") + "</dl></div>";
    }
    var cond = S.p.u === 1 && sh.auto || (D45() && S.p.u < 3);
    if (cond) h += '<p class="tier-note" style="margin-top:0">' + (D45() ? "45-Minuten-Fassung: " : "") + "Sie sehen das Wichtigste. Den ganzen Abschnitt können Sie jederzeit aufklappen.</p>";
    (sh.info || []).forEach(function (sec, i) {
      var sid = id + "-I" + (i + 1);
      h += '<h3 class="sub" id="' + sid + '">' + (i + 1) + ". " + fmt(sec.title) + " " + pid(sid) + "</h3>";
      var key = (sec.blocks || []).filter(function (b) { return (b.t === "box" && /merke|achtung/.test(b.kind)) || b.t === "fig" || b.t === "pic" || (D45() && b.t === "code"); });
      if (cond && key.length && key.length < (sec.blocks || []).length) {
        h += renderBlocks(id, key) + '<details class="more"><summary>Ganzen Abschnitt lesen</summary>' + renderBlocks(id, sec.blocks.filter(function (b) { return key.indexOf(b) < 0; })) + "</details>";
      } else h += renderBlocks(id, sec.blocks);
    });
    return h + "</section>";
  }

  /* Erarbeitung: Pfad nach Niveau, Umfang und Dauer */
  function taskPlan(sh) {
    var n = S.p.n, u = S.p.u, pf = [], bonus = [], warm = [], later = [], pr = dk(sh._id).praes, std1 = null;
    var A = sh.aufgaben || [];
    var prT = A.filter(function (t) { return t.id === pr && t.tier === "standard"; })[0];
    A.forEach(function (t) {
      if (t.tier === "zusatz") { if (u === 3) bonus.push(t); return; }
      if (u === 1 && t.core === false && t.id !== pr) return;
      if (n === 3) { if (t.tier === "basis") warm.push(t); else pf.push(t); return; }
      if (n === 2) { if (t.tier === "experte") bonus.push(t); else pf.push(t); return; }
      if (t.tier === "basis" || !t.tier) { pf.push(t); return; }
      if (t.tier === "standard" && !std1 && (!prT || t === prT)) { std1 = t; pf.push(t); return; }
      bonus.push(t);
    });
    if (D45() && pf.length > 2) {
      var budget = 17, sum = 0, keep = [];
      var must = pf.filter(function (t) { return t.id === pr; });
      must.forEach(function (t) { sum += t.min || 8; });
      pf.forEach(function (t) {
        if (must.indexOf(t) >= 0) return;
        var m = t.min || 8;
        if (sum + m <= budget || (!keep.length && !must.length)) { keep.push(t); sum += m; } else later.push(t);
      });
      if (!keep.length && pf.length > 1) { var first = pf.filter(function (t) { return must.indexOf(t) < 0; })[0]; if (first) { keep.push(first); later.splice(later.indexOf(first), 1); } }
      pf = pf.filter(function (t) { return keep.indexOf(t) >= 0 || must.indexOf(t) >= 0; });
    }
    return { pflicht: pf, bonus: bonus, warm: warm, later: later };
  }
  function empfehlung(id, sh) {
    var pre = SB(id).pre || [], v = pre.filter(Boolean);
    if (!sh.ichkann || !sh.ichkann.length) return "";
    if (!v.length) return '<div class="empf"><b>🧭 Ihre Empfehlung:</b> Schätzen Sie sich beim <a href="#' + id + '-E" data-act="jump" data-to="' + id + '-E">Anknüpfen</a> ein, dann schlägt Ihnen die Seite ein Niveau vor.</div>';
    var avg = v.reduce(function (s, x) { return s + x; }, 0) / v.length, n = avg < 2 ? 1 : avg < 3.3 ? 2 : 3;
    return '<div class="empf"><b>🧭 Ihre Empfehlung:</b> Nach Ihrer Selbsteinschätzung passt <b>' + NIV[n] + "</b>." + (S.p.n === n ? " Sie arbeiten schon auf diesem Niveau." : ' <button class="btn small" data-act="pref" data-k="n" data-v="' + n + '">' + NIV[n] + " übernehmen</button> <span class=\"tier-note\">Sie dürfen auch bei " + NIV[S.p.n] + " bleiben.</span>") + "</div>";
  }
  function arbeitsform(id) {
    var code = /^12\.1-M(0[3-9]|1\d|20)|^12\.1-S|^12\.2-M(0[7-9]|1\d)|^12\.2-S2/.test(id);
    var h = '<div class="box pa"><span class="bt">👥 Arbeitsform: Partnerarbeit mit Rollen</span>';
    h += code ? "<p><b>Fahrer/in</b> tippt und schreibt. <b>Lotse/Lotsin</b> liest mit, denkt voraus und prüft jede Zeile. Nach jeder Aufgabe tauschen Sie die Rollen.</p>"
      : "<p><b>Erklärer/in</b> erklärt den eigenen Lösungsweg. <b>Prüfer/in</b> vergleicht mit der Information und fragt nach. Nach jeder Aufgabe tauschen Sie die Rollen.</p>";
    h += '<p class="tier-note" style="margin:0">Wenn Sie nicht weiterkommen: 1. Tipp in der Aufgabe · 2. Partner/in · 3. Nachbarteam · 4. Lehrkraft. Wer früher fertig ist, nimmt sich eine Bonusaufgabe oder hilft als Expertin oder Experte.</p></div>';
    return h;
  }
  function sectionTasks(id, sh) {
    var plan = taskPlan(sh);
    var h = '<section class="block" id="' + id + '-A">' + sectionHead(id, "A", "Erarbeitung", "Aufgaben", mins(id, sh, "A"));
    if (!(sh.aufgaben || []).length) return h + "<p>Auf diesem Blatt gibt es keine Aufgaben.</p></section>";
    if (sh.ziel) h += '<div class="goal small"><b>🎯 Ziel:</b> ' + fmt(sh.ziel) + "</div>";
    h += '<p>Ihr Pfad auf Niveau <b>' + NIV[S.p.n] + "</b>, Umfang <b>" + UMF[S.p.u] + "</b>" + (D45() ? ", <b>45 Minuten</b>" : "") + ": " + plan.pflicht.length + " Aufgaben, ca. " + pathMinutes(id, sh) + " Minuten. Nutzen Sie die Tipps, bevor Sie die Lösung ansehen.</p>";
    h += empfehlung(id, sh) + arbeitsform(id);
    var tiers = [["basis", "Basis", "Das muss jede und jeder können."], ["standard", "Standard", "Das Ziel der Stunde."], ["experte", "Experte", "Für alle, die mehr wollen."]];
    if (plan.warm.length) h += '<details class="more"><summary>Zum Aufwärmen (optional): Basis-Aufgaben</summary>' + plan.warm.map(function (t) { return renderTask(id, t); }).join("") + "</details>";
    var pr = dk(id).praes;
    tiers.forEach(function (tr) {
      var list = plan.pflicht.filter(function (t) { return (t.tier || "basis") === tr[0]; });
      if (!list.length) return;
      h += '<div class="tier-head"><span class="tier ' + tr[0] + '">' + tr[1] + '</span><span class="tier-note">' + tr[2] + "</span></div>";
      h += list.map(function (t) { return (t.id === pr ? '<div class="praes-flag">🎤 Diese Aufgabe wird in der Auswertung vorgestellt.</div>' : "") + renderTask(id, t); }).join("");
    });
    if (plan.bonus.length) {
      var open = S.p.n >= 2 || S.p.u === 3;
      h += '<details class="more"' + (open ? " open" : "") + '><summary>Bonus: ' + plan.bonus.length + " weitere Aufgabe" + (plan.bonus.length > 1 ? "n" : "") + (S.p.n === 1 ? " für alle, die schneller sind" : "") + "</summary>";
      h += plan.bonus.map(function (t) { return renderTask(id, t, true); }).join("") + "</details>";
    }
    if (plan.later.length) {
      h += '<details class="more"><summary>Für später: ' + plan.later.length + " Aufgabe" + (plan.later.length > 1 ? "n" : "") + " aus der Doppelstunden-Fassung (Hausaufgabe oder nächste Stunde)</summary>";
      h += plan.later.map(function (t) { return renderTask(id, t, true); }).join("") + "</details>";
    }
    if (S.p.u === 3) h += mehrUeben(id);
    return h + "</section>";
  }
  function mehrUeben(id) {
    var list = window.KUEBEN ? window.KUEBEN(id, 3) : [];
    if (!list.length) return "";
    var h = '<div class="tier-head"><span class="tier zusatz">Mehr üben</span><span class="tier-note">Ausführlich: Übungen im Klausurformat, mit Stift und Papier lösbar, mit Musterlösung.</span></div>';
    return h + list.map(function (t) { return renderTask(id, t, true); }).join("");
  }
  function findTask(id, tid) {
    var sh = D[id]; if (!sh) return null;
    if (tid === "E") return einstiegTask(sh);
    if (tid === "R") return reflexionTask(sh);
    if (tid === "F") return fehlerTask(id);
    if (/^U\d+$/.test(tid) && window.KUEBEN) return window.KUEBEN(id, 3).filter(function (t) { return t.id === tid; })[0];
    return (sh.aufgaben || []).filter(function (t) { return t.id === tid; })[0];
  }
  function pathMinutes(id, sh) { return taskPlan(sh).pflicht.reduce(function (s, t) { return s + (t.min || 0); }, 0); }

  /* Präsentation und Auswertung */
  function fehlerTask(id) {
    var f = dk(id).fehler; if (!f) return null;
    return { id: "F", plain: true, blocks: [{ t: "p", x: f.x }, { t: "code", code: f.code }], items: [{ id: "f", type: "open", q: f.q }], hints: [], solution: [{ t: "p", x: f.a }] };
  }
  function sectionPraes(id, sh) {
    var d = dk(id), t = d.praes ? findTask(id, d.praes) : null;
    if (!t && !d.fehler) return '<section class="block" id="' + id + '-V" hidden></section>';
    var h = '<section class="block" id="' + id + '-V">' + sectionHead(id, "V", "Auswertung", "Präsentation und Auswertung", mins(id, sh, "V"));
    if (t) {
      h += '<h3 class="sub" style="margin-top:0">Ergebnisse vorstellen ' + pid(id + "-V-P") + "</h3>";
      h += '<div class="box praes"><p><b>' + (D45() ? "Ein Team stellt" : "Zwei Teams stellen") + '</b> ihre Lösung zu <a href="#' + id + "-" + t.id + '" data-act="jump" data-to="' + id + "-" + t.id + '">Aufgabe ' + esc(t.nr) + " – " + fmt(t.title) + "</a> am Beamer vor." + (D45() ? "" : " Das zweite Team ergänzt oder zeigt einen anderen Lösungsweg.") + "</p>";
      h += '<div class="praes-grid"><div><b>Wer vorstellt …</b><ul><li>zeigt das Ergebnis,</li><li>erklärt den Weg mit Fachbegriffen,</li><li>nennt eine Stelle, die schwierig war.</li></ul></div><div><b>Wer zuhört …</b><ul><li>vergleicht mit der eigenen Lösung,</li><li>stellt eine Rückfrage oder gibt ein Feedback,</li><li>notiert, was er oder sie übernimmt.</li></ul></div></div>';
      h += '<div class="satz"><b>Satzbausteine:</b> <span>„Mir ist aufgefallen, dass …“</span><span>„Bei uns sieht das anders aus, weil …“</span><span>„Kannst du erklären, warum …?“</span><span>„Eine Verbesserung wäre …“</span></div></div>';
      h += '<div class="item"><div class="q">Das übernehme ich aus der Präsentation:</div><textarea class="ans" data-k="V.mit" style="min-height:48px">' + esc(val(id, "V.mit")) + "</textarea></div>";
    }
    if (d.fehler) {
      h += '<h3 class="sub">Fehler der Stunde ' + pid(id + "-V-F") + '</h3><p style="margin-top:0">Fehler sind Lerngelegenheiten. Finden und erklären Sie den Fehler, bevor Sie die Lösung aufdecken.</p>';
      h += renderTask(id, fehlerTask(id));
    }
    return h + "</section>";
  }

  /* Sicherung mit Rückbezug auf das Problem */
  function quizList(sh) { return (sh.quiz || []).slice(0, D45() ? 3 : 99); }
  function sectionQuiz(id, sh) {
    var d = dk(id), res = SB(id).q, qs = quizList(sh), nq = qs.length, sum = sh.auto ? merkeSummary(id, sh) : "";
    if (!nq && !sum && !d.kern) return '<section class="block" id="' + id + '-K" hidden></section>';
    var h = '<section class="block quiz" id="' + id + '-K">' + sectionHead(id, "K", "Sicherung", "Sicherung: zurück zum Problem", mins(id, sh, "K"));
    if (d.frage && d.kern) {
      h += '<div class="problem back"><div class="pb-q"><span class="pb-k">Problem</span>' + fmt(tri(d.frage)) + "</div>";
      h += '<div class="item"><div class="q">Beantworten Sie die Problemfrage jetzt in einem oder zwei Sätzen:</div><textarea class="ans" data-k="K.antwort" style="min-height:52px">' + esc(val(id, "K.antwort")) + "</textarea></div>";
      h += '<details class="reveal"><summary>✔ Kernsatz zum Vergleichen</summary><p>' + fmt(tri(d.kern)) + "</p></details></div>";
    }
    h += sum;
    if (!nq) return h + "</section>";
    h += '<h3 class="sub">Blitzcheck ' + pid(id + "-K-B") + "</h3>";
    h += '<p style="margin-top:0">' + ["", "Eine", "Zwei", "Drei", "Vier", "Fünf"][nq] + " kurze Frage" + (nq === 1 ? "" : "n") + " zur Stunde. Danach sehen Sie sofort, was schon sitzt.</p>";
    qs.forEach(function (q, i) {
      var t = { id: "K" + (i + 1) };
      h += '<div class="qitem" id="' + id + "-K" + (i + 1) + '"><div style="display:flex;gap:8px;align-items:baseline;flex-wrap:wrap"><b>' + (i + 1) + ".</b><div style=\"flex:1;min-width:0\">" + renderItem(id, t, Object.assign({ id: "q" }, q)) + "</div>" + pid(id + "-K" + (i + 1)) + "</div>" +
        (res ? '<div class="expl">💬 ' + fmt(q.expl || "") + "</div>" : "") + "</div>";
    });
    h += '<div class="actions"><button class="btn primary" data-act="quiz">▶ Auswerten</button>' + (res ? '<button class="btn" data-act="quizreset">↺ Noch einmal</button>' : "") + "</div>";
    if (res) {
      var p = res.s / res.m, cls = p >= 0.8 ? "" : p >= 0.5 ? "mid" : "low";
      h += '<div class="score ' + cls + '"><span class="big">' + res.s + "/" + res.m + "</span><span>" + (p >= 0.8 ? "Sitzt! Ihr Lernstand steht jetzt auf „sitzt“." : p >= 0.5 ? "Gute Basis. Üben Sie die markierten Punkte noch einmal." : "Noch unsicher. Gehen Sie die Information und die Basis-Aufgaben noch einmal durch.") + "</span></div>";
    }
    return h + "</section>";
  }
  function evalQuiz(id) {
    var sh = D[id], s = 0, m = 0;
    quizList(sh).forEach(function (q, i) {
      var it = Object.assign({ id: "q" }, q), t = { id: "K" + (i + 1) }, el = document.getElementById(id + "-K" + (i + 1)).querySelector('[data-item="q"]');
      var r = checkItem(id, t, it, aKey(t, it), el); m++; if (r.ok) s++;
    });
    var b = SB(id); b.q = { s: s, m: m };
    var p = s / m; b.st = p >= 0.8 ? "sitzt" : p >= 0.5 ? "ueben" : "offen";
    if (window.SCORM && SCORM.active()) SCORM.report(s, m, true, p >= 0.5);
    save(); renderSheetKeep(id, id + "-K");
  }

  /* Reflexion mit Blick auf den Auftrag */
  function sectionReflexion(id, sh) {
    var b = SB(id), st = P ? stepOf(id) : null;
    var h = '<section class="block" id="' + id + '-R">' + sectionHead(id, "R", "Reflexion", "Reflexion und Exit-Ticket", mins(id, sh, "R"));
    if (st && st.ro && lsOf(st.ro.r.id).fertig) {
      var ms = milestones(st.ro.r.id), mine = ms.filter(function (m) { return m.id === id; })[0];
      h += '<div class="ls-reached" style="--c:var(--' + st.ro.r.farbe + ')"><b>' + (mine ? "🏁 Meilenstein heute: " + esc(mine.t) : "Vertiefung zur Reihe") + "</b>" +
        '<details class="more"><summary>Wo stehen wir im Auftrag „' + esc(lsOf(st.ro.r.id).produkt || "") + '“?</summary>' + fertigList(st.ro.r.id, id) + "</details></div>";
    }
    if (sh.ichkann && sh.ichkann.length) {
      h += '<h3 class="sub">Und jetzt? ' + pid(id + "-R-SE") + "</h3>" + selfAssess(id, sh, "post");
      if (b.pre && b.post && b.post.some(Boolean)) {
        h += '<div class="compare">' + sh.ichkann.map(function (t, i) {
          var a = b.pre[i] || 0, c = b.post[i] || 0, d = c - a;
          return '<div><div style="font-size:14px">' + fmt(t) + ' <b style="color:' + (d > 0 ? "var(--ok)" : "var(--ink-3)") + '">' + (d > 0 ? "+" + d : d === 0 ? "±0" : d) + '</b></div><div class="bar"><i class="pre" style="width:' + a * 25 + '%"></i><i class="post" style="width:' + c * 25 + '%"></i></div></div>';
        }).join("") + '<div class="tier-note">Grau: Einschätzung zu Beginn · Grün: jetzt</div></div>';
      }
    }
    if (!D45()) {
      h += '<h3 class="sub">Wie haben Sie gearbeitet? ' + pid(id + "-R-K") + '</h3><div class="crit">' + [["ziel", "Ich habe das Ziel der Stunde erreicht."], ["hilfe", "Ich habe Hilfen genutzt, bevor ich aufgegeben habe."], ["team", "Wir haben die Rollen gewechselt und uns gegenseitig geholfen."]].map(function (c) {
        var v = b.a["R.k." + c[0]];
        return '<div class="crit-row"><span>' + c[1] + '</span><span class="scale">' + ["stimmt nicht", "teils", "stimmt"].map(function (l, j) { return '<button data-act="crit" data-c="' + c[0] + '" data-v="' + (j + 1) + '" aria-pressed="' + (v === j + 1) + '">' + l + "</button>"; }).join("") + "</span></div>";
      }).join("") + "</div>";
      h += '<h3 class="sub">Reflexionsfrage ' + pid(id + "-R-F") + "</h3>" + renderTask(id, reflexionTask(sh));
    }
    h += '<h3 class="sub">Exit-Ticket ' + pid(id + "-R-X") + "</h3>";
    h += '<div class="item"><div class="q">Das nehme ich heute mit (ein Satz):</div><textarea class="ans" data-k="X.mit" style="min-height:52px">' + esc(val(id, "X.mit")) + "</textarea></div>";
    h += '<div class="item"><div class="q">Das ist mir noch unklar:</div><textarea class="ans" data-k="X.unklar" style="min-height:52px">' + esc(val(id, "X.unklar")) + "</textarea></div>";
    h += '<div class="actions"><button class="btn primary" data-act="exit">📨 Exit-Ticket abgeben</button>' + (b.x ? '<span class="tier-note">✓ abgegeben' + (window.SCORM && SCORM.active() ? " (in Moodle gespeichert)" : " (auf diesem Gerät gespeichert)") + "</span>" : "") + "</div>";
    return h + "</section>";
  }
  ACT.crit = function (el) { var id = currentSheet(); if (!id) return; SB(id).a["R.k." + el.dataset.c] = +el.dataset.v; save(); el.parentNode.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === el); }); };

  function tocHtml(id) {
    var sh = D[id], b = SB(id), plan = taskPlan(sh), pr = progressOf(id), steps = ablauf(id, sh);
    var h = "<h4>" + (D45() ? "Diese Einzelstunde" : "Diese Doppelstunde") + "</h4>";
    h += '<div class="toc-progress"><i style="width:' + Math.round(pr.done / pr.total * 100) + '%"></i></div><div class="toc-progress-label">' + pr.done + " von " + pr.total + " Schritten erledigt</div>";
    steps.forEach(function (s) {
      h += '<a href="#' + id + "-" + s.k + '" data-act="jump" data-to="' + id + "-" + s.k + '" data-spy="' + id + "-" + s.k + '"><span class="t">' + esc(s.l) + '</span><span class="m">' + s.m + "′</span></a>";
      if (s.k === "I") (sh.info || []).forEach(function (x, i) { h += '<a class="sub" href="#' + id + "-I" + (i + 1) + '" data-act="jump" data-to="' + id + "-I" + (i + 1) + '"><span class="t">' + (i + 1) + ". " + esc(String(pick(x.title)).replace(/[*`]/g, "")) + "</span></a>"; });
      if (s.k === "A") plan.pflicht.forEach(function (t) {
        h += '<a class="sub" href="#' + id + "-" + t.id + '" data-act="jump" data-to="' + id + "-" + t.id + '"><span class="t">' + esc(t.nr) + " " + esc(String(pick(t.title)).replace(/[*`]/g, "")) + "</span>" + (b.c[t.id] === 1 ? '<span class="done">✓</span>' : '<span class="m">' + (t.min || "") + "′</span>") + "</a>";
      });
    });
    if (!(CFG.mode === "scorm" && CFG.sheet)) h += '<h4 style="margin-top:14px">Navigation</h4><a href="#karte"><span class="t">🗺️ Zur Karte</span></a>';
    return h;
  }

  /* ---------- Regiekarte und QA-Check ---------- */
  function regiekarte(id, sh) {
    var d = dk(id), steps = ablauf(id, sh), pr = d.praes && findTask(id, d.praes);
    var R = {
      S: ["Situation vorlesen lassen. Problemfrage an die Tafel: „" + (pick(tri(d.frage)) || "") + "“", "Denken – Austauschen – Vorstellen: 2–3 Ideen sammeln, dann „So gehen wir heute vor“ aufdecken und das Ziel nennen.", "1.1, 1.2, 1.3, 3.3, 3.7, 3.8"],
      E: ["Wiederholungsfragen allein, dann Vergleich mit dem Sitznachbarn. Selbsteinschätzung ausfüllen lassen.", "Kurz nachfragen: Was hilft uns heute beim Problem?", "3.7, 3.6, 2.4"],
      I: ["Information lesen lassen oder kurz am Beamer zeigen. Fachbegriffe einfordern (Glossar, Wortspeicher).", "Höchstens 5 Minuten Lehrervortrag, dann in die Erarbeitung.", "4.1, 4.2, 1.6"],
      A: ["Partnerarbeit mit Rollen (Fahrer/in – Lotse/Lotsin). Niveau-Empfehlung ansprechen.", "Herumgehen, Tipps statt Lösungen, zwei Teams für die Präsentation auswählen" + (pr ? " (Aufgabe " + pr.nr + ")" : "") + ".", "2.1, 2.4, 2.5, 3.3, 3.4, 3.5, 6.1–6.4"],
      V: ["Team stellt am Beamer vor, Zuhörende geben Feedback mit Satzbausteinen.", "Fehler der Stunde gemeinsam analysieren: Was ist falsch? Warum? Wie richtig?", "3.1, 4.1, 6.5–6.9"],
      K: ["Zurück zur Problemfrage: 2–3 Antworten vorlesen lassen, mit dem Kernsatz vergleichen.", "Blitzcheck einzeln, Ergebnis kurz besprechen.", "6.9, 1.4"],
      R: ["Selbsteinschätzung „Und jetzt?“ und Exit-Ticket.", "Ausblick: Was fehlt noch bis zum Handlungsprodukt?", "3.6, 1.3"]
    };
    var t = 0, h = '<h3 class="sub">Regiekarte für die Stunde (' + (D45() ? "45" : "90") + " Min.)</h3>";
    h += '<p style="margin-top:0;font-size:14.5px;color:var(--ink-2)">Was Sie in jeder Phase tun und welche Indikatoren des Beobachtungsbogens dabei sichtbar werden. In jedem 20-Minuten-Fenster stehen Ziel, Phase und Restzeit in der Kopfzeile (Stundenuhr ▶).</p>';
    h += '<div class="tbl"><table class="regie"><thead><tr><th>Zeit</th><th>Phase</th><th>Lehrkraft</th><th>QA</th></tr></thead><tbody>';
    steps.forEach(function (s) {
      var r = R[s.k] || ["", "", ""];
      h += "<tr><td class=\"mono\">" + t + "–" + (t + s.m) + "′</td><td><b>" + esc(s.l) + "</b></td><td>" + fmt(r[0]) + "<br>" + fmt(r[1]) + '</td><td class="mono">' + esc(r[2]) + "</td></tr>";
      t += s.m;
    });
    return h + "</tbody></table></div>";
  }
  function qaFor(id, sh, lk) {
    var A = sh.aufgaben || [], d = dk(id), q = {};
    function add(k, x, wo) { if (!q[k]) q[k] = { k: k, x: x, wo: wo }; }
    (lk && lk.qa && !sh.auto ? lk.qa : []).forEach(function (x) { q[x.k] = x; });
    add("1.1", "Haupt- und Teil-Lernsituation der wheresoft GmbH, Problemfrage, Ziel der Stunde nach dem Aufdecken", ["S"]);
    add("1.2", "Zeitleiste der Stunde, Stundenuhr in der Kopfzeile (Phase und Restzeit)", ["S"]);
    add("1.3", "Fortschritt der Reihe in der Kopfzeile, Meilensteine „Fertig ist es, wenn …“", ["S-H", "R"]);
    if (A.length) add("1.4", "Aufgaben mit Operator, Niveau und Nummer; Präsentationsaufgabe markiert", ["A"]);
    add("1.8", "Klare Phasen mit festen Zeiten; Arbeitsauftrag und Hilfekette vorgegeben", ["A"]);
    if (A.some(function (t) { return (t.items || []).some(function (it) { return it.type === "bugs"; }); }) || d.fehler) add("2.3", "Fehlersuche und „Fehler der Stunde“", ["V"]);
    add("2.4", "Regler „Umfang“ und „Dauer“: Bonus, „Für später“, „Mehr üben“", ["A"]);
    add("2.5", "Regler „Niveau“ mit Empfehlung aus der Selbsteinschätzung", ["A"]);
    add("2.6", "Partnerarbeit mit Rollen; Expertinnen und Experten helfen", ["A"]);
    if (d.frage) add("3.3", "Problemfrage mit eigener Lösungsidee (Denken – Austauschen – Vorstellen)", ["S"]);
    if (d.frage) add("3.4", "Eigene Lösungsideen vor dem Aufdecken des Wegs; verschiedene Lösungswege in der Präsentation", ["S", "V"]);
    add("3.5", "Gestufte Tipps, Lösungen zum Vergleich, Glossar, Satzanfänge", ["A"]);
    add("3.6", "Selbsteinschätzung vorher und nachher, Kriterien zur Arbeitsweise, Exit-Ticket", ["E", "R"]);
    if ((sh.einstieg || []).length) add("3.7", "Vorwissen aktivieren: Was brauchen wir für das Problem?", ["E"]);
    add("3.8", "Durchgängiger Kontext wheresoft GmbH mit Handlungsprodukt", ["S"]);
    if (d.fehler) add("3.1", "„Fehler der Stunde“: Fehler als Lerngelegenheit", ["V"]);
    add("4.2", "Satzbausteine für Präsentation und Feedback, Fachbegriffe im Glossar", ["V"]);
    add("4.3", "Regler „Sprache“: einfach, standard, fachlich", ["S", "A"]);
    if (d.praes) { add("6.5", "Lernende präsentieren ihre Lösung am Beamer", ["V"]); add("6.7", "Zuhörauftrag und Feedback mit Satzbausteinen", ["V"]); }
    add("6.9", "Sicherung: Rückbezug auf die Problemfrage, Kernsatz, Blitzcheck", ["K"]);
    return Object.keys(q).sort(function (a, b) { var x = a.split(".").map(Number), y = b.split(".").map(Number); return x[0] - y[0] || x[1] - y[1]; }).map(function (k) { return q[k]; });
  }
  function teacherPanel(id, sh, lk) {
    var meta = sheetMeta(id);
    var h = '<section class="block teacher" id="' + id + '-L">' + sectionHead(id, "L", "Nur Lehrkraft", "Planung, Regiekarte und QA-Check", 0);
    var wks = P ? weeksOf(id) : [], st = P ? stepOf(id) : null, ls = st && lsOf(st.ro.r.id), sc = P && P.schritte[id];
    h += "<dl><dt>Planung " + esc(S.k) + "</dt><dd>" + (wks.length ? "Schulwoche " + wks.join(" und ") + " · " + esc(wks.map(function (x) { return weekLabel(x, true); }).join(", ")) : "nicht eingeplant (Vertiefung oder Reserve)") + ' <button class="btn small" data-act="plan">🧭 im Reihenplan</button>' + wks.map(function (w) { return notizen(w).map(function (n) { return '<br><span class="tier-note">SW ' + w + ": " + esc(n) + "</span>"; }).join(""); }).join("") + "</dd>";
    if (ls && ls.titel) h += "<dt>Lernsituation</dt><dd><b>" + esc(ls.titel) + "</b> → " + esc(ls.produkt) + (st.k ? "<br>Schritt " + st.k + " von " + st.n + (sc ? ": „" + esc(sc.a) + "“ → " + esc(sc.b) : "") : "") + (sc && sc.vh ? "<br>" + vhChips(sc.vh) : "") + "</dd>";
    if (sc) h += "<dt>Kompetenzen</dt><dd>" + kompHtml(sc.k) + "</dd>";
    if (lk.kopien) h += "<dt>Kopien</dt><dd>" + fmt(lk.kopien) + "</dd>";
    if (lk.vorbereitung) h += "<dt>Vorbereitung</dt><dd>" + fmt(lk.vorbereitung) + "</dd>";
    if (lk.stolpersteine) h += "<dt>Stolpersteine</dt><dd>" + fmt(lk.stolpersteine) + "</dd>";
    if (lk.hinweise && lk.hinweise.length) h += "<dt>Hinweise</dt><dd>" + lk.hinweise.map(function (x) { return typeof x === "string" ? "<p style=\"margin:0 0 6px\">" + fmt(x) + "</p>" : renderBlock(id, x); }).join("") + "</dd>";
    if ((lk.ablauf || []).length) h += '<dt>Ablauf laut Lösung</dt><dd><details><summary>ursprünglicher Verlaufsplan</summary><ol style="margin:0;padding-left:18px">' + lk.ablauf.map(function (a) { return "<li><b>" + esc(a.l) + "</b> (" + a.m + " Min., " + esc(a.so) + ")" + (a.x ? ": " + fmt(a.x) : "") + "</li>"; }).join("") + "</ol></details></dd>";
    h += "</dl>";
    h += regiekarte(id, sh);
    h += '<h3 class="sub">QA-Check: Unterrichtsbeobachtungsbogen NRW</h3><p style="margin-top:0;font-size:14.5px;color:var(--ink-2)">Wo das Blatt die Indikatoren unterstützt. Ob ein Indikator „in guter Qualität“ beobachtet wird, entscheidet sich im Unterricht. Die IDs führen zur Stelle.</p>';
    h += '<div class="tbl"><table class="qa-table"><thead><tr><th>Nr.</th><th>Kriterium</th><th>Umsetzung im Material</th><th>Wo</th></tr></thead><tbody>';
    qaFor(id, sh, lk).forEach(function (q) {
      h += "<tr><td>" + esc(q.k) + "</td><td>" + esc(C.qa[q.k] || "") + "</td><td>" + fmt(q.x) + "</td><td>" + (q.wo || []).map(function (w) { return '<a href="#' + id + "-" + w + '" data-act="jump" data-to="' + id + "-" + w + '">' + esc(w) + "</a>"; }).join(" ") + "</td></tr>";
    });
    h += "</tbody></table></div>";
    h += '<h3 class="sub">Anforderungsbereiche der Aufgaben</h3><p style="margin:0">' + ["I", "II", "III"].map(function (a) {
      return "<b>AFB " + a + "</b> (" + C.afb[a] + "): " + (sh.aufgaben || []).filter(function (t) { return t.afb === a; }).map(function (t) { return t.nr; }).join(", "); }).join(" · ") + "</p>";
    h += '<div class="actions"><a class="btn primary" href="#test?b=' + id + '">📝 Überprüfung erstellen</a><a class="btn" href="#klausur?b=' + id + '">📄 Klausur mit diesem Blatt</a><button class="btn" data-act="print">🖨️ Drucken</button><button class="btn" data-act="qr">▦ QR für den Beamer</button></div>';
    return h + "</section>";
  }

  /* ---------- Reihenplan: Puffer, Kurse ---------- */
  function seqZRow(it, hsw) {
    var z = it.z, cls = it.w === hsw ? "now" : it.w < hsw ? "past" : "next";
    var h = '<div class="seq-row z ' + cls + '"><div class="seq-time"><b>SW ' + it.w + "</b><small>" + esc(weekLabel(it.w)) + (z.tag ? " · " + esc(z.tag) : "") + "</small>" + (cls === "now" ? '<span class="here-tag">📍 jetzt</span>' : "") + "</div>";
    h += '<div class="seq-lane"><div class="msg z" style="left:16.6%;right:16.6%"><span class="lbl">' + (z.typ === "wdh" ? "⟲ " : "◌ ") + esc(z.t) + (z.min ? " (" + z.min + " Min.)" : "") + (z.ids ? "<small>" + z.ids.map(function (x) { return '<a href="#' + x + '" data-act="planopen" data-id="' + x + '">' + esc(x.split("-")[1]) + "</a>"; }).join(" · ") + "</small>" : "") + "</span></div>";
    if (teacher()) h += '<button class="btn small zdel" data-act="zdel" data-sw="' + it.w + '" data-key="' + esc(z.key) + '" title="Puffer entfernen">✕</button>';
    return h + "</div></div>";
  }
  function drawPlan() {
    var box = document.getElementById("planbox"); if (!box) return;
    var rr = reiheById(planState.r), r = rr.r, ls = lsOf(r.id), items = reiheItems(r), ds = reiheDS(r), here = hereSheets(), hsw = hereSW();
    var h = '<div class="plan-head"><div><span class="ls-kicker">🧭 Reihenplan · ' + esc(S.k) + " · Schuljahr " + esc(P.schuljahr) + '</span><h2>' + esc(rr.h.id) + " · " + (r.nr ? "Reihe " + r.nr + ": " : "") + esc(r.titel) + "</h2></div>" + kursSeg() + pid("PLAN-" + r.id) + '<button class="btn small" data-act="closemodal">✕ Schließen</button></div>';
    h += '<div class="plan-tabs" role="tablist">' + C.halbjahre.map(function (hj) {
      return '<span class="pt-h">' + hj.id + "</span>" + hj.reihen.map(function (x) { return '<button role="tab" data-act="planreihe" data-r="' + x.id + '" aria-selected="' + (x.id === r.id && planState.view !== "jahr") + '" class="pt ' + x.farbe + '">' + (x.nr ? "R" + x.nr : "Begleiter") + "</button>"; }).join("");
    }).join("") + '<button class="pt jahr" data-act="planjahr" aria-selected="' + (planState.view === "jahr") + '">📅 alle 40 Wochen</button></div>';
    var hs = here.ids.length ? here.ids.map(function (i) { return '<a href="#' + i + '" data-act="planopen" data-id="' + i + '">' + esc(i.split("-")[1] + " " + sheetMeta(i).titel) + "</a>"; }).join(" und ") : "keine Doppelstunde geplant";
    var zh = zusatzIn(hsw);
    h += '<div class="plan-here"><div><b>📍 Hier sind wir (' + esc(S.k) + "):</b> Schulwoche " + hsw + " von 40 · " + esc(weekLabel(hsw, true)) + (PS().here ? ' <span class="tier-note">(von Hand gesetzt)</span>' : "") + "<br>" + (here.exact ? "Diese Woche: " : "Nächste geplante Doppelstunde (SW " + here.sw + "): ") + hs + (zh.length ? " · " + zh.map(function (z) { return esc(z.t); }).join(", ") : "") + "</div>" + yearStrip(r) + "</div>";
    if (planState.view === "jahr") { box.innerHTML = h + yearTable() + planFooter(); return; }
    h += '<div class="plan-ls ' + r.farbe + '"><div class="ls-kicker">Haupt-Lernsituation · Auftraggeber: ' + esc(ls.auftraggeber || "") + "</div><h3>" + esc(ls.titel || r.titel) + "</h3><p>" + fmt(tri(ls.lage) || ls.text || "") + "</p>" +
      (ls.problem ? '<p class="ls-problem">❓ <b>Hauptproblem:</b> ' + fmt(tri(ls.problem)) + "</p>" : "") + (ls.auftrag ? "<p><b>Auftrag:</b> " + fmt(tri(ls.auftrag)) + "</p>" : "") +
      '<div class="ls-ziel"><span>🏁 Handlungsprodukt: <b>' + esc(ls.produkt || "") + "</b></span>" + (ls.fertig ? '<div class="ls-kicker" style="margin-top:8px">Fertig ist es, wenn …</div>' + fertigList(r.id, planState.open) : "<p>" + esc(ls.ziel || "") + "</p>") + "</div></div>";
    var k = 0; ds.planned.forEach(function (x, i) { if (firstWeek(x.id) <= hsw) k = i + 1; });
    var n = ds.planned.length;
    h += '<div class="plan-pos"><div class="pp-bar">' + items.map(function (x) { var s = itemState(x, hsw); return '<i class="' + (s === "past" ? "past" : s === "now" ? "now" : "") + (x.typ !== "blatt" ? " z" : "") + '"></i>'; }).join("") + '</div><div class="pp-txt">' + (n ? "Doppelstunde " + Math.max(0, k) + " von " + n + ": <b>" + posLabel(k, n) + "</b>" + (items.length > n ? " · dazu " + (items.length - n) + " Puffer/Wiederholung" : "") : "Keine Doppelstunde eingeplant") + "</div></div>";
    var openId = planState.open && r.blaetter.indexOf(planState.open) >= 0 ? planState.open : (ds.planned[Math.max(0, k - 1)] || {}).id;
    var vh = openId && P.schritte[openId] ? P.schritte[openId].vh : [];
    h += '<div class="plan-vh"><div class="ls-kicker">Phasen der vollständigen Handlung' + (openId ? " – markiert für " + esc(openId.split("-")[1]) : "") + "</div>" + vhStrip(vh) + "</div>";
    h += '<div class="seq" style="--c:var(--' + r.farbe + ')"><div class="seq-head"><div class="seq-time">Woche</div><div class="seq-lane">' +
      '<div class="part" style="left:16.6%"><b>:wheresoft</b><small>' + esc(ls.auftraggeber || "Auftraggeber") + "</small></div>" +
      '<div class="part kurs" style="left:50%"><b>:' + esc(S.k || "WG12") + "</b><small>Ihr Kurs</small></div>" +
      '<div class="part prod" style="left:83.4%"><b>:' + esc((ls.produkt || "Produkt").split(" ")[0]) + "</b><small>" + esc(ls.produkt || "") + "</small></div></div></div>";
    h += '<div class="seq-body">';
    var kk = 0;
    items.forEach(function (it) { if (it.typ === "blatt") { kk++; h += seqRow(it.id, kk, n, hsw); } else h += seqZRow(it, hsw); });
    h += '<div class="seq-row goal"><div class="seq-time">🏁</div><div class="seq-lane"><div class="msg back" style="left:16.6%;right:16.6%"><span class="lbl"><b>Handlungsprodukt übergeben:</b> ' + esc(ls.produkt || "") + "</span></div></div></div>";
    if (ds.reserve.length) {
      h += '<div class="seq-sep">Vertiefung und Reserve (nicht eingeplant)</div>';
      ds.reserve.forEach(function (x) { h += seqRow(x.id, 0, n, hsw); });
    }
    h += "</div></div>";
    box.innerHTML = h + planFooter();
    var cur = box.querySelector(".seq-row.open") || box.querySelector(".seq-row.now");
    if (cur) setTimeout(function () { cur.scrollIntoView({ block: "center" }); }, 40);
  }
  function sheetsInWeek(sw) { return allSheets().filter(function (id) { return weeksOf(id).indexOf(sw) >= 0; }); }
  function yearTable() {
    var hsw = hereSW(), z = zusatzAll(), h = '<div class="tbl year-table"><table><thead><tr><th>SW</th><th>Woche</th><th>Blatt / Puffer</th><th>Hinweis</th></tr></thead><tbody>';
    P.wochen.forEach(function (w) {
      var ids = sheetsInWeek(w.sw), zs = z[w.sw] || [];
      h += '<tr class="' + (w.sw === hsw ? "now" : w.sw < hsw ? "past" : "") + '"><td><b>' + w.sw + "</b>" + (w.sw === hsw ? " 📍" : "") + '</td><td class="mono">' + esc(weekLabel(w.sw, true)) + "</td><td>" +
        zs.map(function (x) { return '<span class="zchip">' + (x.typ === "wdh" ? "⟲ " : "◌ ") + esc(x.t) + (x.min ? " (" + x.min + " Min.)" : "") + "</span>" + (teacher() ? ' <button class="btn small" data-act="zdel" data-sw="' + w.sw + '" data-key="' + esc(x.key) + '" title="entfernen">✕</button>' : ""); }).join("<br>") + (zs.length && ids.length ? "<br>" : "") +
        ids.map(function (i) { return '<a href="#' + i + '" data-act="planopen" data-id="' + i + '">' + esc(i) + "</a> " + esc(sheetMeta(i).titel); }).join("<br>") + "</td><td>" + esc([w.hinweis].concat(notizen(w.sw)).filter(Boolean).join(" · ")) +
        (teacher() ? ' <button class="btn small" data-act="phere" data-sw="' + w.sw + '" title="Hier sind wir">📍</button> <button class="btn small" data-act="zadd" data-sw="' + w.sw + '" title="Puffer oder Wiederholung einfügen">＋ Puffer</button>' : "") + "</td></tr>";
      (P.ferien || []).forEach(function (f) { if (f.nach === w.sw) h += '<tr class="fer"><td colspan="4">🏖️ ' + esc(f.text) + "</td></tr>"; });
    });
    return h + "</tbody></table></div>";
  }
  function planFooter() {
    var h = '<div class="plan-foot">';
    h += '<p class="tier-note" style="margin:0">Vorschlag „Stand Dezember 2026“ für ' + esc(S.k) + ". Klausuren sind nicht eingeplant: Die Klausurwochen legt der Bildungsgang fest. Fällt eine Klausur auf Ihren Unterrichtstag, nutzen Sie „ab hier alles +1 Woche“. " + (teacher() ? "Änderungen bleiben auf diesem Gerät; sichern Sie sie als Datei." : "Im Lehrkraft-Modus lässt sich der Plan anpassen.") + "</p>";
    if (teacher()) h += '<div class="actions"><button class="btn small" data-act="pauto">📍 automatisch nach Datum</button><button class="btn small" data-act="pexport">⬇ Plan sichern</button><label class="btn small">⬆ Plan laden<input type="file" id="pimport2" accept=".json" hidden></label><button class="btn small" data-act="preset">Vorschlag wiederherstellen</button></div>';
    return h + "</div>";
  }
  function setZus(sw, list) { var ps = PS(); ps.zus = ps.zus || {}; ps.zus[sw] = list; save(); }
  ACT.zdel = function (el) { var sw = +el.dataset.sw, list = zusatzIn(sw).filter(function (z) { return z.key !== el.dataset.key; }).map(function (z) { var c = Object.assign({}, z); delete c.sw; delete c.key; return c; }); setZus(sw, list); drawPlan(); };
  ACT.zadd = function (el) {
    var sw = +el.dataset.sw, t = prompt("Puffer oder Wiederholung in SW " + sw + ". Kurze Beschreibung:", "Puffer: Wiederholung"); if (!t) return;
    var ids = sheetsInWeek(sw - 1).concat(sheetsInWeek(sw - 2)).slice(0, 3), ro = ids[0] && reiheOf(ids[0]);
    var list = zusatzIn(sw).map(function (z) { var c = Object.assign({}, z); delete c.sw; delete c.key; return c; });
    list.push({ r: ro ? ro.r.id : (curReihe(null) || {}).id, typ: /wiederh/i.test(t) ? "wdh" : "puffer", t: t, ids: ids });
    setZus(sw, list); drawPlan();
  };
  ACT.phere = function (el) { PS().here = +el.dataset.sw; save(); toast("Hier sind wir: SW " + el.dataset.sw); drawPlan(); };
  ACT.pauto = function () { delete PS().here; save(); toast("Position wieder nach Datum"); drawPlan(); };
  ACT.preset = function () { if (confirm("Alle Änderungen am Plan von " + S.k + " verwerfen und den Vorschlag wiederherstellen?")) { S.plans[S.k] = {}; save(); drawPlan(); } };
  ACT.pexport = function () { download(new Blob([JSON.stringify({ app: NAME, kurs: S.k, schuljahr: P.schuljahr, belegung: planBel(), zusatz: PS().zus || null, hier: PS().here || null }, null, 1)], { type: "application/json" }), "reihenplan-" + S.k + "-" + P.schuljahr.replace("/", "-") + ".json"); };
  document.addEventListener("change", function (e) {
    if (e.target.id !== "pimport2") return;
    var f = e.target.files[0]; if (!f) return; var rd = new FileReader();
    rd.onload = function () { try { var j = JSON.parse(rd.result); S.plans[S.k] = { bel: j.belegung || {}, zus: j.zusatz || undefined, here: j.hier || undefined }; save(); toast("Plan für " + S.k + " geladen"); drawPlan(); } catch (x) { toast("Datei nicht lesbar"); } };
    rd.readAsText(f);
  });
  function planButton(id) {
    if (!P) return "";
    var st = id ? stepOf(id) : null, here = hereSheets();
    var sub = st && st.k ? "DS " + st.k + "/" + st.n : here.sw ? "SW " + here.sw + "/40" : "";
    return '<button class="planbtn" data-act="plan" title="Reihenplan als Sequenzdiagramm öffnen">🧭 <span>Reihenplan</span>' + (sub ? "<small>" + sub + "</small>" : "") + "</button>";
  }

  /* ---------- Die Beispielfirma ---------- */
  function renderWheresoft() {
    document.title = "wheresoft GmbH – " + NAME;
    var h = topbar([["Karte", "#karte"], ["wheresoft GmbH", "#wheresoft"]]) + '<main><div class="page-head"><h1>Die wheresoft GmbH</h1>' + pid("WHERESOFT") + "</div>";
    h += '<section class="block ws-page"><img src="img/wheresoft-logo.png" alt="Logo der wheresoft GmbH" width="160" height="160"><div><p class="lead">Die wheresoft GmbH ist ein kleines Softwarehaus. Sie verkauft Software, Kassensysteme und Schulungen und entwickelt eigene Programme. Sie arbeiten im Entwicklungsteam mit: Jede Reihe ist ein Auftrag einer Abteilung, jede Stunde löst ein Teilproblem.</p><p class="tier-note">Die Firma und alle Daten sind erfunden.</p></div></section>';
    C.halbjahre.forEach(function (hj) {
      h += '<section class="block"><div class="block-head"><h2>' + esc(hj.titel || hj.id) + "</h2></div>";
      hj.reihen.forEach(function (r) {
        var ls = lsOf(r.id); if (!ls.titel) return;
        h += '<div class="ls-mini" style="--c:var(--' + r.farbe + ')"><div class="ls-kicker">' + (r.nr ? "Reihe " + r.nr : "Begleiter") + " · " + esc(ls.auftraggeber || "") + "</div><b>" + esc(ls.titel) + "</b> · 🏁 " + esc(ls.produkt || "") + "<p>" + fmt(tri(ls.lage) || "") + "</p>" + (ls.fertig ? '<details class="more"><summary>Meilensteine</summary>' + fertigList(r.id, null) + "</details>" : "") + "</div>";
      });
      h += "</section>";
    });
    app.innerHTML = h + "</main>"; headerHeight(); window.scrollTo(0, 0);
  }

  /* ---------- Router (ersetzt die frühere Fassung) ---------- */
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    var q = "";
    if (h.indexOf("?") >= 0) { q = h.slice(h.indexOf("?") + 1); h = h.slice(0, h.indexOf("?")); }
    hideSegPop();
    if (CFG.mode === "scorm" && CFG.sheet) {
      var anchor = h.indexOf(CFG.sheet + "-") === 0 ? h : null;
      return renderSheet(CFG.sheet, anchor);
    }
    var m = h.match(/^(1[23]\.[12]-[A-Z]\d*b?)(?:-(.+))?$/);
    if (m && C.blaetter[m[1]]) return renderSheet(m[1], m[2] ? h : null);
    if (h === "test") renderTestGen(new URLSearchParams(q));
    else if (h === "klausur" && window.KLAUSUR) window.KLAUSUR.render(new URLSearchParams(q));
    else if (h === "wheresoft") renderWheresoft();
    else if (h === "bilder") renderImages();
    else if (h === "einstellungen") renderSettings();
    else if (h === "glossar") renderGlossary();
    else if (h === "downloads") renderDownloads();
    else if (h === "sql") renderSqlLab();
    else if (h === "plan") { renderMap(); openPlan(null); }
    else renderMap();
    headerHeight();
  }
  /* Schnittstelle für den Klausurgenerator (klausur.js) */
  window.BB = { topbar: function (c) { return topbar(c, null); }, esc: esc, fmt: fmt, pid: pid, sheetMeta: sheetMeta, C: C, D: D, P: P, prepare: prepare, dk: dk, tri: tri, lsOf: lsOf,
    reiheOf: reiheOf, teacher: teacher, toast: toast, download: download, headerHeight: headerHeight, weeksOf: weeksOf, weekLabel: weekLabel, kurs: function () { return S.k; }, MS: MS, app: app };
