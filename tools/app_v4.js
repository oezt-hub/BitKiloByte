  /* ==========================================================
     Version 4: Reihenplan ohne Datum (Reihenfolge + freies Textfeld), „Hier sind wir“ per Klick,
     neue Reihenstruktur (R1–R4, Z1–Z2, R5–R7)
     ========================================================== */
  function rName(r) { return r.kurz || (r.nr ? "R" + r.nr : "B"); }
  function rLong(r) { return r.optional ? "Wenn Zeit bleibt" : "Reihe " + r.nr; }
  var PHN = ["", "Informieren / Planen", "Entscheiden", "Ausführen", "Kontrollieren", "Bewerten / Reflektieren"];

  function folgeRaw() { var ps = PS(); return (ps.folge && ps.folge.length ? ps.folge : null) || KL().folge || (P && P.folge) || []; }
  function folge() {
    var out = [], zn = 0;
    folgeRaw().forEach(function (e) {
      if (typeof e === "string") { if (C.blaetter[e]) out.push({ key: e, typ: "blatt", id: e }); }
      else if (e) { zn++; out.push({ key: e.key || "Z" + zn, typ: "zusatz", z: Object.assign({}, e, { key: e.key || "Z" + zn }) }); }
    });
    return out;
  }
  function planPos(key) { var f = folge(); for (var i = 0; i < f.length; i++) if (f[i].key === key) return i; return -1; }
  function hereKey() { var f = folge(), k = PS().here || KL().here; return planPos(k) >= 0 ? k : (f[0] ? f[0].key : null); }
  function hereIdx() { return Math.max(0, planPos(hereKey())); }
  function planText(key) { var o = PS().txt || {}; return o[key] != null ? o[key] : ((KL().txt || {})[key] || ""); }
  function entryTitle(e) { return e.typ === "blatt" ? e.id.split("-")[1] + " " + sheetMeta(e.id).titel : (e.z.typ === "wdh" ? "⟲ " : "◌ ") + e.z.t; }
  function hereTitle() { var f = folge(), e = f[hereIdx()]; return e ? entryTitle(e) : "–"; }
  function planLabel(id) { var p = planPos(id); if (p < 0) return "nicht eingeplant (Reserve)"; var t = planText(id); return "Nr. " + (p + 1) + " von " + folge().length + (t ? " · " + t : ""); }
  /* Ersatz für die früheren Wochenfunktionen: Position statt Schulwoche */
  function planBel() { var b = {}; folge().forEach(function (e, i) { if (e.typ === "blatt") b[e.id] = i + 1; }); return b; }
  function weeksOf(id) { var p = planPos(id); return p < 0 ? [] : [p + 1]; }
  function firstWeek(id) { var p = planPos(id); return p < 0 ? null : p + 1; }
  function hereSW() { return P ? hereIdx() + 1 : null; }
  function autoSW() { return hereSW(); }
  function weekLabel(n) { var e = folge()[n - 1]; if (!e) return ""; var t = planText(e.key); return "Nr. " + n + (t ? " · " + t : ""); }
  function sheetsInWeek(n) { var e = folge()[n - 1]; return e && e.typ === "blatt" ? [e.id] : []; }
  function hereSheets() {
    var f = folge(), i = hereIdx(), e = f[i];
    if (!e) return { sw: null, ids: [] };
    if (e.typ === "blatt") return { sw: i + 1, ids: [e.id], exact: true };
    for (var j = i + 1; j < f.length; j++) if (f[j].typ === "blatt") return { sw: j + 1, ids: [f[j].id], exact: false, z: e };
    return { sw: i + 1, ids: [], z: e };
  }
  function zusatzIn() { return []; }
  function notizen() { return []; }
  function reiheItems(r) {
    var out = [];
    folge().forEach(function (e, i) {
      if (e.typ === "blatt" && r.blaetter.indexOf(e.id) >= 0) out.push({ typ: "blatt", id: e.id, w: i + 1, i: i, key: e.key });
      else if (e.typ === "zusatz" && e.z.r === r.id) out.push({ typ: "zusatz", z: e.z, w: i + 1, i: i, key: e.key });
    });
    return out;
  }
  function itemState(it, hsw) { var p = it.w - 1, h = (hsw || hereSW()) - 1; return p === h ? "now" : p < h ? "past" : "next"; }
  function curReihe(id) {
    var ro = id && reiheOf(id); if (ro) return ro.r;
    var e = folge()[hereIdx()], rid = e ? (e.typ === "blatt" ? (reiheOf(e.id) || {}).r : reiheById(e.z.r) && reiheById(e.z.r).r) : null;
    return rid || C.halbjahre[0].reihen[0];
  }
  function segInfo(it) {
    var s = itemState(it), stl = { past: "erledigt", now: "📍 hier sind wir", next: "kommt noch" }[s], txt = planText(it.key);
    var h = '<div class="pop-k">Nr. ' + it.w + (txt ? " · " + esc(txt) : "") + "</div>";
    if (it.typ !== "blatt") {
      var z = it.z;
      h += "<b>" + (z.typ === "wdh" ? "⟲ Wiederholung" : "◌ Puffer") + ": " + esc(z.t) + "</b>" + (z.min ? '<div class="pop-l">' + z.min + " Minuten</div>" : "") +
        (z.ids && z.ids.length ? '<div class="pop-l">Wiederholt: ' + z.ids.map(function (x) { return '<a href="#' + x + '">' + esc(x.split("-")[1] + " " + sheetMeta(x).titel) + "</a>"; }).join(", ") + "</div>" : "");
    } else {
      var id = it.id, sc = (P.schritte || {})[id] || {}, ms = null;
      milestones(reiheOf(id).r.id).forEach(function (m) { if (m.id === id) ms = m; });
      h += "<b>" + esc(sheetMeta(id).titel) + "</b>";
      if (sc.a) h += '<div class="pop-l">❓ Teilproblem: „' + esc(sc.a) + "“</div>";
      if (ms) h += '<div class="pop-l">🏁 Meilenstein: ' + esc(ms.t) + "</div>";
      if (sc.vh && sc.vh.length) h += '<div class="pop-l">' + vhChips(sc.vh) + "</div>";
      if (sc.k && sc.k.length) h += '<div class="pop-l pop-komp">' + sc.k.map(function (k) { var c = P.kompetenzen[k]; return c ? "<span><b>" + k + "</b> " + esc(c.text) + "</span>" : ""; }).join("") + "</div>";
      h += '<div class="pop-s ' + s + '">' + stl + " · Lernstand: " + STATUS[SB(id).st] + "</div>";
    }
    if (it.typ !== "blatt") h += '<div class="pop-s ' + s + '">' + stl + "</div>";
    h += '<div class="pop-a">' + (it.typ === "blatt" ? '<a class="btn small primary" href="#' + it.id + '">Blatt öffnen</a>' : "") + (teacher() && s !== "now" ? '<button class="btn small" data-act="phere" data-key="' + esc(it.key) + '">📍 Hier sind wir</button>' : "") + "</div>";
    return h;
  }

  /* ---------- Plan bearbeiten (Lehrkraft) ---------- */
  function setFolge(list) { PS().folge = list; save(); }
  function rawCopy() { return folge().map(function (e) { return e.typ === "blatt" ? e.id : Object.assign({}, e.z); }); }
  ACT.phere = function (el) { PS().here = el.dataset.key; save(); toast("Hier sind wir: " + hereTitle()); hideSegPop(); rerenderKeep(); if (document.getElementById("planbox")) drawPlan(); };
  ACT.pmove = function (el) {
    var list = rawCopy(), i = planPos(el.dataset.key), j = i + (+el.dataset.d);
    if (i < 0 || j < 0 || j >= list.length) return;
    var t = list[i]; list[i] = list[j]; list[j] = t; setFolge(list); drawPlan();
  };
  ACT.punplan = function (el) { var list = rawCopy(), i = planPos(el.dataset.key); if (i < 0) return; if (PS().here === el.dataset.key) delete PS().here; list.splice(i, 1); setFolge(list); drawPlan(); };
  ACT.pplan = function (el) {
    var id = el.dataset.id, list = rawCopy(), ro = reiheOf(id), at = -1;
    folge().forEach(function (e, i) { if (e.typ === "blatt" && ro && ro.r.blaetter.indexOf(e.id) >= 0) at = i; });
    list.splice(at < 0 ? list.length : at + 1, 0, id); setFolge(list); toast(id.split("-")[1] + " eingeplant"); drawPlan();
  };
  ACT.zadd = function (el) {
    var t = prompt("Puffer oder Wiederholung nach dieser Doppelstunde. Kurze Beschreibung:", "Puffer"); if (!t) return;
    var list = rawCopy(), i = planPos(el.dataset.key), e = folge()[i], ro = e && e.typ === "blatt" ? reiheOf(e.id) : null;
    var n = 1; list.forEach(function (x) { if (typeof x === "object" && /^Z\d+$/.test(x.key || "")) n = Math.max(n, +x.key.slice(1) + 1); });
    list.splice(i + 1, 0, { key: "Z" + n + "-" + Date.now() % 1000, typ: /wiederh/i.test(t) ? "wdh" : "puffer", r: ro ? ro.r.id : (e && e.z ? e.z.r : curReihe(null).id), t: t, ids: e && e.typ === "blatt" ? [e.id] : [] });
    setFolge(list); drawPlan();
  };
  ACT.zdel = function (el) { ACT.punplan(el); };
  ACT.preset = function () { if (confirm("Alle Änderungen am Plan von " + S.k + " verwerfen (Reihenfolge, Texte, Hier sind wir)?")) { S.plans[S.k] = {}; save(); drawPlan(); } };
  ACT.pexport = function () { download(new Blob([JSON.stringify({ app: NAME, kurs: S.k, schuljahr: P.schuljahr, folge: rawCopy(), texte: PS().txt || {}, hier: hereKey() }, null, 1)], { type: "application/json" }), "reihenplan-" + S.k + "-" + P.schuljahr.replace("/", "-") + ".json"); };
  document.addEventListener("change", function (e) {
    if (e.target.id === "pimport3") {
      var f = e.target.files[0]; if (!f) return; var rd = new FileReader();
      rd.onload = function () { try { var j = JSON.parse(rd.result); S.plans[S.k] = { folge: j.folge || undefined, txt: j.texte || {}, here: j.hier || undefined }; save(); toast("Plan für " + S.k + " geladen"); drawPlan(); } catch (x) { toast("Datei nicht lesbar"); } };
      rd.readAsText(f);
    }
    if (e.target.classList && e.target.classList.contains("ptext")) { var ps = PS(); ps.txt = ps.txt || {}; ps.txt[e.target.dataset.key] = e.target.value.trim(); save(); toast("Gespeichert"); }
  });
  function ptextInput(key) { return '<input class="ptext" data-key="' + esc(key) + '" value="' + esc(planText(key)) + '" placeholder="frei (z. B. Termin, Notiz)" aria-label="Freies Feld">'; }

  /* ---------- Reihenplan (Sequenzdiagramm) ---------- */
  function drawPlan() {
    var box = document.getElementById("planbox"); if (!box) return;
    var rr = reiheById(planState.r) || { h: C.halbjahre[0], r: C.halbjahre[0].reihen[0] }, r = rr.r, ls = lsOf(r.id), items = reiheItems(r), ds = reiheDS(r), hsw = hereSW();
    var h = '<div class="plan-head"><div><span class="ls-kicker">🧭 Reihenplan · ' + esc(S.k) + " · Schuljahr " + esc(P.schuljahr) + '</span><h2>' + esc(rr.h.id) + " · " + esc(rLong(r)) + ": " + esc(r.titel) + "</h2></div>" + kursSeg() + pid("PLAN-" + r.id) + '<button class="btn small" data-act="closemodal">✕ Schließen</button></div>';
    h += '<div class="plan-tabs" role="tablist">' + C.halbjahre.map(function (hj) {
      return '<span class="pt-h">' + hj.id + "</span>" + hj.reihen.map(function (x) { return '<button role="tab" data-act="planreihe" data-r="' + x.id + '" aria-selected="' + (x.id === r.id && planState.view !== "jahr") + '" class="pt ' + x.farbe + (x.optional ? " opt" : "") + '" title="' + esc(x.titel) + '">' + esc(rName(x)) + "</button>"; }).join("");
    }).join("") + '<button class="pt jahr" data-act="planjahr" aria-selected="' + (planState.view === "jahr") + '">📋 ganzer Ablauf</button></div>';
    h += '<div class="plan-here"><div><b>📍 Hier sind wir (' + esc(S.k) + "):</b> " + esc(hereTitle()) + " · Nr. " + hsw + " von " + folge().length + (teacher() ? ' <span class="tier-note">(per Klick auf 📍 in einer Zeile ändern)</span>' : "") + "</div>" + yearStrip(r) + "</div>";
    if (planState.view === "jahr") { box.innerHTML = h + yearTable() + planFooter(); return; }
    h += '<div class="plan-ls ' + r.farbe + '"><div class="ls-kicker">Haupt-Lernsituation · Auftraggeber: ' + esc(ls.auftraggeber || "") + "</div><h3>" + esc(ls.titel || r.titel) + "</h3><p>" + fmt(tri(ls.lage) || "") + "</p>" +
      (ls.problem ? '<p class="ls-problem">❓ <b>Hauptproblem:</b> ' + fmt(tri(ls.problem)) + "</p>" : "") + (ls.auftrag ? "<p><b>Auftrag:</b> " + fmt(tri(ls.auftrag)) + "</p>" : "") +
      '<div class="ls-ziel"><span>🏁 Handlungsprodukt: <b>' + esc(ls.produkt || "") + "</b></span>" + (ls.fertig ? '<div class="ls-kicker" style="margin-top:8px">Fertig ist es, wenn …</div>' + fertigList(r.id, planState.open) : "") + "</div></div>";
    var k = 0, n = ds.planned.length; ds.planned.forEach(function (x, i) { if (x.w <= hsw) k = i + 1; });
    h += '<div class="plan-pos"><div class="pp-bar">' + items.map(function (x) { var s = itemState(x); return '<i class="' + (s === "past" ? "past" : s === "now" ? "now" : "") + (x.typ !== "blatt" ? " z" : "") + '"></i>'; }).join("") + '</div><div class="pp-txt">' + (n ? "Doppelstunde " + Math.max(0, k) + " von " + n + ": <b>" + posLabel(k, n) + "</b>" + (items.length > n ? " · dazu " + (items.length - n) + " Puffer/Wiederholung" : "") : "Keine Doppelstunde eingeplant") + "</div></div>";
    var openId = planState.open && r.blaetter.indexOf(planState.open) >= 0 ? planState.open : (ds.planned[Math.max(0, k - 1)] || {}).id;
    var vh = openId && P.schritte[openId] ? P.schritte[openId].vh : [];
    h += '<div class="plan-vh"><div class="ls-kicker">Vollständige Handlung über die Reihe' + (openId ? " – markiert: " + esc(openId.split("-")[1]) : "") + "</div>" + vhStrip(vh) + vhReihe(r) + "</div>";
    h += '<div class="seq" style="--c:var(--' + r.farbe + ')"><div class="seq-head"><div class="seq-time">Nr.</div><div class="seq-lane">' +
      '<div class="part" style="left:16.6%"><b>:wheresoft</b><small>' + esc(ls.auftraggeber || "Auftraggeber") + "</small></div>" +
      '<div class="part kurs" style="left:50%"><b>:' + esc(S.k || "WG12") + "</b><small>Ihr Kurs</small></div>" +
      '<div class="part prod" style="left:83.4%"><b>:' + esc((ls.produkt || "Produkt").split(" ")[0]) + "</b><small>" + esc(ls.produkt || "") + "</small></div></div></div>";
    h += '<div class="seq-body">';
    var kk = 0;
    items.forEach(function (it) { if (it.typ === "blatt") { kk++; h += seqRow(it.id, kk, n, hsw); } else h += seqZRow(it, hsw); });
    h += '<div class="seq-row goal"><div class="seq-time">🏁</div><div class="seq-lane"><div class="msg back" style="left:16.6%;right:16.6%"><span class="lbl"><b>Handlungsprodukt übergeben:</b> ' + esc(ls.produkt || "") + "</span></div></div></div>";
    if (ds.reserve.length) { h += '<div class="seq-sep">Reserve (nicht eingeplant)</div>'; ds.reserve.forEach(function (x) { h += seqRow(x.id, 0, n, hsw); }); }
    h += "</div></div>";
    box.innerHTML = h + planFooter();
    var cur = box.querySelector(".seq-row.open") || box.querySelector(".seq-row.now");
    if (cur) setTimeout(function () { cur.scrollIntoView({ block: "center" }); }, 40);
  }
  function vhReihe(r) { // Verteilung der Phasen über die Doppelstunden der Reihe
    var ds = reiheDS(r).planned; if (!ds.length) return "";
    return '<div class="vh-reihe">' + ds.map(function (x) {
      var v = (P.schritte[x.id] || {}).vh || [];
      return '<span title="' + esc(x.id + " " + sheetMeta(x.id).titel) + '"><code>' + esc(x.id.split("-")[1]) + "</code>" + v.map(function (n) { return '<i style="background:' + VHC[n - 1] + '" title="' + esc(PHN[n]) + '"></i>'; }).join("") + "</span>";
    }).join("") + "</div>";
  }
  function seqRow(id, k, n, hsw) {
    var meta = sheetMeta(id), sc = P.schritte[id] || {}, p = planPos(id);
    var cls = p < 0 ? "reserve" : p + 1 === hsw ? "now" : p + 1 < hsw ? "past" : "next";
    if (planState.focus === id) cls += " focus";
    if (planState.open === id) cls += " open";
    var st = SB(id).st, txt = planText(id);
    var h = '<div class="seq-row ' + cls + '" data-id="' + id + '"><div class="seq-time">' + (p >= 0 ? "<b>Nr. " + (p + 1) + "</b>" + (txt ? "<small>" + esc(txt) + "</small>" : "") : "<small>Reserve</small>") +
      (cls.indexOf("now") >= 0 ? '<span class="here-tag">📍 hier</span>' : cls.indexOf("past") >= 0 ? '<span class="done-tag">✓</span>' : "") + "</div>";
    h += '<div class="seq-lane" data-act="planrow" data-id="' + id + '" role="button" tabindex="0" aria-expanded="' + (planState.open === id) + '">';
    h += '<div class="msg" style="left:16.6%;right:50%"><span class="lbl">' + (sc.a ? "„" + esc(sc.a) + "“" : esc(meta.titel)) + "</span></div>";
    h += '<div class="act-bar" style="left:50%"></div>';
    h += '<div class="msg m2" style="left:50%;right:16.6%"><span class="lbl"><code>' + esc(id.split("-")[1]) + " " + esc(meta.fn || "") + "()</code>" + (sc.b ? "<small>" + esc(sc.b) + "</small>" : "") + "</span></div>";
    h += '<div class="vh-dots">' + (sc.vh || []).map(function (x) { return '<i style="background:' + VHC[x - 1] + '" title="' + esc(PHN[x]) + '"></i>'; }).join("") + "</div>";
    h += "</div></div>";
    if (planState.open === id) {
      var sh = prepare(id);
      h += '<div class="seq-detail"><div class="sd-grid"><div>';
      h += "<h4>" + esc(id) + " · " + esc(meta.titel) + "</h4>";
      h += '<div class="chips"><span class="chip">' + ({ K: "Kern", V: "Vertiefung", A: "Abnahme" }[meta.art] || "Blatt") + "</span>" + (k ? '<span class="chip">Schritt ' + k + " von " + n + "</span>" : "") + '<span class="chip">Lernstand: ' + STATUS[st] + "</span></div>";
      if (sh && sh.situation) h += '<p><b>Teil-Lernsituation:</b> ' + fmt(sh.situation) + "</p>";
      if (sh && sh.ziel) h += '<p><b>Ziel:</b> ' + fmt(sh.ziel) + "</p>";
      if (sc.b) h += "<p><b>Beitrag zum Handlungsprodukt:</b> " + esc(sc.b) + "</p>";
      h += "<p><b>Vollständige Handlung:</b> " + vhChips(sc.vh) + "</p>";
      h += "</div><div><b>Kompetenzen laut Bildungsplan</b>" + kompHtml(sc.k) + "</div></div>";
      h += '<div class="actions"><a class="btn primary" href="#' + id + '" data-act="planopen" data-id="' + id + '">Blatt öffnen</a>';
      if (teacher()) {
        if (p >= 0) {
          h += ptextInput(id) + '<button class="btn small" data-act="pmove" data-key="' + id + '" data-d="-1" title="eine Stelle früher">▲ früher</button><button class="btn small" data-act="pmove" data-key="' + id + '" data-d="1" title="eine Stelle später">▼ später</button>';
          h += (cls.indexOf("now") < 0 ? '<button class="btn small" data-act="phere" data-key="' + id + '">📍 Hier sind wir</button>' : "") + '<button class="btn small" data-act="zadd" data-key="' + id + '">＋ Puffer danach</button><button class="btn small" data-act="punplan" data-key="' + id + '">aus dem Plan nehmen</button>';
        } else h += '<button class="btn small" data-act="pplan" data-id="' + id + '">einplanen</button>';
      }
      h += "</div></div>";
    }
    return h;
  }
  function seqZRow(it, hsw) {
    var z = it.z, cls = it.w === hsw ? "now" : it.w < hsw ? "past" : "next", txt = planText(it.key);
    var h = '<div class="seq-row z ' + cls + '"><div class="seq-time"><b>Nr. ' + it.w + "</b>" + (txt ? "<small>" + esc(txt) + "</small>" : "") + (cls === "now" ? '<span class="here-tag">📍 hier</span>' : "") + "</div>";
    h += '<div class="seq-lane"><div class="msg z" style="left:16.6%;right:16.6%"><span class="lbl">' + (z.typ === "wdh" ? "⟲ " : "◌ ") + esc(z.t) + (z.min ? " (" + z.min + " Min.)" : "") + (z.ids && z.ids.length ? "<small>" + z.ids.map(function (x) { return '<a href="#' + x + '" data-act="planopen" data-id="' + x + '">' + esc(x.split("-")[1]) + "</a>"; }).join(" · ") + "</small>" : "") + "</span></div>";
    if (teacher()) h += '<span class="zbtns">' + (cls !== "now" ? '<button class="btn small" data-act="phere" data-key="' + esc(it.key) + '" title="Hier sind wir">📍</button>' : "") + '<button class="btn small" data-act="zdel" data-key="' + esc(it.key) + '" title="entfernen">✕</button></span>';
    return h + "</div></div>";
  }
  function yearStrip(r) {
    var hsw = hereSW(), h = '<div class="year" aria-label="Ablauf des Schuljahres">', lastH = null;
    folge().forEach(function (e, i) {
      var hj = e.typ === "blatt" ? e.id.slice(0, 4) : (e.z.r || "").slice(0, 4), mine = e.typ === "blatt" ? r.blaetter.indexOf(e.id) >= 0 : e.z.r === r.id;
      h += '<i class="' + (i + 1 < hsw ? "past" : i + 1 === hsw ? "now" : "") + (mine ? " mine" : "") + (lastH && hj !== lastH ? " hj" : "") + (e.typ !== "blatt" ? " z" : "") + '" title="' + esc("Nr. " + (i + 1) + " · " + entryTitle(e) + (planText(e.key) ? " · " + planText(e.key) : "")) + '"></i>';
      lastH = hj;
    });
    return h + '</div><div class="year-leg"><span>Nr. 1</span><span>12.1 | 12.2</span><span>Nr. ' + folge().length + "</span></div>";
  }
  function yearTable() {
    var hsw = hereSW(), h = '<div class="tbl year-table"><table><thead><tr><th>Nr.</th><th>Doppelstunde</th><th>Reihe</th><th>Freies Feld</th>' + (teacher() ? "<th></th>" : "") + "</tr></thead><tbody>";
    folge().forEach(function (e, i) {
      var ro = e.typ === "blatt" ? reiheOf(e.id) : reiheById(e.z.r);
      h += '<tr class="' + (i + 1 === hsw ? "now" : i + 1 < hsw ? "past" : "") + '"><td><b>' + (i + 1) + "</b>" + (i + 1 === hsw ? " 📍" : "") + "</td><td>" + (e.typ === "blatt" ? '<a href="#' + e.id + '" data-act="planopen" data-id="' + e.id + '">' + esc(e.id.split("-")[1]) + "</a> " + esc(sheetMeta(e.id).titel) : '<span class="zchip">' + esc(entryTitle(e)) + (e.z.min ? " (" + e.z.min + " Min.)" : "") + "</span>") + "</td><td>" + (ro ? esc(rName(ro.r)) : "") + "</td>";
      h += "<td>" + (teacher() ? ptextInput(e.key) : esc(planText(e.key))) + "</td>";
      if (teacher()) h += '<td class="nowrap"><button class="btn small" data-act="pmove" data-key="' + esc(e.key) + '" data-d="-1" title="früher">▲</button><button class="btn small" data-act="pmove" data-key="' + esc(e.key) + '" data-d="1" title="später">▼</button>' + (i + 1 !== hsw ? '<button class="btn small" data-act="phere" data-key="' + esc(e.key) + '" title="Hier sind wir">📍</button>' : "") + '<button class="btn small" data-act="zadd" data-key="' + esc(e.key) + '" title="Puffer danach">＋</button><button class="btn small" data-act="punplan" data-key="' + esc(e.key) + '" title="aus dem Plan nehmen">✕</button></td>';
      h += "</tr>";
    });
    return h + "</tbody></table></div>";
  }
  function planFooter() {
    var h = '<div class="plan-foot">';
    h += '<p class="tier-note" style="margin:0">Der Plan ist eine Reihenfolge ohne Datum. ' + (teacher() ? "Das freie Feld beschreiben Sie selbst oder lassen es leer. Mit 📍 setzen Sie „Hier sind wir“. Änderungen bleiben auf diesem Gerät; sichern Sie sie als Datei." : "Im Lehrkraft-Modus lässt sich der Plan anpassen.") + "</p>";
    if (teacher()) h += '<div class="actions"><button class="btn small" data-act="pexport">⬇ Plan sichern</button><label class="btn small">⬆ Plan laden<input type="file" id="pimport3" accept=".json" hidden></label><button class="btn small" data-act="preset">Vorschlag wiederherstellen</button></div>';
    return h + "</div>";
  }
  function planButton(id) {
    if (!P) return "";
    var st = id ? stepOf(id) : null;
    return '<button class="planbtn" data-act="plan" title="Reihenplan als Sequenzdiagramm öffnen">🧭 <span>Reihenplan</span>' + (st && st.k ? "<small>DS " + st.k + "/" + st.n + "</small>" : "") + "</button>";
  }
