/* ==========================================================
   Lernplattform Wirtschaftsinformatik – Anwendung
   Eine Seite, Navigation über die Adresse (#12.1-E08, #karte, #test …).
   ========================================================== */
(function () {
  "use strict";
  var C = window.COURSE, D = window.CONTENT || {}, LK = window.LEHRKRAFT || {};
  var CFG = Object.assign({ mode: "github", lehrkraft: true, loesungen: true, baseUrl: "", sheet: null, version: "" }, window.PLATFORM || {});
  var app = document.getElementById("app");
  var P = window.PLAN || null, MS = window.MiniSQL || null, NAME = CFG.name || "ByteBach";
  var KEY = "wi-plattform-v1";
  if (!window.QR) window.QR = { svg: function () { return ""; } }; /* Lernpakete ohne QR-Modul (Kürzung A) */

  /* ---------------- Zustand ---------------- */
  var S = loadState();
  /* In Moodle (Lernpaket): Lernstand in Moodle; zusätzlich eine Kopie im Browser, getrennt nach Lerneinheit und Person */
  function scormSolo() { return CFG.mode === "scorm" && !!CFG.sheet && window.SCORM && SCORM.active(); }
  function scormLocalKey() { return "bytebach-moodle:" + (CFG.sheet || "alle") + ":" + (SCORM.studentId() || "?"); }
  function loadState() {
    var s = null;
    if (CFG.mode === "scorm" && window.SCORM && SCORM.init()) {
      s = CFG.sheet ? SCORM.loadState() : null;
      if (CFG.sheet) {
        var loc = null; try { loc = JSON.parse(localStorage.getItem(scormLocalKey())); } catch (e) { loc = null; }
        if (loc && loc.t && (!s || !s.t || loc.t > s.t)) s = loc; // die Kopie im Browser ist neuer (z. B. weil Moodle nicht alles fassen konnte)
      } else { try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; } }
    }
    else { try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; } }
    s = s || {};
    s.p = Object.assign({ n: 2, s: 2, u: 2, t: !!CFG.lehrkraftStart, base: "" }, s.p || {});
    s.b = s.b || {};
    if (!CFG.lehrkraft) s.p.t = false;
    return s;
  }
  var saveTimer = null;
  function saveNow() {
    saveTimer = null;
    if (scormSolo()) {
      var st = { v: 2, t: Date.now(), p: S.p, nm: S.nm, k: S.k, ui: S.ui, lab: S.lab, b: {} };
      if (S.b[CFG.sheet]) st.b[CFG.sheet] = S.b[CFG.sheet];
      S.t = st.t;
      try { localStorage.setItem(scormLocalKey(), JSON.stringify(st)); } catch (e) { /* ohne Kopie */ }
      speicherHinweis(SCORM.saveState(st));
      score13(); // Version 13: Prozentwert der Punkte als Bewertung an Moodle
    } else { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* privat: ohne Speicherung */ } }
  }
  /* Passt der Lernstand nicht mehr in Moodle, sagen wir es deutlich – nichts geht still verloren */
  function speicherHinweis(r) {
    var el = document.getElementById("bb-speicher");
    if (r && r.ok) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("div"); el.id = "bb-speicher"; el.className = "speicher-warn"; el.setAttribute("role", "alert"); document.body.appendChild(el); }
    el.innerHTML = "<b>⚠ Moodle kann nicht mehr alle Ihre Antworten speichern.</b> Sie sind sicher auf diesem Computer gespeichert. Sagen Sie Ihrer Lehrkraft Bescheid. " +
      '<button class="btn" data-act="exportstate">⬇ Lernstand als Datei sichern</button>';
  }
  if (window.SCORM) SCORM.onFlush = function () { if (saveTimer) { clearTimeout(saveTimer); saveNow(); } };
  function save() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 250); }
  /* Beim Schließen oder Neuladen nichts verlieren, was in der letzten Viertelsekunde geändert wurde */
  window.addEventListener("pagehide", function () { if (saveTimer) { clearTimeout(saveTimer); saveNow(); } });
  function SB(id) { if (!S.b[id]) S.b[id] = { st: "offen", a: {}, h: {}, c: {}, sr: {} }; var b = S.b[id]; b.a = b.a || {}; b.h = b.h || {}; b.c = b.c || {}; b.sr = b.sr || {}; return b; }
  function teacher() { return CFG.lehrkraft && S.p.t; }

  // Voreinstellungen über die Adresse, z. B. ?n=1&s=1&u=2 (für QR-Codes)
  (function () {
    var q = new URLSearchParams(location.search);
    ["n", "s", "u"].forEach(function (k) { var v = parseInt(q.get(k), 10); if (v >= 1 && v <= 3) S.p[k] = v; });
    if (S.p.s === 3) S.p.s = 2; /* v8: Sprache nur noch standard und vereinfacht */
  })();

  /* ---------------- Hilfsfunktionen ---------------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pick(v) { if (v && typeof v === "object" && !Array.isArray(v)) { var k = ["", "e", "s", "f"][S.p.s]; return v[k] != null ? v[k] : v.s; } return v; }
  function fmt(t) {
    t = esc(pick(t));
    if (NR13) t = nrText13(t);
    if (!teacher()) t = phText14(t);
    t = t.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (m, term, label) { return '<span class="term" tabindex="0" data-term="' + term + '">' + (label || term) + "</span>"; });
    t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
    t = t.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    t = t.replace(/\n/g, "<br>");
    return t;
  }
  function hl(code) {
    var re = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|\b(public|private|static|void|class|return|new|this|if|else|while|for|import|true|false|null)\b|\b(int|double|String|boolean|Scanner|System)\b|\b(\d+(?:\.\d+)?)\b/g;
    var out = "", last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      var c = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "t" : "n";
      out += '<span class="tok-' + c + '">' + esc(m[0]) + "</span>";
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/[„“”"']/g, '"').replace(/\s+/g, " ")
      .replace(/\s*([(),;{}=+*\/<>\[\]:.])\s*/g, "$1").replace(/;+$/, "").trim();
  }
  function num(s) {
    var t = String(s == null ? "" : s).replace(/€|euro/gi, "").replace(/\s/g, "").replace(",", ".");
    if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
    return parseFloat(t);
  }
  function same(given, expected) {
    var a = num(given), b = num(expected);
    if (a !== null && b !== null) return Math.abs(a - b) < 1e-6;
    var dash = /^(-|–|—|--|x|leer)?$/;
    if (/^(-|–|—|--)$/.test(String(expected).trim())) return dash.test(String(given).trim());
    return norm(given) === norm(expected);
  }
  function rng(seed) { var x = seed >>> 0 || 1; return function () { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }
  function shuffle(arr, r) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function toast(msg) { var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 1900); }
  function copy(text, msg) {
    function fallback() { var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) { /* */ } ta.remove(); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).catch(fallback); else fallback();
    toast(msg || "Kopiert");
  }
  function pid(id) { if (!CFG.lehrkraft) return ""; return '<button class="pid" data-act="pid" data-id="' + esc(id) + '" title="ID kopieren – für Änderungswünsche">' + esc(id) + "</button>"; }
  function isBuilt(id) { return !!D[id]; }
  function dl(id) { var L = window.DOWNLOADS || {}; return L[id] ? "downloads/" + L[id].datei : ""; }
  function dlButton(id, label) {
    var u = dl(id); if (!u) return "";
    return '<a class="iconbtn" href="' + u + '" download title="Lerneinheit als Word-Datei herunterladen">⬇ ' + (label || "Word") + "</a>";
  }
  function sheetMeta(id) { return C.blaetter[id] || { titel: id }; }
  function reiheOf(id) { var r = null; C.halbjahre.forEach(function (h) { h.reihen.forEach(function (x) { if (x.blaetter.indexOf(id) >= 0) r = { h: h, r: x }; }); }); return r; }
  function allSheets() { var out = []; C.halbjahre.forEach(function (h) { h.reihen.forEach(function (r) { r.blaetter.forEach(function (b) { out.push(b); }); }); }); return out; }
  function baseUrl() {
    if (S.p.base) return S.p.base;
    if (CFG.baseUrl) return CFG.baseUrl;
    if (CFG.mode === "github" && /^https?:/.test(location.protocol)) return location.origin + location.pathname;
    return "";
  }
  function linkTo(id, presets) {
    var b = baseUrl(); if (!b) return "";
    var q = presets ? "?n=" + S.p.n + "&s=" + S.p.s + "&u=" + S.p.u : "";
    return b.replace(/[?#].*$/, "") + q + "#" + id;
  }
  var NIV = ["", "Basis", "Standard", "Experte"], SPR = ["", "vereinfacht", "standard", "standard"], UMF = ["", "kompakt", "normal", "ausführlich"];
  var STATUS = { offen: "offen", ueben: "üben", sitzt: "sitzt" };

  /* ---------------- Kopfzeile ---------------- */
  function logo() { // ByteBach: ein Klassen-Kasten, durch den ein Bach aus Bits fließt
    return '<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="3" width="26" height="26" rx="4" fill="#fff" stroke="#2b3a8f" stroke-width="2.2"/><rect x="3" y="3" width="26" height="8" rx="2" fill="#cfe3ff" stroke="#2b3a8f" stroke-width="2.2"/><path d="M5 21c4-4 7 4 11 0s7 4 11 0" fill="none" stroke="#7aa6d9" stroke-width="2.6" stroke-linecap="round"/><text x="8.5" y="18" font-family="ui-monospace,Menlo,monospace" font-size="6.5" font-weight="700" fill="#2b3a8f">01</text><circle cx="24.5" cy="7" r="1.8" fill="#d6293e"/></svg>';
  }
  function topbar(crumbs) {
    var h = '<header class="topbar no-print">';
    if (CFG.mode === "scorm" && CFG.sheet) h += '<span class="brand">' + logo() + "<span>" + esc(NAME) + "<small>Wirtschaftsinformatik · WG12</small></span></span>";
    else h += '<a class="brand" href="#karte">' + logo() + "<span>" + esc(NAME) + "<small>Wirtschaftsinformatik · WG12</small></span></a>";
    h += '<nav class="crumbs" aria-label="Pfad">' + (crumbs || []).map(function (c, i, arr) {
      return (i ? '<span class="sep">›</span>' : "") + (i === arr.length - 1 ? '<span class="here" title="' + esc(c[0]) + '">' + esc(c[0]) + "</span>" : '<a href="' + c[1] + '" title="' + esc(c[0]) + '">' + esc(c[0]) + "</a>");
    }).join("") + "</nav><span class=\"spacer\"></span>";
    if (window.SCORM && SCORM.active() && SCORM.studentName()) h += '<span class="hello">Hallo, ' + esc(SCORM.studentName()) + "</span>";
    if (teacher()) h += '<span class="teacher-flag">Lehrkraft</span>';
    if (!(CFG.mode === "scorm" && CFG.sheet)) {
      if (P) h += '<button class="iconbtn" data-act="plan" title="Reihenplan öffnen">🧭 <span class="hide-sm">Plan</span></button>';
      if (MS) h += '<a class="iconbtn" href="#sql" title="SQL-Labor: Datenbanken im Browser ausprobieren">🗄️ <span class="hide-sm">SQL</span></a>';
      h += '<a class="iconbtn" href="#karte" title="Zur Startseite">🏠 <span class="hide-sm">Start</span></a>';
      h += '<a class="iconbtn" href="#einstellungen" title="Einstellungen">⚙️</a>';
    }
    h += '<img class="schullogo hide-sm" src="img/schullogo.png" alt="Berufskolleg Bachstraße">';
    return h + "</header>";
  }

  /* ---------------- Router ---------------- */
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    var q = "";
    if (h.indexOf("?") >= 0) { q = h.slice(h.indexOf("?") + 1); h = h.slice(0, h.indexOf("?")); }
    if (CFG.mode === "scorm" && CFG.sheet) {
      if (h === "sql" && scormLab()) return renderSqlLab();
      var anchor = h.indexOf(CFG.sheet + "-") === 0 ? h : null;
      return renderSheet(CFG.sheet, anchor);
    }
    var m = h.match(/^(1[23]\.[12]-[A-Z]\d*b?)(?:-(.+))?$/);
    if (m && C.blaetter[m[1]]) return renderSheet(m[1], m[2] ? h : null);
    if (h === "test" && CFG.lehrkraft) return renderTestGen(new URLSearchParams(q));
    if (h === "bilder") return renderImages();
    if (h === "einstellungen") return renderSettings();
    if (h === "glossar") return renderGlossary();
    if (h === "downloads") return renderDownloads();
    if (h === "sql") return renderSqlLab();
    if (h === "plan") { renderMap(); return openPlan(null); }
    return renderMap();
  }
  window.addEventListener("hashchange", function () { closeOverlays(); route(); });

  /* ==========================================================
     Karte im Stil eines Klassendiagramms
     ========================================================== */
  function renderMapUml() { // bisherige Startseite, seit Version 15 unter #karte-uml
    document.title = NAME + " – Wirtschaftsinformatik";
    var all = allSheets(), built = all.filter(isBuilt), sitzt = built.filter(function (id) { return SB(id).st === "sitzt"; });
    var h = topbar([["Start", "#karte"], ["Bisherige Karte", "#karte-uml"]]) + "<main>";
    var here = P ? hereSheets() : { ids: [] };
    h += '<div class="map-intro"><div><div class="page-head"><h1><span class="bb">' + esc(NAME) + "</span> Lernlandkarte</h1>" + pid("KARTE") + "</div>";
    h += '<p class="lead">' + esc(C.untertitel) + ". " + esc(C.kontext) + " Jede Reihe ist eine Klasse, jede Doppelstunde eine Methode. Ein Klick auf eine Methode öffnet die Lerneinheit.</p>";
    if (teacher() && !(S.ui && S.ui.guide)) h += '<div class="guide-banner no-print">❓ Neu in ByteBach? <button class="btn small primary" data-act="guide">Kurzanleitung öffnen</button><button class="btn small" data-act="guideno">ausblenden</button></div>';
    if (P) h += '<button class="herebtn" data-act="plan">📍 Hier sind wir' + (CFG.lehrkraft ? " (" + esc(S.k) + ")" : "") + ": <b>" + esc(hereTitle()) + "</b> <span>Reihenplan öffnen →</span></button>";
    h += "</div>";
    h += '<div class="buildbar" aria-label="Fortschritt"><div><span class="dim">$</span> javac Lernpfad.java</div>';
    h += '<div><span class="ok">✓</span> ' + built.length + " von " + all.length + " Lerneinheiten online · " + sitzt.length + " sitzen</div>";
    h += '<div class="meter"><i style="width:' + Math.round(sitzt.length / Math.max(1, built.length) * 100) + '%"></i></div></div></div>';

    h += '<div class="map" id="map"><svg class="wires" id="wires" aria-hidden="true"></svg>';
    C.halbjahre.forEach(function (hj) {
      h += '<div class="pkg"><div class="pkg-tab">' + esc(hj.id) + "<small>" + esc(hj.titel.replace(/^\S+\s–\s/, "")) + " · " + esc(hj.werkzeug) + '</small></div><div class="pkg-grid">';
      hj.reihen.forEach(function (r) {
        h += '<div class="uml ' + r.farbe + (r.stereotyp === "interface" ? " interface" : "") + '" id="uml-' + r.id + '"><span class="tape"></span>';
        h += '<div class="uh"><div class="st">«' + (r.stereotyp || (r.optional ? "wenn Zeit bleibt" : "Reihe " + r.nr)) + '»</div><div class="nm">' + esc(r.klasse) + '</div><div class="tt">' + esc(r.titel) + "</div></div>";
        if (r.attribute.length) h += '<div class="ua">' + r.attribute.map(function (a) { return "<div>" + esc(a) + "</div>"; }).join("") + "</div>";
        h += '<div class="um">' + r.blaetter.map(function (id) {
          var meta = sheetMeta(id), short = id.split("-")[1], ok = isBuilt(id), st = SB(id).st, isHere = here.ids.indexOf(id) >= 0;
          var rt = ok ? '<span class="rt ' + st + '">: ' + STATUS[st] + "</span>" : '<span class="rt">: bald</span>';
          return '<a href="#' + id + '" class="' + (ok ? "live" : "wip") + (isHere ? " here" : "") + '" title="' + esc(meta.titel) + (isHere ? " – diese Woche" : "") + '"><span class="vis">' + (isHere ? "📍" : "+") + '</span><span class="id">' + short + '</span><span class="fn">' + esc(meta.fn) + "()</span>" + rt + "</a>";
        }).join("") + "</div></div>";
      });
      if (hj.id === "12.1") h += '<div class="note"><b>Notiz:</b> Der Rückgabetyp zeigt Ihren Lernstand: offen, üben oder sitzt. 📍 markiert die Doppelstunde dieser Woche.</div>';
      if (hj.id === "12.2" && MS) h += '<div class="note sqlnote"><b>Neu:</b> Die Datenbank wheresoft läuft im Browser. <a href="#sql">SQL-Labor öffnen →</a></div>';
      h += "</div></div>";
    });
    h += "</div>";
    h += '<div class="legend"><span class="lg"><svg viewBox="0 0 46 16"><line x1="2" y1="8" x2="43" y2="8" stroke="#2b3240" stroke-width="2"/><polyline points="33,2 43,8 33,14" fill="none" stroke="#2b3240" stroke-width="2"/></svg> Lernweg: danach geht es hier weiter</span>';
    h += '<span class="lg"><b class="mono">+ M08</b> Doppelstunde</span><span class="lg"><span class="mono">«interface»</span> begleitet das ganze Halbjahr</span></div>';

    h += mapTools(built, here) + "</main>";
    app.innerHTML = h;
    requestAnimationFrame(drawWires);
  }
  function mapTools(built, here) { // Werkzeug-Kacheln und Fußzeile der Startseite
    var h = "";
    h += '<h2 style="margin-top:34px">Werkzeuge</h2><div class="tiles">';
    var first = built[0];
    if (here.ids.length) h += '<a class="tile" href="#' + here.ids[0] + '"><b>📍 Diese Woche</b><span>' + esc(here.ids[0].split("-")[1] + " " + sheetMeta(here.ids[0]).titel) + "</span></a>";
    else if (first) h += '<a class="tile" href="#' + (nextOpen() || first) + '"><b>▶ Weiterlernen</b><span>' + esc(sheetMeta(nextOpen() || first).titel) + "</span></a>";
    if (P) h += '<button class="tile" data-act="plan"><b>🧭 Reihenplan</b><span>Gesamthandlungen, Doppelstunden und Wochen als Sequenzdiagramm</span></button>';
    if (MS) h += '<a class="tile" href="#sql"><b>🗄️ SQL-Labor</b><span>Die Datenbank wheresoft mit Testdaten im Browser</span></a>';
    if (teacher() || (CFG.mode === "github" && CFG.lehrkraft)) h += '<a class="tile" href="#test"><b>📝 Überprüfung erstellen</b><span>Test per Klick mit Punkten, Erwartungshorizont und Notenschlüssel</span></a>';
    if (Object.keys(window.DOWNLOADS || {}).length) h += '<a class="tile" href="#downloads"><b>⬇ Lerneinheiten</b><span>Alle Lerneinheiten als Word-Datei zum Herunterladen</span></a>';
    h += '<a class="tile" href="#wiederholen"><b>🔁 Wiederholen</b><span>Kernsätze, Merkkästen und Code des Tages nach Themen – ohne Gesamthandlung</span></a>';
    h += '<a class="tile" href="#glossar"><b>📖 Glossar</b><span>Alle Fachbegriffe einfach erklärt</span></a>';
    if (teacher()) h += '<a class="tile" href="#bilder"><b>🖼️ Bildaufträge</b><span>Prompts für Illustrationen mit Bild-ID</span></a>';
    h += '<a class="tile" href="#einstellungen"><b>⚙️ Einstellungen</b><span>' + (CFG.lehrkraft ? "Lehrkraft-Modus, Lernstand sichern, QR-Adresse" : "Lernstand sichern und laden") + "</span></a></div>";
    h += '<div class="schoolfoot"><img src="img/schullogo.png" alt="Berufskolleg Bachstraße"><span>' + esc(NAME) + " · Wirtschaftsinformatik am Berufskolleg Bachstraße · Schuljahr " + esc(P ? P.schuljahr : "") + "</span></div>";
    return h;
  }
  function nextOpen() { var b = allSheets().filter(isBuilt); for (var i = 0; i < b.length; i++) if (SB(b[i]).st !== "sitzt") return b[i]; return b[0]; }

  function drawWires() {
    var map = document.getElementById("map"), svg = document.getElementById("wires");
    if (!map || !svg) return;
    var base = map.getBoundingClientRect(), out = "";
    function rect(el) { var r = el.getBoundingClientRect(); return { l: r.left - base.left, t: r.top - base.top, r: r.right - base.left, b: r.bottom - base.top, cx: r.left - base.left + r.width / 2, cy: r.top - base.top + r.height / 2 }; }
    function line(pts) { return '<polyline points="' + pts.map(function (p) { return p.join(","); }).join(" ") + '" fill="none" stroke="#2b3240" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'; }
    function head(x, y, dir) { // offene Pfeilspitze (UML: navigierbar), Spitze bei (x,y)
      var L = 13, W = 7, p;
      if (dir === "down") p = [[x - W, y - L], [x, y], [x + W, y - L]];
      else if (dir === "up") p = [[x - W, y + L], [x, y], [x + W, y + L]];
      else if (dir === "left") p = [[x + L, y - W], [x, y], [x + L, y + W]];
      else p = [[x - L, y - W], [x, y], [x - L, y + W]];
      return line(p);
    }
    // Lernweg: von der früheren Reihe (erbtVon) zur späteren, also von links nach rechts bzw. oben nach unten
    C.halbjahre.forEach(function (hj) {
      hj.reihen.forEach(function (r) {
        if (!r.erbtVon) return;
        var from = document.getElementById("uml-" + r.erbtVon), to = document.getElementById("uml-" + r.id);
        if (!from || !to) return;
        var A = rect(from), B = rect(to);
        var sameRow = A.t < B.b && B.t < A.b;
        if (sameRow) {
          var y = (Math.max(A.t, B.t) + Math.min(A.b, B.b)) / 2;
          if (B.l >= A.r) out += line([[A.r, y], [B.l - 1, y]]) + head(B.l - 1, y, "right");
          else out += line([[A.l, y], [B.r + 1, y]]) + head(B.r + 1, y, "left");
        } else if (B.t >= A.b) {
          var gy = (A.b + B.t) / 2;
          out += line([[A.cx, A.b], [A.cx, gy], [B.cx, gy], [B.cx, B.t - 1]]) + head(B.cx, B.t - 1, "down");
        } else {
          var gy2 = (B.b + A.t) / 2;
          out += line([[A.cx, A.t], [A.cx, gy2], [B.cx, gy2], [B.cx, B.b + 1]]) + head(B.cx, B.b + 1, "up");
        }
      });
    });
    svg.innerHTML = out;
  }
  window.addEventListener("resize", function () { clearTimeout(drawWires.t); drawWires.t = setTimeout(drawWires, 120); });

  /* ==========================================================
     Lerneinheit (eine Doppelstunde)
     ========================================================== */
  function crumbsFor(id) {
    var ro = reiheOf(id), c = [["Start", "#karte"]];
    if (ro) { c.push([ro.h.id, "#karte"]); c.push([/^Wenn Zeit bleibt/.test(ro.r.titel) ? ro.r.titel : rLong(ro.r) + ": " + ro.r.titel, "#karte"]); } // Z-Reihen: „Wenn Zeit bleibt“ nicht doppelt
    c.push([id.split("-")[1] + " " + sheetMeta(id).titel, "#" + id]);
    if (CFG.mode === "scorm" && CFG.sheet) return [[sheetMeta(id).titel, "#" + id]];
    return c;
  }

  function renderSheet(id, anchor) {
    var meta = sheetMeta(id), sh = prepare(id);
    document.title = id + " " + meta.titel + " – " + NAME;
    if (!sh) return renderPlaceholder(id);
    linked = { _h: id.slice(0, 4) };
    var st = SB(id), lk = LK[id];
    var h = topbar(crumbsFor(id)) + "<main>";
    h += printHead(id, meta.titel);
    h += '<div class="page-head"><h1>' + esc(meta.titel) + "</h1>" + pid(id) + (teacher() && meta.thema ? '<div class="lk-thema">Fachthema: ' + esc(meta.thema) + "</div>" : "") + "</div>";
    h += '<div class="chips"><span class="chip ' + (meta.art === "K" ? "k" : meta.art === "V" ? "v" : meta.art === "A" ? "a" : "s") + '">' + ({ K: "Kern", V: "Vertiefung", S: "Selbstlernblatt", A: "Abnahme" }[meta.art] || meta.art) + "</span>";
    h += '<span class="chip">Doppelstunde · 90 Min.</span>';
    if (teacher()) { var fw0 = P ? weeksOf(id) : []; h += '<span class="chip">' + (fw0.length ? "Plan: SW " + fw0.join(", ") + " · " + esc(fw0.map(function (x) { return weekLabel(x); }).join(", ")) : "Vertiefung / Reserve") + "</span>"; }
    h += '<span class="seg status-seg no-print" role="group" aria-label="Lernstand">' + ["offen", "ueben", "sitzt"].map(function (s) {
      return '<button data-act="status" data-s="' + s + '" aria-pressed="' + (st.st === s) + '">' + STATUS[s] + "</button>"; }).join("") + "</span>" + headActions(id) + "</div>";

    h += controls(id);
    h += '<div class="sheet-layout"><nav class="toc" id="toc" aria-label="Inhalt dieser Lerneinheit">' + tocHtml(id) + "</nav><div class=\"sheet-body\">";
    if (teacher() && lk) h += teacherPanel(id, sh, lk);
    h += sectionSituation(id, sh);
    h += sectionEinstieg(id, sh);
    h += sectionInfo(id, sh);
    h += sectionTasks(id, sh);
    var kkq = sectionQuiz(id, sh), kkb = /hidden><\/section>$/.test(kkq) ? "" : kkBlock(id);
    h += kkb ? kkq.replace(/<\/section>$/, kkb + "</section>") : kkq;
    h += sectionReflexion(id, sh);
    h += pager(id);
    h += "</div></div></main>";
    h += '<button class="iconbtn toc-fab no-print" data-act="toc">☰ Inhalt</button>';
    app.innerHTML = h;
    afterRender(id);
    if (anchor) { var el = document.getElementById(anchor); if (el) setTimeout(function () { el.scrollIntoView({ block: "start" }); el.classList.add("flash"); }, 30); }
    else window.scrollTo(0, 0);
  }

  function renderPlaceholder(id) {
    var meta = sheetMeta(id), ro = reiheOf(id);
    var h = topbar(crumbsFor(id)) + "<main>";
    h += '<div class="page-head"><h1>' + esc(meta.titel) + "</h1>" + pid(id) + (teacher() && meta.thema ? '<div class="lk-thema">Fachthema: ' + esc(meta.thema) + "</div>" : "") + "</div>";
    h += '<div class="chips"><span class="chip">' + ({ K: "Kern", V: "Vertiefung", S: "Selbstlernblatt" }[meta.art] || "Begleitblatt") + "</span><span class=\"chip\">geplant: DS " + esc(meta.ds) + (meta.kw ? " · " + esc(meta.kw) : "") + "</span></div>";
    h += '<section class="block"><div class="block-head"><h2>Diese Lerneinheit wird gerade aufbereitet</h2></div>';
    h += "<p>Die interaktive Fassung entsteht gerade. Die Lerneinheit können Sie schon jetzt als Word-Datei herunterladen.</p>";
    if (dl(id)) h += '<p><a class="btn primary" href="' + dl(id) + '" download>⬇ Lerneinheit ' + esc(id) + " herunterladen (Word)</a></p>";
    if (ro) h += "<p>Es gehört zur <b>Reihe " + esc(ro.r.nr) + ": " + esc(ro.r.titel) + "</b> im Halbjahr " + esc(ro.h.id) + ".</p>";
    h += '<p><a class="btn" href="#karte">🏠 Zur Startseite</a></p></section>' + pager(id) + "</main>";
    app.innerHTML = h; afterRender(null); window.scrollTo(0, 0);
  }

  function printHead(id, title) {
    var url = linkTo(id), qr = "";
    if (url) { try { qr = QR.svg(url, { size: 96 }); } catch (e) { qr = ""; } }
    return '<div class="print-head print-only" style="display:none"><div><b>' + esc(C.titel) + " · " + esc(id) + "</b><br>" + esc(title) +
      '<br><span style="font-size:10pt">Name: ______________________ &nbsp; Datum: ____________</span></div>' + (qr ? '<div style="text-align:center;font-size:8pt">' + qr + "<br>online mit Hilfen</div>" : "") + "</div>";
  }

  function controls(id) {
    function seg(key, labels, title) {
      return '<span class="ctl"><span>' + title + '</span><span class="seg" role="group" aria-label="' + title + '">' + [1, 2, 3].map(function (v) {
        return '<button data-act="pref" data-k="' + key + '" data-v="' + v + '" aria-pressed="' + (S.p[key] === v) + '">' + labels[v] + "</button>"; }).join("") + "</span></span>";
    }
    return '<div class="controls no-print">' + planButton(id) + seg("n", NIV, "Niveau") + seg("s", SPR, "Sprache") + seg("u", UMF, "Umfang") + "</div>";
  }
  function headActions(id) {
    var h = '<span class="head-actions no-print">' + dlButton(id, "Lerneinheit (Word)");
    if (!soloMode()) { /* Schülerversion: nur der Word-Download */
      if (CFG.lehrkraft) h += '<button class="iconbtn" data-act="qr" title="QR-Code für diese Seite (z. B. für den LFD)">▦ QR</button>';
      h += '<button class="iconbtn" data-act="print" title="Drucken oder als PDF speichern">🖨️ Drucken</button>';
    }
    if (CFG.lehrkraft && (teacher() || CFG.mode === "github")) h += '<a class="iconbtn" href="#test?b=' + id + '" title="Schriftliche Überprüfung zu dieser Lerneinheit erstellen">📝 Test</a>';
    return h + "</span>";
  }

  /* ---------- Abschnitte ---------- */
  var PHASES = [
    { key: "S", label: "Situation & Ziel" }, { key: "E", label: "Einstieg" }, { key: "I", label: "Information" },
    { key: "A", label: "Aufgaben" }, { key: "K", label: "Sicherung" }, { key: "R", label: "Reflexion" }];

  function sectionHead(id, key, phase, title, minutes) {
    var vh = P ? (/-A\d$/.test(id) ? ({ S: [1], E: [1], I: [1], A: [4, 5], V: [4], K: [5], R: [5] })[key] : P.phasenImBlatt[key]) || [] : [];
    return '<div class="block-head"><span class="phase">' + esc(phase) + "</span><h2>" + esc(title) + "</h2>" + (minutes ? '<span class="time">ca. ' + minutes + " Min.</span>" : "") +
      (vh.length ? '<span class="vh-mini" title="Phase der vollständigen Handlung">' + vh.map(function (n) { return '<i style="background:' + VHC[n - 1] + '"></i>' + esc(P.phasen[n - 1].kurz); }).join(" / ") + "</span>" : "") +
      '<span class="spacer"></span>' + pid(id + "-" + key) + "</div>";
  }

  function sectionSituation(id, sh) {
    var h = '<section class="block" id="' + id + '-S">' + sectionHead(id, "S", "Start", sh.situation ? "Situation und Ziel" : "Überblick", 0);
    h += reiheBanner(id);
    h += '<div class="situation"><div>' + (sh.situation ? '<p><span class="tls">Teilhandlung der Stunde</span> ' + fmt(sh.situation) + "</p>" : "");
    if (sh.ziel) h += '<div class="goal"><b>Ziel:</b> ' + fmt(sh.ziel) + "</div>";
    h += '<p style="margin:14px 0 4px;font-weight:600">So läuft die Doppelstunde:</p>' + timeline(id, sh) + "</div>";
    h += "<div>" + (sh.bild ? renderBlock(id, { t: "img", id: sh.bild.id, alt: sh.bild.alt, prompt: sh.bild.prompt, cap: sh.bild.cap }) : "") + "</div></div>";
    return h + "</section>";
  }
  function timeline(id, sh) {
    var steps = sh.ablauf || [{ k: "E", l: "Einstieg", m: 10 }, { k: "I", l: "Information", m: 25 }, { k: "A", l: "Aufgaben", m: 40 }, { k: "K", l: "Sicherung", m: 10 }, { k: "R", l: "Reflexion", m: 5 }];
    var total = steps.reduce(function (s, x) { return s + x.m; }, 0);
    return '<div class="timeline">' + steps.map(function (s, i) {
      return '<a class="tl-' + (i % 5) + '" href="#' + id + "-" + s.k + '" data-act="jump" data-to="' + id + "-" + s.k + '" style="flex:' + s.m + '">' + esc(s.l) + "<small>" + s.m + " Min.</small></a>"; }).join("") +
      '</div><div class="timeline-note">Gesamt ' + total + " Minuten. Ihr Aufgabenpfad heute: ca. " + pathMinutes(id, sh) + " Min.</div>";
  }

  function sectionEinstieg(id, sh) {
    if (!(sh.einstieg || []).length && !(sh.ichkann || []).length) return '<section class="block" id="' + id + '-E" hidden></section>';
    var h = '<section class="block" id="' + id + '-E">' + sectionHead(id, "E", "Einstieg", "Wiederholung und Selbsteinschätzung", 10);
    if (sh.ichkann && sh.ichkann.length) {
      h += '<h3 class="sub">Was können Sie schon? ' + pid(id + "-E-SE") + "</h3><p style=\"margin-top:0\">Schätzen Sie sich ehrlich ein. Am Ende der Stunde schauen Sie noch einmal drauf.</p>";
      h += selfAssess(id, sh, "pre");
    }
    if ((sh.einstieg || []).length) {
      h += '<h3 class="sub">Wiederholungsfragen ' + pid(id + "-E-W") + "</h3><p style=\"margin-top:0\">Beantworten Sie die Fragen zuerst allein. Vergleichen Sie dann mit Ihrer Sitznachbarin oder Ihrem Sitznachbarn.</p>";
      if (sh.einstiegIntro) h += renderBlocks(id, sh.einstiegIntro);
      h += renderTask(id, einstiegTask(sh));
    }
    return h + "</section>";
  }
  function einstiegTask(sh) { return { id: "E", plain: true, items: sh.einstieg, hints: [], solution: sh.einstiegLsg || null }; }
  function reflexionTask(sh) { return { id: "R", plain: true, blocks: sh.reflexion.blocks, items: [{ id: "f", type: "open", q: sh.reflexion.q }], hints: [], solution: sh.reflexion.a ? [{ t: "p", x: sh.reflexion.a }] : null }; }
  function selfAssess(id, sh, which) {
    var st = SB(id), vals = st[which] || [];
    var labels = ["noch nicht", "ein bisschen", "ziemlich", "sicher"];
    return '<div class="sae">' + sh.ichkann.map(function (t, i) {
      return '<div class="sae-row"><span>' + fmt(t) + '</span><span class="scale" role="group">' + labels.map(function (l, j) {
        return '<button data-act="sae" data-w="' + which + '" data-i="' + i + '" data-v="' + (j + 1) + '" aria-pressed="' + (vals[i] === j + 1) + '">' + l + "</button>"; }).join("") + "</span></div>";
    }).join("") + "</div>";
  }

  function sectionInfo(id, sh) {
    var h = '<section class="block" id="' + id + '-I">' + sectionHead(id, "I", "Erarbeitung", "Information", 25);
    if (S.p.s === 1 && sh.begriffe && sh.begriffe.length) {
      h += '<div class="box wort"><span class="bt">Wortspeicher für heute</span><dl class="wortspeicher">' + sh.begriffe.map(function (b) {
        return "<dt>" + esc(b) + "</dt><dd>" + esc(C.glossar[b] || "") + "</dd>"; }).join("") + "</dl></div>";
    }
    (sh.info || []).forEach(function (sec, i) {
      var sid = id + "-I" + (i + 1);
      h += '<h3 class="sub" id="' + sid + '">' + (i + 1) + ". " + fmt(sec.title) + " " + pid(sid) + "</h3>";
      var key = (sec.blocks || []).filter(function (b) { return (b.t === "box" && /merke|achtung/.test(b.kind)) || b.t === "fig" || b.t === "pic"; });
      if (sh.auto && S.p.u === 1 && key.length && key.length < (sec.blocks || []).length) {
        h += renderBlocks(id, key) + '<details class="more"><summary>Ganzen Abschnitt lesen</summary>' + renderBlocks(id, sec.blocks.filter(function (b) { return key.indexOf(b) < 0; })) + "</details>";
      } else h += renderBlocks(id, sec.blocks);
    });
    return h + "</section>";
  }

  function visibleBlock(b) {
    if (b.n && b.n.indexOf(S.p.n) < 0) return false;
    if (b.u && S.p.u < b.u) return false;
    if (b.s && b.s.indexOf(S.p.s) < 0) return false;
    if (b.lk && !teacher()) return false;
    return true;
  }
  // 21.12.2026: Zusatzstoff (b.more) steht eingeklappt unter „Mehr dazu“; aufeinanderfolgende Blöcke kommen in einen Kasten
  function renderMore(id, blocks) {
    var h = "", grp = [];
    function flush() { if (!grp.length) return; h += '<details class="more mehr"><summary>' + esc(grp[0].moreLabel || "Mehr dazu") + "</summary>" + renderBlocks(id, grp) + "</details>"; grp = []; }
    (blocks || []).forEach(function (b) { if (b.more) grp.push(b); else { flush(); h += renderBlocks(id, [b]); } });
    flush();
    return h;
  }
  function renderBlocks(id, blocks) { return (blocks || []).filter(visibleBlock).map(function (b) { return renderBlock(id, b); }).join(""); }
  function hashStr(x) { var h = 5381; x = String(x); for (var i = 0; i < x.length; i++) h = ((h << 5) + h + x.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function renderBlock(id, b) {
    switch (b.t) {
      case "p": return "<p>" + fmt(D[id] && D[id].auto ? linkTerms(pick(b.x)) : b.x) + "</p>";
      case "ul": return "<ul>" + b.items.filter(function (x) { return typeof x !== "object" || visibleBlock(x); }).map(function (x) { return "<li>" + fmt(x.x || x) + "</li>"; }).join("") + "</ul>";
      case "ol": return "<ol>" + b.items.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ol>";
      case "code": return codeBlock(b.code, b.out, b.title, b.lines, MS && isSql(b.code) && id && id.indexOf("12.2") === 0);
      case "pic": return '<figure class="fig docpic"><button class="figbtn" data-act="zoom" data-name="' + esc((b.src || "").split("/").pop().replace(/\.\w+$/, "")) + '" data-cap="' + esc(b.cap || "") + '"><img src="' + esc(b.src) + '" alt="' + esc(b.alt || "") + '" loading="lazy"></button></figure>';
      case "ask": return '<div class="item ask"><textarea class="ans" data-k="I.' + esc(b.key) + '" placeholder="Ihre Antwort" style="min-height:60px">' + esc(val(id, "I." + b.key)) + "</textarea></div>";
      case "out": return '<div class="code"><div class="terminal"><div class="ttl">Ausgabe im Terminal</div><pre>' + esc(b.x) + "</pre></div></div>";
      case "box":
        var titles = { merke: "Merke", achtung: "Achtung", tipp: "Tipp", bluej: "BlueJ", profi: "Profi-Wissen", schritt: "Schritt für Schritt" };
        var bkey = "B" + hashStr(b.kind + "|" + JSON.stringify(b.title || "") + JSON.stringify(b.x || b.items || "")), bopen = id && memOpen(id, bkey, false);
        return '<details class="box ' + b.kind + ' bfold" data-mem="' + bkey + '"' + (bopen ? " open" : "") + '><summary class="bt">' + esc(pick(b.title) || (b.kind === "bluej" && id && id.indexOf("12.2") === 0 ? "Im SQL-Labor" : titles[b.kind]) || "Hinweis") + '<span class="bf-hint">einblenden</span></summary>' +
          (b.x ? "<p>" + fmt(b.x) + "</p>" : "") + (b.items ? (b.ordered ? "<ol>" : "<ul>") + b.items.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + (b.ordered ? "</ol>" : "</ul>") : "") +
          (b.blocks ? renderBlocks(id, b.blocks) : "") + "</details>";
      case "table":
        return '<div class="tbl"><table><thead><tr>' + b.head.map(function (x) { return "<th>" + fmt(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          b.rows.map(function (r) { return "<tr>" + r.map(function (c, i) { var cls = (b.mono && b.mono.indexOf(i) >= 0 ? "mono" : "") + (/^\s*[-+−]?[\d.\s]+(,\d+)?\s*(€|Euro|%|Stück)?\s*$/.test(String(pick(c) == null ? "" : pick(c))) ? " num" : ""); return "<td" + (cls.trim() ? ' class="' + cls.trim() + '"' : "") + ">" + fmt(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      case "fig":
        var svg = (D[id] && D[id].fig && D[id].fig[b.key]) || "";
        return '<figure class="fig" id="' + id + "-F-" + b.key + '"><button class="figbtn" data-act="zoom" data-name="' + esc(id + "-" + b.key) + '" data-cap="' + esc(b.cap || "") + '">' + svg + "</button>" +
          (b.cap ? "<figcaption>" + fmt(b.cap) + " " + pid(id + "-F-" + b.key) + "</figcaption>" : "") + "</figure>";
      case "img":
        return '<figure class="fig imgslot" data-img="' + esc(b.id) + '" data-alt="' + esc(b.alt || "") + '" data-cap="' + esc(b.cap || "") + '">' +
          (teacher() ? '<div class="imgph"><span>🖼️ Bild folgt</span><b>' + esc(b.id) + '</b><div class="prompt">' + esc(b.prompt) + '</div><button class="btn small" data-act="copyprompt" data-id="' + esc(b.id) + '">Prompt kopieren</button></div>' : "") + "</figure>";
      case "uml": return umlFigure(id, b);
      case "nsd": return nsdFigure(id, b);
      case "seq": return seqFigure(id, b);
      case "er": return erFigure(id, b);
      case "rel": return relSchema(b);
      case "anim": return animFigure(id, b);
      default: return "";
    }
  }
  function codeBlock(code, out, title, lines, runnable) {
    var H = isSql(code) ? hlSql : hl;
    var body = lines ? code.split("\n").map(function (l, i) { return '<span class="ln">' + (i + 1) + "</span>" + H(l); }).join("\n") : H(code);
    var h = '<div class="code' + (runnable ? " sql" : "") + '">' + (title ? '<div class="ttl">' + esc(title) + "</div>" : "") + '<button class="copy no-print" data-act="copycode">kopieren</button>' + (runnable ? '<button class="copy run no-print" data-act="runsql" title="Auf der Datenbank wheresoft ausführen">▶ Ausführen</button>' : "") + "<pre><code>" + body + "</code></pre>";
    if (out) h += '<div class="terminal"><div class="ttl">Ausgabe im Terminal</div><pre>' + esc(out) + "</pre></div>";
    return h + "</div>";
  }

  /* ---------- Schritt-Animationen (seit 21.12., Pilot E07 und 12.2-E13): kurze Erklärung ohne Video, Schritt für Schritt oder automatisch ----------
     { t: "anim", kind: "java" | "sql", title, steps: [{ x: Text je Schritt, … }] }
     java: files: [{ name, code }], objs: [{ name, cls, attrs: [[name, wert], …] }]; Schritt: f (Datei), l (Zeile ab 0), o (sichtbare Objekte), a (aktives Objekt), at (hervorgehobene Attribute), out (Anzahl Ausgabezeilen), outs: [Ausgaben]
     sql:  sql (Abfrage), tables: [{ name, cols, rows }], result: { cols, rows }; Schritt: hl: { tabelle: [Zeilen] }, k: { tabelle: Spalte }, dim: { tabelle: [Zeilen] }, res (Ergebniszeilen), on (ON-Zeile hervorheben) */
  var ANIMS = [], ANIM_T = {};
  window.BB_ANIMS = ANIMS; // für Vorschau und Tests
  function fehlerAnimHtml(id) {
    var fa = D[id] && D[id].fehlerAnim; if (!fa) return "";
    var fig = animFigure(id, fa); if (!fig) return "";
    return '<details class="more fehler-anim"><summary>🎬 Falsch und richtig im Ablauf ansehen <span class="tier-note">erst nach dem Aufdecken öffnen</span></summary>' + fig + "</details>";
  }
  function animBuild(id, b) {
    // 21.12.2026: automatisch erzeugte Animationen (Java: Beispielprogramm wird Schritt für Schritt ausgeführt; SQL: Abfrage auf der Datenbank der Lerneinheit)
    try {
      if (b.kind === "java" && window.JLAB && JLAB.trace) { var tj = JLAB.trace(b.files, b.main, b.max, b.input); if (!tj.steps.length) return false; b.steps = tj.steps; b.objs = []; b.outs = []; if (b.intro) b.steps[0].xh = "<p>" + fmt(b.intro) + "</p>" + b.steps[0].xh; }
      else if (b.kind === "sql" && MS) { var db = freshDb(b.base === "" ? "" : baseScript(id)); if (b.pre) db.exec(b.pre); var ta = b.stmts ? sqlSeqAnim(db, b.stmts, b.title) : sqlStepAnim(db, b.sql); if (!ta) return false; Object.assign(b, ta, { title: b.title0 || b.title || ta.title }); }
      else return false;
    } catch (e) { if (window.console) console.warn("Animation", e); return false; }
    return true;
  }
  function animFigure(id, b) {
    if (b.kind === "bild") return window.BildAnim ? BildAnim.html(b, fmt) : "";
    if (b.kind === "mal") return window.MalAnim ? MalAnim.html(b, fmt) : ""; // gemalte Bilder in Bewegung
    if (b.kind === "vgl") return vglFigure(id, b);
    if (b.auto && !b.steps) { b.title0 = b.title; if (b.vary) b.src0 = { files: JSON.parse(JSON.stringify(b.files || [])), sql: b.sql }; if (!animBuild(id, b)) return ""; }
    if (!b.quiz) b.quiz = animQuiz(b);
    var n = ANIMS.indexOf(b); if (n < 0) { ANIMS.push(b); n = ANIMS.length - 1; }
    b.sid = id;
    return '<figure class="anim" id="anim-' + n + '" data-n="' + n + '" data-k="0">' + animInner(b, 0, -1) + "</figure>";
  }
  /* Version 14: Fehler der Stunde in Bewegung – falscher und richtiger Code laufen nebeneinander */
  function vglFiles(x) { return (x.files || []).map(function (f) { return Array.isArray(f) ? { name: f[0], code: f[1] } : f; }); }
  function vglFigure(id, b) {
    if (!b.steps) {
      try {
        if (b.lang === "java") {
          if (!window.JLAB || !JLAB.trace) return "";
          var fw = vglFiles(b.wrong), fr = vglFiles(b.right), tw = JLAB.trace(fw, b.wrong.main, b.max || 50, b.wrong.input), tr = JLAB.trace(fr, b.right.main, b.max || 50, b.right.input);
          if (!tw.steps.length || !tr.steps.length) return "";
          b.wf = fw; b.rf = fr; b.steps = [];
          for (var i = 0; i < Math.max(tw.steps.length, tr.steps.length); i++) b.steps.push({ w: tw.steps[Math.min(i, tw.steps.length - 1)], r: tr.steps[Math.min(i, tr.steps.length - 1)], wd: i >= tw.steps.length - 1, rd: i >= tr.steps.length - 1 });
        } else {
          if (!MS) return "";
          var run = function (q) { var db = freshDb(baseScript(id)), r; try { r = db.exec(q); if (b.show) r = db.exec(b.show); } catch (e) { return { err: String(e.message || e) }; } r = Array.isArray(r) ? r[r.length - 1] : r; if (!r || !(r.columns || r.cols)) return { cols: [], rows: [] }; return { cols: r.columns || r.cols, rows: (r.rows || []).map(function (row) { return (Array.isArray(row) ? row : (r.columns || r.cols).map(function (c) { return row[c]; })).map(function (v) { return v === null ? null : MS.fmt(v); }); }) }; };
          b.rw = run(b.wrong); b.rr = run(b.right);
          var key = function (r) { return JSON.stringify(r); }, ks = (b.rr.rows || []).map(key), kw = (b.rw.rows || []).map(key);
          b.wOnly = (b.rw.rows || []).map(function (r) { return ks.indexOf(key(r)) < 0; }); b.rOnly = (b.rr.rows || []).map(function (r) { return kw.indexOf(key(r)) < 0; });
          b.steps = [{ x: "Links steht die falsche, rechts die richtige Fassung. Was liefert die Datenbank jeweils?" }, { x: b.show ? "Links: So sieht die Tabelle nach der falschen Anweisung aus." : "Links: das Ergebnis der falschen Abfrage." }, { x: "Rechts: das Ergebnis der richtigen Fassung. Markiert sind die Zeilen, die nur auf einer Seite vorkommen." }];
        }
      } catch (e) { if (window.console) console.warn("Vergleich", e); return ""; }
      b.quiz = {};
    }
    var n = ANIMS.indexOf(b); if (n < 0) { ANIMS.push(b); n = ANIMS.length - 1; }
    b.sid = id;
    return '<figure class="anim vgl" id="anim-' + n + '" data-n="' + n + '" data-k="0">' + animInner(b, 0, -1) + "</figure>";
  }
  function vglStage(b, st, ps, k) {
    var side = function (lab, cls, inner) { return '<div class="vgl-col ' + cls + '"><div class="vgl-h">' + lab + "</div>" + inner + "</div>"; };
    if (b.lang === "java") {
      var one = function (files, s, p2) { return animJava({ files: files, auto: true, objs: [], outs: [] }, s, p2); };
      return '<div class="vgl-grid">' + side("✗ So war es", "w", one(b.wf, st.w, ps && ps.w) + '<div class="vgl-cap">' + (st.w.xh || "") + "</div>") +
        side("✓ So ist es richtig", "r", one(b.rf, st.r, ps && ps.r) + '<div class="vgl-cap">' + (st.r.xh || "") + "</div>") + "</div>";
    }
    var tab = function (r, only, show) {
      if (!show) return '<div class="an-empty">noch nicht ausgeführt</div>';
      if (r.err) return '<div class="vgl-err">Fehler: ' + esc(r.err) + "</div>";
      if (!r.rows.length) return '<div class="an-empty">leer – keine Zeile</div>';
      return '<table class="an-tab"><tr>' + r.cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>" + r.rows.map(function (row, i) { return '<tr class="' + (only[i] ? "on" : "") + '">' + row.map(function (v) { return "<td>" + esc(v == null ? "NULL" : String(v)) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
    };
    return '<div class="vgl-grid">' + side("✗ So war es", "w", '<pre class="an-q">' + hlSql(b.wrong) + "</pre>" + tab(b.rw, b.wOnly, k >= 1)) + side("✓ So ist es richtig", "r", '<pre class="an-q">' + hlSql(b.right) + "</pre>" + tab(b.rr, b.rOnly, k >= 2)) + "</div>";
  }
  /* Version 14: Vorhersagen – an ein bis zwei Stellen hält die Animation an und fragt, was als Nächstes passiert */
  function animTxt(h) { var d = document.createElement("div"); d.innerHTML = h || ""; return d.textContent.replace(/\s+/g, " ").trim(); }
  function animOuts(b, st) { return st.outs || (b.outs || []).slice(0, st.out || 0); }
  function animQuiz(b) {
    var q = {}, n = (b.steps || []).length; if (n < 3) return q;
    if (b.kind === "java") {
      var all = animOuts(b, b.steps[n - 1]), cond = -1, outk = -1;
      b.steps.forEach(function (st, k) {
        if (!k) return;
        var tx = animTxt(st.xh || fmt(st.x || ""));
        if (cond < 0 && /Die Bedingung ist (wahr|falsch)\./.test(tx)) cond = k;
        if (outk < 0 && animOuts(b, st).length > animOuts(b, b.steps[k - 1]).length) outk = k;
      });
      if (cond > 0) {
        var tx = animTxt(b.steps[cond].xh || fmt(b.steps[cond].x || "")), m = /Die Bedingung ist (wahr|falsch)\.\s*(.+?) → (.+?)\.(\s|$)/.exec(tx);
        if (m) q[cond] = { q: "Gleich prüft Java die Bedingung <code>" + esc(m[2]) + "</code>, mit den aktuellen Werten also <code>" + esc(m[3]) + "</code>. Ist sie wahr oder falsch?", opts: ["wahr", "falsch"], ok: m[1] === "wahr" ? 0 : 1, why: m[1] === "wahr" ? "Die Bedingung ist wahr." : "Die Bedingung ist falsch." };
      }
      if (outk > 0 && outk !== cond) {
        var outs = animOuts(b, b.steps[outk]), line = outs[outs.length - 1], ds = [];
        all.forEach(function (x) { if (x !== line && ds.indexOf(x) < 0) ds.push(x); });
        if (/: /.test(line)) ds.push(line.replace(/: /, ""));
        var mm = /\d+/.exec(line); if (mm && mm[0].length > 1) ds.push(line.replace(mm[0], mm[0].split("").reverse().join("")));
        ds = ds.filter(function (x, i) { return x !== line && ds.indexOf(x) === i; }).slice(0, 2);
        if (ds.length) {
          var opts = [line].concat(ds), sh = (line.length + outk) % opts.length;
          opts = opts.slice(sh).concat(opts.slice(0, sh));
          q[outk] = { q: "Was schreibt das Programm gleich ins Terminal?", opts: opts, ok: opts.indexOf(line), code: true, why: "Im Terminal erscheint: „" + line + "“." };
        }
      }
    } else if (b.kind === "sql" && !b.noRes && b.result && b.steps[n - 1]) {
      var last = b.steps[n - 1], rows = last.rows ? last.rows.length : last.res || 0;
      if (rows >= 0 && n >= 3) {
        var o2 = [rows, rows + 1, rows > 1 ? rows - 1 : rows + 2].filter(function (x, i, a) { return a.indexOf(x) === i; }), sh2 = rows % o2.length;
        o2 = o2.slice(sh2).concat(o2.slice(0, sh2));
        q[n - 1] = { q: "Wie viele Zeilen hat das Ergebnis am Ende?", opts: o2.map(function (x) { return x === 1 ? "1 Zeile" : x + " Zeilen"; }), ok: o2.indexOf(rows), why: "Das Ergebnis hat " + (rows === 1 ? "1 Zeile" : rows + " Zeilen") + "." };
      }
    }
    return q;
  }
  function animQuizHtml(b, k) {
    var qz = b.quiz[k], a = (b.qa || {})[k];
    var h = '<div class="an-quiz"><b>🤔 Kurz vorhersagen:</b> ' + qz.q + '<div class="an-qopts">' + qz.opts.map(function (o, i) {
      var cls = a ? (i === qz.ok ? " ok" : i === a.i ? " bad" : "") : "";
      return '<button class="an-qo' + cls + '" data-act="animq" data-i="' + i + '"' + (a ? " disabled" : "") + ">" + (qz.code ? "<code>" + esc(o) + "</code>" : esc(o)) + "</button>"; }).join("") + "</div>";
    if (a) h += '<p class="an-qfb">' + (a.i === qz.ok ? "✓ Richtig! " : "Nicht ganz. ") + esc(qz.why) + ' <button class="btn small primary" data-act="anim" data-to="' + k + '">Weiter ▶</button></p>';
    else h += '<p class="an-qskip"><button class="linkbtn" data-act="animq" data-i="-1">ohne Tipp weiter</button></p>';
    return h + "</div>";
  }
  function animShowQuiz(fig, b, k) {
    var prev = +fig.dataset.k;
    fig.innerHTML = animInner(b, prev, prev - 1);
    fig.dataset.q = k;
    var cap = fig.querySelector(".an-cap"); if (cap) cap.innerHTML = animQuizHtml(b, k);
    fig.querySelectorAll('.an-ctl [data-act="anim"]').forEach(function (x) { if (x.dataset.v !== "-1") x.disabled = true; });
  }
  function animQAct(el) {
    var fig = el.closest("figure.anim"); if (!fig) return;
    var b = ANIMS[+fig.dataset.n], k = +fig.dataset.q, i = +el.dataset.i; if (!b || !b.quiz[k]) return;
    b.qa = b.qa || {};
    if (i < 0) { b.qa[k] = { i: -1, skip: true }; delete fig.dataset.q; animGo(fig, k); return; }
    b.qa[k] = { i: i }; animShowQuiz(fig, b, k);
  }
  /* Version 14: Ausprobieren – einen Wert ändern und sehen, welchen Weg das Programm jetzt nimmt */
  function animVaryHtml(b) {
    if (!b.vary || !b.src0) return "";
    var v = b.vary, cur = b.varyV || v.values[0];
    return '<label class="an-vary no-print">🔧 Ausprobieren: ' + esc(v.label) + ' <select class="an-vary-sel">' + v.values.map(function (x) { return '<option value="' + esc(x) + '"' + (x === cur ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + "</select></label>";
  }
  document.addEventListener("change", function (e) {
    var sel = e.target; if (!sel.classList || !sel.classList.contains("an-vary-sel")) return;
    var fig = sel.closest("figure.anim"), b = fig && ANIMS[+fig.dataset.n]; if (!b || !b.vary) return;
    var v = b.vary, val = sel.value, rep = function (t) { return t.split(v.find).join(v.tpl.split("{v}").join(val)); };
    if (b.kind === "java") b.files = b.src0.files.map(function (f) { return { name: f.name, code: rep(f.code) }; });
    else b.sql = rep(b.src0.sql);
    b.varyV = val; b.steps = null; b.qa = {}; b.quiz = null;
    animStop(fig);
    if (!animBuild(b.sid, b)) { toast("Mit diesem Wert lässt sich das Beispiel nicht ausführen."); return; }
    b.quiz = {}; // beim Ausprobieren ohne Vorhersage-Stopps
    fig.dataset.k = 0; delete fig.dataset.q; fig.innerHTML = animInner(b, 0, -1); // neuer Wert: ohne Übergang
    say13 && say13("Neuer Wert: " + val);
  });
  function animInner(b, k, prev) {
    var st = b.steps[k], ps = prev >= 0 ? b.steps[prev] : null, last = b.steps.length - 1;
    var h = '<div class="an-head"><span class="an-ic">🎬</span><b>' + esc(b.title || "Schritt für Schritt") + "</b>" + animVaryHtml(b) + '<span class="an-cnt">Schritt ' + (k + 1) + " von " + b.steps.length + "</span></div>";
    h += '<div class="an-stage">' + (b.kind === "vgl" ? vglStage(b, st, ps, k) : b.kind === "sql" ? animSql(b, st, ps) : animJava(b, st, ps)) + "</div>";
    h += '<div class="an-cap" aria-live="polite">' + (b.kind === "vgl" ? (st.x ? fmt(st.x) : k === last ? "Vergleichen Sie: An welcher Stelle gehen die beiden Fassungen auseinander?" : "Links und rechts läuft je ein Schritt weiter.") : st.xh || fmt(st.x)) + "</div>";
    h += '<div class="an-ctl no-print"><button class="btn small" data-act="anim" data-v="-1"' + (k ? "" : " disabled") + '>◀ Zurück</button>' +
      '<span class="an-dots">' + b.steps.map(function (s, i) { return '<button class="an-dot' + (i === k ? " on" : i < k ? " done" : "") + '" data-act="anim" data-to="' + i + '" aria-label="Schritt ' + (i + 1) + '"></button>'; }).join("") + "</span>" +
      '<button class="btn small" data-act="anim" data-v="1"' + (k < last ? "" : " disabled") + ">Weiter ▶</button>" +
      '<button class="btn small ghost" data-act="anim" data-v="play">' + (k < last ? "⏵ Abspielen" : "↺ Von vorn") + "</button></div>";
    if (b.kind !== "vgl") h += '<details class="an-text"><summary>Alle Schritte zum Nachlesen</summary><ol>' + b.steps.map(function (s) { return "<li>" + (s.xh || fmt(s.x)) + "</li>"; }).join("") + "</ol></details>";
    return h;
  }
  function animJava(b, st, ps) {
    var h = '<div class="an-java"><div class="an-col">';
    b.files.forEach(function (f, fi) {
      h += '<div class="an-file' + (st.f === fi ? " act" : "") + '"><div class="ttl">' + esc(f.name) + "</div><pre>" + f.code.split("\n").map(function (l, li) {
        return '<span class="an-ln' + (st.f === fi && st.l === li ? " on" : "") + '">' + (b.auto ? '<i class="an-nr">' + (li + 1) + "</i>" : "") + (hl(l) || " ") + "</span>"; }).join("\n") + "</pre></div>";
    });
    h += '</div><div class="an-col"><div class="an-objs"><div class="ttl">Objekte im Speicher</div>';
    var o = st.o || 0, po = ps ? ps.o || 0 : o;
    if (st.objs) {
      if (!st.objs.length) h += '<div class="an-empty">noch keine Objekte</div>';
      st.objs.forEach(function (ob) {
        h += '<div class="an-obj' + (ob.on ? " on" : "") + (ob.neu && ps ? " neu" : "") + '"><div class="an-on"><u>' + esc(ob.name) + " : " + esc(ob.cls) + "</u></div>" +
          ob.attrs.map(function (a) { return '<div class="an-at' + (ob.ch.indexOf(a[0]) >= 0 ? " on" : "") + '">' + esc(a[0]) + " = " + esc(a[1]) + "</div>"; }).join("") + "</div>";
      });
      o = 0;
    } else if (!o) h += '<div class="an-empty">noch keine Objekte</div>';
    b.objs.slice(0, o).forEach(function (ob, i) {
      h += '<div class="an-obj' + (st.a === ob.name ? " on" : "") + (i >= po ? " neu" : "") + '"><div class="an-on"><u>' + esc(ob.name) + " : " + esc(ob.cls) + "</u></div>" +
        ob.attrs.map(function (a) { return '<div class="an-at' + (st.a === ob.name && (st.at || []).indexOf(a[0]) >= 0 ? " on" : "") + '">' + esc(a[0]) + " = " + esc(a[1]) + "</div>"; }).join("") + "</div>";
    });
    var vh = "";
    if (st.vars && st.fn) vh = '<div class="an-vars"><div class="ttl">Variablen in ' + esc(st.fn) + "</div>" + (st.vars.length ? st.vars.map(function (v) { return '<div class="an-at' + ((st.vch || []).indexOf(v[0]) >= 0 ? " on" : "") + '">' + esc(v[0]) + " = " + esc(v[1]) + "</div>"; }).join("") : '<div class="an-empty">keine</div>') + "</div>";
    var out = st.outs ? st.outs.length : st.out || 0, pout = ps ? (ps.outs ? ps.outs.length : ps.out || 0) : out;
    h += "</div>" + vh + '<div class="an-term"><div class="ttl">Ausgabe im Terminal</div><pre>' + (st.outs || b.outs).slice(0, out).map(function (x, i) { return '<span class="' + (i >= pout ? "neu" : "") + '">' + esc(x) + "</span>"; }).join("\n") + "</pre></div></div></div>";
    return h;
  }
  function animSql(b, st, ps) {
    var lines = (b.sql || "").split("\n"), h = '<div class="an-sql">' + (b.sql ? '<pre class="an-q">' + lines.map(function (l) { return '<span class="an-ln' + (st.on && /^\s*(INNER |LEFT )?JOIN|\bON\b/.test(l) ? " on" : "") + '">' + hlSql(l) + "</span>"; }).join("\n") + "</pre>" : "");
    if (st.clause) h += '<div class="an-clause"><span>Jetzt:</span> <code>' + hlSql(st.clause) + "</code></div>";
    h += '<div class="an-tabs">' + (st.tables || b.tables).map(function (t) {
      var hlr = (st.hl || {})[t.name] || [], dim = (st.dim || {})[t.name] || [], kc = (st.k || {})[t.name];
      return '<table class="an-tab"><caption>' + esc(t.name) + "</caption><tr>" + t.cols.map(function (c) { return "<th" + (c === kc ? ' class="key"' : "") + ">" + esc(c) + "</th>"; }).join("") + "</tr>" +
        t.rows.map(function (r, ri) { return '<tr class="' + (hlr.indexOf(ri) >= 0 ? "on" : "") + (dim.indexOf(ri) >= 0 ? " aus" : "") + '">' + r.map(function (v, ci) { return "<td" + (t.cols[ci] === kc ? ' class="key"' : "") + ">" + esc(String(v)) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
    }).join("") + "</div>";
    if (b.noRes) return h + "</div>";
    var n = st.res || 0, pn = ps ? ps.res || 0 : n;
    h += '<table class="an-tab an-res"><caption>Ergebnis</caption><tr>' + b.result.cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>" +
      (st.rows ? (n = st.rows.length, st.rows.map(function (r, i) { return '<tr class="' + ((st.neu || []).indexOf(i) >= 0 ? "neu" : "") + '">' + r.map(function (v) { return "<td>" + esc(String(v)) + "</td>"; }).join("") + "</tr>"; }).join("") || '<tr><td colspan="' + b.result.cols.length + '" class="an-empty">noch leer</td></tr>') :
      n ? b.result.rows.slice(0, n).map(function (r, i) { return '<tr class="' + (i >= pn ? "neu" : "") + '">' + r.map(function (v) { return "<td>" + esc(String(v)) + "</td>"; }).join("") + "</tr>"; }).join("") : '<tr><td colspan="' + b.result.cols.length + '" class="an-empty">noch leer</td></tr>') + "</table></div>";
    return h;
  }
  function animGo(fig, k) {
    var b = ANIMS[+fig.dataset.n]; if (!b) return;
    var prev = +fig.dataset.k; k = Math.max(0, Math.min(b.steps.length - 1, k));
    if (k > prev && b.quiz) for (var j = prev + 1; j <= k; j++) if (b.quiz[j] && !(b.qa && b.qa[j])) { animStop(fig); animShowQuiz(fig, b, j); return; }
    delete fig.dataset.q;
    var alt = animStand(fig);
    fig.dataset.k = k; fig.innerHTML = animInner(b, k, prev);
    animWeich(fig, alt);
  }
  /* 30.12.2026: weiche Übergänge – die Zeilenmarkierung gleitet, Neues blendet ein, Textfeld und Bühne werden beim Weiterklicken nicht wieder kleiner */
  function animStand(fig) {
    var q = function (s) { return Array.prototype.slice.call(fig.querySelectorAll(s)); }, cap = fig.querySelector(".an-cap"), st = fig.querySelector(".an-stage");
    return { b: fig.offsetWidth, cap: cap && !fig.dataset.q ? cap.offsetHeight : 0, st: st ? st.offsetHeight : 0, z: q(".an-stage pre").map(function (p) { var on = p.querySelector(".an-ln.on"); return on ? { t: on.offsetTop, h: on.offsetHeight } : null; }), at: q(".an-at, .an-obj, .an-vars").map(function (e) { return e.textContent; }) };
  }
  function animWeich(fig, alt) {
    var cap = fig.querySelector(".an-cap"), st = fig.querySelector(".an-stage");
    if (fig.offsetWidth === alt.b) { if (cap && alt.cap) cap.style.minHeight = alt.cap + "px"; if (st && alt.st) st.style.minHeight = alt.st + "px"; }
    if (!fig.animate || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var ein = function (e, d) { e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: d || 450, easing: "ease-out" }); };
    if (cap) Array.prototype.forEach.call(cap.children, function (e) { ein(e); });
    Array.prototype.forEach.call(fig.querySelectorAll(".an-stage pre"), function (p, i) {
      var on = p.querySelector(".an-ln.on"), v = alt.z[i]; if (!on) return;
      if (!v) { on.animate([{ backgroundColor: "transparent", boxShadow: "none" }, {}], { duration: 450 }); return; }
      if (v.t === on.offsetTop) return;
      var g = document.createElement("i"); g.className = "an-gleit"; g.style.cssText = "top:" + v.t + "px;height:" + v.h + "px"; p.appendChild(g); on.classList.add("leise");
      var a = g.animate([{ transform: "none", height: v.h + "px" }, { transform: "translateY(" + (on.offsetTop - v.t) + "px)", height: on.offsetHeight + "px" }], { duration: 450, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" });
      a.onfinish = function () { on.classList.remove("leise"); g.remove(); };
    });
    Array.prototype.forEach.call(fig.querySelectorAll(".an-at, .an-obj, .an-vars"), function (e, i) { if (alt.at[i] !== e.textContent && !e.querySelector(".an-at")) ein(e, 600); });
  }
  function animStop(fig) { var n = fig.dataset.n; if (ANIM_T[n]) { clearInterval(ANIM_T[n]); delete ANIM_T[n]; } fig.classList.remove("playing"); }
  function animAct(el) {
    var fig = el.closest("figure.anim"); if (!fig) return;
    var b = ANIMS[+fig.dataset.n], k = +fig.dataset.k, v = el.dataset.v;
    if (v === "play") {
      if (ANIM_T[fig.dataset.n]) { animStop(fig); return; }
      if (k >= b.steps.length - 1) animGo(fig, 0);
      fig.classList.add("playing");
      ANIM_T[fig.dataset.n] = setInterval(function () {
        var f = document.getElementById(fig.id); if (!f) { clearInterval(ANIM_T[fig.dataset.n]); return; }
        var kk = +f.dataset.k; if (kk >= b.steps.length - 1) { animStop(f); animGo(f, kk); return; }
        animGo(f, kk + 1); var pb = f.querySelector('[data-v="play"]'); if (pb) pb.textContent = "⏸ Anhalten";
      }, 3200);
      var pb = fig.querySelector('[data-v="play"]'); if (pb) pb.textContent = "⏸ Anhalten";
      return;
    }
    animStop(fig);
    animGo(fig, el.dataset.to != null ? +el.dataset.to : k + (+v));
  }

  /* ---------- Aufgaben ---------- */
  function taskPlan(sh) {
    var n = S.p.n, u = S.p.u, pf = [], bonus = [], warm = [];
    (sh.aufgaben || []).forEach(function (t) {
      if (t.tier === "zusatz") { if (u === 3) bonus.push(t); return; }
      if (u === 1 && t.core === false) return;
      if (n === 3 && t.tier === "basis") { warm.push(t); return; }
      if (n < 3 && t.tier === "experte") { bonus.push(t); return; }
      pf.push(t);
    });
    return { pflicht: pf, bonus: bonus, warm: warm };
  }
  function pathMinutes(id, sh) { return taskPlan(sh).pflicht.reduce(function (s, t) { return s + (t.min || 0); }, 0); }

  function sectionTasks(id, sh) {
    var plan = taskPlan(sh);
    var h = '<section class="block" id="' + id + '-A">' + sectionHead(id, "A", "Übung", "Aufgaben", 40);
    h += '<p style="margin-top:0">Ihr Pfad auf Niveau <b>' + NIV[S.p.n] + "</b> mit Umfang <b>" + UMF[S.p.u] + "</b>: " + plan.pflicht.length + " Aufgaben, ca. " + pathMinutes(id, sh) +
      " Minuten. Nutzen Sie die Tipps, wenn Sie nicht weiterkommen.</p>";
    var tiers = [["basis", "Basis", "Das muss jede und jeder können."], ["standard", "Standard", "Das Ziel der Stunde."], ["experte", "Experte", "Für Schnelle und für Klausurschreibende."]];
    if (plan.warm.length) h += '<details class="more"><summary>Zum Aufwärmen (optional): Basis-Aufgaben</summary>' + plan.warm.map(function (t) { return renderTask(id, t); }).join("") + "</details>";
    tiers.forEach(function (tr) {
      var list = plan.pflicht.filter(function (t) { return t.tier === tr[0]; });
      if (!list.length) return;
      h += '<div class="tier-head"><span class="tier ' + tr[0] + '">' + tr[1] + '</span><span class="tier-note">' + tr[2] + "</span></div>";
      h += list.map(function (t) { return renderTask(id, t); }).join("");
    });
    if (plan.bonus.length) {
      var open = false; /* v8: Bonus-Aufgaben zu Beginn eingeklappt */
      h += '<details class="more"' + (open ? " open" : "") + '><summary>Bonus für Schnelle: ' + plan.bonus.length + " weitere Aufgabe" + (plan.bonus.length > 1 ? "n" : "") + "</summary>";
      h += plan.bonus.map(function (t) { return renderTask(id, t, true); }).join("") + "</details>";
    }
    return h + "</section>";
  }

  function visibleItems(t) { return (t.items || []).filter(function (it) { return visibleBlock(it) && !(S.p.u === 1 && it.core === false); }); }

  function ES(e, st) { return S.p.s === 1 ? e : st; }
  function hintLvl(id, t) { var v = SB(id).h[t.id]; return v == null ? (S.p.n === 1 && (t.hints || []).length && !t.plain ? 1 : 0) : v; }
  function hintBack(t, i) { return '<button class="hint-x" data-act="hintback" data-t="' + t.id + '" data-i="' + i + '" title="Diese Hilfe' + (i < (t.hints || []).length ? " (und alle danach)" : "") + ' wieder ausblenden">↺ ausblenden</button>'; }
  function taskTouched(id, t) {
    var b = SB(id), pre = t.id + ".";
    return b.c[t.id] || b.h[t.id] != null || b.sr[t.id] || Object.keys(b.a).some(function (k) { var v = b.a[k]; return k.indexOf(pre) === 0 && v != null && v !== "" && !(Array.isArray(v) && !v.length); });
  }
  /* DOM-ID einer Aufgabe. Einstiegs- und Reflexionsaufgabe heißen wie ihr Abschnitt (E, R); damit die ID eindeutig bleibt,
     bekommen sie den Zusatz „-auf“. */
  function taskDomId(id, tid) { return id + "-" + tid + (/^[SEIAVKR]$/.test(tid) ? "-auf" : ""); }
  function renderTask(id, t, optional) {
    var st = SB(id), full = taskDomId(id, t.id), done = st.c[t.id] === 1, items = visibleItems(t);
    var h = '<div class="task' + (done ? " done" : "") + (optional ? " optional" : "") + '" id="' + full + '" data-task="' + t.id + '">';
    if (!t.plain) {
      h += '<div class="task-head"><h4>' + esc(t.kind || "Aufgabe") + " " + esc(t.nr) + " – " + fmt(t.title) + "</h4>" + pid(full);
      if (t.tier === "zusatz") h += '<span class="tier zusatz">Zusatz</span>';
      h += vhBadge(id, t);
      if (t.produkt) h += '<span class="meta prod" title="Diese Aufgabe baut am Handlungsprodukt der Reihe weiter">🧩 Baustein fürs Produkt</span>';
      if (t.min && !soloMode()) h += '<span class="meta">⏱ ca. ' + t.min + " Min.</span>";
      if (t.pa) h += '<span class="meta" title="Bearbeiten Sie diese Aufgabe zu zweit.">👥 Partnerarbeit</span>';
      if (teacher() && t.afb) h += '<span class="badge afb">AFB ' + t.afb + "</span>";
      h += (done ? '<span class="badge" style="background:#d5f2e3;color:#13694a">✓ erledigt</span>' : "") + "</div>";
      h += '<span class="print-qr print-only" style="display:none;float:right"></span>';
    }
    if (t.x) h += "<p>" + fmt(D[id] && D[id].auto ? linkTerms(pick(t.x)) : t.x) + "</p>";
    h += langAid(t, id);
    if (t.blocks) h += renderBlocks(id, t.blocks);
    h += items.map(function (it) { return renderItem(id, t, it); }).join("");
    var hasAuto = items.some(function (it) { return AUTO[it.type]; });
    var hasOpen = items.some(function (it) { return it.type === "open" || it.type === "code" || it.type === "show"; });
    h += '<div class="actions">';
    if (hasAuto) h += '<button class="btn primary" data-act="check" data-t="' + t.id + '">✓ Prüfen</button>';
    var hints = t.hints || [], lvl = hintLvl(id, t);
    if (hints.length || t.solution) {
      var next = lvl < hints.length ? "💡 Tipp " + (lvl + 1) : (t.solution && lvl === hints.length && (CFG.loesungen || teacher()) ? "✅ Lösung zeigen" : "");
      if (next) h += '<button class="btn" data-act="hint" data-t="' + t.id + '">' + next + "</button>";
    }
    var hasCode = items.some(function (it) { return it.type === "code"; });
    if (hasCode) h += '<button class="btn' + (hasAuto ? "" : " primary") + '" data-act="selfdone" data-t="' + t.id + '">🔍 Code prüfen</button>';
    else if (hasOpen && !hasAuto) h += '<button class="btn" data-act="selfdone" data-t="' + t.id + '">✓ Erledigt</button>';
    if (taskTouched(id, t)) h += '<button class="btn ghost small t-reset" data-act="taskreset" data-t="' + t.id + '" title="Eingaben, Prüfergebnis und Hilfen dieser Aufgabe löschen">↺ Aufgabe neu beginnen</button>';
    h += '</div><div class="console-slot"></div><div class="hints">';
    for (var i = 0; i < Math.min(lvl, hints.length); i++) h += '<div class="hint"><span class="ht">Tipp ' + (i + 1) + "</span>" + hintBack(t, i) + fmt(hints[i]) + "</div>";
    if (t.solution && lvl > hints.length) h += solutionHtml(id, t).replace('<span class="ht">Lösung</span>', '<span class="ht">Lösung</span>' + hintBack(t, hints.length));
    h += "</div>";
    if (teacher() && t.solution && lvl <= hints.length) h += '<details class="teacher-sol"><summary class="tt">Lösung für die Lehrkraft</summary>' + renderBlocks(id, t.solution) + "</details>";
    return h + "</div>";
  }
  function solutionHtml(id, t) {
    var st = SB(id), sr = st.sr[t.id] || "";
    var h = '<div class="hint sol"><span class="ht">Lösung</span>' + renderBlocks(id, t.solution);
    if ((t.items || []).some(function (it) { return it.type === "open" || it.type === "code" || it.type === "bugs" || it.type === "sql"; })) {
      h += '<div class="selfrate">Vergleichen Sie. Meine Lösung war: ' + ["richtig", "teilweise", "noch falsch"].map(function (x) {
        return '<button class="btn small' + (sr === x ? " primary" : "") + '" data-act="selfrate" data-t="' + t.id + '" data-v="' + x + '">' + x + "</button>"; }).join("") + "</div>";
    }
    return h + "</div>";
  }

  var AUTO = { field: 1, gaps: 1, trace: 1, predict: 1, bugs: 1, mc: 1, match: 1, parsons: 1, sql: 1 };
  function aKey(t, it) { return t.id + "." + it.id; }
  function val(id, k) { var v = SB(id).a[k]; return v == null ? "" : v; }

  function renderItemAlt(id, t, it) {
    var k = aKey(t, it), h = '<div class="item" data-item="' + it.id + '">';
    var q = it.q ? '<div class="q">' + (it.lbl ? '<span class="lbl">' + esc(it.lbl) + ")</span>" : "") + fmt(D[id] && D[id].auto ? linkTerms(it.q) : it.q) + "</div>" : (it.lbl ? '<div class="q"><span class="lbl">' + esc(it.lbl) + ")</span></div>" : "");
    if (it.code && it.type !== "gaps") q += codeBlock(it.code, null, null, false, false);
    switch (it.type) {
      case "field":
        h += q + '<input class="ans" data-k="' + k + '" value="' + esc(val(id, k)) + '" placeholder="' + esc(it.ph || "Ihre Antwort") + '" autocomplete="off" spellcheck="false">'; break;
      case "open":
        h += q + '<textarea class="ans" data-k="' + k + '" placeholder="' + esc(it.ph || "Ihre Antwort") + '"' + (it.boxes > 1 || it.mono ? ' style="' + (it.boxes > 1 ? "min-height:" + (60 + it.boxes * 40) + "px;" : "") + (it.mono ? "font-family:var(--mono)" : "") + '"' : "") + ">" + esc(val(id, k)) + "</textarea>"; break;
      case "show":
        h += q + renderBlocks(id, it.blocks); break;
      case "sql":
        var sv = val(id, k) || it.starter || "", rows = Math.max(3, Math.min(10, (it.solution || "").split("\n").length + 1));
        h += q + '<div class="code sqlbox"><textarea class="ans code-in sql-in" data-k="' + k + '" spellcheck="false" rows="' + rows + '" placeholder="SQL-Anweisung hier schreiben …">' + esc(sv) + '</textarea></div><div class="sql-actions no-print"><button class="btn small" data-act="sqlrun" data-k="' + k + '">▶ Ausführen</button><button class="btn small" data-act="sqlstep" data-k="' + k + '" aria-expanded="false" title="Zeigt, was die Datenbank mit Ihrer SELECT-Abfrage nacheinander macht">👣 Schritt für Schritt</button><span class="tier-note">Strg + Enter · Prüfen vergleicht mit der Musterlösung</span></div><div class="sqlout"></div><div class="sqlstep"></div>';
        break;
      case "code":
        h += q + '<textarea class="ans code-in" data-k="' + k + '" spellcheck="false" placeholder="Code hier schreiben …">' + esc(val(id, k) || it.starter || "") + "</textarea>";
        if (id && id.indexOf("12.1") === 0) h += fehlerHilfe(id, k);
        if (it.out) h += '<div class="code"><div class="terminal"><div class="ttl">So soll die Ausgabe aussehen</div><pre>' + esc(it.out) + "</pre></div></div>";
        break;
      case "gaps":
        var parts = it.code.split("⟦⟧"), saved = val(id, k) || [];
        h += q + '<div class="code gapcode"><pre><code>' + parts.map(function (p, i) {
          return hl(p) + (i < parts.length - 1 ? '<input class="gap" data-k="' + k + '" data-i="' + i + '" value="' + esc(saved[i] || "") + '" aria-label="Lücke ' + (i + 1) + '" autocomplete="off" spellcheck="false">' : ""); }).join("") + "</code></pre></div>";
        break;
      case "trace":
        var tv = val(id, k) || {};
        h += q + '<div class="tbl trace"><table><thead><tr>' + it.head.map(function (x) { return "<th>" + fmt(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          it.rows.map(function (r, ri) {
            return "<tr>" + r.map(function (c, ci) {
              if (ci === 0 || String(c).charAt(0) === "=") return '<td class="fixed">' + esc(String(c).replace(/^=/, "")) + "</td>";
              return '<td><input data-k="' + k + '" data-r="' + ri + '" data-c="' + ci + '" value="' + esc(tv[ri + "_" + ci] || "") + '" aria-label="' + esc(it.head[ci]) + '" autocomplete="off"></td>';
            }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
        break;
      case "predict":
        h += q + '<textarea class="ans mono" data-k="' + k + '" rows="' + (it.lines.length + 1) + '" placeholder="Ausgabe Zeile für Zeile" spellcheck="false" style="font-family:var(--mono)">' + esc(val(id, k)) + "</textarea>"; break;
      case "bugs":
        var sel = val(id, k) || [];
        h += q + '<div class="bugs">' + it.lines.map(function (l, i) {
          return '<div class="bugline' + (sel.indexOf(i + 1) >= 0 ? " sel" : "") + '" data-act="bug" data-k="' + k + '" data-l="' + (i + 1) + '" role="button" tabindex="0"><span class="no">' + (i + 1) + "</span><span>" + hl(l) + "</span></div>"; }).join("") +
          '</div>' + (/klicken/i.test(String(q).replace(/<[^>]*>/g, "") + " " + String(pick(t.x) || "")) ? "" : '<div class="tier-note">Klicken Sie die Zeilen mit Fehlern an.</div>'); // Version 13: Auftrag nicht doppelt (steht er schon in der Frage oder im Aufgabentext, entfällt er hier)
        break;
      case "mc":
        var mv = val(id, k), multi = it.a.length > 1;
        h += q + '<div class="mc">' + it.opts.map(function (o, i) {
          var on = multi ? (mv || []).indexOf(i) >= 0 : mv === i;
          return '<label><input type="' + (multi ? "checkbox" : "radio") + '" name="' + id + k + '" data-k="' + k + '" data-i="' + i + '"' + (on ? " checked" : "") + "> <span>" + fmt(o) + "</span></label>"; }).join("") + "</div>";
        break;
      case "match":
        var mm = val(id, k) || {};
        h += q + it.rows.map(function (r, i) {
          return '<div class="match-row"><span class="x">' + esc(r.x) + '</span><select class="ans" data-k="' + k + '" data-i="' + i + '"><option value="">– bitte wählen –</option>' +
            it.opts.map(function (o) { return "<option" + (mm[i] === o ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select></div>"; }).join("");
        break;
      case "parsons":
        var order = val(id, k);
        if (!order || order.length !== it.lines.length) order = shuffle(it.lines.map(function (_, i) { return i; }), rng(hash(id + k)));
        h += q + '<ol class="parsons" data-k="' + k + '">' + order.map(function (li, pos) {
          return '<li data-li="' + li + '"><span class="mv"><button data-act="mv" data-k="' + k + '" data-pos="' + pos + '" data-d="-1" aria-label="nach oben">▲</button><button data-act="mv" data-k="' + k + '" data-pos="' + pos + '" data-d="1" aria-label="nach unten">▼</button></span><code style="background:none">' + hl(it.lines[li]) + "</code></li>"; }).join("") + "</ol>";
        break;
      case "check":
        var cv = val(id, k) || [];
        h += q + '<div class="chk">' + it.list.map(function (c, i) {
          var on = cv.indexOf(i) >= 0;
          return '<label class="' + (on ? "ticked" : "") + '"><input type="checkbox" data-k="' + k + '" data-i="' + i + '"' + (on ? " checked" : "") + "> <span>" + fmt(c) + "</span></label>"; }).join("") + "</div>";
        break;
    }
    return h + "</div>";
  }

  /* Prüfen: gibt Zeilen für die Konsole zurück */
  function checkTask(id, t, taskEl) {
    var items = visibleItems(t), lines = [], okAll = true, any = false;
    var b = SB(id);
    items.forEach(function (it) {
      if (!AUTO[it.type]) return;
      any = true;
      var k = aKey(t, it), el = taskEl.querySelector('[data-item="' + it.id + '"]'), lbl = it.lbl ? it.lbl + ") " : "";
      var r = checkItem(id, t, it, k, el);
      if (!r.ok) okAll = false;
      lines.push((r.ok ? '<span class="ok">✓</span> ' : '<span class="bad">✗</span> ') + esc(lbl + r.msg));
    });
    if (!any) return;
    if (okAll) { b.c[t.id] = 1; taskEl.classList.add("done"); }
    var head = okAll ? '<span class="ok">BUILD SUCCESSFUL</span> – alles richtig. Stark!' : '<span class="warn">BUILD FAILED</span> – fast. Schauen Sie sich die markierten Stellen an' + ((t.hints || []).length ? " oder holen Sie sich einen Tipp." : ".");
    taskEl.querySelector(".console-slot").innerHTML = '<div class="console"><span class="dim">$ pruefe Aufgabe ' + esc(t.nr || t.id) + "</span>\n" + lines.join("\n") + "\n" + head + "</div>";
    save(); refreshToc(id);
  }
  function checkItemAlt(id, t, it, k, el) {
    var a = SB(id).a[k];
    function mark(input, ok) { input.classList.remove("ok", "bad"); input.classList.add(ok ? "ok" : "bad"); }
    switch (it.type) {
      case "sql":
        var ta2 = el.querySelector("textarea"), res = sqlCompare(id, t, it, ta2.value);
        mark(ta2, res.ok); el.querySelector(".sqlout").innerHTML = res.html || "";
        return { ok: res.ok, msg: res.msg };
      case "field":
        var inp = el.querySelector("input"), v = inp.value, ok;
        if (it.num != null) ok = same(v, it.num);
        else if (it.kw) { var nv = norm(v); ok = it.kw.every(function (grp) { return grp.some(function (w) { return nv.indexOf(norm(w)) >= 0; }); }); }
        else ok = (it.accept || []).some(function (x) { return same(v, x); });
        mark(inp, ok); return { ok: ok, msg: ok ? "passt" : (v ? (it.wrong || "noch nicht richtig") : "noch leer") };
      case "gaps":
        var gi = el.querySelectorAll("input.gap"), right = 0;
        gi.forEach(function (g, i) { var o = it.gaps[i].some(function (x) { return same(g.value, x); }); if (o) right++; mark(g, o); });
        return { ok: right === gi.length, msg: right + " von " + gi.length + " Lücken richtig" };
      case "trace":
        var ti = el.querySelectorAll("input"), tr = 0;
        ti.forEach(function (x) { var o = same(x.value, it.rows[+x.dataset.r][+x.dataset.c]); if (o) tr++; mark(x, o); });
        return { ok: tr === ti.length, msg: tr + " von " + ti.length + " Feldern richtig" };
      case "predict":
        var ta = el.querySelector("textarea"), got = ta.value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
        var exp = it.lines, okp = got.length === exp.length && got.every(function (g, i) { return g.replace(/\s+/g, " ") === String(exp[i]).trim().replace(/\s+/g, " "); });
        mark(ta, okp);
        var msg = okp ? "Ausgabe stimmt Zeichen für Zeichen" : (got.length !== exp.length ? "Erwartet werden " + exp.length + " Zeilen, Sie haben " + got.length : "Achten Sie auf jedes Zeichen: Leerzeichen, Komma, Ausrufezeichen");
        return { ok: okp, msg: msg };
      case "bugs":
        // Fehler können mehrere gleichwertige Zeilen haben, z. B. "5|6|7"
        var sel = a || [], groups = Object.keys(it.errors).map(function (g) { return g.split("|").map(Number); }), wrong = 0;
        function inGroup(n) { return groups.some(function (g) { return g.indexOf(n) >= 0; }); }
        var hit = groups.filter(function (g) { return g.some(function (n) { return sel.indexOf(n) >= 0; }); }).length;
        el.querySelectorAll(".bugline").forEach(function (ln) {
          var n = +ln.dataset.l; ln.classList.remove("ok", "bad", "miss");
          if (sel.indexOf(n) >= 0) { if (inGroup(n)) ln.classList.add("ok"); else { ln.classList.add("bad"); wrong++; } }
        });
        var okb = hit === groups.length && wrong === 0;
        return { ok: okb, msg: hit + " von " + groups.length + " Fehlern gefunden" + (wrong ? ", " + wrong + " markierte Zeile" + (wrong > 1 ? "n sind" : " ist") + " in Ordnung" : "") };
      case "mc":
        var chosen = Array.isArray(a) ? a.slice().sort() : (a === "" || a == null ? [] : [a]), corr = it.a.slice().sort();
        var okm = JSON.stringify(chosen) === JSON.stringify(corr);
        el.querySelectorAll("label").forEach(function (l, i) { l.classList.remove("ok", "bad"); if (chosen.indexOf(i) >= 0) l.classList.add(corr.indexOf(i) >= 0 ? "ok" : "bad"); });
        return { ok: okm, msg: okm ? "richtig gewählt" : (chosen.length ? "noch nicht richtig" : "noch nichts gewählt") };
      case "match":
        var sl = el.querySelectorAll("select"), mr = 0;
        sl.forEach(function (s, i) { var o = s.value === it.rows[i].a; if (o) mr++; mark(s, o); });
        return { ok: mr === sl.length, msg: mr + " von " + sl.length + " Zuordnungen richtig" };
      case "parsons":
        var lis = el.querySelectorAll(".parsons li"), pr = 0, seq = [];
        lis.forEach(function (li) { seq.push(it.lines[+li.dataset.li]); });
        // Zeilen, deren Reihenfolge egal ist (swap: Gruppen von Positionen)
        (it.swap || []).forEach(function (g) {
          var got = g.map(function (i) { return seq[i]; }).sort(), want = g.map(function (i) { return it.lines[i]; }).sort();
          if (JSON.stringify(got) === JSON.stringify(want)) g.forEach(function (i) { seq[i] = it.lines[i]; });
        });
        lis.forEach(function (li, i) { var o = seq[i] === it.lines[i]; if (o) pr++; li.classList.remove("ok", "bad"); li.classList.add(o ? "ok" : "bad"); });
        return { ok: pr === lis.length, msg: pr + " von " + lis.length + " Zeilen an der richtigen Stelle" };
    }
    return { ok: true, msg: "" };
  }

  /* Code-Check: einfache Prüfung ohne Ausführung */
  function codeCheck(id, t, taskEl) {
    var items = visibleItems(t).filter(function (it) { return it.type === "code" && it.checks; });
    if (!items.length) return false;
    var lines = [], all = true;
    items.forEach(function (it) {
      var src = (SB(id).a[aKey(t, it)] || "").replace(/\/\/[^\n]*/g, "");
      it.checks.forEach(function (c) {
        var ok = new RegExp(c.re, "m").test(src); if (c.not) ok = !ok; if (!ok) all = false;
        lines.push((ok ? '<span class="ok">✓</span> ' : '<span class="bad">✗</span> ') + esc(ok ? c.ok : c.bad));
      });
      var open = (src.match(/{/g) || []).length, close = (src.match(/}/g) || []).length;
      if (open !== close) { all = false; lines.push('<span class="bad">✗</span> ' + esc("Klammern: " + open + " öffnende und " + close + " schließende geschweifte Klammern.")); }
    });
    taskEl.querySelector(".console-slot").innerHTML = '<div class="console"><span class="dim">$ code-check (ohne Ausführung)</span>\n' + lines.join("\n") + "\n" +
      (all ? '<span class="ok">Sieht gut aus.</span> Probieren Sie es mit ▶ Ausführen aus.' : '<span class="warn">Noch nicht vollständig.</span>') + "</div>";
    return true;
  }

  /* ---------- Sicherung: Kurztest ---------- */
  function merkeSummary(id, sh) {
    var boxes = [];
    (sh.info || []).forEach(function (s, i) { (s.blocks || []).forEach(function (b) { if (b.t === "box" && b.kind === "merke") boxes.push({ b: b, i: i }); }); });
    if (!boxes.length) return "";
    return '<h3 class="sub" style="margin-top:0">Das Wichtigste der Stunde ' + pid(id + "-K-M") + '</h3><div class="merke-grid">' + boxes.map(function (x) {
      return '<a class="merke-card" href="#' + id + "-I" + (x.i + 1) + '" data-act="jump" data-to="' + id + "-I" + (x.i + 1) + '">' + renderBlock(id, x.b) + "</a>"; }).join("") + "</div>";
  }
  function sectionQuiz(id, sh) {
    var res = SB(id).q, nq = (sh.quiz || []).length, sum = sh.auto ? merkeSummary(id, sh) : "";
    if (!nq && !sum) return '<section class="block" id="' + id + '-K" hidden></section>';
    var h = '<section class="block quiz" id="' + id + '-K">' + sectionHead(id, "K", "Sicherung", sh.auto ? "Sicherung: Das Wichtigste und Blitzcheck" : "Kurztest", 10) + sum;
    if (!nq) return h + "</section>";
    if (sum) h += '<h3 class="sub">Blitzcheck ' + pid(id + "-K-B") + "</h3>";
    h += '<p style="margin-top:0">' + (nq === 5 ? "Fünf" : nq) + " kurze Frage" + (nq === 1 ? "" : "n") + " zur Stunde. Danach sehen Sie sofort, was schon sitzt.</p>";
    (sh.quiz || []).forEach(function (q, i) {
      var t = { id: "K" + (i + 1) };
      h += '<div class="qitem" id="' + id + "-K" + (i + 1) + '"><div style="display:flex;gap:8px;align-items:baseline;flex-wrap:wrap"><b>' + (i + 1) + ".</b><div style=\"flex:1;min-width:0\">" + renderItem(id, t, Object.assign({ id: "q" }, q)) + "</div>" + pid(id + "-K" + (i + 1)) + "</div>" +
        (res ? '<div class="expl">💬 ' + fmt(q.expl || "") + "</div>" : "") + "</div>";
    });
    h += '<div class="actions"><button class="btn primary" data-act="quiz">✓ Auswerten</button>' + (res ? '<button class="btn" data-act="quizreset">↺ Noch einmal</button>' : "") + "</div>";
    if (res) {
      var p = res.s / res.m, cls = p >= 0.8 ? "" : p >= 0.5 ? "mid" : "low";
      h += '<div class="score ' + cls + '"><span class="big">' + res.s + "/" + res.m + "</span><span>" + (p >= 0.8 ? "Sitzt! Ihr Lernstand steht jetzt auf „sitzt“." : p >= 0.5 ? "Gute Basis. Üben Sie die markierten Punkte noch einmal." : "Noch unsicher. Gehen Sie die Information und die Basis-Aufgaben noch einmal durch.") + "</span></div>";
    }
    return h + "</section>";
  }
  function evalQuiz(id) {
    var sh = D[id], s = 0, m = 0, sec = document.getElementById(id + "-K");
    (sh.quiz || []).forEach(function (q, i) {
      var it = Object.assign({ id: "q" }, q), t = { id: "K" + (i + 1) }, el = document.getElementById(id + "-K" + (i + 1)).querySelector('[data-item="q"]');
      var r = checkItem(id, t, it, aKey(t, it), el); m++; if (r.ok) s++;
    });
    var b = SB(id); b.q = { s: s, m: m };
    var p = s / m; b.st = p >= 0.8 ? "sitzt" : p >= 0.5 ? "ueben" : "offen";
    if (window.SCORM && SCORM.active()) SCORM.report(s, m, true, p >= 0.5);
    save(); renderSheetKeep(id, id + "-K");
  }
  function cssId(s) { return s.replace(/([.#:[\]])/g, "\\$1"); }

  /* ---------- Reflexion ---------- */
  function sectionReflexion(id, sh) {
    var b = SB(id);
    var h = '<section class="block" id="' + id + '-R">' + sectionHead(id, "R", "Reflexion", "Reflexion und Exit-Ticket", 5);
    if (sh.ichkann && sh.ichkann.length) {
      h += '<h3 class="sub" style="margin-top:0">Und jetzt? ' + pid(id + "-R-SE") + "</h3>" + selfAssess(id, sh, "post");
      if (b.pre && b.post && b.post.some(Boolean)) {
        h += '<div class="compare">' + sh.ichkann.map(function (t, i) {
          var a = b.pre[i] || 0, c = b.post[i] || 0, d = c - a;
          return '<div><div style="font-size:14px">' + fmt(t) + ' <b style="color:' + (d > 0 ? "var(--ok)" : "var(--ink-3)") + '">' + (d > 0 ? "+" + d : d === 0 ? "±0" : d) + '</b></div><div class="bar"><i class="pre" style="width:' + a * 25 + '%"></i><i class="post" style="width:' + c * 25 + '%"></i></div></div>';
        }).join("") + '<div class="tier-note">Grau: Einschätzung zu Beginn · Grün: jetzt</div></div>';
      }
    }
    h += '<h3 class="sub">Reflexionsfrage ' + pid(id + "-R-F") + "</h3>";
    h += renderTask(id, reflexionTask(sh));
    h += '<h3 class="sub">Exit-Ticket ' + pid(id + "-R-X") + "</h3>";
    h += '<div class="item"><div class="q">Das nehme ich heute mit (ein Satz):</div><textarea class="ans" data-k="X.mit" style="min-height:52px">' + esc(val(id, "X.mit")) + "</textarea></div>";
    h += '<div class="item"><div class="q">Das ist mir noch unklar:</div><textarea class="ans" data-k="X.unklar" style="min-height:52px">' + esc(val(id, "X.unklar")) + "</textarea></div>";
    h += '<div class="actions"><button class="btn primary" data-act="exit">📨 Exit-Ticket abgeben</button>' + (b.x ? '<span class="tier-note">✓ abgegeben' + (window.SCORM && SCORM.active() ? " (in Moodle gespeichert)" : " (auf diesem Gerät gespeichert)") + "</span>" : "") + "</div>";
    return h + "</section>";
  }

  /* ---------- Inhaltsverzeichnis ---------- */
  function progressOf(id) {
    var sh = D[id], b = SB(id), plan = taskPlan(sh), steps = [];
    steps.push(!!(b.pre && b.pre.some(Boolean)));
    plan.pflicht.forEach(function (t) { steps.push(b.c[t.id] === 1); });
    steps.push(!!b.q);
    steps.push(!!b.x || !!(b.post && b.post.some(Boolean)));
    var done = steps.filter(Boolean).length;
    return { done: done, total: steps.length };
  }
  function tocHtml(id) {
    var sh = D[id], b = SB(id), plan = taskPlan(sh), pr = progressOf(id);
    var h = "<h4>Diese Doppelstunde</h4>";
    h += '<div class="toc-progress"><i style="width:' + Math.round(pr.done / pr.total * 100) + '%"></i></div><div class="toc-progress-label">' + pr.done + " von " + pr.total + " Schritten erledigt</div>";
    PHASES.forEach(function (p) {
      h += '<a href="#' + id + "-" + p.key + '" data-act="jump" data-to="' + id + "-" + p.key + '" data-spy="' + id + "-" + p.key + '"><span class="t">' + p.label + "</span></a>";
      if (p.key === "I") (sh.info || []).forEach(function (s, i) { h += '<a class="sub" href="#' + id + "-I" + (i + 1) + '" data-act="jump" data-to="' + id + "-I" + (i + 1) + '"><span class="t">' + (i + 1) + ". " + esc(String(pick(s.title)).replace(/[*`]/g, "")) + "</span></a>"; });
      if (p.key === "A") plan.pflicht.forEach(function (t) {
        h += '<a class="sub" href="#' + id + "-" + t.id + '" data-act="jump" data-to="' + id + "-" + t.id + '"><span class="t">' + esc(t.nr) + " " + esc(String(pick(t.title)).replace(/[*`]/g, "")) + "</span>" + (b.c[t.id] === 1 ? '<span class="done">✓</span>' : '<span class="m">' + (t.min || "") + "′</span>") + "</a>";
      });
    });
    return h;
  }
  function refreshToc(id) { var t = document.getElementById("toc"); if (t) t.innerHTML = tocHtml(id); spy(); }
  var spyObs = null;
  function spy() {
    if (spyObs) spyObs.disconnect();
    if (!("IntersectionObserver" in window)) return;
    spyObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        document.querySelectorAll("[data-spy]").forEach(function (a) { a.classList.toggle("on", a.dataset.spy === e.target.id); });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll("section.block[id]").forEach(function (s) { spyObs.observe(s); });
  }

  function pager(id) {
    if (CFG.mode === "scorm" && CFG.sheet) return "";
    var all = allSheets(), i = all.indexOf(id), p = all[i - 1], n = all[i + 1];
    return '<div class="pager no-print">' + (p ? '<a href="#' + p + '"><small>← vorherige Lerneinheit</small>' + esc(p.split("-")[1] + " " + sheetMeta(p).titel) + "</a>" : "<span></span>") +
      (n ? '<a class="next" href="#' + n + '"><small>nächste Lerneinheit →</small>' + esc(n.split("-")[1] + " " + sheetMeta(n).titel) + "</a>" : "<span></span>") + "</div>";
  }

  /* ---------- Lehrkraft-Bereich ---------- */
  function teacherPanel(id, sh, lk) {
    var meta = sheetMeta(id);
    var h = '<section class="block teacher" id="' + id + '-L">' + sectionHead(id, "L", "Nur Lehrkraft", "Planung, Ablauf und QA-Check", 0);
    var wks = P ? weeksOf(id) : [], st = P ? stepOf(id) : null, ls = st && P.lernsituationen[st.ro.r.id], sc = P && P.schritte[id];
    h += "<dl><dt>Planung</dt><dd>" + (wks.length ? "Schulwoche " + wks.join(" und ") + " · " + esc(wks.map(function (x) { return weekLabel(x, true); }).join(", ")) : "nicht eingeplant (Vertiefung oder Reserve)") + (meta.ds ? ' <span class="tier-note">· ursprünglicher Verlaufsplan: DS ' + esc(meta.ds) + (meta.kw ? ", " + esc(meta.kw) : "") + "</span>" : "") + ' <button class="btn small" data-act="plan">🧭 Reihenplan</button></dd>';
    if (ls) h += "<dt>Gesamthandlung (Lernsituation)</dt><dd><b>" + esc(ls.titel) + "</b> → " + esc(ls.produkt) + (st.k ? "<br>Schritt " + st.k + " von " + st.n + (sc ? ": „" + esc(sc.a) + "“ → " + esc(sc.b) : "") : "") + (sc && sc.vh ? "<br>" + vhChips(sc.vh) : "") + "</dd>";
    if (sh.bezug) h += "<dt>Bezug</dt><dd>" + esc(sh.bezug) + "</dd>";
    if (sc) h += "<dt>Kompetenzen</dt><dd>" + kompHtml(sc.k) + "</dd>";
    if (lk.ziel) h += "<dt>Ziel</dt><dd>" + fmt(lk.ziel) + "</dd>";
    if ((lk.ablauf || []).length) h += "<dt>Ablauf</dt><dd><ol style=\"margin:0;padding-left:18px\">" + lk.ablauf.map(function (a) { return "<li><b>" + esc(a.l) + "</b> (" + a.m + " Min., " + esc(a.so) + ")" + (a.x ? ": " + fmt(a.x) : "") + "</li>"; }).join("") + "</ol></dd>";
    if (lk.kopien) h += "<dt>Kopien</dt><dd>" + fmt(lk.kopien) + "</dd>";
    if (lk.vorbereitung) h += "<dt>Vorbereitung</dt><dd>" + fmt(lk.vorbereitung) + "</dd>";
    if (lk.stolpersteine) h += "<dt>Stolpersteine</dt><dd>" + fmt(lk.stolpersteine) + "</dd>";
    if (lk.hinweise && lk.hinweise.length) h += "<dt>Hinweise</dt><dd>" + lk.hinweise.map(function (x) { return typeof x === "string" ? "<p style=\"margin:0 0 6px\">" + fmt(x) + "</p>" : renderBlock(id, x); }).join("") + "</dd>";
    h += "</dl>";
    var so = { EA: 0, PA: 0, PL: 0 };
    (lk.ablauf || []).forEach(function (a) { var parts = a.so.split("/"); parts.forEach(function (p) { p = p.trim(); var key = /Einzel/.test(p) ? "EA" : /Partner|Gruppe/.test(p) ? "PA" : "PL"; so[key] += a.m / parts.length; }); });
    var tot = so.EA + so.PA + so.PL;
    if (tot) h += '<h3 class="sub">Sozialformen (Zeitanteil, geschätzt)</h3><p style="margin:0">Einzelarbeit ' + Math.round(so.EA / tot * 100) + " % · Partnerarbeit " + Math.round(so.PA / tot * 100) + " % · Plenum " + Math.round(so.PL / tot * 100) + " %</p>";
    h += '<h3 class="sub">QA-Check: Unterrichtsbeobachtungsbogen NRW</h3><p style="margin-top:0;font-size:14.5px;color:var(--ink-2)">So greift die Lerneinheit die Kriterien auf. Die IDs führen direkt zur Stelle.</p>';
    h += '<div class="tbl"><table class="qa-table"><thead><tr><th>Nr.</th><th>Kriterium</th><th>Umsetzung im Material</th><th>Wo</th></tr></thead><tbody>';
    (lk.qa || []).forEach(function (q) {
      h += "<tr><td>" + esc(q.k) + "</td><td>" + esc(C.qa[q.k] || "") + "</td><td>" + fmt(q.x) + "</td><td>" + (q.wo || []).map(function (w) { return '<a href="#' + id + "-" + w + '" data-act="jump" data-to="' + id + "-" + w + '">' + esc(w) + "</a>"; }).join(" ") + "</td></tr>";
    });
    h += "</tbody></table></div>";
    h += '<h3 class="sub">Anforderungsbereiche der Aufgaben</h3><p style="margin:0">' + ["I", "II", "III"].map(function (a) {
      return "<b>AFB " + a + "</b> (" + C.afb[a] + "): " + (sh.aufgaben || []).filter(function (t) { return t.afb === a; }).map(function (t) { return t.nr; }).join(", "); }).join(" · ") + "</p>";
    h += '<div class="actions"><a class="btn primary" href="#test?b=' + id + '">📝 Überprüfung erstellen</a><button class="btn" data-act="print">🖨️ Drucken</button><button class="btn" data-act="qr">▦ QR für den LFD</button><a class="btn" href="#bilder">🖼️ Bildaufträge</a></div>';
    return h + "</section>";
  }

  /* ---------- nach dem Rendern ---------- */
  function afterRender(id) {
    // Bilder laden, falls vorhanden (img/BILD-ID.webp|png|jpg)
    document.querySelectorAll(".imgslot").forEach(function (slot) {
      var bid = slot.dataset.img, exts = ["webp", "png", "jpg", "jpeg"], i = 0;
      // Das Build-Skript legt eine Liste der vorhandenen Bilder an (img/bilder.js). Dann wird nur gesucht, was es gibt.
      if (window.IMAGES) { var f = window.IMAGES[bid]; exts = f ? [f.split(".").pop()] : []; }
      (function tryNext() {
        if (i >= exts.length) { if (!slot.innerHTML.trim()) { slot.style.display = "none"; var sit = slot.closest(".situation"); if (sit) sit.classList.add("noimg"); } return; }
        var img = new Image(), src = "img/" + bid + "." + exts[i++];
        img.onload = function () {
          slot.innerHTML = '<img class="sitimg" src="' + src + '" alt="' + esc(slot.dataset.alt) + '" width="1600" height="900" decoding="async">' + (slot.dataset.cap ? "<figcaption>" + esc(slot.dataset.cap) + " " + pid(bid) + "</figcaption>" : "");
          slot.style.display = "";
        };
        img.onerror = tryNext; img.src = src;
      })();
    });
    if (id) spy();
    if (id && D[id]) v12After(id);
  }
  function renderSheetKeep(id, focusId) {
    var y = window.scrollY;
    renderSheet(id, null);
    window.scrollTo(0, y);
    if (focusId) { var el = document.getElementById(focusId); if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView(); }
  }

  /* ==========================================================
     Ereignisse
     ========================================================== */
  function currentSheet() { var m = location.hash.match(/(1[23]\.[12]-[A-Z]\d*b?)/); return CFG.sheet || (m && D[m[1]] ? m[1] : null); }
  function findTask(id, tid) {
    var sh = D[id]; if (!sh) return null;
    if (tid === "E") return einstiegTask(sh);
    if (tid === "R") return reflexionTask(sh);
    return (sh.aufgaben || []).filter(function (t) { return t.id === tid; })[0];
  }

  function onInput(e) {
    var el = e.target, id = currentSheet(); if (!id || !el.dataset || !el.dataset.k) return;
    var b = SB(id), k = el.dataset.k;
    if (el.classList.contains("gap")) { var arr = b.a[k] || []; arr[+el.dataset.i] = el.value; b.a[k] = arr; }
    else if (el.dataset.r != null) { var o = b.a[k] || {}; o[el.dataset.r + "_" + el.dataset.c] = el.value; b.a[k] = o; }
    else if (el.tagName === "SELECT") { var mm = b.a[k] || {}; mm[el.dataset.i] = el.value; b.a[k] = mm; }
    else if (el.type === "radio") b.a[k] = +el.dataset.i;
    else if (el.type === "checkbox") {
      var cur = b.a[k] || []; var i = +el.dataset.i;
      if (el.checked && cur.indexOf(i) < 0) cur.push(i); if (!el.checked) cur = cur.filter(function (x) { return x !== i; });
      b.a[k] = cur; if (el.closest(".chk")) { el.closest("label").classList.toggle("ticked", el.checked); checkChecklist(id, k); }
    }
    else b.a[k] = el.value;
    el.classList.remove("ok", "bad");
    save();
  }
  app.addEventListener("input", onInput);
  app.addEventListener("change", function (e) { if (e.target.type === "radio" || e.target.type === "checkbox" || e.target.tagName === "SELECT") onInput(e); });
  function checkChecklist(id, k) {
    var tid = k.split(".")[0], t = findTask(id, tid); if (!t) return;
    var it = (t.items || []).filter(function (x) { return x.id === k.split(".")[1]; })[0];
    if (it && (SB(id).a[k] || []).length === it.list.length && t.items.every(function (x) { return x.type === "check"; })) { SB(id).c[tid] = 1; save(); refreshToc(id); var te = document.getElementById(taskDomId(id, tid)); if (te) te.classList.add("done"); }
  }
  app.addEventListener("keydown", function (e) {
    if (e.key === "Tab" && e.target.classList.contains("code-in")) {
      e.preventDefault(); var ta = e.target, s = ta.selectionStart; ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 4;
      ta.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if ((e.key === "Enter" || e.key === " ") && (e.target.dataset.act === "bug" || e.target.dataset.act === "planrow" || (e.target.classList.contains("ls-banner")))) { e.preventDefault(); e.target.click(); }
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && e.target.classList.contains("sql-in") && e.target.dataset.k) { e.preventDefault(); var it14 = e.target.closest(".item"), rb = it14.querySelector(".sql14-btn") || it14.querySelector('[data-act="sqlrun"]'); if (rb) rb.click(); }
  });

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) { if (!e.target.closest(".term")) hidePop(); return; }
    var act = el.dataset.act, id = currentSheet();
    switch (act) {
      case "pid": copy(el.dataset.id, "ID " + el.dataset.id + " kopiert"); break;
      case "pref":
        S.p[el.dataset.k] = +el.dataset.v; if (S.p.s === 3) S.p.s = 2; save();
        if (id) renderSheetKeep(id); break;
      case "status": SB(id).st = el.dataset.s; save(); renderSheetKeep(id); break;
      case "jump":
        e.preventDefault(); var tgt = document.getElementById(el.dataset.to); if (tgt) tgt.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", "#" + el.dataset.to); var toc = document.getElementById("toc"); if (toc) toc.classList.remove("open"); break;
      case "toc": document.getElementById("toc").classList.toggle("open"); break;
      case "check":
        var t = findTask(id, el.dataset.t), te = el.closest(".task");
        checkTask(id, t, te); break;
      case "hint":
        var t2 = findTask(id, el.dataset.t), b = SB(id);
        b.h[t2.id] = hintLvl(id, t2) + 1; if (!t2.plain && t2.solution && b.h[t2.id] > tipList(t2).length) ptSolution(id, t2);
        save(); rerenderTask(id, t2); refreshToc(id); break;
      case "hintback":
        var tb = findTask(id, el.dataset.t); SB(id).h[tb.id] = +el.dataset.i; save(); rerenderTask(id, tb); break;
      case "taskreset":
        var tr = findTask(id, el.dataset.t);
        if (!window.confirm("Aufgabe " + (tr.nr || "") + " neu beginnen? Ihre Eingaben, das Prüfergebnis und die aufgedeckten Hilfen dieser Aufgabe werden gelöscht.")) break;
        var br = SB(id), pre = tr.id + ".";
        Object.keys(br.a).forEach(function (k) { if (k.indexOf(pre) === 0) delete br.a[k]; });
        delete br.c[tr.id]; delete br.h[tr.id]; delete br.sr[tr.id];
        ["cf", "cs"].forEach(function (f) { if (br[f]) Object.keys(br[f]).forEach(function (k) { if (k.indexOf(pre) === 0) delete br[f][k]; }); }); // Stufen der Code-Prüfung (seit 20.12.2026)
        save(); rerenderTask(id, tr); refreshToc(id); break;
      case "selfrate":
        var b2 = SB(id); b2.sr[el.dataset.t] = el.dataset.v; if (el.dataset.v !== "noch falsch") b2.c[el.dataset.t] = 1; save(); rerenderTask(id, findTask(id, el.dataset.t)); refreshToc(id); break;
      case "selfdone":
        var t3 = findTask(id, el.dataset.t), te3 = el.closest(".task");
        if (!codeCheck(id, t3, te3)) { SB(id).c[t3.id] = 1; te3.classList.add("done"); ptFrei(id, t3); }
        else { if (/Sieht gut aus/.test(te3.querySelector(".console").textContent)) { SB(id).c[t3.id] = 1; te3.classList.add("done"); } cr14(id, t3, te3); }
        save(); refreshToc(id); break;
      case "bug":
        var bb = SB(id), k = el.dataset.k, l = +el.dataset.l, sel = bb.a[k] || [];
        sel = sel.indexOf(l) >= 0 ? sel.filter(function (x) { return x !== l; }) : sel.concat([l]);
        bb.a[k] = sel; el.classList.toggle("sel"); el.classList.remove("ok", "bad"); save(); break;
      case "mv":
        var list = el.closest(".parsons"), lis = Array.prototype.slice.call(list.children), pos = +el.dataset.pos, d = +el.dataset.d, np = pos + d;
        if (np < 0 || np >= lis.length) break;
        var order = lis.map(function (li) { return +li.dataset.li; }); var tmp = order[pos]; order[pos] = order[np]; order[np] = tmp;
        SB(id).a[el.dataset.k] = order; save();
        var tk = findTask(id, el.dataset.k.split(".")[0]); rerenderTask(id, tk); break;
      case "sae":
        var b4 = SB(id), w = el.dataset.w; b4[w] = b4[w] || []; b4[w][+el.dataset.i] = +el.dataset.v; save();
        el.parentNode.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === el); });
        if (w === "post") renderSheetKeep(id); else { refreshToc(id); var ef = document.querySelector(".empf"); if (ef) { var tmpE = document.createElement("div"); tmpE.innerHTML = empfehlung(id, D[id]); ef.replaceWith(tmpE.firstChild); } } break;
      case "quiz": evalQuiz(id); ptQuiz(id); renderSheetKeep(id, id + "-K"); break;
      case "quizreset":
        var b5 = SB(id); delete b5.q; (D[id].quiz || []).forEach(function (q, i) { delete b5.a["K" + (i + 1) + ".q"]; }); save(); renderSheetKeep(id, id + "-K"); break;
      case "exit":
        var b6 = SB(id); b6.x = 1; save();
        if (window.SCORM && SCORM.active()) {
          saveNow();
          SCORM.exitTicket([["Problem_Antwort", b6.a["K.antwort"]], ["Mitnehmen", b6.a["X.mit"]], ["Unklar", b6.a["X.unklar"]], ["Reflexion", b6.a["R.f"]], ["Blitzcheck", b6.q ? b6.q.s + " von " + b6.q.m + " richtig" : "nicht bearbeitet"], ["Punkte", ptExitField(id)]]);
          toast("Exit-Ticket in Moodle abgegeben. Danke!");
        } else toast("Exit-Ticket gespeichert. Danke!");
        renderSheetKeep(id, id + "-R"); break;
      case "copycode": copy(el.parentNode.querySelector("pre").innerText, "Code kopiert"); break;
      case "copyprompt": var pr = findPrompt(el.dataset.id); copy(pr ? promptText(pr) : "", "Prompt kopiert"); break;
      case "zoom": openLightbox(el); break;
      case "qr": openQr(id); break;
      case "print": openPrint(id); break;
      case "closemodal": closeOverlays(); break;
      default: if (ACT[act]) ACT[act](el, e);
    }
  });
  function rerenderTask(id, t) {
    var old = document.getElementById(taskDomId(id, t.id)); if (!old) return renderSheetKeep(id);
    var optional = old.classList.contains("optional"), wrap = document.createElement("div");
    wrap.innerHTML = renderTask(id, t, optional); old.replaceWith(wrap.firstChild);
  }

  /* Glossar-Erklärung */
  var pop = null;
  function showPop(el) {
    hidePop(); var term = el.dataset.term, txt = C.glossar[term]; if (!txt) return;
    pop = document.createElement("div"); pop.className = "term-pop"; pop.innerHTML = "<b>" + esc(term) + ":</b> " + esc(txt);
    document.body.appendChild(pop); popAt = Date.now();
    var r = el.getBoundingClientRect(), pw = Math.min(300, window.innerWidth - 20);
    pop.style.left = Math.max(10, Math.min(window.scrollX + r.left, window.scrollX + window.innerWidth - pw - 10)) + "px";
    pop.style.top = (window.scrollY + r.bottom + 6) + "px";
  }
  var popAt = 0;
  function hidePop() { if (pop) { pop.remove(); pop = null; } }
  document.addEventListener("mouseover", function (e) { var t = e.target.closest(".term"); if (t) showPop(t); });
  document.addEventListener("mouseout", function (e) { if (e.target.closest(".term")) hidePop(); });
  document.addEventListener("focusin", function (e) { var t = e.target.closest && e.target.closest(".term"); if (t) showPop(t); });
  document.addEventListener("click", function (e) { var t = e.target.closest(".term"); if (t) showPop(t); });
  window.addEventListener("scroll", function () { if (Date.now() - popAt > 400) hidePop(); }, { passive: true });

  /* Lightbox */
  function openLightbox(btn) {
    var inner = btn.querySelector("svg, img"); if (!inner) return;
    var lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Abbildung vergrößert");
    var isSvg = inner.tagName.toLowerCase() === "svg", name = btn.dataset.name || "abbildung";
    lb.innerHTML = '<div class="lb-bar"><button data-save="png" title="Als Bild (PNG, weißer Hintergrund) speichern">⬇ PNG</button>' + (isSvg ? '<button data-save="svg" title="Als Vektorgrafik speichern, beliebig skalierbar">⬇ SVG</button>' : "") + '<span class="lb-sp"></span><button data-z="-1">−</button><button data-z="0">100 %</button><button data-z="1">+</button><button data-act="closemodal">✕ Schließen</button></div><div class="lb-stage"><div class="lb-inner">' + inner.outerHTML + '</div></div><div class="lb-cap">' + esc(btn.dataset.cap || "") + "</div>";
    document.body.appendChild(lb);
    lb.querySelectorAll("[data-save]").forEach(function (b) { b.addEventListener("click", function () { saveFigure(inner, name, b.dataset.save); }); });
    var z = 1, box = lb.querySelector(".lb-inner");
    lb.addEventListener("click", function (e) {
      var b = e.target.closest("[data-z]"); if (b) { var d = +b.dataset.z; z = d === 0 ? 1 : Math.max(0.5, Math.min(4, z + d * 0.4)); box.style.transform = "scale(" + z + ")"; }
      if (e.target === lb || e.target.classList.contains("lb-stage")) closeOverlays();
    });
    lb.addEventListener("wheel", function (e) { if (!e.ctrlKey) return; e.preventDefault(); z = Math.max(0.5, Math.min(4, z - e.deltaY * 0.002)); box.style.transform = "scale(" + z + ")"; }, { passive: false });
  }
  function closeOverlays() { document.querySelectorAll(".lightbox, .modal-back, .plan-back").forEach(function (x) { x.remove(); }); document.body.classList.remove("noscroll"); }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeOverlays(); hidePop(); } });

  function modal(html) {
    closeOverlays();
    var m = document.createElement("div"); m.className = "modal-back"; m.innerHTML = '<div class="modal" role="dialog">' + html + "</div>";
    m.addEventListener("click", function (e) { if (e.target === m) closeOverlays(); });
    document.body.appendChild(m); return m;
  }

  /* QR-Code für den LFD */
  function openQr(id) {
    var target = id || "karte";
    function draw(presets) {
      var url = linkTo(target, presets);
      if (!url) return '<p>Für QR-Codes braucht die Plattform ihre Internetadresse. Tragen Sie sie unter <a href="#einstellungen">Einstellungen</a> ein (zum Beispiel die GitHub-Adresse).</p>';
      return '<div class="qr-big">' + QR.svg(url, { size: 420 }) + '<div class="url">' + esc(url) + "</div></div>";
    }
    var m = modal("<h3>QR-Code zu " + esc(target) + "</h3><div id=\"qrslot\">" + draw(false) + '</div><label><input type="checkbox" id="qrpre"> aktuelle Regler mitgeben (Niveau ' + NIV[S.p.n] + ", Sprache " + SPR[S.p.s] + ", Umfang " + UMF[S.p.u] + ')</label><div class="actions"><button class="btn" data-act="closemodal">Schließen</button></div>');
    m.querySelector("#qrpre").addEventListener("change", function (e) { m.querySelector("#qrslot").innerHTML = draw(e.target.checked); });
  }

  /* Drucken */
  function openPrint(id) {
    if (!id) { window.print(); return; }
    var m = modal('<h3>Drucken oder als PDF speichern</h3><div class="row"><b>Fassung</b><label><input type="radio" name="pf" value="s" checked> Lerneinheit für Lernende</label>' + (CFG.loesungen || teacher() ? '<label><input type="radio" name="pf" value="l"> mit allen Lösungen' + (teacher() ? "" : " (Selbstkontrolle)") + "</label>" : "") + '</div>' +
      '<div class="row"><b>Inhalt</b><label><input type="checkbox" id="pqr" checked> QR-Codes zu den Online-Hilfen</label><label><input type="checkbox" id="pall"> alle Niveaus (Basis, Standard und Experte)</label></div>' +
      '<p class="tier-note">Gedruckt wird mit Sprache „' + SPR[S.p.s] + "“ und Umfang „" + UMF[S.p.u] + "“.</p>" +
      '<div class="actions"><button class="btn primary" id="pgo">🖨️ Drucken</button><button class="btn" data-act="closemodal">Abbrechen</button></div>');
    m.querySelector("#pgo").addEventListener("click", function () {
      var sol = m.querySelector('input[name="pf"]:checked').value === "l" && (CFG.loesungen || teacher()), qr = m.querySelector("#pqr").checked, all = m.querySelector("#pall").checked;
      closeOverlays();
      var keep = { n: S.p.n, h: JSON.stringify(SB(id).h) };
      if (all) S.p.n = 2;
      if (sol) (D[id].aufgaben || []).forEach(function (t) { SB(id).h[t.id] = (t.hints || []).length + 1; });
      renderSheet(id, null);
      document.body.classList.toggle("print-solutions", sol);
      if (all) document.querySelectorAll("details.more").forEach(function (d) { d.open = true; });
      if (qr) document.querySelectorAll(".task[id]").forEach(function (t) {
        var u = linkTo(t.id); var slot = t.querySelector(".print-qr"); if (u && slot) slot.innerHTML = QR.svg(u, { size: 70 });
      });
      document.querySelectorAll(".print-head").forEach(function (x) { x.style.display = ""; });
      setTimeout(function () {
        window.print();
        S.p.n = keep.n; SB(id).h = JSON.parse(keep.h); document.body.classList.remove("print-solutions"); renderSheetKeep(id);
      }, 60);
    });
  }

  /* ==========================================================
     Testgenerator: schriftliche Überprüfung per Klick
     ========================================================== */
  var ACT = {};
  ACT.anim = animAct;
  ACT.animq = animQAct;
  function poolFor(ids) { var out = []; ids.forEach(function (id) { ((LK[id] && LK[id].pool) || []).forEach(function (p) { out.push(Object.assign({ sheet: id }, p)); }); }); return out; }
  function buildTest(ids, minutes, seed) {
    var pool = poolFor(ids), r = rng(seed), target = minutes, chosen = [], sum = 0;
    ["I", "II", "III"].forEach(function (afb) {
      var goal = Math.round(target * C.afbAnteil[afb]), bucket = shuffle(pool.filter(function (p) { return p.afb === afb; }), r), part = 0;
      bucket.forEach(function (p) { if (part === 0 || part + p.p <= goal + 1) { if (part < goal) { chosen.push(p); part += p.p; } } });
      sum += part;
    });
    var rest = shuffle(pool.filter(function (p) { return chosen.indexOf(p) < 0; }), r);
    rest.forEach(function (p) { if (sum + p.p <= target + 2 && sum < target * 0.9) { chosen.push(p); sum += p.p; } });
    var order = allSheets();
    chosen.sort(function (a, b) { return (order.indexOf(a.sheet) - order.indexOf(b.sheet)) || (["I", "II", "III"].indexOf(a.afb) - ["I", "II", "III"].indexOf(b.afb)); });
    return chosen;
  }
  function gradeTable(total) {
    return C.notenschluessel.map(function (g, i) {
      var min = Math.ceil(total * g[1] / 100 - 1e-9), max = i === 0 ? total : Math.ceil(total * C.notenschluessel[i - 1][1] / 100 - 1e-9) - 1;
      if (g[0] === 0) min = 0;
      return { np: g[0], note: g[2], min: min, max: Math.max(min, max), pct: g[1] };
    });
  }
  function noteFor(points, total) { var t = gradeTable(total); for (var i = 0; i < t.length; i++) if (points >= t[i].min) return t[i]; return t[t.length - 1]; }
  function variantOf(item, v) { return v === "B" && item.B ? Object.assign({}, item, item.B) : item; }

  function renderTestGen(q) {
    document.title = "Überprüfung erstellen";
    var pre = (q.get("b") || "").split(",").filter(Boolean);
    var built = allSheets().filter(function (id) { return isBuilt(id) && LK[id] && LK[id].pool; });
    if (!pre.length) pre = (S.gen && S.gen.ids && S.gen.ids.length) ? S.gen.ids : built.slice(0, 1);
    if (q.get("b") && (!S.gen || JSON.stringify(S.gen.ids) !== JSON.stringify(pre))) S.genOut = false;
    var st = S.gen || { min: 45, v: "A", seed: 1, titel: "Schriftliche Lernerfolgsüberprüfung" };
    var h = topbar([["Start", "#karte"], ["Überprüfung erstellen", "#test"]]) + "<main>";
    h += '<div class="page-head"><h1>Überprüfung erstellen</h1>' + pid("TEST") + "</div>";
    h += '<p class="lead no-print">Wählen Sie die Lerneinheiten und die Dauer. Die Aufgaben werden nach den Anforderungsbereichen I bis III gemischt (etwa 30 / 45 / 25 %), mit Punkten, Erwartungshorizont und Notenschlüssel wie im Abitur.</p>';
    if (!built.length) { app.innerHTML = h + "<p>Noch keine Aufgabenpools vorhanden.</p></main>"; return; }
    h += '<section class="block no-print"><div class="gen-grid"><fieldset><legend>Lerneinheiten</legend>' + built.map(function (id) {
      return '<label><input type="checkbox" class="gsheet" value="' + id + '"' + (pre.indexOf(id) >= 0 ? " checked" : "") + "> " + esc(id.split("-")[1] + " " + sheetMeta(id).titel) + "</label>"; }).join("") + "</fieldset>";
    h += '<fieldset><legend>Dauer</legend>' + [15, 20, 30, 45, 90].map(function (m) { return '<label><input type="radio" name="gmin" value="' + m + '"' + (st.min === m ? " checked" : "") + "> " + m + " Minuten (ca. " + m + " Punkte)</label>"; }).join("") + "</fieldset>";
    h += '<fieldset><legend>Variante</legend>' + ["A", "B"].map(function (v) { return '<label><input type="radio" name="gvar" value="' + v + '"' + (st.v === v ? " checked" : "") + "> Gruppe " + v + "</label>"; }).join("") +
      '<p class="tier-note" style="margin:6px 0 0">Gruppe B hat andere Zahlen und eine andere Reihenfolge der Antworten.</p></fieldset>';
    h += '<fieldset><legend>Überschrift</legend><input class="ans" id="gtitel" value="' + esc(st.titel) + '"></fieldset></div>';
    h += '<div class="actions"><button class="btn primary" data-act="gen">📝 Überprüfung erstellen</button><button class="btn" data-act="genseed">🎲 andere Aufgabenauswahl</button></div></section>';
    h += '<div id="testout"></div></main>';
    app.innerHTML = h;
    if (S.genOut) showTest();
  }
  ACT.gen = function () { readGen(); S.genOut = true; save(); showTest(); };
  ACT.genseed = function () { readGen(); S.gen.seed = (S.gen.seed || 1) + 1; S.genOut = true; save(); showTest(); };
  function readGen() {
    var ids = Array.prototype.map.call(document.querySelectorAll(".gsheet:checked"), function (x) { return x.value; });
    var mi = document.querySelector('input[name="gmin"]:checked'), va = document.querySelector('input[name="gvar"]:checked');
    S.gen = Object.assign(S.gen || { seed: 1 }, { ids: ids, min: mi ? +mi.value : 45, v: va ? va.value : "A", titel: document.getElementById("gtitel").value });
  }
  function showTest() {
    var g = S.gen, out = document.getElementById("testout"); if (!out || !g || !g.ids || !g.ids.length) { if (out) out.innerHTML = '<p>Bitte mindestens eine Lerneinheit wählen.</p>'; return; }
    var items = buildTest(g.ids, g.min, g.seed * 7919 + g.ids.join().length).map(function (it) { return variantOf(it, g.v); });
    var total = items.reduce(function (s, x) { return s + x.p; }, 0);
    var afbSum = { I: 0, II: 0, III: 0 }; items.forEach(function (x) { afbSum[x.afb] += x.p; });
    var view = S.genView || "blatt", lkOk = teacher() || CFG.mode === "github";
    var h = '<div class="actions no-print" style="margin-top:4px"><span class="seg" role="group">' +
      [["blatt", "Aufgabenblatt"], ["eh", "Erwartungshorizont"], ["online", "Online bearbeiten"]].filter(function (v) { return v[0] !== "eh" || lkOk; }).map(function (v) {
        return '<button data-act="genview" data-v="' + v[0] + '" aria-pressed="' + (view === v[0]) + '">' + v[1] + "</button>"; }).join("") + '</span><button class="btn" data-act="print">🖨️ Drucken</button></div>';
    h += '<div class="afb-summary no-print"><span>' + items.length + " Aufgaben · " + total + " Punkte · " + g.min + " Minuten</span>" + ["I", "II", "III"].map(function (a) {
      return "<span>AFB " + a + ": " + afbSum[a] + " P. (" + Math.round(afbSum[a] / Math.max(1, total) * 100) + " %)</span>"; }).join("") + "</div>";
    var seed = g.seed * 7919 + g.ids.join().length;
    h += '<div class="test-paper">';
    h += "<h2>" + esc(g.titel) + "</h2><div>" + esc(C.titel) + " · " + esc(g.ids.map(function (i) { return i; }).join(", ")) + " · Gruppe " + esc(g.v) + " · Bearbeitungszeit " + g.min + " Minuten</div>";
    h += '<div class="test-head"><div><span>Name</span></div><div><span>Datum</span></div><div><span>Punkte</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ ' + total + '</div><div><span>Notenpunkte</span></div></div>';
    if (view !== "eh") h += '<p style="font-size:14px">Hilfsmittel: keine. Schreiben Sie Ihre Lösungen in die Kästen. Bei Rechen- und Codeaufgaben zählt auch der Weg.</p>';
    items.forEach(function (it, i) {
      var r = rng(seed + i * 31);
      h += '<div class="tq" id="TEST-' + it.id + '"><div class="tq-head"><b>Aufgabe ' + (i + 1) + "</b>" + (view === "eh" ? '<span class="badge afb">AFB ' + it.afb + '</span><span class="tier-note">' + esc(it.sheet) + "</span>" : "") + '<span class="pts">' + it.p + " P.</span></div>";
      h += "<div>" + fmt(it.q) + "</div>" + (it.code ? codeBlock(it.code, null, null, !!it.lines) : "");
      if (it.type === "mc") {
        var opts = it.opts.map(function (o, oi) { return { o: o, i: oi }; }); if (g.v === "B") opts = shuffle(opts, r);
        h += '<div class="mc">' + opts.map(function (o) {
          return view === "online" ? '<label><input type="' + (it.a.length > 1 ? "checkbox" : "radio") + '" name="T' + it.id + '" data-tq="' + it.id + '" value="' + o.i + '"> <span>' + fmt(o.o) + "</span></label>"
            : '<div style="margin:4px 0">☐ ' + fmt(o.o) + (view === "eh" && it.a.indexOf(o.i) >= 0 ? ' <b style="color:var(--ok)">✓</b>' : "") + "</div>"; }).join("") + "</div>";
      } else if (view === "online") {
        if (it.type === "field") h += '<input class="ans" data-tq="' + it.id + '" placeholder="Antwort" autocomplete="off">';
        else h += '<textarea class="ans' + (it.type === "code" ? " code-in" : "") + '" data-tq="' + it.id + '" style="min-height:' + (it.type === "code" ? 180 : 90) + 'px"></textarea>';
      } else if (view === "blatt") {
        h += '<div class="space" style="height:' + (it.space || Math.max(2, it.p) * 22) + 'px"></div>';
      }
      if (view === "eh") {
        h += '<div class="hint sol" style="display:block"><span class="ht">Lösung</span>' + fmt(it.loesung) + (it.lcode ? codeBlock(it.lcode) : "") + "</div>";
        h += '<ol class="eh-list">' + it.eh.map(function (e) { return '<li><span class="p">' + e.p + " P.</span> " + fmt(e.x) + "</li>"; }).join("") + "</ol>";
      }
      h += "</div>";
    });
    if (view === "online") h += '<div class="actions no-print"><button class="btn primary" data-act="gencheck">✓ Abgeben und auswerten</button></div><div id="genres"></div>';
    if (view === "eh") h += '<p style="font-size:14px"><b>Hinweis:</b> Gleichwertige alternative Lösungen werden mit voller Punktzahl bewertet. Teilleistungen werden nach dem Erwartungshorizont berücksichtigt.</p>';
    h += '<h3 style="margin-top:22px">Notenschlüssel (' + total + ' Punkte)</h3><div class="tbl"><table class="notentabelle"><tr><th>Notenpunkte</th>' + gradeTable(total).map(function (x) { return "<td><b>" + x.np + "</b></td>"; }).join("") +
      "</tr><tr><th>Note</th>" + gradeTable(total).map(function (x) { return "<td>" + x.note + "</td>"; }).join("") + "</tr><tr><th>Punkte</th>" + gradeTable(total).map(function (x) { return "<td>" + (x.min === x.max ? x.min : x.min + "–" + x.max) + "</td>"; }).join("") +
      "</tr><tr><th>ab %</th>" + gradeTable(total).map(function (x) { return "<td>" + x.pct + "</td>"; }).join("") + "</tr></table></div>";
    if (view === "eh") {
      h += '<h3>Bewertungsbogen</h3><div class="tbl"><table><tr><th>Aufgabe</th>' + items.map(function (x, i) { return "<td>" + (i + 1) + "</td>"; }).join("") + "<th>Summe</th></tr><tr><th>möglich</th>" +
        items.map(function (x) { return "<td>" + x.p + "</td>"; }).join("") + "<td><b>" + total + "</b></td></tr><tr><th>erreicht</th>" + items.map(function () { return "<td>&nbsp;</td>"; }).join("") + "<td></td></tr></table></div>";
    }
    h += "</div>";
    out.innerHTML = h;
    out._items = items; out._total = total;
  }
  ACT.genview = function (el) { S.genView = el.dataset.v; save(); showTest(); document.querySelectorAll('[data-act="genview"]').forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === S.genView); }); };
  ACT.gencheck = function () {
    var out = document.getElementById("testout"), items = out._items, auto = 0, autoMax = 0, manual = 0, lines = [];
    items.forEach(function (it, i) {
      if (it.type === "mc") {
        var chosen = Array.prototype.map.call(out.querySelectorAll('[data-tq="' + it.id + '"]:checked'), function (x) { return +x.value; }).sort();
        var ok = JSON.stringify(chosen) === JSON.stringify(it.a.slice().sort()); autoMax += it.p; if (ok) auto += it.p;
        lines.push((ok ? '<span class="ok">✓</span>' : '<span class="bad">✗</span>') + " Aufgabe " + (i + 1) + ": " + (ok ? it.p : 0) + "/" + it.p + " P.");
      } else if (it.type === "field" && it.accept) {
        var v = out.querySelector('[data-tq="' + it.id + '"]').value, ok2 = it.accept.some(function (x) { return same(v, x); }); autoMax += it.p; if (ok2) auto += it.p;
        lines.push((ok2 ? '<span class="ok">✓</span>' : '<span class="bad">✗</span>') + " Aufgabe " + (i + 1) + ": " + (ok2 ? it.p : 0) + "/" + it.p + " P.");
      } else { manual += it.p; lines.push('<span class="dim">…</span> Aufgabe ' + (i + 1) + ": wird von der Lehrkraft bewertet (" + it.p + " P.)"); }
    });
    document.getElementById("genres").innerHTML = '<div class="console">' + lines.join("\n") + "\n\nAutomatisch bewertet: " + auto + " von " + autoMax + " Punkten." + (manual ? "\nOffen (Lehrkraft): " + manual + " Punkte." : "\nNotenpunkte: " + noteFor(auto, out._total).np) + "</div>";
  };

  /* ==========================================================
     Aufbereitung der übernommenen Lerneinheiten
     ========================================================== */
  var GLOSS_TERMS = Object.keys(C.glossar).sort(function (a, b) { return b.length - a.length; });
  var DB_TERMS = (function () { var k = Object.keys(C.glossar), i = k.indexOf("Redundanz"); return i < 0 ? [] : k.slice(i); })();
  function stripCode(t) { return String(pick(t) || "").replace(/`[^`]*`/g, " "); }
  function sheetText(sh) {
    var parts = [sh.situation, sh.ziel];
    function blocks(bs) {
      (bs || []).forEach(function (b) {
        if (b.t === "p" || b.t === "box") parts.push(b.x || "");
        if (b.items) b.items.forEach(function (x) { parts.push(typeof x === "string" ? x : (x && x.x) || ""); });
        if (b.blocks) blocks(b.blocks);
      });
    }
    (sh.info || []).forEach(function (s) { parts.push(s.title); blocks(s.blocks); });
    (sh.aufgaben || []).forEach(function (t) { parts.push(t.title, t.x); (t.items || []).forEach(function (it) { parts.push(it.q); if (it.blocks) blocks(it.blocks); }); });
    return parts.map(stripCode).join("\n");
  }
  var WCH = "A-Za-zÄÖÜäöüß0-9_";
  var termReCache = {};
  function termRe(term) {
    return termReCache[term] || (termReCache[term] = new RegExp("(^|[^" + WCH + "-])(" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?=$|[^" + WCH + "])"));
  }
  function findTerms(text) {
    var hits = [], taken = [];
    GLOSS_TERMS.forEach(function (term) {
      var m = termRe(term).exec(text); if (!m) return;
      var at = m.index + m[1].length;
      if (taken.some(function (r) { return at >= r[0] && at < r[1]; })) return;
      taken.push([at, at + term.length]); hits.push({ t: term, i: at });
    });
    hits.sort(function (a, b) { return a.i - b.i; });
    return hits.map(function (h) { return h.t; });
  }
  /* Fachbegriffe im Fließtext anklickbar machen (je Begriff einmal pro Lerneinheit) */
  var linked = {};
  function linkTerms(t) {
    if (typeof t !== "string" || !t) return t;
    return t.split(/(`[^`]*`)/).map(function (seg, i) {
      if (i % 2) return seg;
      GLOSS_TERMS.forEach(function (term) {
        if (linked[term] || (linked._h === "12.1" && DB_TERMS.indexOf(term) >= 0)) return;
        var re = termRe(term), m = re.exec(seg); if (!m) return;
        if (/\[\[[^\]]*$/.test(seg.slice(0, m.index + m[1].length))) return;
        linked[term] = 1;
        seg = seg.slice(0, m.index) + m[1] + "[[" + term + "]]" + seg.slice(m.index + m[0].length);
      });
      return seg;
    }).join("");
  }
  function duZuIch(s) {
    return s.replace(/\bwas Sie sicher können\b/g, "was ich sicher kann").replace(/\bwo Sie noch üben müssen\b/g, "wo ich noch üben muss")
      .replace(/\bund wissen\b/g, "und weiß").replace(/\bund haben\b/g, "und habe").replace(/\bund können\b/g, "und kann")
      .replace(/\bkönnen Sie\b/g, "kann ich").replace(/\bSie können\b/g, "ich kann").replace(/\bhaben Sie\b/g, "habe ich").replace(/\bSie\b/g, "ich")
      .replace(/\bIhren\b/g, "meinen").replace(/\bIhrem\b/g, "meinem").replace(/\bIhrer\b/g, "meiner").replace(/\bIhre\b/g, "meine").replace(/\bIhr\b/g, "mein");
  }
  function ichKann(ziel) {
    var out = [];
    String(ziel || "").split(/\.\s+/).forEach(function (satz) {
      var s = satz.replace(/\.\s*$/, "").trim().replace(/^Am Ende der (?:Doppel)?[Ss]tunde\s+/, "");
      var m = s.match(/^(können|haben|wissen) Sie,?\s+(.*)$/) || s.match(/^Sie (können)\s+(.*)$/);
      if (!m) return;
      var verb = { "können": "kann", "haben": "habe", "wissen": "weiß" }[m[1]];
      out.push("Ich " + verb + (m[1] === "wissen" ? ", " : " ") + duZuIch(m[2]) + ".");
    });
    return out.slice(0, 4);
  }
  function ablaufKeys(ab) {
    return ab.map(function (a) {
      var l = a.l || "", k = /Wiederhol|Einstieg|Aufwärm/.test(l) ? "E" : /Information|Erarbeitung/.test(l) ? "I" : /Sicherung/.test(l) ? "K" : /Reflexion/.test(l) ? "R" : "A";
      return { k: k, l: l.replace(/\s*\(.*\)\s*$/, ""), m: a.m };
    });
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function autoQa(id, sh) {
    var A = sh.aufgaben || [];
    function has(type) { return A.filter(function (t) { return (t.items || []).some(function (it) { return it.type === type; }); }).map(function (t) { return t.id; }); }
    var q = [];
    q.push({ k: "1.1", x: "Situation der wheresoft GmbH als Teilhandlung der Stunde, Bezug zur Gesamthandlung der Reihe", wo: ["S"] });
    if (sh.ziel) q.push({ k: "1.2", x: "Ziel am Anfang, daraus abgeleitete Ich-kann-Sätze zur Selbsteinschätzung", wo: ["S", "E"] });
    q.push({ k: "1.3", x: "Zeitleiste der Doppelstunde, Phasen der vollständigen Handlung, Reihenplan", wo: ["S"] });
    if (A.length) q.push({ k: "1.4", x: "Aufgaben mit Operator, Niveau (Basis, Standard, Experte) und Nummer", wo: ["A"] });
    var bugs = has("bugs"); if (bugs.length) q.push({ k: "2.3", x: "Fehlersuche als eigene Aufgabe, freundliche Rückmeldung beim Prüfen", wo: bugs });
    q.push({ k: "2.4", x: "Regler „Umfang“: kompakte Information, Bonusaufgaben für Schnelle", wo: ["I", "A"] });
    if (A.some(function (t) { return t.tier === "basis"; }) && A.some(function (t) { return t.tier !== "basis"; })) q.push({ k: "2.5", x: "Regler „Niveau“: Pfad über Basis-, Standard- und Experte-Aufgaben", wo: ["A"] });
    if (A.some(function (t) { return /Partner|zu zweit|Gruppe/.test(pick(t.x) || ""); })) q.push({ k: "2.6", x: "Partnerarbeit in den Aufgaben", wo: A.filter(function (t) { return /Partner|zu zweit|Gruppe/.test(pick(t.x) || ""); }).map(function (t) { return t.id; }).slice(0, 3) });
    var act = uniq(has("trace").concat(has("bugs"), has("sql"), has("code"), has("gaps")));
    if (act.length) q.push({ k: "3.3", x: "Kognitiv aktivierende Formate: Wertetabellen, Fehlersuche, Lückencode, eigene Programme und Abfragen", wo: act.slice(0, 4) });
    q.push({ k: "3.5", x: "Lösungen zum Vergleich, Glossar per Klick, Wortspeicher und Satzanfänge in der Sprachstufe „einfach“", wo: ["A", "I"] });
    q.push({ k: "3.6", x: "Vorher-nachher-Selbsteinschätzung, Reflexionsfrage und Exit-Ticket", wo: ["R"] });
    if ((sh.einstieg || []).length) q.push({ k: "3.7", x: "Wiederholungseinstieg knüpft an die letzte Stunde an", wo: ["E"] });
    q.push({ k: "3.8", x: "Durchgängiger Kontext wheresoft GmbH", wo: ["S"] });
    q.push({ k: "4.3", x: "Regler „Sprache“: vereinfachte Fassung mit kurzen Sätzen, erklärten Fachbegriffen, Satzanfängen und Wortspeicher", wo: ["A"] });
    var sql = has("sql");
    if (sql.length) q.push({ k: "5.4", x: "Echte SQL-Datenbank im Browser: Abfragen ausführen und sofort prüfen", wo: sql.slice(0, 3) });
    else { var fb = uniq(has("field").concat(has("gaps"), has("trace"))); if (fb.length) q.push({ k: "5.4", x: "Sofort-Rückmeldung beim Prüfen der Antworten", wo: fb.slice(0, 3) }); }
    q.push({ k: "6.9", x: "Merke-Kästen, Sicherung „Das Wichtigste“ mit Blitzcheck, Druckfassung mit Lösungen", wo: ["I", "K"] });
    return q;
  }
  function blitz(id, sh) {
    var meta = sheetMeta(id); if (meta.art === "–") return [];
    var out = [], r = rng(hash(id + "blitz"));
    if (MS && startScript(id) && /^12\.2-(E(0[89]|1\d)|S2)/.test(id)) {
      var sqls = [];
      (sh.aufgaben || []).forEach(function (t) { (t.items || []).forEach(function (it) { if (it.type === "sql" && it.solution) sqls.push(it.solution); }); });
      shuffle(sqls, r).some(function (sol) {
        try {
          var res = MS.DB.fromScript(startScript(id)).exec(sol), last = res[res.length - 1];
          if (last && last.type === "select" && last.rows.length > 0 && last.rows.length <= 12)
            out.push({ type: "field", q: "Wie viele Zeilen liefert diese Abfrage auf der Startdatenbank?", code: sol, num: last.rows.length, ph: "Anzahl", expl: "Die Abfrage liefert " + last.rows.length + " Zeile" + (last.rows.length === 1 ? "" : "n") + ". Probieren Sie es im SQL-Labor aus." });
          else if (last && last.type === "change" && last.changes > 0 && res.length === 1)
            out.push({ type: "field", q: "Wie viele Datensätze ändert diese Anweisung auf der Startdatenbank?", code: sol, num: last.changes, ph: "Anzahl", expl: "Die Anweisung betrifft " + last.changes + " Datensatz" + (last.changes === 1 ? "" : "e") + "." });
        } catch (e) { /* überspringen */ }
        return out.length >= 2;
      });
    }
    var dom = id.indexOf("12.2") === 0 ? DB_TERMS : GLOSS_TERMS.filter(function (x) { return DB_TERMS.indexOf(x) < 0; });
    shuffle(sh.begriffe || [], r).slice(0, 5 - out.length).forEach(function (term) {
      var others = shuffle(dom.filter(function (x) { return x !== term; }), r).slice(0, 3);
      var opts = shuffle([term].concat(others), r);
      out.push({ type: "mc", q: "Welche Erklärung passt zum Fachbegriff **" + term + "**?", opts: opts.map(function (o) { return C.glossar[o]; }), a: [opts.indexOf(term)], expl: "**" + term + ":** " + C.glossar[term] });
    });
    return out;
  }
  function prepare(id) {
    var sh = D[id]; if (!sh || sh._prep) return sh;
    sh._prep = true;
    applyDK(id, sh);
    var lk = LK[id];
    if (sh.auto) {
      if (!sh.ichkann && sh.ziel && sheetMeta(id).art !== "–") sh.ichkann = ichKann(sh.ziel);
      var SP = (window.SPRACHE || {})[id];
      if (SP) { // Sprachfassungen einmischen: [einfach, fachlich], Standard = Original
        var three = function (orig, k) { var x = SP[k]; return x && typeof orig === "string" ? { e: x[0], s: orig, f: x[1] } : orig; };
        if (SP.Z && typeof sh.ziel === "string" && sh.ichkann) {
          var ie = ichKann(SP.Z[0]), iF = ichKann(SP.Z[1]);
          if (ie.length === sh.ichkann.length && iF.length === sh.ichkann.length) sh.ichkann = sh.ichkann.map(function (x, i) { return { e: ie[i], s: x, f: iF[i] }; });
        }
        sh.situation = three(sh.situation, "S"); sh.ziel = three(sh.ziel, "Z");
        (sh.info || []).forEach(function (sec, i) { (sec.blocks || []).forEach(function (b, j) { if (b.t === "box") b.x = three(b.x, "M" + i + "." + j); }); });
        (sh.aufgaben || []).forEach(function (t) { t.x = three(t.x, t.id); });
      }
      if (!sh.begriffe) sh.begriffe = termsFor(id, sheetText(sh)).slice(0, 10);
      if (!sh.ablauf && lk && lk.ablauf && lk.ablauf.length) sh.ablauf = ablaufKeys(lk.ablauf);
      if (!sh.quiz) sh.quiz = blitz(id, sh);
      if (lk && (!lk.qa || !lk.qa.length)) lk.qa = autoQa(id, sh);
      if (sh.reflexion && !sh.reflexion.a) sh.reflexion.a = "";
      (sh.aufgaben || []).forEach(function (t) {
        if (!t.afb) t.afb = { basis: "I", standard: "II", experte: "III" }[t.tier] || "II";
        (t.items || []).forEach(function (it) { if (it.type === "code" && /^\s*(\*\*)?Ausgabe\b/i.test(it.q || "")) { it.type = "open"; it.ph = "Ausgabe Zeile für Zeile"; it.mono = true; } });
      });
      var A = sh.aufgaben || [], aMin = (sh.ablauf || []).filter(function (x) { return x.k === "A"; }).reduce(function (s0, x) { return s0 + x.m; }, 0) || 40;
      var core = A.filter(function (t) { return t.tier !== "experte"; }), weight = function (t) { return 1 + (t.items || []).filter(function (it) { return it.type !== "show"; }).length; };
      var tw = core.reduce(function (s0, t) { return s0 + weight(t); }, 0) || 1;
      A.forEach(function (t) { if (!t.min) t.min = Math.max(3, Math.round(aMin * weight(t) / tw / (t.tier === "experte" ? 1.5 : 1))); });
      ["basis", "standard", "experte"].forEach(function (tier) { var list = A.filter(function (t) { return t.tier === tier; }); if (list.length >= 3) list[list.length - 1].core = false; });
    }
    if (!sh.auto && !sh.eigen && (window.SPRACHE || {})[id]) { // handgemachte Lerneinheiten: zusätzliche Fassungen für Aufgaben und Kästen
      var SPh = window.SPRACHE[id], threeH = function (orig, k) { var x = SPh[k]; return x && typeof orig === "string" ? { e: x[0], s: orig, f: x[1] } : orig; };
      (sh.info || []).forEach(function (sec, i) { (sec.blocks || []).forEach(function (b, j) { if (b.t === "box") b.x = threeH(b.x, "M" + i + "." + j); }); });
      (sh.aufgaben || []).forEach(function (t) { t.x = threeH(t.x, t.id); });
    }
    var F = (window.FIGS || {})[id];
    if (F && !sh._figs) {
      sh._figs = true; sh.fig = sh.fig || {};
      F.forEach(function (f) {
        sh.fig[f.key] = f.svg;
        if (sh.eigen && !f.nach) return; // neu geschriebene Lerneinheiten setzen ihre Abbildungen selbst ({ t: "fig", key })
        var sec = (sh.info || [])[Math.min(f.after || 0, (sh.info || []).length - 1)];
        if (!sec) return;
        var blk = { t: "fig", key: f.key, cap: f.cap };
        if (f.nach) { // Schaubilder (tools/schaubilder.py): "code:2" = hinter dem zweiten Baustein dieser Art
          var an = f.nach.split(":"), nr = +(an[1] || 1), pos = sec.blocks.length;
          sec.blocks.some(function (b, i) { if ((b.t === "box" ? b.kind : b.t) === an[0] && --nr === 0) { pos = i + 1; return true; } return false; });
          sec.blocks.splice(pos, 0, blk); return;
        }
        if (f.pos === "start") sec.blocks.unshift(blk); else sec.blocks.push(blk);
      });
    }
    return sh;
  }

  /* ==========================================================
     Sprachstufen: Operatoren, Satzanfänge, Wortspeicher
     ========================================================== */
  var OPS = [
    { re: /\b(Nennen|Notieren|Geben)\b[^.?!]*?\bSie\b|\bSie\b[^.?!]*\b(an|auf)\b\./, op: "nennen", afb: "I", def: "Ohne Erklärung aufzählen oder angeben.", leicht: "Schreiben Sie nur die Antwort auf. Eine Erklärung ist nicht nötig.", satz: ["Das ist …", "Es sind: …"] },
    { re: /\bBeschreiben Sie\b/, op: "beschreiben", afb: "I–II", def: "Einen Sachverhalt geordnet und mit Fachbegriffen in eigenen Worten wiedergeben.", leicht: "Sagen Sie Schritt für Schritt, was passiert.", satz: ["Zuerst …", "Danach …", "Am Ende …"] },
    { re: /\bErklären Sie\b/, op: "erklären", afb: "II", def: "Einen Sachverhalt nachvollziehbar machen: Ursachen und Zusammenhänge darstellen.", leicht: "Sagen Sie, warum etwas so ist.", satz: ["Das liegt daran, dass …", "…, weil …", "Deshalb …"] },
    { re: /\bErläutern Sie\b/, op: "erläutern", afb: "II", def: "Wie erklären, zusätzlich mit Beispielen veranschaulichen.", leicht: "Erklären Sie und geben Sie ein Beispiel.", satz: ["…, weil …", "Zum Beispiel …"] },
    { re: /\bBegründen Sie\b/, op: "begründen", afb: "II–III", def: "Eine Aussage oder Entscheidung mit Argumenten stützen.", leicht: "Sagen Sie, warum Ihre Antwort richtig ist.", satz: ["…, denn …", "Der Grund ist, dass …"] },
    { re: /\bVergleichen Sie\b/, op: "vergleichen", afb: "II", def: "Gemeinsamkeiten und Unterschiede nach Kriterien herausarbeiten.", leicht: "Was ist gleich? Was ist anders?", satz: ["Gemeinsam ist …", "Im Unterschied zu … ", "Während …, …"] },
    { re: /\b(Beurteilen|Bewerten) Sie\b/, op: "beurteilen", afb: "III", def: "Zu einem Sachverhalt ein begründetes Urteil abgeben.", leicht: "Sagen Sie Ihre Meinung und den Grund dafür.", satz: ["Ich halte … für …, weil …", "Ein Vorteil ist …, ein Nachteil …"] },
    { re: /\b(Prüfen|Kontrollieren|Testen) Sie\b|Überprüfen Sie\b/, op: "prüfen", afb: "II–III", def: "Eine Aussage oder ein Ergebnis an Kriterien messen und das Ergebnis begründen.", leicht: "Schauen Sie genau nach: Stimmt es oder nicht? Warum?", satz: ["Die Aussage stimmt (nicht), weil …", "Ich habe getestet: …"] },
    { re: /\b(Finden|Markieren|Berichtigen|Korrigieren) Sie\b|\bFehler\b/, op: "Fehler finden", afb: "II", def: "Fehler lokalisieren, die Fehlerart benennen und richtigstellen.", leicht: "Suchen Sie die falsche Stelle und schreiben Sie sie richtig.", satz: ["In Zeile … fehlt …", "Richtig ist: …"] },
    { re: /\b(Schreiben|Programmieren|Implementieren|Entwickeln|Ergänzen|Vervollständigen|Erweitern) Sie\b|Ändern Sie\b/, op: "implementieren", afb: "II–III", def: "Eine Lösung selbstständig als Code (Java oder SQL) umsetzen und testen.", leicht: "Schreiben Sie den Code Schritt für Schritt. Testen Sie nach jedem Schritt.", satz: [] },
    { re: /\b(Formulieren) Sie\b|\bAbfrage\b/, op: "formulieren (SQL)", afb: "II", def: "Eine SQL-Anweisung schreiben, die genau die verlangte Information liefert.", leicht: "Welche Spalten? Welche Tabelle? Welche Bedingung? Dann SELECT … FROM … WHERE …", satz: [] },
    { re: /\b(Zeichnen|Modellieren|Skizzieren) Sie\b|\bstellen Sie\b[^.]*\bdar\b|\bStellen Sie\b[^.]*\bdar\b/, op: "darstellen / modellieren", afb: "II", def: "Einen Sachverhalt in einer festgelegten Form, zum Beispiel als UML- oder ER-Diagramm, wiedergeben.", leicht: "Zeichnen Sie. Benutzen Sie die Formen aus dem Merke-Kasten.", satz: [] },
    { re: /\b(Berechnen|Ermitteln|Bestimmen) Sie\b/, op: "berechnen / ermitteln", afb: "I–II", def: "Ein Ergebnis von einem Ansatz aus gewinnen und den Weg nachvollziehbar darstellen.", leicht: "Schreiben Sie den Rechenweg auf, nicht nur das Ergebnis.", satz: ["Ich rechne: …", "Das Ergebnis ist …"] },
    { re: /\b(Ordnen) Sie\b[^.]*\bzu\b/, op: "zuordnen", afb: "I–II", def: "Elemente nach einem Kriterium einander zuordnen.", leicht: "Was gehört zusammen? Verbinden Sie.", satz: ["… gehört zu …"] },
    { re: /\bLeiten Sie\b|(Überführen|Übersetzen) Sie\b/, op: "überführen", afb: "II", def: "Eine Darstellung nach festen Regeln in eine andere umwandeln.", leicht: "Gehen Sie Regel für Regel vor.", satz: [] },
    { re: /\b(Führen) Sie\b[^.]*\baus\b|\bAusführen\b/, op: "ausführen", afb: "I", def: "Eine Anweisung am Rechner ausführen und das Ergebnis festhalten.", leicht: "Tippen Sie die Anweisung ein, starten Sie sie und schreiben Sie das Ergebnis auf.", satz: [] },
    { re: /\b(Unterscheiden|Analysieren|Untersuchen) Sie\b/, op: "analysieren", afb: "II", def: "Wichtige Bestandteile unter einer Fragestellung herausarbeiten.", leicht: "Schauen Sie sich die Teile einzeln an.", satz: ["Mir fällt auf, dass …"] },
    { re: /\b(Füllen|Tragen|Kreuzen) Sie\b|\bWertetabelle\b/, op: "ausfüllen / nachvollziehen", afb: "I–II", def: "Einen Ablauf Schritt für Schritt nachvollziehen und die Werte vollständig eintragen.", leicht: "Gehen Sie Zeile für Zeile vor. Tragen Sie nach jedem Schritt den neuen Wert ein.", satz: [] },
    { re: /\b(Erstellen|Legen|Zerlegen|Wählen|Entscheiden) Sie\b/, op: "erstellen / entscheiden", afb: "II", def: "Eine Lösung nach vorgegebenen Kriterien selbst anlegen oder eine begründete Auswahl treffen.", leicht: "Überlegen Sie zuerst: Was wird gebraucht? Dann legen Sie los.", satz: ["Ich wähle …, weil …"] }
  ];
  var OP_ALLG = { op: "bearbeiten", afb: "", def: "", leicht: "Lesen Sie die Aufgabe zweimal. Markieren Sie, was gefragt ist. Antworten Sie Schritt für Schritt.", satz: [] };
  function taskText(t) { return [pick(t.title), pick(t.x)].concat((t.items || []).map(function (it) { return pick(it.q) || ""; })).join(" "); }
  function opsOf(t, id) {
    var tx = taskText(t), ty = {};
    (t.items || []).forEach(function (it) { ty[it.type] = 1; });
    var code = ty.code || ty.probe, bau = ty.dd || ty.parsons, java = !!id && id.indexOf("12.1") === 0;
    var nurText = Object.keys(ty).every(function (k) { return k === "open" || k === "field"; });
    // Version 13 (Befund 11): Die Sprachhilfe passt zur Art der Aufgabe, nicht nur zum Verb im Text.
    // Beispiele: „Testen Sie“ bei Code heißt ausprobieren; „Ergänzen Sie“ heißt nur bei Code-Aufgaben „Code schreiben“;
    // „Klicken Sie … an.“ ist kein „Nennen“; „Fangen Sie Fehler ab“ ist keine Fehlersuche; SQL-Hilfen nur im SQL-Teil.
    var out = OPS.filter(function (o) { return o.re.test(tx); }).map(function (o) {
      switch (o.op) {
        case "nennen": return !ty.bugs && (/\b(Nennen|Notieren)\b/.test(tx) || !code && /\bGeben\b/.test(tx) || nurText) ? o : null;
        case "erstellen / entscheiden": return ty.mc && !code && !bau ? OP_WAHL : o;
        case "Fehler finden":
          if (ty.bugs) return ty.open || ty.field ? OP_BUGS2 : OP_BUGS;
          if (bau) return OP_BAUST;
          return /\b(Finden|Markieren|Berichtigen|Korrigieren|Suchen) Sie\b/.test(tx) ? o : null;
        case "prüfen": return code ? OP_TEST : o;
        case "implementieren":
          if (code || ty.sql) return o;
          return ty.gaps ? OP_LUECKE : bau ? OP_BAUST : ty.predict ? OP_PRED : /\b(Ergänzen|Vervollständigen) Sie\b/.test(tx) ? OP_ERG : OP_TEXT;
        case "formulieren (SQL)": return !java && (ty.sql || bau || /Abfrage|SQL|SELECT/.test(tx)) ? o : OP_TEXT;
        case "ausfüllen / nachvollziehen":
          if (ty.trace) return o;
          if (ty.sql) return OPS.filter(function (x) { return x.op === "implementieren"; })[0];
          return ty.gaps ? OP_LUECKE : bau ? OP_BAUST : ty.mc && /\bKreuzen Sie\b/.test(tx) ? OP_KREUZ : OP_EIN;
        default: return o;
      }
    }).filter(Boolean);
    if (ty.bugs && out.indexOf(OP_BUGS) < 0 && out.indexOf(OP_BUGS2) < 0) out.unshift(ty.open || ty.field ? OP_BUGS2 : OP_BUGS);
    if (!out.length && code) out = OPS.filter(function (o) { return o.op === "implementieren"; });
    return out.filter(function (o, i) { return out.indexOf(o) === i; }).slice(0, 2);
  }
  var OP_BUGS = { op: "Fehler finden", afb: "II", def: "Fehler lokalisieren und die fehlerhaften Stellen kennzeichnen.", leicht: "Lesen Sie Zeile für Zeile. Klicken Sie jede Zeile an, in der ein Fehler steckt.", satz: [] };
  var OP_BUGS2 = { op: "Fehler finden", afb: "II", def: "Fehler lokalisieren, die Fehlerart benennen und richtigstellen.", leicht: "Lesen Sie Zeile für Zeile. Klicken Sie die Zeilen mit Fehlern an. Schreiben Sie dann auf, wie sie richtig heißen.", satz: ["In Zeile … fehlt …", "Richtig ist: …"] };
  var OP_KREUZ = { op: "auswählen", afb: "I", def: "Aus vorgegebenen Möglichkeiten die zutreffenden auswählen.", leicht: "Lesen Sie jeden Satz genau. Kreuzen Sie alles an, was stimmt.", satz: [] };
  var OP_WAHL = { op: "auswählen", afb: "I–II", def: "Aus vorgegebenen Möglichkeiten begründet auswählen.", leicht: "Lesen Sie jede Möglichkeit genau. Wählen Sie dann aus.", satz: [] };
  var OP_EIN = { op: "eintragen", afb: "I", def: "Ergebnisse vollständig und an der richtigen Stelle eintragen.", leicht: "Schreiben Sie jedes Ergebnis in das passende Feld.", satz: [] };
  var OP_PRED = { op: "vorhersagen", afb: "II", def: "Die Ausgabe eines Programms durch genaues Nachvollziehen bestimmen.", leicht: "Gehen Sie das Programm Zeile für Zeile durch. Schreiben Sie jede Ausgabe in eine eigene Zeile.", satz: [] };
  var OP_LUECKE = { op: "ergänzen", afb: "I–II", def: "Fehlende Teile eines vorgegebenen Codes passend einsetzen.", leicht: "Lesen Sie den Code. Was fehlt in jeder Lücke? Tragen Sie es ein.", satz: [] };
  var OP_BAUST = { op: "ergänzen", afb: "I–II", def: "Vorgegebene Bausteine an die passende Stelle setzen.", leicht: "Ziehen Sie die Bausteine an die richtige Stelle. Lesen Sie danach alles noch einmal.", satz: [] };
  var OP_ERG = { op: "ergänzen", afb: "I", def: "Fehlende Teile eines Textes oder einer Darstellung passend einsetzen.", leicht: "Lesen Sie genau. Was fehlt? Schreiben Sie es in das Feld.", satz: [] };
  var OP_TEXT = { op: "formulieren", afb: "I–II", def: "Einen Sachverhalt in eigenen Worten schriftlich darstellen.", leicht: "Schreiben Sie kurze, ganze Sätze.", satz: [] };
  var OP_TEST = { op: "testen", afb: "II", def: "Ein Programm mit passenden Eingaben ausführen und vergleichen, ob das Ergebnis stimmt.", leicht: "Probieren Sie Ihr Programm aus: ▶ Ausführen. Kommt das Richtige heraus? Wenn nicht: Ändern Sie eine Stelle und probieren Sie noch einmal.", satz: [] };
  function termsFor(id, text) { var x = findTerms(text); return id && id.indexOf("12.1") === 0 ? x.filter(function (k) { return DB_TERMS.indexOf(k) < 0; }) : x; }
  function langAid(t, id) {
    if (S.p.s === 2 || t.plain) return "";
    var ops = opsOf(t, id), terms = termsFor(id, stripCode(taskText(t))).slice(0, 6);
    if (!ops.length && S.p.s === 1) ops = [OP_ALLG];
    if (!ops.length && !terms.length) return '<div class="aid fachlich"><span class="aid-t">Fachsprache</span><div>Antworten Sie in ganzen Sätzen und verwenden Sie die Fachbegriffe aus dem Informationsteil.</div></div>';
    if (S.p.s === 1) {
      var h = '<div class="aid einfach no-print-sol"><span class="aid-t">Hilfe zur Sprache</span>';
      ops.forEach(function (o) { h += "<div>👉 " + esc(o.leicht) + (o.satz.length ? ' <span class="satz">Satzanfänge: ' + o.satz.map(function (s) { return "„" + esc(s) + "“"; }).join(" ") + "</span>" : "") + "</div>"; });
      if (terms.length) h += '<div class="wchips">Wörter: ' + terms.map(function (x) { return '<span class="term chip" tabindex="0" data-term="' + esc(x) + '">' + esc(x) + "</span>"; }).join(" ") + "</div>";
      return h + "</div>";
    }
    var f = '<div class="aid fachlich"><span class="aid-t">Fachsprache</span>';
    ops.forEach(function (o) { if (o.def) f += "<div><b>Operator „" + esc(o.op) + "“</b> (AFB " + o.afb + "): " + esc(o.def) + "</div>"; });
    if (terms.length) f += "<div>Verwenden Sie die Fachbegriffe " + terms.map(function (x) { return '<span class="term" tabindex="0" data-term="' + esc(x) + '"><b>' + esc(x) + "</b></span>"; }).join(", ") + ".</div>";
    return f + "</div>";
  }

  /* ==========================================================
     SQL im Browser
     ========================================================== */
  function isSql(code) { return /^\s*(--[^\n]*\n\s*)*(SELECT|INSERT|UPDATE|DELETE|CREATE|DROP|PRAGMA|ALTER)\b/i.test(code || ""); }
  function hlSql(code) {
    var re = /(--[^\n]*)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|AND|OR|NOT|IN|IS|NULL|LIKE|BETWEEN|AS|ON|JOIN|INNER|LEFT|OUTER|GROUP|BY|HAVING|ORDER|ASC|DESC|LIMIT|OFFSET|DISTINCT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|IF|EXISTS|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|DEFAULT|CHECK|PRAGMA|ALTER|ADD|COLUMN|CASE|WHEN|THEN|ELSE|END)\b|\b(COUNT|SUM|AVG|MIN|MAX|ROUND|UPPER|LOWER|LENGTH|INTEGER|VARCHAR|CHAR|DECIMAL|DATE|TEXT|REAL)\b|\b(\d+(?:\.\d+)?)\b/gi;
    var out = "", last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      var c = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "t" : "n";
      out += '<span class="tok-' + c + '">' + esc(m[0]) + "</span>";
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  function baseScript(id) { return id === "12.2-E07" ? "" : startScript(id); }
  function freshDb(script) { return script ? MS.DB.fromScript(script) : new MS.DB(); }
  function cellHtml(v) { return v === null ? '<span class="null">NULL</span>' : esc(MS.fmt(v)); }
  function resultHtml(r) {
    if (r.type === "select") {
      var n = r.rows.length, show = r.rows.slice(0, 60);
      return '<div class="sqlres"><div class="tbl"><table><thead><tr>' + r.columns.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        (n ? show.map(function (row) { return "<tr>" + row.map(function (v) { return '<td class="mono">' + cellHtml(v) + "</td>"; }).join("") + "</tr>"; }).join("") : '<tr><td colspan="' + r.columns.length + '" class="null">(keine Zeilen)</td></tr>') +
        "</tbody></table></div><div class=\"sqlmeta\">" + n + " Zeile" + (n === 1 ? "" : "n") + (n > 60 ? " (die ersten 60 werden gezeigt)" : "") + "</div></div>";
    }
    return '<div class="sqlok">✓ ' + esc(r.message) + "</div>";
  }
  function errorHtml(e) {
    return '<div class="sqlerr"><b>Fehler:</b> <span class="mono">' + esc(e.message) + "</span>" + (e.statement ? '<div class="mono stmt">' + esc(e.statement.slice(0, 160)) + "</div>" : "") + (e.hint ? '<div class="hint-de">💡 ' + esc(e.hint) + "</div>" : "") + "</div>";
  }
  function runSqlHtml(db, sql) {
    if (!sql.trim()) return '<div class="sqlok">Noch keine Anweisung eingegeben.</div>';
    try { var res = db.exec(sql); if (!res.length) return '<div class="sqlok">Keine Anweisung gefunden.</div>'; return res.map(resultHtml).join(""); }
    catch (e) { if (!(e instanceof MS.SQLError)) e = { message: String(e.message || e), hint: "" }; return (e.results || []).map(resultHtml).join("") + errorHtml(e); }
  }
  function sqlPre(t, it) { // Lösungen der vorherigen SQL-Teilaufgaben derselben Aufgabe
    var pre = [];
    for (var i = 0; i < (t.items || []).length; i++) { var x = t.items[i]; if (x === it || x.id === it.id) break; if (x.type === "sql" && x.solution && !/^\s*SELECT/i.test(x.solution)) pre.push(x.solution); }
    return pre.join("\n");
  }
  function dbFor(id, t, it) {
    var db = freshDb(baseScript(id)), pre = t && it ? sqlPre(t, it) : "";
    if (pre) { try { db.exec(pre); } catch (e) { db = freshDb(baseScript(id)); } }
    return db;
  }
  function same2(a, b) {
    if (a === null || b === null) return a === b;
    var na = typeof a === "number" || a instanceof MS.Real, nb = typeof b === "number" || b instanceof MS.Real;
    if (na && nb) return Math.abs(MS.nv(a) - MS.nv(b)) < 1e-9;
    return MS.fmt(a) === MS.fmt(b);
  }
  function rowKey(r) { return JSON.stringify(r.map(function (v) { return v === null ? null : (typeof v === "number" || v instanceof MS.Real) ? Math.round(MS.nv(v) * 1e6) / 1e6 : String(v); })); }
  function tableState(db) {
    var st = {};
    db.order.forEach(function (k) { var t = db.tables[k]; st[t.name.toLowerCase()] = { cols: t.cols.map(function (c) { return c.name.toLowerCase(); }), pk: t.pk.slice(), rows: t.rows.map(rowKey).sort() }; });
    return st;
  }
  function sqlCompare(id, t, it, user) {
    if (!MS) return { ok: false, msg: "SQL-Modul fehlt" };
    var exp, got, dbE = dbFor(id, t, it), dbU = dbFor(id, t, it);
    try { exp = dbE.exec(it.solution); } catch (e) { return { ok: true, msg: "Diese Teilaufgabe wird nicht automatisch geprüft. Vergleichen Sie mit der Lösung.", soft: true }; }
    if (!user.trim()) return { ok: false, msg: "noch leer" };
    try { got = dbU.exec(user); } catch (e) { return { ok: false, msg: "SQL-Fehler: " + e.message + (e.hint ? " – " + e.hint : ""), html: errorHtml(e) }; }
    var le = exp[exp.length - 1], lg = got[got.length - 1], html = got.map(resultHtml).join("");
    if (!lg) return { ok: false, msg: "Keine Anweisung gefunden.", html: html };
    if (le.type === "select") {
      if (lg.type !== "select") return { ok: false, msg: "Gefragt ist eine Abfrage mit SELECT.", html: html };
      if (lg.columns.length !== le.columns.length) return { ok: false, msg: "Erwartet werden " + le.columns.length + " Spalte" + (le.columns.length === 1 ? "" : "n") + ", Ihr Ergebnis hat " + lg.columns.length + ".", html: html };
      if (lg.rows.length !== le.rows.length) return { ok: false, msg: "Erwartet werden " + le.rows.length + " Zeile" + (le.rows.length === 1 ? "" : "n") + ", Ihr Ergebnis hat " + lg.rows.length + ".", html: html };
      var ordered = /ORDER\s+BY/i.test(it.solution);
      var a = le.rows.map(rowKey), b = lg.rows.map(rowKey);
      if (ordered && JSON.stringify(a) !== JSON.stringify(b)) {
        if (JSON.stringify(a.slice().sort()) === JSON.stringify(b.slice().sort())) return { ok: false, msg: "Die Zeilen stimmen, aber die Reihenfolge noch nicht. Prüfen Sie ORDER BY.", html: html };
        return { ok: false, msg: "Die Anzahl stimmt, aber nicht alle Werte. Vergleichen Sie Spalten und Bedingung.", html: html };
      }
      if (!ordered && JSON.stringify(a.slice().sort()) !== JSON.stringify(b.slice().sort())) {
        var colsOk = le.columns.every(function (c, i) { return String(c).toLowerCase() === String(lg.columns[i]).toLowerCase(); });
        return { ok: false, msg: "Die Anzahl stimmt, aber nicht alle Werte." + (colsOk ? " Prüfen Sie die Bedingung." : " Prüfen Sie die Spalten und ihre Reihenfolge."), html: html };
      }
      return { ok: true, msg: "Ergebnis stimmt (" + le.rows.length + " Zeile" + (le.rows.length === 1 ? "" : "n") + ")", html: html };
    }
    var sE = tableState(dbE), sU = tableState(dbU), diff = [];
    Object.keys(sE).concat(Object.keys(sU)).filter(function (k, i, arr) { return arr.indexOf(k) === i; }).forEach(function (k) {
      var x = sE[k], y = sU[k];
      if (!x || !y) { diff.push(x ? "Die Tabelle „" + k + "“ fehlt." : "Die Tabelle „" + k + "“ ist nicht verlangt."); return; }
      if (JSON.stringify(x.cols) !== JSON.stringify(y.cols)) { diff.push("Die Spalten der Tabelle „" + k + "“ weichen ab."); return; }
      if (JSON.stringify(x.pk) !== JSON.stringify(y.pk)) { diff.push("Der Primärschlüssel der Tabelle „" + k + "“ weicht ab."); return; }
      if (JSON.stringify(x.rows) !== JSON.stringify(y.rows)) diff.push("Die Daten der Tabelle „" + k + "“ sehen anders aus als erwartet.");
    });
    if (lg.type === "select" && le.type !== "select") diff.unshift("Gefragt ist eine Änderung, keine Abfrage.");
    if (diff.length) return { ok: false, msg: diff[0], html: html };
    return { ok: true, msg: "Die Datenbank sieht jetzt genau so aus wie erwartet", html: html };
  }

  /* ---------- SQL-Labor ---------- */
  var LABKEY0 = "bytebach-sql-labor", LABKEY = LABKEY0, LAB = null, LAB_K = null, LAB_SEL = null;
  /* Datenbanken des SQL-Labors: wheresoft (Startskript) und je Reihe eine eigene Beispieldatenbank (window.SQL_DBS) */
  var LAB_DBINFO = {
    "": { n: "Datenbank wheresoft (Kunden, Artikel, Rechnungen)", t: "die Datenbank wheresoft", first: "SELECT * FROM kunde;" },
    "12.2-R6": { n: "Schulungsdatenbank (Reihe 6)", t: "die Schulungsdatenbank", first: "SELECT * FROM kurs;",
      rel: [{ n: "raum", a: ["raumnr", "bezeichnung", "plaetze"], pk: ["raumnr"] }, { n: "teilnehmer", a: ["teilnehmernr", "vorname", "nachname", "abteilung"], pk: ["teilnehmernr"] }, { n: "kurs", a: ["kursnr", "titel", "kategorie", "beginn", "tage", "kosten", "raumnr"], pk: ["kursnr"], fk: ["raumnr"] }, { n: "buchung", a: ["kursnr", "teilnehmernr", "gebucht_am"], pk: ["kursnr", "teilnehmernr"], fk: ["kursnr", "teilnehmernr"] }] },
    "12.2-R7": { n: "Servicedatenbank (Reihe 7)", t: "die Servicedatenbank", first: "SELECT * FROM ticket;",
      rel: [{ n: "kunde", a: ["kundennr", "firma", "ort"], pk: ["kundennr"] }, { n: "mitarbeiter", a: ["mitarbeiternr", "vorname", "nachname", "team"], pk: ["mitarbeiternr"] }, { n: "ticket", a: ["ticketnr", "eingang", "kategorie", "status", "dauer_min", "kundennr", "mitarbeiternr"], pk: ["ticketnr"], fk: ["kundennr", "mitarbeiternr"] }] } };
  function labRidOf(id) { var rid = null; if (!id) return null; (C.halbjahre || []).forEach(function (ku) { (ku.reihen || []).forEach(function (r) { if ((r.blaetter || []).indexOf(id) >= 0) rid = r.id; }); }); return rid; }
  function labKeys() {
    var d = window.SQL_DBS || {};
    if (CFG.mode === "scorm" && CFG.sheet) { var r = labRidOf(CFG.sheet); return [r && d[r] ? r : ""]; }
    return Object.keys(LAB_DBINFO).filter(function (k) { return !k || d[k]; });
  }
  function labK() {
    var d = window.SQL_DBS || {};
    if (LAB_SEL != null && (!LAB_SEL || d[LAB_SEL])) return LAB_SEL;
    var rid = labRidOf(currentSheet() || LAB_LAST); return rid && d[rid] ? rid : "";
  }
  var LAB_LAST = null; /* zuletzt geöffnete Lerneinheit: Das Labor startet mit deren Datenbank */
  window.addEventListener("hashchange", function (e) { var m = String(e.oldURL || "").match(/#.*?(1[23]\.[12]-[A-Z]\d*b?)/); if (m && D[m[1]]) { LAB_LAST = m[1]; LAB_SEL = null; } });
  function labScript(k) { return k ? (window.SQL_DBS || {})[k] : (window.SQL_START || ""); }
  function labHist() { try { return JSON.parse(localStorage.getItem(LABKEY)) || []; } catch (e) { return []; } }
  function labDb() {
    var k = labK(); LABKEY = LABKEY0 + (k ? "-" + k : "");
    if (LAB && LAB_K !== k) LAB = null;
    if (!LAB) { LAB_K = k; LAB = MS.DB.fromScript(labScript(k) || ""); labHist().forEach(function (s) { try { LAB.exec(s); } catch (e) { /* */ } }); }
    return LAB;
  }
  var LAB_BSP = [
    ["Alle Kunden", "SELECT * FROM kunde;"],
    ["Projektion und Selektion", "SELECT firma, ort\nFROM kunde\nWHERE ort = 'Köln';"],
    ["Sortieren", "SELECT bezeichnung, preis\nFROM artikel\nORDER BY preis DESC;"],
    ["Muster mit LIKE", "SELECT firma FROM kunde WHERE firma LIKE 'B%';"],
    ["Kennzahlen", "SELECT COUNT(*) AS anzahl, MIN(preis), MAX(preis), ROUND(AVG(preis), 2) AS schnitt\nFROM artikel;"],
    ["Gruppieren", "SELECT kategorie, COUNT(*) AS anzahl\nFROM artikel\nGROUP BY kategorie\nHAVING COUNT(*) >= 3;"],
    ["INNER JOIN", "SELECT rechnung.rechnungsnr, kunde.firma, rechnung.status\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE rechnung.status = 'offen';"],
    ["Umsatz je Rechnung", "SELECT rechnungsposition.rechnungsnr, SUM(rechnungsposition.menge * artikel.preis) AS summe\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY rechnungsposition.rechnungsnr\nORDER BY summe DESC;"],
    ["LEFT JOIN: Kunden ohne Rechnung", "SELECT kunde.firma\nFROM kunde\nLEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;"],
    ["Neuer Kunde", "INSERT INTO kunde (kundennr, firma, plz, ort)\nVALUES (108, 'Reisebüro Fernweh', '48143', 'Münster');"],
    ["Preise anheben", "UPDATE artikel\nSET preis = preis * 1.05\nWHERE kategorie = 'Hardware';"],
    ["Fremdschlüssel prüfen lassen", "PRAGMA foreign_keys = ON;\nINSERT INTO rechnung VALUES (1011, '2027-04-01', 'offen', 999);"]
  ];
  var LAB_BSPS = { "12.2-R6": [
    ["Alle Kurse", "SELECT * FROM kurs;"],
    ["Projektion und Selektion", "SELECT vorname, nachname\nFROM teilnehmer\nWHERE abteilung = 'Vertrieb';"],
    ["Sortieren", "SELECT titel, kosten\nFROM kurs\nORDER BY kosten DESC;"],
    ["Muster mit LIKE", "SELECT titel FROM kurs WHERE titel LIKE '%für%';"],
    ["Zeitraum mit BETWEEN", "SELECT titel, beginn\nFROM kurs\nWHERE beginn BETWEEN '2027-02-01' AND '2027-02-28';"],
    ["Ohne Raum: IS NULL", "SELECT titel FROM kurs WHERE raumnr IS NULL;"],
    ["Neue Teilnehmerin", "INSERT INTO teilnehmer (teilnehmernr, vorname, nachname, abteilung)\nVALUES (211, 'Jana', 'Krause', 'Personal');"],
    ["Kurs verlegen", "UPDATE kurs\nSET raumnr = '3.01'\nWHERE kursnr = 303;"],
    ["Buchung stornieren", "DELETE FROM buchung\nWHERE kursnr = 307 AND teilnehmernr = 204;"],
    ["Fremdschlüssel prüfen lassen", "PRAGMA foreign_keys = ON;\nINSERT INTO buchung VALUES (399, 201, '2026-12-15');"]],
    "12.2-R7": [
    ["Alle Tickets", "SELECT * FROM ticket;"],
    ["Zählen mit COUNT", "SELECT COUNT(*) AS anzahl\nFROM ticket\nWHERE status = 'offen';"],
    ["Summe, Durchschnitt, Minimum, Maximum", "SELECT SUM(dauer_min) AS minuten, AVG(dauer_min) AS schnitt,\n       MIN(dauer_min) AS kuerzestes, MAX(dauer_min) AS laengstes\nFROM ticket;"],
    ["Gruppieren mit GROUP BY", "SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie\nORDER BY anzahl DESC;"],
    ["Gruppen filtern mit HAVING", "SELECT kundennr, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kundennr\nHAVING COUNT(*) >= 3;"],
    ["Tabellen verbinden: INNER JOIN", "SELECT t.ticketnr, k.firma, t.status\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr;"],
    ["Drei Tabellen verbinden", "SELECT t.ticketnr, k.firma, m.nachname\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr;"],
    ["Auch ohne Partner: LEFT JOIN", "SELECT k.firma, t.ticketnr\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr;"],
    ["Kunden ohne Ticket", "SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr IS NULL;"]] };
  function schemaHtml(db) {
    return db.order.map(function (k) {
      var t = db.tables[k], fkCols = {};
      t.fks.forEach(function (f) { f.cols.forEach(function (c) { fkCols[c] = f.table; }); });
      return '<div class="schema-t"><button class="schema-n" data-act="labtable" data-t="' + esc(t.name) + '">' + esc(t.name) + ' <small>' + t.rows.length + " Zeilen</small></button><ul>" +
        t.cols.map(function (c, i) { return "<li" + (t.pk.indexOf(i) >= 0 ? ' class="pk"' : "") + ">" + (t.pk.indexOf(i) >= 0 ? "🔑 " : fkCols[i] ? "↗ " : "") + esc(c.name) + ' <span class="ty">' + esc(c.type) + "</span>" + (fkCols[i] ? ' <span class="ty">→ ' + esc(fkCols[i]) + "</span>" : "") + "</li>"; }).join("") + "</ul></div>";
    }).join("");
  }
  function scormLab() { return !!(MS && CFG.mode === "scorm" && CFG.sheet && CFG.sheet.indexOf("12.2-") === 0); }
  function renderSqlLab() {
    document.title = "SQL-Labor – " + NAME;
    if (!MS) { app.innerHTML = topbar([["Start", "#karte"], ["SQL-Labor", "#sql"]]) + "<main><p>Das SQL-Modul ist nicht geladen.</p></main>"; return; }
    var db = labDb(), lk = LAB_K, info = LAB_DBINFO[lk] || LAB_DBINFO[""], bsp = LAB_BSPS[lk] || LAB_BSP, last = (S.lab && S.lab.k === lk && S.lab.code) || info.first;
    var h = topbar(scormLab() ? [[CFG.sheet, "#" + CFG.sheet], ["SQL-Labor", "#sql"]] : [["Start", "#karte"], ["SQL-Labor", "#sql"]]) + "<main>";
    h += '<div class="page-head"><h1>SQL-Labor: ' + esc(info.t) + "</h1>" + pid("SQL") + "</div>";
    var ks = labKeys();
    if (ks.length > 1) h += '<p class="no-print"><label class="tier-note" for="labdb">Datenbank: </label><select class="ans" id="labdb" style="width:auto;max-width:100%">' + ks.map(function (k) { return '<option value="' + esc(k) + '"' + (k === lk ? " selected" : "") + ">" + esc(LAB_DBINFO[k].n) + "</option>"; }).join("") + "</select></p>";
    h += '<p class="lead">Eine echte SQL-Datenbank direkt im Browser. Sie verhält sich wie SQLite und enthält genau die Daten vom Datenblatt. Probieren Sie alles aus: Mit „Zurücksetzen“ ist der Startzustand sofort wieder da.</p>';
    h += '<div class="lab"><div class="lab-main"><div class="code sqlbox"><div class="ttl">SQL-Anweisung <span class="tier-note">Strg + Enter führt aus</span></div><textarea class="ans code-in sql-in" id="labin" aria-label="SQL-Anweisung" spellcheck="false" rows="7">' + esc(last) + "</textarea></div>";
    h += '<div class="actions"><button class="btn primary" data-act="labrun">▶ Ausführen</button><button class="btn" data-act="labreset">↺ Datenbank zurücksetzen</button>';
    h += '<select class="ans" id="labbsp" aria-label="Beispiel laden" style="width:auto;max-width:100%"><option value="">Beispiel laden …</option>' + bsp.map(function (b, i) { return '<option value="' + i + '">' + esc(b[0]) + "</option>"; }).join("") + "</select></div>";
    h += '<div id="labout" class="sqlout"></div>';
    h += '<p class="tier-note">Fremdschlüsselprüfung: ' + (db.fk ? "eingeschaltet" : "ausgeschaltet (Standard bei SQLite, einschalten mit <code>PRAGMA foreign_keys = ON;</code>)") + ". Änderungen bleiben auf diesem Gerät gespeichert, bis Sie zurücksetzen.</p></div>";
    h += '<aside class="lab-side"><h3 style="margin-top:0">Tabellen</h3>' + schemaHtml(db) + "</aside></div>";
    h += '<section class="block"><div class="block-head"><h2>Relationenmodell</h2><span class="spacer"></span>' + pid("SQL-MODELL") + "</div>" + (info.rel ? relSchema({ t: "rel", title: "Relationenmodell: " + info.n.replace(/ \(.*\)$/, ""), tabs: info.rel }) : figHtml("SQL", "schema", window.FIGS_COMMON && FIGS_COMMON.schema, "Relationenmodell der Datenbank wheresoft: Primärschlüssel unterstrichen, Pfeile zeigen vom Fremdschlüssel zum Primärschlüssel.")) + "</section>";
    app.innerHTML = h + "</main>";
    var ta = document.getElementById("labin");
    ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ACT.labrun(); } });
    ta.addEventListener("input", function () { S.lab = { code: ta.value, k: lk }; save(); });
    document.getElementById("labbsp").addEventListener("change", function (e) { var b = bsp[+e.target.value]; if (!b) return; ta.value = b[1]; S.lab = { code: b[1], k: lk }; save(); ACT.labrun(); e.target.value = ""; });
    var dsel = document.getElementById("labdb");
    if (dsel) dsel.addEventListener("change", function () { LAB_SEL = dsel.value; LAB = null; renderSqlLab(); });
  }
  ACT.labrun = function () {
    var ta = document.getElementById("labin"), out = document.getElementById("labout"), db = labDb(), sql = ta.value;
    var res = [], err = null;
    try { res = db.exec(sql); } catch (e) { err = e; res = e.results || []; }
    var keep = labHist();
    res.forEach(function (r) { if (r.type !== "select" && r.text) keep.push(r.text); });
    try { localStorage.setItem(LABKEY, JSON.stringify(keep)); } catch (e) { /* */ }
    out.innerHTML = res.map(resultHtml).join("") + (err ? errorHtml(err.message ? err : { message: String(err) }) : "") || '<div class="sqlok">Keine Anweisung gefunden.</div>';
    document.querySelector(".lab-side").innerHTML = '<h3 style="margin-top:0">Tabellen</h3>' + schemaHtml(db);
  };
  ACT.labreset = function () { try { localStorage.removeItem(LABKEY); } catch (e) { /* */ } LAB = null; renderSqlLab(); toast("Datenbank auf den Startzustand gesetzt"); };
  ACT.labtable = function (el) { var ta = document.getElementById("labin"); ta.value = "SELECT * FROM " + el.dataset.t + ";"; S.lab = { code: ta.value, k: LAB_K }; save(); ACT.labrun(); };
  ACT.runsql = function (el) {
    var box = el.closest(".code"), code = box.querySelector("pre").innerText, id = currentSheet(), out = box.nextElementSibling;
    if (!out || !out.classList.contains("sqlout")) { out = document.createElement("div"); out.className = "sqlout"; box.after(out); }
    out.innerHTML = runSqlHtml(freshDb(baseScript(id || "")), code) + '<div class="tier-note">Ausgeführt auf einer frischen Datenbank' + (id === "12.2-E07" ? " (leer)" : " mit den Startdaten") + '. <a href="#sql">Im SQL-Labor weiterprobieren</a></div>';
  };
  /* ---------- SQL Schritt für Schritt (21.12.2026): eigene SELECT-Abfrage als Schritt-Animation ---------- */
  function sqlClauses(src) {
    // Klauseln auf oberster Ebene (nicht in Klammern oder Texten) finden
    var out = [], d = 0, q = null, re = /^(SELECT|FROM|(?:INNER\s+|LEFT\s+(?:OUTER\s+)?|CROSS\s+)?JOIN|WHERE|GROUP\s+BY|HAVING|ORDER\s+BY|LIMIT)\b/i, last = null;
    for (var i = 0; i < src.length; i++) {
      var c = src[i];
      if (q) { if (c === q) q = null; continue; }
      if (c === "'" || c === '"') { q = c; continue; }
      if (c === "(") { d++; continue; }
      if (c === ")") { d--; continue; }
      if (d === 0 && (i === 0 || /[\s;)]/.test(src[i - 1]))) {
        var m = re.exec(src.slice(i));
        if (m) { if (last) last.text = src.slice(last.at, i).trim(); last = { kw: m[1].toUpperCase().replace(/\s+/g, " "), at: i }; out.push(last); i += m[0].length - 1; }
      }
    }
    if (last) last.text = src.slice(last.at).replace(/;\s*$/, "").trim();
    return out;
  }
  function sqlStepAnim(db, src) {
    var t; try { t = db.trace(src); } catch (e) { return null; }
    if (!t || !t.q.from) return null;
    var tr = t.tr, cl = sqlClauses(src), F = MS.fmt;
    function clause(kw, n) { var l = cl.filter(function (c) { return c.kw === kw || (kw === "JOIN" && /JOIN$/.test(c.kw)); }); return (l[n || 0] || {}).text || kw; }
    var from = tr.filter(function (x) { return x.ph === "from"; })[0]; if (!from) return null;
    var srcs = from.srcs, tabs = [], tix = [];
    srcs.forEach(function (s, si) {
      var nm = s.table.name + (s.alias && s.alias.toLowerCase() !== s.table.name.toLowerCase() ? " (" + s.alias + ")" : "");
      tabs.push({ name: nm, cols: s.table.cols.map(function (c) { return c.name; }), rows: s.table.rows.map(function (r) { return r.map(F); }) });
      tix.push(nm);
    });
    function ri(si, row) { return row && row[si] ? srcs[si].table.rows.indexOf(row[si]) : -1; }
    function hlOf(rows, upto) { var h = {}; rows.forEach(function (r) { for (var si = 0; si <= (upto === undefined ? srcs.length - 1 : upto); si++) { var i = ri(si, r); if (i >= 0) { (h[tix[si]] = h[tix[si]] || []); if (h[tix[si]].indexOf(i) < 0) h[tix[si]].push(i); } } }); return h; }
    function dimOf(hl, upto) { var d = {}; tabs.forEach(function (tb, si) { if (upto !== undefined && si > upto) return; var on = hl[tb.name] || []; d[tb.name] = tb.rows.map(function (_, i) { return i; }).filter(function (i) { return on.indexOf(i) < 0; }); }); return d; }
    function rowsOf(out) { return out.map(function (o) { return o.vals.map(F); }); }
    function keyOf(on, si) { // Spalten aus ON a.x = b.y
      var k = {}; if (!on || on.k !== "cmp" || on.a.k !== "col" || on.b.k !== "col") return k;
      [on.a, on.b].forEach(function (c) {
        srcs.forEach(function (s, j) {
          if (j > si) return;
          var hit = c.table ? (s.alias.toLowerCase() === c.table.toLowerCase() || s.table.name.toLowerCase() === c.table.toLowerCase()) : s.table.cols.some(function (x) { return x.name.toLowerCase() === c.name.toLowerCase(); });
          if (hit && !k[tix[j]]) { var col = s.table.cols.filter(function (x) { return x.name.toLowerCase() === c.name.toLowerCase(); })[0]; if (col) k[tix[j]] = col.name; }
        });
      });
      return k;
    }
    var steps = [], cur = [], all = tabs.map(function (x) { return x.name; });
    function code(s) { return "`" + s + "`"; }
    function step(o) { steps.push(o); }
    var n0 = srcs[0].table.rows.length;
    step({ clause: clause("FROM"), x: "**FROM**: Die Datenbank nimmt die Tabelle **" + tix[0] + "** mit " + n0 + " Zeile" + (n0 === 1 ? "" : "n") + "." + (srcs.length > 1 ? " Danach verbindet sie sie mit " + tix.slice(1).map(function (x) { return "**" + x + "**"; }).join(" und ") + "." : ""), hl: hlOf(srcs[0].table.rows.map(function (r) { return [r]; }), 0) });
    var rows = srcs[0].table.rows.map(function (r) { return [r]; });
    tr.filter(function (x) { return x.ph === "join"; }).forEach(function (j, jn) {
      var si = j.si, k = keyOf(j.on, si), cj = clause("JOIN", jn), kc = Object.keys(k).map(function (tb) { return k[tb]; });
      var pairs = j.rows.filter(function (r) { return r[si]; }), lone = j.rows.filter(function (r) { return !r[si]; });
      pairs.slice(0, 3).forEach(function (r, i) {
        var a = ri(si - 1 >= 0 ? 0 : 0, r), b = ri(si, r), h = {}; h[tix[0]] = [a]; h[tix[si]] = [b];
        for (var x = 1; x < si; x++) { var y = ri(x, r); if (y >= 0) h[tix[x]] = [y]; }
        var kv = kc.length ? kc[0] + " = " + F(r[si][srcs[si].table.cols.findIndex(function (c) { return c.name === k[tix[si]]; })]) : "";
        step({ clause: cj, k: k, hl: h, x: (i === 0 ? "**" + (j.kind === "left" ? "LEFT JOIN" : "JOIN") + " … ON**: Die Datenbank sucht zu jeder Zeile aus **" + tix[0] + "** die passende Zeile in **" + tix[si] + "**. " : "") + "Paar " + (i + 1) + ": " + (kv ? "Beide haben " + code(kv) + ", also passen sie zusammen." : "Die Bedingung im ON ist erfüllt.") });
      });
      var h = hlOf(pairs, si), d = dimOf(h, si), parts = [];
      parts.push("Insgesamt entstehen **" + j.rows.length + " verbundene Zeile" + (j.rows.length === 1 ? "" : "n") + "**.");
      var miss = (d[tix[si]] || []).length;
      if (miss) parts.push(miss + " Zeile" + (miss === 1 ? "" : "n") + " aus **" + tix[si] + "** " + (miss === 1 ? "hat" : "haben") + " keinen Partner und " + (miss === 1 ? "fällt" : "fallen") + " weg (grau).");
      if (j.kind === "left" && lone.length) parts.push(lone.length + " Zeile" + (lone.length === 1 ? "" : "n") + " links ohne Partner " + (lone.length === 1 ? "bleibt" : "bleiben") + " beim LEFT JOIN trotzdem, rechts steht dann NULL.");
      else { var lm = (d[tix[0]] || []).length; if (lm && j.kind !== "left") parts.push(lm + " Zeile" + (lm === 1 ? "" : "n") + " aus **" + tix[0] + "** ohne Partner " + (lm === 1 ? "fällt" : "fallen") + " beim INNER JOIN weg."); }
      if (j.kind === "left") { var hh = hlOf(j.rows, si); d = dimOf(hh, si); h = hh; }
      step({ clause: cj, k: k, hl: h, dim: d, x: parts.join(" ") });
      rows = j.rows;
    });
    var w = tr.filter(function (x) { return x.ph === "where"; })[0];
    if (w) {
      var hw = hlOf(w.after), dw = {};
      var dropped = w.before.filter(function (r) { return w.after.indexOf(r) < 0; });
      dropped.forEach(function (r) { var i = ri(0, r); if (i >= 0 && (hw[tix[0]] || []).indexOf(i) < 0) { (dw[tix[0]] = dw[tix[0]] || []).push(i); } });
      step({ clause: clause("WHERE"), hl: hw, dim: dw, x: "**WHERE**: Die Datenbank prüft jede Zeile. **" + w.after.length + " von " + w.before.length + "** erfüllen die Bedingung " + code(clause("WHERE").replace(/^WHERE\s+/i, "")) + ". Die grauen Zeilen fallen weg." });
      rows = w.after;
    }
    var g = tr.filter(function (x) { return x.ph === "group"; })[0], o = tr.filter(function (x) { return x.ph === "out"; })[0];
    var res = t.res, outRows = o ? o.out : [];
    if (g) {
      var hv = cl.some(function (c) { return c.kw === "HAVING"; });
      if (!g.by) {
        step({ clause: clause("SELECT"), hl: hlOf(rows), rows: rowsOf(outRows), neu: [0], x: "**Zusammenfassen**: Alle " + rows.length + " Zeilen werden zu **einer** Ergebniszeile. Die Funktion im SELECT rechnet über alle: " + code(res.columns.map(function (c, i) { return c + " = " + F((res.rows[0] || [])[i]); }).join(", ")) + "." });
      } else {
        var shown = [], gs = g.groups;
        gs.slice(0, 4).forEach(function (grp, gi) {
          var oi = -1; outRows.forEach(function (x, i) { if (x.ctx.group === grp) oi = i; });
          if (oi >= 0) shown.push(outRows[oi]);
          var vals = oi >= 0 ? outRows[oi].vals.map(F).join(" | ") : "";
          step({ clause: clause("GROUP BY"), hl: hlOf(grp), rows: rowsOf(shown), neu: oi >= 0 ? [shown.length - 1] : [],
            x: (gi === 0 ? "**GROUP BY**: Zeilen mit gleichem Wert in " + code(clause("GROUP BY").replace(/^GROUP\s+BY\s+/i, "")) + " bilden eine Gruppe. " : "") + "Gruppe " + (gi + 1) + " von " + gs.length + ": " + grp.length + " Zeile" + (grp.length === 1 ? "" : "n") + (oi >= 0 ? " werden zu einer Ergebniszeile: " + code(vals) + "." : (hv ? " erfüllen das HAVING nicht und fallen weg." : ".")) });
        });
        if (gs.length > 4) step({ clause: clause("GROUP BY"), rows: rowsOf(outRows), neu: outRows.map(function (_, i) { return i; }).slice(shown.length), x: "Genauso mit den übrigen " + (gs.length - 4) + " Gruppen: Aus " + rows.length + " Zeilen werden " + outRows.length + " Ergebniszeilen." + (hv ? " Das HAVING hat Gruppen aussortiert." : "") });
        else if (hv) step({ clause: clause("HAVING"), rows: rowsOf(outRows), x: "**HAVING** prüft die fertigen Gruppen: " + outRows.length + " von " + gs.length + " Gruppen bleiben übrig." });
      }
    } else if (o) {
      step({ clause: clause("SELECT"), hl: hlOf(rows), rows: rowsOf(outRows), neu: outRows.map(function (_, i) { return i; }), x: "**SELECT** wählt aus jeder Zeile die Spalten " + code(res.columns.join(", ")) + " aus. Das Ergebnis hat " + outRows.length + " Zeile" + (outRows.length === 1 ? "" : "n") + "." });
    }
    tr.forEach(function (x) {
      if (x.ph === "distinct") step({ clause: clause("SELECT"), rows: rowsOf(x.out), x: "**DISTINCT** streicht doppelte Zeilen. Übrig bleiben " + x.out.length + "." });
      if (x.ph === "order") step({ clause: clause("ORDER BY"), rows: rowsOf(x.out), x: "**ORDER BY** sortiert das Ergebnis nach " + code(clause("ORDER BY").replace(/^ORDER\s+BY\s+/i, "")) + (/\bDESC\b/i.test(clause("ORDER BY")) ? ", DESC heißt absteigend (größter Wert zuerst)." : ", ohne DESC aufsteigend (kleinster Wert zuerst).") });
      if (x.ph === "limit") step({ clause: clause("LIMIT"), rows: rowsOf(x.out), x: "**LIMIT** behält nur die ersten " + x.out.length + " Zeilen." });
    });
    var last = steps[steps.length - 1]; last.x += " **Fertig.**";
    steps.forEach(function (s) { if (!s.rows) s.rows = []; });
    return { t: "anim", kind: "sql", title: "Ihre Abfrage Schritt für Schritt", sql: src.trim(), tables: tabs, result: { cols: res.columns, rows: [] }, steps: steps, live: true };
  }
  // 21.12.2026: Änderungen an Tabellen (CREATE, INSERT, UPDATE, DELETE) als Schritt-Animation
  function sqlSeqAnim(db, stmts, title) {
    var F = MS.fmt, steps = [];
    function snap(name) { var t = db.tables[name.toLowerCase()]; if (!t) return null; return { name: t.name, cols: t.cols.map(function (c) { return c.name; }), rows: t.rows.map(function (r) { return r.map(F); }) }; }
    function key(r) { return JSON.stringify(r); }
    stmts.forEach(function (sq) {
      var m = /^\s*(CREATE\s+TABLE|INSERT\s+INTO|UPDATE|DELETE\s+FROM)\s+(\w+)/i.exec(sq); if (!m) { db.exec(sq); return; }
      var kind = m[1].toUpperCase().replace(/\s+/g, " "), tn = m[2], before = snap(tn);
      db.exec(sq);
      var after = snap(tn), cl = sq.replace(/\s+/g, " ").trim(), one = function (n) { return n === 1 ? "eine Zeile" : n + " Zeilen"; };
      if (kind === "CREATE TABLE") { steps.push({ clause: cl, tables: [after], x: "**CREATE TABLE** legt die leere Tabelle **" + after.name + "** an. Sie hat die Spalten " + after.cols.map(function (c) { return "`" + c + "`"; }).join(", ") + ", aber noch keine Zeile." }); return; }
      var bk = before.rows.map(key), ak = after.rows.map(key);
      if (kind === "INSERT INTO") {
        var nw = []; ak.forEach(function (k, i) { if (bk.indexOf(k) < 0) nw.push(i); });
        var h = {}; h[after.name] = nw; steps.push({ clause: cl, tables: [after], hl: h, x: "**INSERT INTO** fügt " + one(nw.length) + " in **" + after.name + "** ein. Die Tabelle hat jetzt " + one(after.rows.length) + "." });
      } else if (kind === "UPDATE") {
        var ch = []; before.rows.forEach(function (r, i) { if (after.rows[i] && key(after.rows[i]) !== key(r)) ch.push(i); });
        var h1 = {}; h1[before.name] = ch;
        steps.push({ clause: cl, tables: [before], hl: h1, x: "**UPDATE … WHERE** sucht zuerst die passenden Zeilen: " + one(ch.length) + "." });
        var cols = []; ch.forEach(function (i) { before.rows[i].forEach(function (v, c) { if (after.rows[i][c] !== v && cols.indexOf(c) < 0) cols.push(c); }); });
        steps.push({ clause: cl, tables: [after], hl: h1, k: cols.length === 1 ? (function () { var k = {}; k[after.name] = after.cols[cols[0]]; return k; })() : null, x: "**SET** ändert dort " + cols.map(function (c) { return "`" + after.cols[c] + "`"; }).join(", ") + (ch.length === 1 && cols.length === 1 ? ": vorher " + before.rows[ch[0]][cols[0]] + ", jetzt " + after.rows[ch[0]][cols[0]] + "." : ".") + " Alle anderen Zeilen bleiben, wie sie sind." });
      } else if (kind === "DELETE FROM") {
        var gone = []; bk.forEach(function (k, i) { if (ak.indexOf(k) < 0) gone.push(i); });
        var h2 = {}; h2[before.name] = gone;
        steps.push({ clause: cl, tables: [before], hl: h2, x: "**DELETE … WHERE** sucht die passenden Zeilen: " + one(gone.length) + "." });
        steps.push({ clause: cl, tables: [after], x: "Die Zeile" + (gone.length === 1 ? " ist" : "n sind") + " gelöscht. **" + after.name + "** hat jetzt " + one(after.rows.length) + ". Ohne WHERE wären alle Zeilen weg!" });
      }
    });
    if (!steps.length) return null;
    steps[steps.length - 1].x += " **Fertig.**";
    return { t: "anim", kind: "sql", title: title || "Schritt für Schritt", sql: stmts.join(";\n\n") + ";", tables: [], result: { cols: [], rows: [] }, noRes: true, steps: steps };
  }
  ACT.sqlstep = function (el) {
    var item = el.closest(".item"), box = item.querySelector(".sqlstep");
    if (box.innerHTML) { box.innerHTML = ""; el.setAttribute("aria-expanded", "false"); return; }
    var id = currentSheet(), k = el.dataset.k, tid = k.split(".")[0], t = findTask(id, tid);
    var it = (t.items || []).filter(function (x) { return x.id === k.split(".")[1]; })[0];
    var a = sqlStepAnim(dbFor(id, t, it), item.querySelector("textarea").value);
    box.innerHTML = a ? animFigure(id, a) : '<div class="sqlok">Schritt für Schritt geht nur bei einer einzelnen SELECT-Abfrage mit FROM, die ohne Fehler läuft.</div>';
    el.setAttribute("aria-expanded", "true");
  };
  ACT.sqlrun = function (el) {
    var id = currentSheet(), k = el.dataset.k, tid = k.split(".")[0], t = findTask(id, tid);
    var it = (t.items || []).filter(function (x) { return x.id === k.split(".")[1]; })[0], item = el.closest(".item");
    var src = item.querySelector("textarea").value;
    item.querySelector(".sqlout").innerHTML = runSqlHtml(dbFor(id, t, it), src);
    var sb = item.querySelector(".sqlstep"); if (sb) sb.innerHTML = "";
  };

  /* ==========================================================
     Abbildungen speichern (Lightbox)
     ========================================================== */
  function figHtml(id, key, svg, cap) {
    if (!svg) return "";
    return '<figure class="fig" id="' + id + "-F-" + key + '"><button class="figbtn" data-act="zoom" data-name="' + esc(id + "-" + key) + '" data-cap="' + esc(cap || "") + '">' + svg + "</button>" + (cap ? "<figcaption>" + fmt(cap) + " " + pid(id + "-F-" + key) + "</figcaption>" : "") + "</figure>";
  }
  function download(blob, name) { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  function saveFigure(node, name, as) {
    if (node.tagName.toLowerCase() === "img") {
      fetch(node.src).then(function (r) { return r.blob(); }).then(function (b) { download(b, name + "." + (node.src.split(".").pop() || "png")); }).catch(function () { window.open(node.src, "_blank"); });
      return;
    }
    var clone = node.cloneNode(true), vb = node.viewBox && node.viewBox.baseVal, w = vb && vb.width || node.clientWidth || 800, hh = vb && vb.height || node.clientHeight || 500;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg"); clone.setAttribute("width", w); clone.setAttribute("height", hh); clone.removeAttribute("style"); clone.removeAttribute("class");
    var bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bg.setAttribute("x", vb ? vb.x : 0); bg.setAttribute("y", vb ? vb.y : 0); bg.setAttribute("width", w); bg.setAttribute("height", hh); bg.setAttribute("fill", "#ffffff");
    clone.insertBefore(bg, clone.firstChild);
    var xml = '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
    if (as === "svg") { download(new Blob([xml], { type: "image/svg+xml" }), name + ".svg"); return; }
    var img = new Image(), scale = Math.max(2, Math.ceil(2400 / w));
    img.onload = function () {
      var c = document.createElement("canvas"); c.width = Math.round(w * scale); c.height = Math.round(hh * scale);
      var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function (b) { if (b) download(b, name + ".png"); else toast("Speichern hier nicht möglich"); }, "image/png");
    };
    img.onerror = function () { toast("PNG nicht möglich, bitte SVG wählen"); };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
  }

  /* ==========================================================
     Jahresplan, Reihenplan als Sequenzdiagramm, Lernsituationen
     ========================================================== */
  var VHC = ["#cfe3ff", "#9cc3f5", "#6a9fe0", "#3f6fc4", "#2b3a8f"];
  function planBel() {
    var b = Object.assign({}, P ? P.belegung : {}), o = (S.plan && S.plan.bel) || {};
    Object.keys(o).forEach(function (k) { if (o[k] === null) delete b[k]; else b[k] = o[k]; });
    return b;
  }
  function weeksOf(id) { var v = planBel()[id]; return v == null ? [] : Array.isArray(v) ? v.slice() : [v]; }
  function firstWeek(id) { var w = weeksOf(id); return w.length ? Math.min.apply(null, w) : null; }
  function wk(sw) { return P && P.wochen[sw - 1]; }
  function isoMonday(y, w) { var j4 = new Date(Date.UTC(y, 0, 4)), d = (j4.getUTCDay() + 6) % 7, m = new Date(j4); m.setUTCDate(j4.getUTCDate() - d + (w - 1) * 7); return m; }
  function dmy(d, year) { return ("0" + d.getUTCDate()).slice(-2) + "." + ("0" + (d.getUTCMonth() + 1)).slice(-2) + "." + (year ? d.getUTCFullYear() : ""); }
  function weekLabel(sw, long) {
    var w = wk(sw); if (!w) return "";
    var m = isoMonday(w.j, w.kw), f = new Date(m); f.setUTCDate(m.getUTCDate() + 4);
    return "KW " + w.kw + (long ? " (" + dmy(m) + "–" + dmy(f, true) + ")" : "");
  }
  function isoWeek(d) {
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), day = (t.getUTCDay() + 6) % 7;
    t.setUTCDate(t.getUTCDate() - day + 3);
    var y = t.getUTCFullYear(), f = new Date(Date.UTC(y, 0, 4));
    return { y: y, w: 1 + Math.round(((t - f) / 864e5 - 3 + ((f.getUTCDay() + 6) % 7)) / 7) };
  }
  function autoSW() {
    var d = new Date(); if (d.getDay() === 6) d.setDate(d.getDate() + 2); else if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    var iso = isoWeek(d), key = iso.y * 100 + iso.w;
    for (var i = 0; i < P.wochen.length; i++) { var w = P.wochen[i]; if (w.j * 100 + w.kw >= key) return w.sw; }
    return P.wochen.length;
  }
  function hereSW() { if (!P) return null; return (S.plan && S.plan.here) || autoSW(); }
  function sheetsInWeek(sw) { return allSheets().filter(function (id) { return weeksOf(id).indexOf(sw) >= 0; }); }
  function hereSheets() {
    var sw = hereSW(); if (!sw) return { sw: null, ids: [] };
    for (var s = sw; s <= 40; s++) { var ids = sheetsInWeek(s); if (ids.length) return { sw: s, ids: ids, exact: s === sw }; }
    return { sw: sw, ids: [] };
  }
  function reiheById(rid) { var r = null; C.halbjahre.forEach(function (h) { h.reihen.forEach(function (x) { if (x.id === rid) r = { h: h, r: x }; }); }); return r; }
  function reiheDS(r) {
    var withW = r.blaetter.map(function (id, i) { return { id: id, w: firstWeek(id), i: i }; });
    var planned = withW.filter(function (x) { return x.w; }).sort(function (a, b) { return a.w - b.w || a.i - b.i; });
    var reserve = withW.filter(function (x) { return !x.w; });
    return { planned: planned, reserve: reserve };
  }
  function posLabel(k, n) { return k <= 0 ? "noch nicht begonnen" : k === n ? "letzte Doppelstunde: Ziel erreichen" : k / n <= 0.34 ? "am Anfang der Reihe" : k / n <= 0.67 ? "in der Mitte der Reihe" : "kurz vor dem Ziel"; }
  function stepOf(id) { // Position einer Lerneinheit in seiner Reihe
    var ro = reiheOf(id); if (!ro) return null;
    var ds = reiheDS(ro.r), k = 0;
    ds.planned.forEach(function (x, i) { if (x.id === id) k = i + 1; });
    return { ro: ro, k: k, n: ds.planned.length, ds: ds };
  }
  function vhStrip(active, small) {
    if (!P) return "";
    var act = active || [], W = 720, y = 62, h = '<svg class="vh-strip' + (small ? " small" : "") + '" viewBox="0 0 ' + W + ' 124" role="img" aria-label="Phasen der vollständigen Handlung">';
    h += '<line x1="110" y1="' + y + '" x2="' + (W - 110) + '" y2="' + y + '" stroke="#b9c6dc" stroke-width="6" stroke-linecap="round"/>';
    P.phasen.forEach(function (p, i) {
      var x = 110 + i * ((W - 220) / 4), on = act.indexOf(p.nr) >= 0, r = on ? 27 : 21, up = i % 2 === 0;
      h += '<g opacity="' + (act.length && !on ? 0.45 : 1) + '">';
      if (on) h += '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 7) + '" fill="none" stroke="' + VHC[i] + '" stroke-width="3" stroke-dasharray="4 4"/>';
      h += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + VHC[i] + '" stroke="#1f2a37" stroke-width="' + (on ? 2.5 : 1.5) + '"/>';
      h += '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-family="system-ui, sans-serif" font-size="' + (on ? 19 : 16) + '" font-weight="700" fill="' + (i >= 3 ? "#ffffff" : "#1f2a37") + '">0' + p.nr + "</text>";
      h += '<text x="' + x + '" y="' + (up ? 20 : 116) + '" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="' + (on ? 700 : 500) + '" fill="#1f2a37">' + esc(p.name) + "</text>";
      h += "</g>";
    });
    return h + "</svg>";
  }
  function vhChips(arr) { return (arr || []).map(function (n) { var p = P.phasen[n - 1]; return '<span class="vh-chip" style="background:' + VHC[n - 1] + ";color:" + (n >= 4 ? "#fff" : "#1f2a37") + '">0' + n + " " + esc(p.kurz) + "</span>"; }).join(""); }
  function planButton(id) {
    if (!P) return "";
    var st = id ? stepOf(id) : null, here = hereSheets();
    var sub = st && st.k ? "DS " + st.k + "/" + st.n : here.sw ? "SW " + here.sw + "/40" : "";
    return '<button class="planbtn" data-act="plan" title="Reihenplan als Sequenzdiagramm öffnen">🧭 <span>Reihenplan</span>' + (sub ? "<small>" + sub + "</small>" : "") + "</button>";
  }
  function reiheBanner(id) {
    if (!P) return "";
    var st = stepOf(id); if (!st) return "";
    var ls = P.lernsituationen[st.ro.r.id], sc = P.schritte[id] || {}; if (!ls) return "";
    var h = '<div class="ls-banner" data-act="plan" role="button" tabindex="0" title="Reihenplan öffnen">';
    h += '<div class="ls-top"><span class="ls-kicker">' + rLong(st.ro.r) + " · Gesamthandlung</span><b>" + esc(ls.titel) + '</b><span class="ls-goal">🏁 ' + esc(ls.produkt) + "</span></div>";
    h += '<div class="ls-dots">' + st.ds.planned.map(function (x, i) { return '<i class="' + (x.id === id ? "on" : i + 1 < st.k ? "past" : "") + '" title="' + esc(x.id + " " + sheetMeta(x.id).titel) + '"></i>'; }).join("") + '<i class="fin">🏁</i></div>';
    h += '<div class="ls-now">' + (st.k ? "Heute Schritt <b>" + st.k + " von " + st.n + "</b> (" + posLabel(st.k, st.n) + ")" : "Vertiefung / Reserve") + (sc.a ? ": „" + esc(sc.a) + "“" : "") + (sc.b ? ' <span class="ls-arrow">→</span> ' + esc(sc.b) : "") + "</div>";
    if (sc.vh) h += '<div class="ls-vh">Vollständige Handlung: ' + vhChips(sc.vh) + "</div>";
    return h + "</div>";
  }
  function kompHtml(ids) {
    if (!P || !ids || !ids.length) return '<span class="tier-note">Berichtigung und Fehleranalyse zu den Klausurkompetenzen</span>';
    return '<ul class="komp">' + ids.map(function (k) { var c = P.kompetenzen[k]; return c ? '<li><span class="kid">' + k + "</span> " + esc(c.text) + ' <span class="tier-note">(' + esc(c.hj) + ": " + esc(c.bereich) + ")</span></li>" : ""; }).join("") + "</ul>";
  }

  var planState = { r: null, focus: null, open: null, view: "reihe" };
  function openPlan(focusId) {
    if (!P) return;
    var here = hereSheets(), ro = (focusId && reiheOf(focusId)) || (here.ids[0] && reiheOf(here.ids[0])) || { r: C.halbjahre[0].reihen[0] };
    planState.focus = focusId || null; planState.r = ro.r.id; planState.open = focusId || here.ids[0] || null;
    closeOverlays();
    var m = document.createElement("div"); m.className = "plan-back"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "Reihenplan");
    m.innerHTML = '<div class="plan" id="planbox"></div>';
    m.addEventListener("click", function (e) { if (e.target === m) closeOverlays(); });
    document.body.appendChild(m); document.body.classList.add("noscroll");
    planState.top = true; drawPlan();
  }
  function drawPlan() {
    var box = document.getElementById("planbox"); if (!box) return;
    var rr = reiheById(planState.r), r = rr.r, ls = P.lernsituationen[r.id] || {}, ds = reiheDS(r), here = hereSheets(), hsw = hereSW();
    var h = '<div class="plan-head"><div><span class="ls-kicker">🧭 Reihenplan · Schuljahr ' + esc(P.schuljahr) + '</span><h2>' + esc(rr.h.id) + " · " + (rLong(r) + ": ") + esc(r.titel) + "</h2></div>" + pid("PLAN-" + r.id) + '<button class="btn small" data-act="closemodal">✕ Schließen</button></div>';
    h += '<div class="plan-tabs" role="tablist">' + C.halbjahre.map(function (hj) {
      return '<span class="pt-h">' + hj.id + "</span>" + hj.reihen.map(function (x) { return '<button role="tab" data-act="planreihe" data-r="' + x.id + '" aria-selected="' + (x.id === r.id) + '" class="pt ' + x.farbe + '">' + rName(x) + "</button>"; }).join("");
    }).join("") + '<button class="pt jahr" data-act="planjahr" aria-selected="' + (planState.view === "jahr") + '">📅 alle 40 Wochen</button></div>';
    // Wo sind wir?
    var hs = here.ids.length ? here.ids.map(function (i) { return '<a href="#' + i + '" data-act="planopen" data-id="' + i + '">' + esc(i.split("-")[1] + " " + sheetMeta(i).titel) + "</a>"; }).join(" und ") : "keine Doppelstunde geplant";
    h += '<div class="plan-here"><div><b>📍 Hier sind wir:</b> Schulwoche ' + hsw + " von 40 · " + esc(weekLabel(hsw, true)) + (S.plan && S.plan.here ? ' <span class="tier-note">(von Hand gesetzt)</span>' : "") + "<br>" + (here.exact ? "Diese Woche: " : "Nächste geplante Doppelstunde (SW " + here.sw + "): ") + hs + "</div>" + yearStrip(r) + "</div>";
    if (planState.view === "jahr") { box.innerHTML = h + yearTable() + planFooter(); return; }
    // Gesamthandlung
    h += '<div class="plan-ls ' + r.farbe + '"><div class="ls-kicker">Gesamthandlung (Lernsituation)</div><h3>' + esc(ls.titel || r.titel) + "</h3><p>" + esc(ls.text || "") + '</p><div class="ls-ziel"><span>🏁 Ziel der Reihe (Handlungsprodukt): <b>' + esc(ls.produkt || "") + "</b></span><p>" + esc(ls.ziel || "") + "</p></div></div>";
    // Position
    var k = 0; ds.planned.forEach(function (x, i) { if (firstWeek(x.id) <= hsw) k = i + 1; });
    var n = ds.planned.length;
    h += '<div class="plan-pos"><div class="pp-bar">' + ds.planned.map(function (x, i) { return '<i class="' + (i + 1 < k ? "past" : i + 1 === k ? "now" : "") + '"></i>'; }).join("") + '</div><div class="pp-txt">' + (n ? "Doppelstunde " + Math.max(0, k) + " von " + n + ": <b>" + posLabel(k, n) + "</b>" : "Keine Doppelstunde eingeplant") + "</div></div>";
    // Phasen der vollständigen Handlung
    var openId = planState.open && r.blaetter.indexOf(planState.open) >= 0 ? planState.open : (ds.planned[Math.max(0, k - 1)] || {}).id;
    var vh = openId && P.schritte[openId] ? P.schritte[openId].vh : [];
    h += '<div class="plan-vh"><div class="ls-kicker">Phasen der vollständigen Handlung' + (openId ? " – markiert für " + esc(openId.split("-")[1]) : "") + "</div>" + vhStrip(vh) + "</div>";
    // Sequenzdiagramm
    h += '<div class="seq" style="--c:var(--' + r.farbe + ')"><div class="seq-head"><div class="seq-time">Woche</div><div class="seq-lane">' +
      '<div class="part" style="left:16.6%"><b>:wheresoft</b><small>' + esc(ls.auftraggeber || "Auftraggeber") + "</small></div>" +
      '<div class="part kurs" style="left:50%"><b>:WG12</b><small>Ihr Kurs</small></div>' +
      '<div class="part prod" style="left:83.4%"><b>:' + esc((ls.produkt || "Produkt").split(" ")[0]) + "</b><small>" + esc(ls.produkt || "") + "</small></div></div></div>";
    h += '<div class="seq-body">';
    ds.planned.forEach(function (x, i) { h += seqRow(x.id, i + 1, n, hsw); });
    h += '<div class="seq-row goal"><div class="seq-time">🏁</div><div class="seq-lane"><div class="msg back" style="left:16.6%;right:16.6%"><span class="lbl"><b>Handlungsprodukt übergeben:</b> ' + esc(ls.produkt || "") + "</span></div></div></div>";
    if (ds.reserve.length) {
      h += '<div class="seq-sep">Vertiefung und Reserve (nicht eingeplant)</div>';
      ds.reserve.forEach(function (x) { h += seqRow(x.id, 0, n, hsw); });
    }
    h += "</div></div>";
    box.innerHTML = h + planFooter();
    var cur = box.querySelector(".seq-row.open") || box.querySelector(".seq-row.now");
    if (planState.top) { planState.top = false; box.scrollTop = 0; if (box.parentNode) box.parentNode.scrollTop = 0; } // Version 14: beim Öffnen oben landen
    else if (cur) setTimeout(function () { cur.scrollIntoView({ block: "center" }); }, 40);
  }
  function seqRow(id, k, n, hsw) {
    var meta = sheetMeta(id), sc = P.schritte[id] || {}, w = weeksOf(id), fw = w.length ? Math.min.apply(null, w) : null;
    var cls = !fw ? "reserve" : w.indexOf(hsw) >= 0 ? "now" : fw < hsw ? "past" : "next";
    if (planState.focus === id) cls += " focus";
    if (planState.open === id) cls += " open";
    var st = SB(id).st;
    var h = '<div class="seq-row ' + cls + '" data-id="' + id + '"><div class="seq-time">' + (fw ? "<b>SW " + w.join(", ") + "</b><small>" + esc(w.map(function (x) { return weekLabel(x); }).join(", ")) + "</small>" : "<small>Reserve</small>") +
      (cls.indexOf("now") >= 0 ? '<span class="here-tag">📍 jetzt</span>' : cls.indexOf("past") >= 0 ? '<span class="done-tag">✓</span>' : "") + "</div>";
    h += '<div class="seq-lane" data-act="planrow" data-id="' + id + '" role="button" tabindex="0" aria-expanded="' + (planState.open === id) + '">';
    h += '<div class="msg" style="left:16.6%;right:50%"><span class="lbl">' + (sc.a ? "„" + esc(sc.a) + "“" : esc(meta.titel)) + "</span></div>";
    h += '<div class="act-bar" style="left:50%"></div>';
    h += '<div class="msg m2" style="left:50%;right:16.6%"><span class="lbl"><code>' + esc(id.split("-")[1]) + " " + esc(meta.fn || "") + "()</code>" + (sc.b ? "<small>" + esc(sc.b) + "</small>" : "") + "</span></div>";
    h += '<div class="vh-dots">' + (sc.vh || []).map(function (p) { return '<i style="background:' + VHC[p - 1] + '" title="' + esc(P.phasen[p - 1].name) + '"></i>'; }).join("") + "</div>";
    h += "</div></div>";
    if (planState.open === id) {
      var sh = prepare(id);
      h += '<div class="seq-detail"><div class="sd-grid"><div>';
      h += "<h4>" + esc(id) + " · " + esc(meta.titel) + "</h4>";
      h += '<div class="chips"><span class="chip">' + ({ K: "Kern", V: "Vertiefung", S: "Selbstlernblatt" }[meta.art] || "Begleitblatt") + "</span>" + (k ? '<span class="chip">Schritt ' + k + " von " + n + "</span>" : "") + '<span class="chip">Lernstand: ' + STATUS[st] + "</span></div>";
      if (sh && sh.situation) h += '<p><b>Teilhandlung der Stunde (Lernsituation):</b> ' + fmt(sh.situation) + "</p>";
      if (sh && sh.ziel) h += '<p><b>Ziel:</b> ' + fmt(sh.ziel) + "</p>";
      if (sc.b) h += "<p><b>Beitrag zum Handlungsprodukt:</b> " + esc(sc.b) + "</p>";
      h += "<p><b>Vollständige Handlung:</b> " + vhChips(sc.vh) + "</p>";
      if (fw && P.wochenNotiz) w.forEach(function (x) { if (P.wochenNotiz[x]) h += '<p class="tier-note">SW ' + x + ": " + esc(P.wochenNotiz[x]) + "</p>"; });
      h += "</div><div><b>Kompetenzen laut Bildungsplan</b>" + kompHtml(sc.k) + "</div></div>";
      h += '<div class="actions"><a class="btn primary" href="#' + id + '" data-act="planopen" data-id="' + id + '">Lerneinheit öffnen</a>';
      if (teacher()) {
        if (fw) {
          h += '<button class="btn small" data-act="pmove" data-id="' + id + '" data-d="-1">◀ 1 Woche früher</button><button class="btn small" data-act="pmove" data-id="' + id + '" data-d="1">1 Woche später ▶</button>';
          h += '<button class="btn small" data-act="pshift" data-id="' + id + '" title="Dieses und alle späteren Lerneinheiten eine Woche nach hinten">⏩ ab hier alles +1 Woche</button>';
          h += '<button class="btn small" data-act="phere" data-sw="' + fw + '">📍 Hier sind wir</button><button class="btn small" data-act="punplan" data-id="' + id + '">aus dem Plan nehmen</button>';
        } else h += '<button class="btn small" data-act="pplan" data-id="' + id + '">einplanen …</button>';
      }
      h += "</div></div>";
    }
    return h;
  }
  function yearStrip(r) {
    var hsw = hereSW(), mine = {};
    if (r) r.blaetter.forEach(function (id) { weeksOf(id).forEach(function (x) { mine[x] = 1; }); });
    var h = '<div class="year" aria-label="Schuljahr in 40 Wochen">';
    P.wochen.forEach(function (w) {
      var ids = sheetsInWeek(w.sw), t = "SW " + w.sw + " · " + weekLabel(w.sw, true) + (ids.length ? " · " + ids.join(", ") : "") + (w.hinweis ? " · " + w.hinweis : "");
      h += '<i class="' + (w.sw < hsw ? "past" : w.sw === hsw ? "now" : "") + (mine[w.sw] ? " mine" : "") + (w.sw === 22 ? " hj" : "") + '" title="' + esc(t) + '"></i>';
      (P.ferien || []).forEach(function (f) { if (f.nach === w.sw) h += '<b class="fer" title="' + esc(f.text) + '"></b>'; });
    });
    return h + '</div><div class="year-leg"><span>SW 1</span><span>12.1 | 12.2</span><span>SW 40</span></div>';
  }
  function yearTable() {
    var hsw = hereSW(), h = '<div class="tbl year-table"><table><thead><tr><th>SW</th><th>Woche</th><th>Lerneinheit</th><th>Hinweis</th></tr></thead><tbody>';
    P.wochen.forEach(function (w) {
      var ids = sheetsInWeek(w.sw);
      h += '<tr class="' + (w.sw === hsw ? "now" : w.sw < hsw ? "past" : "") + '"><td><b>' + w.sw + "</b>" + (w.sw === hsw ? " 📍" : "") + '</td><td class="mono">' + esc(weekLabel(w.sw, true)) + "</td><td>" +
        ids.map(function (i) { return '<a href="#' + i + '" data-act="planopen" data-id="' + i + '">' + esc(i) + "</a> " + esc(sheetMeta(i).titel); }).join("<br>") + "</td><td>" + esc([w.hinweis, P.wochenNotiz && P.wochenNotiz[w.sw]].filter(Boolean).join(" · ")) +
        (teacher() ? ' <button class="btn small" data-act="phere" data-sw="' + w.sw + '" title="Hier sind wir">📍</button>' : "") + "</td></tr>";
      (P.ferien || []).forEach(function (f) { if (f.nach === w.sw) h += '<tr class="fer"><td colspan="4">🏖️ ' + esc(f.text) + "</td></tr>"; });
    });
    return h + "</tbody></table></div>";
  }
  function planFooter() {
    var h = '<div class="plan-foot">';
    h += '<p class="tier-note" style="margin:0">Der Plan folgt dem Vorschlag „Stand November 2026“ aus den Lösungen. ' + (teacher() ? "Verschieben Sie Lerneinheiten in den Zeilen (Lehrkraft-Modus). Änderungen bleiben auf diesem Gerät; sichern Sie sie als Datei." : "Im Lehrkraft-Modus lässt sich der Plan anpassen.") + "</p>";
    if (teacher()) h += '<div class="actions"><button class="btn small" data-act="pauto">📍 automatisch nach Datum</button><button class="btn small" data-act="pexport">⬇ Plan sichern</button><label class="btn small">⬆ Plan laden<input type="file" id="pimport" accept=".json" hidden></label><button class="btn small" data-act="preset">Vorschlag wiederherstellen</button></div>';
    return h + "</div>";
  }
  function setBel(id, weeks) { S.plan = S.plan || {}; S.plan.bel = S.plan.bel || {}; S.plan.bel[id] = weeks && weeks.length ? (weeks.length === 1 ? weeks[0] : weeks) : null; save(); }
  ACT.plan = function () { openPlan(currentSheet()); };
  ACT.planreihe = function (el) { planState.r = el.dataset.r; planState.view = "reihe"; planState.open = null; drawPlan(); };
  ACT.planjahr = function () { planState.view = planState.view === "jahr" ? "reihe" : "jahr"; drawPlan(); };
  ACT.planrow = function (el) { planState.open = planState.open === el.dataset.id ? null : el.dataset.id; drawPlan(); };
  ACT.planopen = function (el, e) { e.preventDefault(); closeOverlays(); location.hash = "#" + el.dataset.id; };
  ACT.pmove = function (el) { var id = el.dataset.id, d = +el.dataset.d; setBel(id, weeksOf(id).map(function (x) { return Math.max(1, Math.min(40, x + d)); })); drawPlan(); };
  ACT.pshift = function (el) {
    var from = firstWeek(el.dataset.id), b = planBel();
    Object.keys(b).forEach(function (id) { var w = weeksOf(id); if (w.some(function (x) { return x >= from; })) setBel(id, w.map(function (x) { return x >= from ? Math.min(40, x + 1) : x; })); });
    toast("Ab SW " + from + " alles eine Woche nach hinten"); drawPlan();
  };
  ACT.phere = function (el) { S.plan = S.plan || {}; S.plan.here = +el.dataset.sw; save(); toast("Hier sind wir: SW " + el.dataset.sw); drawPlan(); };
  ACT.pauto = function () { if (S.plan) delete S.plan.here; save(); toast("Position wieder nach Datum"); drawPlan(); };
  ACT.punplan = function (el) { setBel(el.dataset.id, []); drawPlan(); };
  ACT.pplan = function (el) { var v = parseInt(prompt("In welche Schulwoche (1–40)?", String(hereSW() || 1)), 10); if (v >= 1 && v <= 40) { setBel(el.dataset.id, [v]); drawPlan(); } };
  ACT.preset = function () { if (confirm("Alle Änderungen am Plan verwerfen und den Vorschlag wiederherstellen?")) { delete S.plan; save(); drawPlan(); } };
  ACT.pexport = function () { download(new Blob([JSON.stringify({ app: NAME, schuljahr: P.schuljahr, belegung: planBel(), hier: S.plan && S.plan.here || null }, null, 1)], { type: "application/json" }), "reihenplan-" + P.schuljahr.replace("/", "-") + ".json"); };
  document.addEventListener("change", function (e) {
    if (e.target.id !== "pimport") return;
    var f = e.target.files[0]; if (!f) return; var rd = new FileReader();
    rd.onload = function () { try { var j = JSON.parse(rd.result); S.plan = { bel: j.belegung || {}, here: j.hier || undefined }; save(); toast("Plan geladen"); drawPlan(); } catch (x) { toast("Datei nicht lesbar"); } };
    rd.readAsText(f);
  });

  /* ==========================================================
     Bildaufträge, Glossar, Einstellungen
     ========================================================== */
  function allPrompts() {
    var out = [];
    allSheets().filter(function (id) { return D[id]; }).forEach(function (id) {
      var sh = D[id];
      function scan(blocks, where) { (blocks || []).forEach(function (b) { if (b.t === "img") out.push({ sheet: id, where: where, b: b }); if (b.blocks) scan(b.blocks, where); }); }
      if (sh.bild) out.push({ sheet: id, where: "Situation", b: Object.assign({ t: "img" }, sh.bild) });
      (sh.info || []).forEach(function (s, i) { scan(s.blocks, "Information " + (i + 1)); });
      (sh.aufgaben || []).forEach(function (t) { scan(t.blocks, "Aufgabe " + t.nr); });
    });
    return out;
  }
  function findPrompt(bid) { return allPrompts().filter(function (p) { return p.b.id === bid; })[0]; }
  function promptText(p) { return p.b.prompt + "\n\nFormat: " + (p.b.format || "16:9, mindestens 1600 × 900 Pixel") + ". Dateiname: " + p.b.id + ".png"; }
  function renderImages() {
    document.title = "Bildaufträge";
    var list = allPrompts();
    var h = topbar([["Start", "#karte"], ["Bildaufträge", "#bilder"]]) + "<main><div class=\"page-head\"><h1>Bildaufträge</h1>" + pid("BILDER") + "</div>";
    h += '<p class="lead">Jeder Prompt hat eine feste Bild-ID. Lassen Sie das Bild von einer Bild-KI erzeugen und speichern Sie es unter genau diesem Namen im Ordner <code>img/</code>, zum Beispiel <code>img/IMG-12.1-E08-01.png</code>. Die Plattform setzt es dann automatisch an die richtige Stelle. Erlaubt sind .png, .jpg und .webp.</p>';
    h += '<div class="actions"><a class="btn primary" href="downloads/Bildauftraege.docx" download>⬇ Liste als Word-Datei</a><button class="btn" data-act="copyallprompts">Alle Prompts kopieren</button></div>';
    h += '<div class="box tipp"><span class="bt">So kommen die Bilder in die Plattform</span><ol><li>Liste herunterladen und die Prompts in einem Bildwerkzeug Ihrer Wahl verwenden.</li><li>Jedes Bild unter seiner ID speichern, zum Beispiel <code>IMG-12.2-E09-01.png</code>.</li><li>Die Bilder mit ihren IDs zurückgeben (an Claude oder direkt in den Ordner <code>img/</code> hochladen). Die Plattform setzt sie automatisch an die richtige Stelle.</li></ol></div>';
    h += '<p class="tier-note">' + list.length + " Bildaufträge, davon " + list.filter(function (p) { return window.IMAGES && window.IMAGES[p.b.id]; }).length + " schon mit Bild.</p>";
    list.forEach(function (p) {
      h += '<section class="block"><div class="block-head"><h2 class="mono" style="font-size:18px">' + esc(p.b.id) + '</h2><span class="tier-note">' + esc(p.sheet) + " · " + esc(p.where) + '</span><span class="spacer"></span><a class="btn small" href="#' + p.sheet + '">zur Lerneinheit</a></div>';
      h += '<div class="code"><pre style="white-space:pre-wrap">' + esc(promptText(p)) + '</pre><button class="copy" data-act="copyprompt" data-id="' + esc(p.b.id) + '">kopieren</button></div>';
      h += '<p class="tier-note">Alternativtext: ' + esc(p.b.alt || "") + '</p><figure class="fig imgslot" data-img="' + esc(p.b.id) + '" data-alt="' + esc(p.b.alt || "") + '" data-cap="vorhanden"></figure></section>';
    });
    app.innerHTML = h + "</main>"; afterRender(null);
  }
  ACT.copyallprompts = function () { copy(allPrompts().map(function (p) { return "### " + p.b.id + "\n" + promptText(p); }).join("\n\n"), "Alle Prompts kopiert"); };

  function renderDownloads() {
    document.title = "Lerneinheiten";
    var L = window.DOWNLOADS || {};
    var h = topbar([["Start", "#karte"], ["Lerneinheiten", "#downloads"]]) + '<main><div class="page-head"><h1>Lerneinheiten zum Herunterladen</h1>' + pid("DOWNLOADS") + "</div>";
    h += '<p class="lead">Jede Lerneinheit als Word-Datei, genau wie in der gedruckten Mappe. Die interaktive Fassung auf dieser Seite weicht an manchen Stellen ab, zum Beispiel durch zusätzliche Tipps und den Kurztest.</p>';
    C.halbjahre.forEach(function (hj) {
      h += '<section class="block"><div class="block-head"><h2>' + esc(hj.titel) + "</h2></div>";
      if (L[hj.id + "-Uebersicht"]) h += '<p><a href="' + dl(hj.id + "-Uebersicht") + '" download>⬇ Übersicht: So sind die Lerneinheiten aufgebaut, Materialliste</a></p>';
      hj.reihen.forEach(function (r) {
        h += '<h3 class="sub">' + (rLong(r) + ": ") + esc(r.titel) + '</h3><div class="tbl"><table><tbody>';
        r.blaetter.forEach(function (id) {
          h += "<tr><td class=\"mono\" style=\"width:7em\">" + esc(id) + '</td><td><a href="#' + id + '">' + esc(sheetMeta(id).titel) + "</a></td><td style=\"width:9em\">" + (dl(id) ? '<a href="' + dl(id) + '" download>⬇ Word</a>' : "–") + "</td></tr>";
        });
        h += "</tbody></table></div>";
      });
      h += "</section>";
    });
    app.innerHTML = h + "</main>";
  }
  function renderGlossary() {
    document.title = "Glossar";
    var h = topbar([["Start", "#karte"], ["Glossar", "#glossar"]]) + '<main><div class="page-head"><h1>Glossar</h1>' + pid("GLOSSAR") + "</div><section class=\"block\"><dl class=\"wortspeicher\" style=\"font-size:17px\">";
    Object.keys(C.glossar).sort(function (a, b) { return a.localeCompare(b, "de"); }).forEach(function (k) { h += "<dt>" + esc(k) + "</dt><dd>" + esc(C.glossar[k]) + "</dd>"; });
    app.innerHTML = h + "</dl></section></main>";
  }

  function renderSettings() {
    document.title = "Einstellungen";
    var h = topbar([["Start", "#karte"], ["Einstellungen", "#einstellungen"]]) + '<main><div class="page-head"><h1>Einstellungen</h1>' + pid("EINSTELLUNGEN") + "</div>";
    if (CFG.lehrkraft) {
      h += '<section class="block"><div class="block-head"><h2>Lehrkraft-Modus</h2></div><p>Zeigt Planung, Ablauf, QA-Check, Lösungen, Anforderungsbereiche und Bildaufträge.' + (CFG.mode === "github" ? " <b>Hinweis:</b> In der GitHub-Version kann jede Person mit dem Link diesen Modus einschalten. Für Klassenarbeiten nutzen Sie bitte die Moodle-Fassung oder drucken die Überprüfung vorher aus." : "") + "</p>";
      h += '<label style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="setT"' + (S.p.t ? " checked" : "") + "> Lehrkraft-Modus einschalten</label></section>";
    }
    if (CFG.lehrkraft) h += '<section class="block"><div class="block-head"><h2>Adresse für QR-Codes</h2></div><p>QR-Codes auf Ausdrucken führen zu dieser Adresse. ' + (CFG.mode === "github" ? "Auf GitHub wird sie automatisch erkannt." : "") + '</p><input class="ans" id="setBase" placeholder="https://ihr-name.github.io/wi-plattform/" value="' + esc(S.p.base || "") + '"><p class="tier-note">Aktuell verwendet: ' + esc(baseUrl() || "keine") + "</p></section>";
    h += '<section class="block"><div class="block-head"><h2>Lernstand</h2></div><p>Ihr Lernstand wird ' + (window.SCORM && SCORM.active() ? "in Moodle" : "nur in diesem Browser auf diesem Gerät") + " gespeichert. Sie können ihn sichern und auf einem anderen Gerät wieder laden.</p>";
    h += '<div class="actions"><button class="btn" data-act="exportstate">⬇ Lernstand sichern</button><label class="btn">⬆ Lernstand laden<input type="file" id="importstate" accept=".json" hidden></label><button class="btn" data-act="resetstate">Lernstand löschen</button></div></section>';
    if (CFG.lehrkraft) h += pcheckHtml();
    h += '<section class="block"><div class="block-head"><h2>Notenschlüssel</h2></div><p>Wie im Abitur: Prozent der Gesamtpunktzahl.</p><div class="tbl"><table class="notentabelle"><tr><th>Notenpunkte</th>' + C.notenschluessel.map(function (g) { return "<td>" + g[0] + "</td>"; }).join("") +
      "</tr><tr><th>Note</th>" + C.notenschluessel.map(function (g) { return "<td>" + g[2] + "</td>"; }).join("") + "</tr><tr><th>ab %</th>" + C.notenschluessel.map(function (g) { return "<td>" + g[1] + "</td>"; }).join("") + "</tr></table></div></section>";
    h += '<p class="tier-note">' + esc(NAME) + " · Version " + esc(CFG.version || "Prototyp") + " · " + esc(CFG.mode === "scorm" ? "Moodle" : "GitHub") + "</p></main>";
    app.innerHTML = h;
    var t = document.getElementById("setT"); if (t) t.addEventListener("change", function () { S.p.t = t.checked; save(); toast(t.checked ? "Lehrkraft-Modus an" : "Lehrkraft-Modus aus"); renderSettings(); });
    if (CFG.lehrkraft) document.getElementById("setBase").addEventListener("change", function (e) { S.p.base = e.target.value.trim(); save(); renderSettings(); });
    document.getElementById("importstate").addEventListener("change", function (e) {
      var f = e.target.files[0]; if (!f) return; var r = new FileReader();
      r.onload = function () { try { var s = JSON.parse(r.result); if (s && s.b) { S = s; S.p = S.p || { n: 2, s: 2, u: 2 }; S.ui = S.ui || {}; initKurs(); save(); toast("Lernstand geladen"); renderSettings(); } } catch (x) { toast("Datei nicht lesbar"); } };
      r.readAsText(f);
    });
  }
  ACT.exportstate = function () { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" })); a.download = "lernstand-wirtschaftsinformatik.json"; a.click(); };
  /* Zurücksetzen löscht nur den Lernstand (Antworten, Einschätzungen, SQL-Labor). Einstellungen, Kurswahl und Reihenplan bleiben. */
  ACT.resetstate = function () { if (confirm("Lernstand wirklich löschen? Antworten und Einschätzungen in allen Lerneinheiten werden gelöscht. Einstellungen und Reihenplan bleiben erhalten. Das kann nicht rückgängig gemacht werden.")) { S.b = {}; delete S.lab; save(); toast("Lernstand gelöscht"); renderSettings(); } };

  window.addEventListener("afterprint", function () { document.querySelectorAll(".print-head").forEach(function (x) { x.style.display = "none"; }); });

  /* ==========================================================
     Version 3: roter Faden, Stundenaufbau mit Problemeinstieg und Präsentation,
     45-Minuten-Fassung, fixierte Kopfzeile mit Fortschritt, Kurse WG12a/WG12b
     (Diese Funktionen ersetzen gleichnamige frühere Fassungen.)
     ========================================================== */
  var DK = window.DIDAKTIK || { haupt: {}, blatt: {} };
  S.p.d = S.p.d === 45 ? 45 : 90;
  (function () { var q = new URLSearchParams(location.search); if (q.get("d") === "45") S.p.d = 45; })();
  /* Schülerversion: keine Klassen (WG12a/WG12b), sondern ein gemeinsamer Plan in der Reihenfolge P.folge */
  var KLASSEN = P && P.klassen ? (CFG.lehrkraft ? Object.keys(P.klassen) : ["Kurs"]) : [];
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
  function applyDK(id, sh) { var d = dk(id); sh._id = id; if (d.tls) sh.situation = tri(d.tls); (sh.aufgaben || []).forEach(function (t) { if (!(t.hints || []).length) t.hints = autoHints(id, sh, t); }); }
  /* Gestufte Tipps für Aufgaben ohne eigene Tipps: 1. Wo steht es? 2. So gehen Sie vor. */
  function plainTxt(v) { v = v && typeof v === "object" && !Array.isArray(v) ? v.s : v; return String(v || "").replace(/[`*\[\]|]/g, " "); }
  function blockTxt(bs) { return (bs || []).map(function (b) { return plainTxt(b.x) + " " + (b.items || []).map(plainTxt).join(" ") + " " + (b.code || "") + " " + blockTxt(b.blocks); }).join(" "); }
  function words(t) { return (t.toLowerCase().match(/[a-zäöüß][a-zäöüß0-9]{4,}/g) || []).filter(function (w) { return !/^(diese|einer|einen|eines|welche|werden|nicht|sollen|schreiben|aufgabe|ihre|ihren|ihrer|sowie|danach|zuerst|beide|jeweils|folgende)$/.test(w); }); }
  function autoHints(id, sh, t) {
    var tx = plainTxt(t.title) + " " + plainTxt(t.x) + " " + (t.items || []).map(function (it) { return plainTxt(it.q); }).join(" "), W = words(tx), best = -1, bi = -1;
    (sh.info || []).forEach(function (sec, i) { var sw = words(plainTxt(sec.title) + " " + blockTxt(sec.blocks)), sc = 0; W.forEach(function (w) { if (sw.indexOf(w) >= 0) sc++; }); if (sc > best) { best = sc; bi = i; } });
    var h = [];
    if (bi >= 0 && best > 0) {
      var sec = sh.info[bi], mk = (sec.blocks || []).filter(function (b) { return b.t === "box" && b.kind === "merke"; })[0];
      h.push("**Wo steht das?** Lesen Sie noch einmal Abschnitt " + (bi + 1) + " „" + plainTxt(sec.title).trim() + "“ in der Information." + (mk ? " Merke: " + plainTxt(mk.x || (mk.items || []).join(" ")).trim().slice(0, 220) : ""));
    }
    var T = plainTxt(t.title) + " " + plainTxt(t.x), db = id.indexOf("12.2") === 0;
    var P = [[/vorhersagen|Was kommt zurück|Ausgabe/i, "Gehen Sie das Programm Zeile für Zeile durch. Notieren Sie nach jeder Anweisung den Wert jeder Variablen. `println` beginnt danach eine neue Zeile, `print` nicht."],
      [/Wertetabelle|verfolgen|nachverfolgen|Ablauf/i, "Legen Sie eine Tabelle an: eine Spalte je Variable, eine Zeile je ausgeführter Anweisung oder Schleifendurchlauf. Prüfen Sie vor jedem Durchlauf die Bedingung."],
      [/Lücke/i, "Überlegen Sie bei jeder Lücke: Fehlt ein Datentyp, ein Name, ein Wert, ein Schlüsselwort oder ein Aufruf? Vergleichen Sie mit dem Beispiel in der Information."],
      [/Fehler|Denkfehler|Experiment|absichtlich/i, db ? "Prüfen Sie systematisch: Schreibweise der Schlüsselwörter, Hochkommas bei Texten, Kommas und Klammern, Bedingungen hinter WHERE und die Reihenfolge der Klauseln. Die Fehlermeldung nennt oft die Stelle." : "Prüfen Sie systematisch: Groß- und Kleinschreibung, Semikolon und Klammern, passende Datentypen, Logik (Reihenfolge, Bedingungen). Die Fehlermeldung nennt die Zeile."],
      [/sortieren|Reihenfolge/i, "Was muss zuerst passieren? Suchen Sie die Zeile, die alles vorbereitet, und die Zeile, die zwingend am Ende steht. Ordnen Sie dann den Rest dazwischen."],
      [/Normalform|normal/i, "Prüfen Sie der Reihe nach: Steht in jedem Feld nur ein Wert (1NF)? Hängt jedes Attribut vom ganzen Schlüssel ab (2NF)? Hängt ein Attribut von einem Nicht-Schlüssel ab (3NF)?"],
      [/ER-|Diagramm|Kardinal|Beziehung|Entit|Modell/i, db ? "Substantive werden Entitätstypen, Eigenschaften werden Attribute, Verben werden Beziehungen. Für die Kardinalität fragen Sie in beide Richtungen: „Wie viele … hat ein …?“" : "Lesen Sie das Diagramm von oben nach unten: Klassenname, Attribute (Name: Typ), Methoden (Parameter, Rückgabetyp). Sichtbarkeit: - privat, + öffentlich."],
      [/Relationenmodell|Tabellen|Schlüssel/i, "Wenden Sie die drei Regeln an: Entitätstyp → Tabelle; bei 1:n wandert der Schlüssel zur n-Seite; n:m wird eine eigene Tabelle mit beiden Schlüsseln."],
      [/Abfrage|SQL|Frage|Kennzahl|Gruppier|verbinden|JOIN|Werbe|Bericht|anlegen|einfügen|ändern|löschen/i, db ? "Klären Sie vor dem Schreiben: Welche Spalten (SELECT)? Aus welcher Tabelle (FROM)? Welche Zeilen (WHERE)? Brauchen Sie Gruppen (GROUP BY) oder eine zweite Tabelle (JOIN)? Prüfen Sie dann mit „▶ Ausführen“." : null],
      [/Begründ|Entscheid|Wozu|Warum|beurteil|Was passiert ohne/i, "Nennen Sie zuerst Ihre Entscheidung. Stützen Sie sie mit einem Fachbegriff und einem Beispiel aus der wheresoft GmbH: „…, weil …“."],
      [/zuordnen|Begriffe|oder|Welche|richtig/i, "Lesen Sie die Merke-Kästen der Information noch einmal. Ordnen Sie zuerst die Fälle zu, bei denen Sie sicher sind, und schließen Sie dann aus."],
      [/programm|schreib|anleg|erweiter|erfass|BlueJ|Methode|Klasse|testen|Liste|Konstruktor/i, "Gehen Sie in Schritten vor: 1. Was soll herauskommen? 2. Welche Attribute oder Variablen brauchen Sie? 3. Kopf der Klasse oder Methode schreiben. 4. Rumpf ergänzen. 5. Mit ▶ Ausführen testen und mit dem Beispiel vergleichen."]];
    for (var i = 0; i < P.length; i++) if (P[i][1] && P[i][0].test(T)) { h.push("**So gehen Sie vor:** " + P[i][1]); break; }
    if (h.length < 2) h.push("**So gehen Sie vor:** Lesen Sie die Aufgabe zweimal und markieren Sie den Operator (z. B. „erläutern“, „programmieren“). Was genau soll am Ende dastehen?");
    return h;
  }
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
      if (soloMode()) st = f.id === CFG.sheet ? "now" : erledigtSolo(f.id) ? "done" : !w.length || Math.max.apply(null, w) < hsw ? "res" : "open";
      return { id: f.id, t: f.t, st: st };
    });
  }
  function fertigList(rid, curId) {
    return '<ol class="ls-fertig">' + milestones(rid).map(function (m) {
      var ic = m.id === curId ? "➜" : m.st === "done" ? "✓" : m.st === "now" ? "📍" : m.st === "res" ? "＋" : "○";
      return '<li class="' + m.st + (m.id === curId ? " cur" : "") + '"><span class="ic">' + ic + '</span><a href="#' + m.id + '"><code>' + esc(m.id.split("-")[1]) + "</code></a> " + esc(m.t) + (m.st === "res" && m.t.indexOf("(Vertiefung)") < 0 ? ' <span class="tier-note">(Vertiefung)</span>' : "") + "</li>";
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
    keys.forEach(function (k, i) { if (!m[i]) return; if (!has[k]) { spare += m[i]; return; } out.push({ k: k, l: (!teacher() && PH12S[k]) || PH_LABEL[k], m: m[i] }); });
    var a = out.filter(function (x) { return x.k === "A"; })[0] || out.filter(function (x) { return x.k === "I"; })[0];
    if (a) a.m += spare;
    return out;
  }
  function mins(id, sh, k) { var x = ablauf(id, sh).filter(function (s) { return s.k === k; })[0]; return x ? x.m : 0; }
  function timeline(id, sh) {
    var steps = ablauf(id, sh), total = steps.reduce(function (s, x) { return s + x.m; }, 0);
    return '<div class="timeline">' + steps.map(function (s, i) {
      return '<a class="tl-' + (i % 7) + '" href="#' + id + "-" + s.k + '" data-act="jump" data-to="' + id + "-" + s.k + '" data-ph="' + s.k + '" style="flex:' + s.m + '">' + esc(s.l) + "<small>" + s.m + " Min.</small></a>"; }).join("") +
      '</div><div class="timeline-note">' + (D45() ? "Einzelstunde" : "Doppelstunde") + ": " + total + " Minuten" + (D45() ? "" : " Inhalt (dazu etwa 15 Minuten für die Laptops)") + ". Ihr Aufgabenpfad heute: ca. " + pathMinutes(id, sh) + " Min.</div>";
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
    var hc = id ? S.ui.hc : 0; // Kopfzeile einklappen gibt es nur in der Lerneinheit: Andere Seiten haben keine Einstellungszeile
    var h = '<header class="topbar no-print' + (hc ? " compact" : "") + '" id="topbar"><div class="hb-row1">';
    if (solo) h += '<span class="brand">' + logo() + "<span>" + esc(NAME) + "<small>Wirtschaftsinformatik · WG12</small></span></span>";
    else h += '<a class="brand" href="#karte">' + logo() + "<span>" + esc(NAME) + "<small>Wirtschaftsinformatik · WG12</small></span></a>";
    h += wsBrand();
    if ((crumbs || []).length) h += '<nav class="crumbs" aria-label="Pfad">' + (crumbs || []).map(function (c, i, arr) {
      return (i ? '<span class="sep">›</span>' : "") + (i === arr.length - 1 ? '<span class="here" title="' + esc(c[0]) + '">' + esc(c[0]) + "</span>" : '<a href="' + c[1] + '" title="' + esc(c[0]) + '">' + esc(c[0]) + "</a>");
    }).join("") + "</nav>";
    h += '<span class="spacer"></span>';
    if (window.SCORM && SCORM.active() && SCORM.studentName()) h += '<span class="hello">Hallo, ' + esc(SCORM.studentName()) + "</span>";
    if (!solo) h += kursSeg();
    if (teacher()) h += solo ? '<span class="teacher-flag">Lehrkraft</span>' : lkMenu();
    /* Moodle-Paket einer 12.2-Lerneinheit: Das SQL-Labor mit der Datenbank dieser Reihe ist erreichbar. */
    if (scormLab()) h += location.hash.replace(/^#\/?/, "") === "sql"
      ? '<a class="iconbtn" href="#' + esc(CFG.sheet) + '" title="Zurück zur Lerneinheit">📄 <span class="hide-sm">Zur Lerneinheit</span></a>'
      : '<a class="iconbtn" href="#sql" title="SQL-Labor: die Datenbank dieser Reihe im Browser ausprobieren">🗄️ <span class="hide-sm">SQL-Labor</span></a>';
    if (!solo) {
      if (MS) h += '<a class="iconbtn hide-xs" href="#sql" title="SQL-Labor: Datenbanken im Browser ausprobieren">🗄️ <span class="hide-sm">SQL</span></a>';
      if (!id) h += '<a class="iconbtn hide-xs" href="#karte" title="Zur Startseite">🏠 <span class="hide-sm">Start</span></a>';
      h += '<a class="iconbtn" href="#einstellungen" title="Einstellungen">⚙️</a>';
    }
    h += '<img class="schullogo hide-sm" src="img/schullogo.png" alt="Berufskolleg Bachstraße">';
    if (id) h += '<button class="iconbtn hb-collapse" data-act="hbcollapse" title="' + (hc ? "Kopfzeile ausklappen" : "Kopfzeile einklappen") + '" aria-label="Kopfzeile ein- oder ausklappen">' + (hc ? "▾" : "▴") + "</button>";
    h += "</div>";
    if (id && !hc) h += '<div class="hb-row2">' + controls(id) + "</div>";
    if (P && !solo) h += '<div class="hb-row3">' + progressBar(id) + "</div>";
    if (P && !solo && S.ui.ls && !hc) h += lsPanel(id);
    /* Leiste mit den Lerneinheiten der Reihe: zugeklappt, ein flacher Pfeil in der Mitte klappt sie auf */
    var offen = id ? S.ui.strip : S.ui.strip0; // Lerneinheit und Startseite merken sich die Leiste getrennt; beide starten zugeklappt
    if (P || solo) h += '<button class="strip-tg no-print" data-act="striptg" aria-expanded="' + !!offen + '" title="' + (offen ? "Lerneinheiten der Reihe ausblenden" : "Lerneinheiten der Reihe einblenden") + '" aria-label="Lerneinheiten der Reihe ein- oder ausblenden">' + (offen ? "▴" : "▾") + "</button>";
    return h.replace('<header class="topbar no-print', '<header class="topbar no-print' + ((P || solo) && !offen ? " strip-zu" : "")) + "</header>";
  }
  function controls(id) {
    function seg(key, labels, title, vals) {
      vals = vals || [1, 2, 3];
      return '<span class="ctl"><span>' + title + '</span><span class="seg" role="group" aria-label="' + title + '">' + vals.map(function (v) {
        return '<button data-act="pref" data-k="' + key + '" data-v="' + v + '" aria-pressed="' + (S.p[key] === v) + '">' + labels[v] + "</button>"; }).join("") + "</span></span>";
    }
    var DUR = {}; DUR[90] = "90 Min."; DUR[45] = "45 Min.";
    var h = '<div class="controls no-print"><span class="navgrp">' + (soloMode() ? '<button class="planbtn kartebtn" data-act="ueberblick" title="Alle Reihen des Schuljahres – und wo Sie gerade stehen">🗺️ <span>Überblick</span></button>' : '<a class="planbtn kartebtn" href="#karte" title="Zur Startseite: aktuelle Lerneinheit und alle Aufträge des Schuljahres">🏠 <span>Startseite</span></a>') + planButton(id) + "</span>" + seg("n", NIV, "Niveau") + seg("s", SPR, "Sprache") + seg("u", UMF, "Umfang") + seg("d", DUR, "Dauer", [90, 45]);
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
    h += '<button class="hb-ls" data-act="lstoggle" aria-expanded="' + !!S.ui.ls + '" title="Gesamthandlung ein- oder ausblenden"><span class="hb-r">' + rName(r) + "</span><span class=\"hb-lt\">" + esc(ls.titel || r.titel) + "</span> " + (S.ui.ls ? "▴" : "▾") + "</button>";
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
    h += '<div class="pop-s ' + s + '">' + stl + " · Lernstand: " + STATUS[SB(id).st] + '</div><a class="btn small primary" href="#' + id + '">Lerneinheit öffnen</a>';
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
    var h = '<div class="hb-lspanel" style="--c:var(--' + r.farbe + ')"><div class="lsp-in"><div><div class="ls-kicker">' + rLong(r) + " · Gesamthandlung · " + esc(ls.auftraggeber || "") + "</div><b>" + esc(ls.titel || r.titel) + "</b><p>" + fmt(tri(ls.kurz)) + "</p>";
    if (ls.problem) h += '<p class="lsp-prob">❓ ' + fmt(tri(ls.problem)) + "</p>";
    h += '<p class="lsp-prod">🏁 ' + esc(ls.produkt || "") + '</p><button class="btn small" data-act="plan">Ganze Gesamthandlung im Reihenplan</button></div><div><div class="ls-kicker">Fertig ist es, wenn …</div>' + fertigList(r.id, id) + "</div></div></div>";
    return h;
  }
  ACT.hbseg = function (el) { if (hbPin && hbPop && hbPop.style.display === "block" && hbPop.dataset.i === el.dataset.i) { hideSegPop(); return; } showSegPop(el, true); if (hbPop) hbPop.dataset.i = el.dataset.i; };
  ACT.lstoggle = function () { S.ui.ls = !S.ui.ls; save(); rerenderKeep(); };
  ACT.hbcollapse = function () { S.ui.hc = !S.ui.hc; save(); rerenderKeep(); };
  ACT.striptg = function () { var k = currentSheet() ? "strip" : "strip0"; S.ui[k] = S.ui[k] ? 0 : 1; save(); rerenderKeep(); };
  ACT.aidtask = function (el) {
    var id = currentSheet(), task = el.closest(".task"); if (!id || !task) return;
    var k = "aid." + task.dataset.task, on = !SB(id).a[k];
    SB(id).a[k] = on ? 1 : 0; save();
    task.classList.toggle("aid-open", on); el.setAttribute("aria-expanded", on);
    el.innerHTML = "Hilfen zur Sprache " + (on ? "▴" : "▾"); el.title = "Satzanfänge und wichtige Wörter zu dieser Aufgabe " + (on ? "ausblenden" : "einblenden");
  };
  ACT.aidtg = function (el) {
    S.ui.aid = S.ui.aid ? 0 : 1; save(); document.body.classList.toggle("aid-on", !!S.ui.aid);
    el.setAttribute("aria-pressed", !!S.ui.aid); el.title = "Hilfe zur Sprache " + (S.ui.aid ? "ausblenden" : "einblenden") + ": Satzanfänge und wichtige Wörter bei jeder Aufgabe";
    toast(S.ui.aid ? "Hilfe zur Sprache ist eingeblendet." : "Hilfe zur Sprache ist ausgeblendet. Sie finden sie oben unter 🗣️ Sprachhilfe.");
  };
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
    if (!c) return '<button class="btn small clockbtn" data-act="clock" title="Stundenuhr: zeigt Phase und Restzeit, z. B. am LFD">▶ Stunde starten</button>';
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

  /* ---------- Lerneinheit ---------- */
  function renderSheet(id, anchor) {
    var meta = sheetMeta(id), sh = prepare(id);
    document.title = id + " " + meta.titel + " – " + NAME;
    if (!sh) return renderPlaceholder(id);
    linked = { _h: id.slice(0, 4) };
    var st = SB(id), lk = LK[id];
    var h = topbar(crumbsFor(id), id) + "<main>";
    h += printHead(id, meta.titel);
    h += '<div class="page-head"><h1>' + esc(meta.titel) + "</h1>" + pid(id) + (teacher() && meta.thema ? '<div class="lk-thema">Fachthema: ' + esc(meta.thema) + "</div>" : "") + "</div>";
    h += '<div class="chips"><span class="chip ' + (meta.art === "K" ? "k" : meta.art === "V" ? "v" : meta.art === "A" ? "a" : "s") + '">' + ({ K: "Kern", V: "Vertiefung", S: "Selbstlernblatt", A: "Abnahme" }[meta.art] || meta.art) + "</span>";
    h += '<span class="chip">' + (D45() ? "Einzelstunde · 45 Min." : "Doppelstunde · 90 Min.") + "</span>";
    if (teacher() && P) h += '<span class="chip">' + esc(S.k) + ": " + esc(planLabel(id)) + "</span>" + (hereKey() === id ? '<span class="chip here-chip">📍 Hier sind wir</span>' : '<button class="chip btnchip" data-act="phere" data-key="' + id + '" title="Diese Doppelstunde als aktuelle Stelle markieren">📍 Hier sind wir setzen</button>');
    h += '<span class="seg status-seg no-print" role="group" aria-label="Lernstand">' + ["offen", "ueben", "sitzt"].map(function (s) {
      return '<button data-act="status" data-s="' + s + '" aria-pressed="' + (st.st === s) + '">' + STATUS[s] + "</button>"; }).join("") + "</span>" + headActions(id) + "</div>";
    h += '<div class="sheet-layout"><nav class="toc" id="toc" aria-label="Inhalt dieser Lerneinheit">' + tocHtml(id) + "</nav><div class=\"sheet-body\">";
    if (teacher() && lk) h += '<details class="tpanel no-print" data-mem="L"' + (memOpen(id, "L", false) ? " open" : "") + '><summary>🧑‍🏫 Planung, Regiekarte und QA-Check <span class="tier-note">(nur Lehrkraft, Klick öffnet)</span></summary>' + teacherPanel(id, sh, lk) + "</details>";
    h += sectionStart(id, sh);
    h += sectionEinstieg(id, sh);
    h += sectionInfo(id, sh);
    h += sectionTasks(id, sh);
    h += sectionPraes(id, sh);
    var kkq = sectionQuiz(id, sh), kkb = /hidden><\/section>$/.test(kkq) ? "" : kkBlock(id);
    h += kkb ? kkq.replace(/<\/section>$/, kkb + "</section>") : kkq;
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
    h += '<div class="page-head"><h1>' + esc(meta.titel) + "</h1>" + pid(id) + (teacher() && meta.thema ? '<div class="lk-thema">Fachthema: ' + esc(meta.thema) + "</div>" : "") + "</div>";
    h += '<section class="block"><div class="block-head"><h2>Diese Lerneinheit wird gerade aufbereitet</h2></div><p>Die Lerneinheit können Sie als Word-Datei herunterladen.</p>';
    if (dl(id)) h += '<p><a class="btn primary" href="' + dl(id) + '" download>⬇ Lerneinheit ' + esc(id) + " herunterladen (Word)</a></p>";
    if (ro) h += "<p>Es gehört zur <b>Reihe " + esc(ro.r.nr) + ": " + esc(ro.r.titel) + "</b>.</p>";
    h += "</section>" + pager(id) + "</main>";
    app.innerHTML = h; afterRender(null); headerHeight(); window.scrollTo(0, 0);
  }

  /* Einstieg: Gesamthandlung, Teilhandlung der Stunde, Problem, Lösungsidee, Weg */
  function reiheStart(id, rid, ls) {
    var r = reiheById(rid).r;
    return '<div class="ls-start" style="--c:var(--' + r.farbe + ')" id="' + id + '-S-H"><div class="ls-kicker">' + rLong(r) + " · Gesamthandlung · Start der Reihe " + pid(id + "-S-H") + "</div>" +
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
    var h = '<div class="ls-mini" style="--c:var(--' + r.farbe + ')" id="' + id + '-S-H"><div class="ls-kicker">' + rLong(r) + " · Gesamthandlung " + pid(id + "-S-H") + "</div>";
    h += "<b>" + esc(ls.titel || r.titel) + "</b> · 🏁 " + esc(ls.produkt || "") + '<p class="ls-kurz">' + fmt(tri(ls.kurz)) + "</p>";
    h += '<div class="ls-stand">' + (prev ? '<span class="done">✓ <b>Geschafft:</b> ' + esc(prev.t) + "</span>" : "") + (i >= 0 ? '<span class="cur">➜ <b>Heute' + (st.k ? " (Schritt " + st.k + " von " + st.n + ")" : "") + ":</b> " + esc(ms[i].t) + "</span>" : '<span class="cur">➜ <b>Heute:</b> Vertiefung</span>') + (next ? '<span class="open">○ <b>Danach:</b> ' + esc(next.t) + "</span>" : '<span class="open">🏁 <b>Danach:</b> Übergabe des Handlungsprodukts</span>') + "</div>";
    h += '<details class="more"><summary>Ganze Gesamthandlung</summary><p>' + fmt(tri(ls.lage)) + "</p>" + (ls.problem ? '<p class="ls-problem">❓ ' + fmt(tri(ls.problem)) + "</p>" : "") + fertigList(rid, id) + "</details>";
    return h + "</div>";
  }
  function sectionStart(id, sh) {
    var d = dk(id), st = P ? stepOf(id) : null, rid = st && st.ro.r.id, ls = rid ? lsOf(rid) : null;
    var h = '<section class="block" id="' + id + '-S">' + sectionHead(id, "S", "Einstieg", d.frage ? "Situation und Problem" : "Überblick", mins(id, sh, "S"));
    if (ls && ls.titel) h += st.k === 1 || (!st.k && reiheDS(st.ro.r).planned.length === 0) ? reiheStart(id, rid, ls) : lsReminder(id, rid, ls, st);
    h += '<div class="situation"><div>' + (sh.situation ? '<p id="' + id + '-S-T"><span class="tls">Teilhandlung der Stunde</span> ' + fmt(sh.situation) + "</p>" : "");
    if (d.frage) {
      h += '<div class="problem" id="' + id + '-S-P"><div class="pb-q"><span class="pb-k">Problem</span>' + fmt(tri(d.frage)) + " " + pid(id + "-S-P") + "</div>";
      h += '<p class="pb-how">' + (soloMode() ? (D45() ? "Erst allein nachdenken · dann Ideen im Plenum sammeln" : "Erst allein nachdenken · dann mit Ihrer Partnerin oder Ihrem Partner austauschen · dann Ideen im Plenum sammeln") : (D45() ? "1 Minute allein nachdenken · Ideen im Plenum sammeln" : "1 Minute allein nachdenken · 2 Minuten mit Ihrer Partnerin oder Ihrem Partner austauschen · Ideen im Plenum sammeln")) + "</p>";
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
    if (!e.target.matches || !e.target.matches("details.reveal[id$=\"-S-W\"]")) return;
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
      var key = (sec.blocks || []).filter(function (b) { return (b.t === "box" && /merke|achtung/.test(b.kind)) || b.t === "fig" || b.t === "pic" || b.t === "anim" || (D45() && b.t === "code"); });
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
    var code = /^12\.1-E(0[3-9]|1\d|20)|^12\.1-S|^12\.2-E(0[7-9]|1\d)|^12\.2-S2/.test(id);
    var h = '<div class="box pa"><span class="bt">👥 Arbeitsform: Partnerarbeit mit Rollen</span>';
    h += code ? "<p><b>Fahrer/in</b> tippt und schreibt. <b>Lotse/Lotsin</b> liest mit, denkt voraus und prüft jede Zeile. Nach jeder Aufgabe tauschen Sie die Rollen.</p>"
      : "<p><b>Erklärer/in</b> erklärt den eigenen Lösungsweg. <b>Prüfer/in</b> vergleicht mit der Information und fragt nach. Nach jeder Aufgabe tauschen Sie die Rollen.</p>";
    h += '<p class="tier-note" style="margin:0">Wenn Sie nicht weiterkommen: 1. Tipp in der Aufgabe · 2. Partner/in · 3. Nachbarteam · 4. Lehrkraft. Wer früher fertig ist, nimmt sich eine Bonusaufgabe oder hilft als Expertin oder Experte.</p></div>';
    return h;
  }
  function sectionTasks(id, sh) {
    var plan = taskPlan(sh);
    var h = '<section class="block" id="' + id + '-A">' + sectionHead(id, "A", "Erarbeitung", "Aufgaben", mins(id, sh, "A"));
    if (!(sh.aufgaben || []).length) return h + "<p>Auf dieser Lerneinheit gibt es keine Aufgaben.</p></section>";
    if (sh.ziel) h += '<div class="goal small"><b>🎯 Ziel:</b> ' + fmt(sh.ziel) + "</div>";
    h += '<p>Ihr Pfad auf Niveau <b>' + NIV[S.p.n] + "</b>, Umfang <b>" + UMF[S.p.u] + "</b>" + (D45() ? ", <b>45 Minuten</b>" : "") + ": " + plan.pflicht.length + " Aufgaben, ca. " + pathMinutes(id, sh) + " Minuten. Nutzen Sie die Tipps, wenn Sie nicht weiterkommen.</p>";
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
      var open = false; /* v8: Bonus-Aufgaben zu Beginn eingeklappt */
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
    return { id: "F", plain: true, blocks: [{ t: "p", x: f.x }, f.uml ? Object.assign({ t: "uml" }, f.uml) : { t: "code", code: f.code }], items: [{ id: "f", type: "open", q: f.q }], hints: [], solution: [{ t: "p", x: f.a }] };
  }
  function sectionPraes(id, sh) {
    var d = dk(id), t = d.praes ? findTask(id, d.praes) : null;
    if (!t && !d.fehler) return '<section class="block" id="' + id + '-V" hidden></section>';
    var h = '<section class="block" id="' + id + '-V">' + sectionHead(id, "V", "Auswertung", "Präsentation und Auswertung", mins(id, sh, "V"));
    if (t) {
      h += '<h3 class="sub" style="margin-top:0">Ergebnisse vorstellen ' + pid(id + "-V-P") + "</h3>";
      h += '<div class="box praes"><p><b>' + (D45() ? "Ein Team stellt" : "Zwei Teams stellen") + '</b> ihre Lösung zu <a href="#' + id + "-" + t.id + '" data-act="jump" data-to="' + id + "-" + t.id + '">Aufgabe ' + esc(t.nr) + " – " + fmt(t.title) + "</a> vor. Ihre Lehrkraft schaltet dafür Ihren Bildschirm auf den LFD, Sie bleiben an Ihrem Platz." + (D45() ? "" : " Das zweite Team ergänzt oder zeigt einen anderen Lösungsweg.") + "</p>";
      h += '<details class="more praes-more"><summary>So läuft das Vorstellen: Regeln und Satzbausteine</summary><div class="praes-grid"><div><b>Wer vorstellt …</b><ul><li>zeigt das Ergebnis,</li><li>erklärt den Weg mit Fachbegriffen,</li><li>nennt eine Stelle, die schwierig war.</li></ul></div><div><b>Wer zuhört …</b><ul><li>vergleicht mit der eigenen Lösung,</li><li>stellt eine Rückfrage oder gibt ein Feedback,</li><li>notiert, was er oder sie übernimmt.</li></ul></div></div>';
      h += '<div class="satz"><b>Satzbausteine:</b> <span>„Mir ist aufgefallen, dass …“</span><span>„Bei uns sieht das anders aus, weil …“</span><span>„Könnt ihr erklären, warum …?“</span><span>„Eine Verbesserung wäre …“</span></div></details></div>';
      h += '<div class="item"><div class="q">Das übernehme ich aus der Präsentation:</div><textarea class="ans" data-k="V.mit" style="min-height:48px">' + esc(val(id, "V.mit")) + "</textarea></div>";
    }
    if (d.fehler) {
      h += '<h3 class="sub">Fehler der Stunde ' + pid(id + "-V-F") + '</h3><p style="margin-top:0">' + ES("Aus Fehlern lernt man. Finden Sie den Fehler. Erklären Sie ihn. Decken Sie erst danach die Lösung auf.", "Fehler sind Lerngelegenheiten. Finden und erklären Sie den Fehler, bevor Sie die Lösung aufdecken.") + "</p>";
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
      h += pwRueck(id);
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
    h += '<div class="actions"><button class="btn primary" data-act="quiz">✓ Auswerten</button>' + (res ? '<button class="btn" data-act="quizreset">↺ Noch einmal</button>' : "") + "</div>";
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
      h += '<details class="sec" data-mem="RK"' + (memOpen(id, "RK", false) ? " open" : "") + '><summary><h3 class="sub">Wie haben Sie gearbeitet? ' + pid(id + "-R-K") + '</h3><span class="tier-note">drei Aussagen einschätzen · Klick öffnet</span></summary><div class="crit">' + [["ziel", "Ich habe das Ziel der Stunde erreicht."], ["hilfe", "Ich habe Hilfen genutzt, bevor ich aufgegeben habe."], ["team", "Wir haben die Rollen gewechselt und uns gegenseitig geholfen."]].map(function (c) {
        var v = b.a["R.k." + c[0]];
        return '<div class="crit-row"><span>' + c[1] + '</span><span class="scale">' + ["stimmt nicht", "teils", "stimmt"].map(function (l, j) { return '<button data-act="crit" data-c="' + c[0] + '" data-v="' + (j + 1) + '" aria-pressed="' + (v === j + 1) + '">' + l + "</button>"; }).join("") + "</span></div>";
      }).join("") + "</div></details>";
      h += '<h3 class="sub">Reflexionsfrage ' + pid(id + "-R-F") + "</h3>" + renderTask(id, reflexionTask(sh));
    }
    h += '<h3 class="sub">Exit-Ticket ' + pid(id + "-R-X") + "</h3>";
    h += '<div class="item"><div class="q">Das nehme ich heute mit (ein Satz):</div><textarea class="ans" data-k="X.mit" style="min-height:52px">' + esc(val(id, "X.mit")) + "</textarea></div>";
    h += '<div class="item"><div class="q">Das ist mir noch unklar:</div><textarea class="ans" data-k="X.unklar" style="min-height:52px">' + esc(val(id, "X.unklar")) + "</textarea></div>";
    h += sectionReflexionExit(id);
    return h + "</section>";
  }
  ACT.crit = function (el) { var id = currentSheet(); if (!id) return; SB(id).a["R.k." + el.dataset.c] = +el.dataset.v; save(); el.parentNode.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === el); }); };

  function tocHtmlV8(id) {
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
    return h;
  }

  /* ---------- Regiekarte und QA-Check ---------- */
  function regiekarte(id, sh) {
    var d = dk(id), steps = ablauf(id, sh), pr = d.praes && findTask(id, d.praes);
    var R = {
      S: [(isReiheStart(id) ? "Start der Reihe: Gesamthandlung (Lernsituation) gemeinsam lesen und das Material besprechen (Was ist schiefgelaufen? Was soll am Ende entstehen?). Danach " : "") + "Teilhandlung der Stunde (Lernsituation) vorlesen lassen. Problemfrage an die Tafel: „" + (pick(tri(d.frage)) || "") + "“", "Denken – Austauschen – Vorstellen: 2–3 Ideen sammeln, dann „So gehen wir heute vor“ aufdecken und das Ziel nennen.", "1.1, 1.2, 1.3, 3.3, 3.7, 3.8"],
      E: ["Wiederholungsfragen allein, dann Vergleich mit dem Sitznachbarn. Selbsteinschätzung ausfüllen lassen.", "Kurz nachfragen: Was hilft uns heute beim Problem?", "3.7, 3.6, 2.4"],
      I: ["Information lesen lassen oder kurz am LFD zeigen. Fachbegriffe einfordern (Glossar, Wortspeicher).", "Höchstens 5 Minuten Lehrervortrag, dann in die Erarbeitung.", "4.1, 4.2, 1.6"],
      A: ["Partnerarbeit mit Rollen (" + rollenPaar(id) + "). Niveau-Empfehlung ansprechen.", "Herumgehen, Tipps statt Lösungen, zwei Teams für die Präsentation auswählen" + (pr ? " (Aufgabe " + pr.nr + ")" : "") + ".", "2.1, 2.4, 2.5, 3.3, 3.4, 3.5, 6.1–6.4"],
      V: ["Team stellt am LFD vor (Bildschirm aufschalten, alle bleiben sitzen), Zuhörende geben Feedback mit Satzbausteinen.", "Fehler der Stunde gemeinsam analysieren: Was ist falsch? Warum? Wie richtig?", "3.1, 4.1, 6.5–6.9"],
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
    add("1.1", "Gesamthandlung und Teilhandlung der Stunde der wheresoft GmbH, Problemfrage, Ziel der Stunde nach dem Aufdecken", ["S"]);
    add("1.2", "Zeitleiste der Stunde, Stundenuhr in der Kopfzeile (Phase und Restzeit)", ["S"]);
    add("1.3", "Fortschritt der Reihe in der Kopfzeile, Meilensteine „Fertig ist es, wenn …“", ["S-H", "R"]);
    if (A.length) add("1.4", "Aufgaben mit Operator, Niveau und Nummer; Präsentationsaufgabe markiert", ["A"]);
    add("1.8", "Klare Phasen mit festen Zeiten; Arbeitsauftrag und Hilfekette vorgegeben", ["A"]);
    if (A.some(function (t) { return (t.items || []).some(function (it) { return it.type === "bugs"; }); }) || d.fehler) add("2.3", "Fehlersuche und „Fehler der Stunde“ (bei den Bonusaufgaben)", ["A"]);
    add("2.4", "Regler „Umfang“ und „Dauer“; Bonusaufgaben mit „Mehr üben“ und „Fehler der Stunde“", ["A"]);
    add("2.5", "Regler „Niveau“ mit Empfehlung aus der Selbsteinschätzung", ["A"]);
    add("2.6", "Partnerarbeit mit Rollen; Expertinnen und Experten helfen", ["A"]);
    if (d.frage) add("3.3", "Problemfrage mit eigener Lösungsidee (Denken – Austauschen – Vorstellen)", ["S"]);
    if (d.frage) add("3.4", "Eigene Lösungsideen vor dem Aufdecken des Wegs; verschiedene Lösungswege in der Präsentation", ["S", "V"]);
    add("3.5", "Gestufte Tipps, Lösungen zum Vergleich, Glossar, Satzanfänge", ["A"]);
    add("3.6", "Selbsteinschätzung vorher und nachher, Kriterien zur Arbeitsweise, Exit-Ticket", ["E", "R"]);
    if ((sh.einstieg || []).length) add("3.7", "Vorwissen aktivieren: Was brauchen wir für das Problem?", ["E"]);
    add("3.8", "Durchgängiger Kontext wheresoft GmbH mit Handlungsprodukt", ["S"]);
    if (d.fehler) add("3.1", "„Fehler der Stunde“: Fehler als Lerngelegenheit", ["A"]);
    add("4.2", "Satzbausteine für Präsentation und Feedback, Fachbegriffe im Glossar", ["V"]);
    add("4.3", "Regler „Sprache“: standard und vereinfacht (sprachsensibel aufbereitete Materialien)", ["S", "A"]);
    if (d.praes) { add("6.5", "Lernende präsentieren ihre Lösung am LFD", ["V"]); add("6.7", "Zuhörauftrag und Feedback mit Satzbausteinen", ["V"]); }
    add("6.9", "Sicherung: Rückbezug auf die Problemfrage, Kernsatz, Blitzcheck", ["K"]);
    return Object.keys(q).sort(function (a, b) { var x = a.split(".").map(Number), y = b.split(".").map(Number); return x[0] - y[0] || x[1] - y[1]; }).map(function (k) { return q[k]; });
  }
  function teacherPanel(id, sh, lk) {
    var meta = sheetMeta(id);
    var h = '<section class="block teacher" id="' + id + '-L">' + sectionHead(id, "L", "Nur Lehrkraft", "Planung, Regiekarte und QA-Check", 0);
    var wks = P ? weeksOf(id) : [], st = P ? stepOf(id) : null, ls = st && lsOf(st.ro.r.id), sc = P && P.schritte[id];
    h += "<dl><dt>Planung " + esc(S.k) + "</dt><dd>" + esc(planLabel(id)) + ' <button class="btn small" data-act="plan">🧭 im Reihenplan</button></dd>';
    if (ls && ls.titel) h += "<dt>Gesamthandlung (Lernsituation)</dt><dd><b>" + esc(ls.titel) + "</b> → " + esc(ls.produkt) + (st.k ? "<br>Schritt " + st.k + " von " + st.n + (sc ? ": „" + esc(sc.a) + "“ → " + esc(sc.b) : "") : "") + (sc && sc.vh ? "<br>" + vhChips(sc.vh) : "") + "</dd>";
    if (sc) h += "<dt>Kompetenzen</dt><dd>" + kompHtml(sc.k) + "</dd>";
    if (lk.kopien) h += "<dt>Kopien</dt><dd>" + fmt(lk.kopien) + "</dd>";
    if (lk.vorbereitung) h += "<dt>Vorbereitung</dt><dd>" + fmt(lk.vorbereitung) + "</dd>";
    if (lk.stolpersteine) h += "<dt>Stolpersteine</dt><dd>" + fmt(lk.stolpersteine) + "</dd>";
    if (lk.hinweise && lk.hinweise.length) h += "<dt>Hinweise</dt><dd>" + lk.hinweise.map(function (x) { return typeof x === "string" ? "<p style=\"margin:0 0 6px\">" + fmt(x) + "</p>" : renderBlock(id, x); }).join("") + "</dd>";
    if ((lk.ablauf || []).length) h += '<dt>Ablauf laut Lösung</dt><dd><details><summary>ursprünglicher Verlaufsplan</summary><ol style="margin:0;padding-left:18px">' + lk.ablauf.map(function (a) { return "<li><b>" + esc(a.l) + "</b> (" + a.m + " Min., " + esc(a.so) + ")" + (a.x ? ": " + fmt(a.x) : "") + "</li>"; }).join("") + "</ol></details></dd>";
    h += "</dl>";
    h += regiekarte(id, sh);
    h += '<h3 class="sub">QA-Check: Unterrichtsbeobachtungsbogen NRW</h3><p style="margin-top:0;font-size:14.5px;color:var(--ink-2)">Wo die Lerneinheit die Indikatoren unterstützt. Ob ein Indikator „in guter Qualität“ beobachtet wird, entscheidet sich im Unterricht. Die IDs führen zur Stelle.</p>';
    h += '<div class="tbl"><table class="qa-table"><thead><tr><th>Nr.</th><th>Kriterium</th><th>Umsetzung im Material</th><th>Wo</th></tr></thead><tbody>';
    qaFor(id, sh, lk).forEach(function (q) {
      h += "<tr><td>" + esc(q.k) + "</td><td>" + esc(C.qa[q.k] || "") + "</td><td>" + fmt(q.x) + "</td><td>" + (q.wo || []).map(function (w) { return '<a href="#' + id + "-" + w + '" data-act="jump" data-to="' + id + "-" + w + '">' + esc(w) + "</a>"; }).join(" ") + "</td></tr>";
    });
    h += "</tbody></table></div>";
    h += '<h3 class="sub">Anforderungsbereiche der Aufgaben</h3><p style="margin:0">' + ["I", "II", "III"].map(function (a) {
      return "<b>AFB " + a + "</b> (" + C.afb[a] + "): " + (sh.aufgaben || []).filter(function (t) { return t.afb === a; }).map(function (t) { return t.nr; }).join(", "); }).join(" · ") + "</p>";
    h += '<div class="actions"><a class="btn primary" href="#test?b=' + id + '">📝 Überprüfung erstellen</a><a class="btn" href="#klausur?b=' + id + '">📄 Klausur mit dieser Lerneinheit</a><button class="btn" data-act="print">🖨️ Drucken</button><button class="btn" data-act="qr">▦ QR für den LFD</button></div>';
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
    var h = '<div class="plan-head"><div><span class="ls-kicker">🧭 Reihenplan · ' + esc(S.k) + " · Schuljahr " + esc(P.schuljahr) + '</span><h2>' + esc(rr.h.id) + " · " + (rLong(r) + ": ") + esc(r.titel) + "</h2></div>" + kursSeg() + pid("PLAN-" + r.id) + '<button class="btn small" data-act="closemodal">✕ Schließen</button></div>';
    h += '<div class="plan-tabs" role="tablist">' + C.halbjahre.map(function (hj) {
      return '<span class="pt-h">' + hj.id + "</span>" + hj.reihen.map(function (x) { return '<button role="tab" data-act="planreihe" data-r="' + x.id + '" aria-selected="' + (x.id === r.id && planState.view !== "jahr") + '" class="pt ' + x.farbe + '">' + rName(x) + "</button>"; }).join("");
    }).join("") + '<button class="pt jahr" data-act="planjahr" aria-selected="' + (planState.view === "jahr") + '">📅 alle 40 Wochen</button></div>';
    var hs = here.ids.length ? here.ids.map(function (i) { return '<a href="#' + i + '" data-act="planopen" data-id="' + i + '">' + esc(i.split("-")[1] + " " + sheetMeta(i).titel) + "</a>"; }).join(" und ") : "keine Doppelstunde geplant";
    var zh = zusatzIn(hsw);
    h += '<div class="plan-here"><div><b>📍 Hier sind wir (' + esc(S.k) + "):</b> Schulwoche " + hsw + " von 40 · " + esc(weekLabel(hsw, true)) + (PS().here ? ' <span class="tier-note">(von Hand gesetzt)</span>' : "") + "<br>" + (here.exact ? "Diese Woche: " : "Nächste geplante Doppelstunde (SW " + here.sw + "): ") + hs + (zh.length ? " · " + zh.map(function (z) { return esc(z.t); }).join(", ") : "") + "</div>" + yearStrip(r) + "</div>";
    if (planState.view === "jahr") { box.innerHTML = h + yearTable() + planFooter(); return; }
    h += '<div class="plan-ls ' + r.farbe + '"><div class="ls-kicker">Gesamthandlung (Lernsituation) · Auftraggeber: ' + esc(ls.auftraggeber || "") + "</div><h3>" + esc(ls.titel || r.titel) + "</h3><p>" + fmt(tri(ls.lage) || ls.text || "") + "</p>" +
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
    if (planState.top) { planState.top = false; box.scrollTop = 0; if (box.parentNode) box.parentNode.scrollTop = 0; } // Version 14: beim Öffnen oben landen
    else if (cur) setTimeout(function () { cur.scrollIntoView({ block: "center" }); }, 40);
  }
  function sheetsInWeek(sw) { return allSheets().filter(function (id) { return weeksOf(id).indexOf(sw) >= 0; }); }
  function yearTable() {
    var hsw = hereSW(), z = zusatzAll(), h = '<div class="tbl year-table"><table><thead><tr><th>SW</th><th>Woche</th><th>Lerneinheit / Puffer</th><th>Hinweis</th></tr></thead><tbody>';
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
    var h = topbar([["Start", "#karte"], ["wheresoft GmbH", "#wheresoft"]]) + '<main><div class="page-head"><h1>Die wheresoft GmbH</h1>' + pid("WHERESOFT") + "</div>";
    h += '<section class="block ws-page"><img src="img/wheresoft-logo.png" alt="Logo der wheresoft GmbH" width="160" height="160"><div><p class="lead">Die wheresoft GmbH ist ein kleines Softwarehaus. Sie verkauft Software, Kassensysteme und Schulungen und entwickelt eigene Programme. Sie arbeiten im Entwicklungsteam mit: Jede Reihe ist ein Auftrag einer Abteilung, jede Stunde löst ein Teilproblem.</p><p class="tier-note">Die Firma und alle Daten sind erfunden.</p></div></section>';
    C.halbjahre.forEach(function (hj) {
      h += '<section class="block"><div class="block-head"><h2>' + esc(hj.titel || hj.id) + "</h2></div>";
      hj.reihen.forEach(function (r) {
        var ls = lsOf(r.id); if (!ls.titel) return;
        h += '<div class="ls-mini" style="--c:var(--' + r.farbe + ')"><div class="ls-kicker">' + rLong(r) + " · " + esc(ls.auftraggeber || "") + "</div><b>" + esc(ls.titel) + "</b> · 🏁 " + esc(ls.produkt || "") + "<p>" + fmt(tri(ls.lage) || "") + "</p>" + (ls.fertig ? '<details class="more"><summary>Meilensteine</summary>' + fertigList(r.id, null) + "</details>" : "") + "</div>";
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
      if (h === "sql" && scormLab()) return renderSqlLab();
      var anchor = h.indexOf(CFG.sheet + "-") === 0 ? h : null;
      return renderSheet(CFG.sheet, anchor);
    }
    var m = h.match(/^(1[23]\.[12]-[A-Z]\d*b?)(?:-(.+))?$/);
    if (m && C.blaetter[m[1]]) return renderSheet(m[1], m[2] ? h : null);
    if (h === "test" && CFG.lehrkraft) renderTestGen(new URLSearchParams(q));
    else if (h === "klausur" && window.KLAUSUR) window.KLAUSUR.render(new URLSearchParams(q));
    else if (h === "wheresoft") renderWheresoft();
    else if (h === "bilder" && CFG.lehrkraft) renderImages();
    else if (h === "einstellungen") renderSettings();
    else if (h === "glossar") renderGlossary();
    else if (h === "wiederholen") renderWiederholen(new URLSearchParams(q));
    else if (h === "downloads") renderDownloads();
    else if (h === "sql") renderSqlLab();
    else if (h === "plan") { renderMap(); openPlan(null); }
    else renderMap();
    headerHeight();
  }
  /* Schnittstelle für den Klausurgenerator (klausur.js) */
  window.BB = { topbar: function (c) { return topbar(c, null); }, esc: esc, fmt: fmt, pid: pid, sheetMeta: sheetMeta, C: C, D: D, P: P, prepare: prepare, dk: dk, tri: tri, lsOf: lsOf,
    reiheOf: reiheOf, teacher: teacher, toast: toast, download: download, headerHeight: headerHeight, weeksOf: weeksOf, weekLabel: weekLabel, hereSW: hereSW, planLabel: function (id) { return planLabel(id); }, rName: function (r) { return rName(r); }, kurs: function () { return S.k; }, MS: MS, app: app };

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
  /* Wer „Hier sind wir“ setzen darf: die Lehrkraft und die Lernenden in der Schülerversion zum Durchklicken.
     Im Moodle-Paket steht die Stelle fest: Es ist die Lerneinheit, die gerade offen ist. */
  function darfSetzen() { return teacher() || (!CFG.lehrkraft && !soloMode()); }
  function soloKey() { // nicht eingeplant (Reserve): die letzte eingeplante Lerneinheit derselben Reihe
    if (planPos(CFG.sheet) >= 0) return CFG.sheet;
    var ro = reiheOf(CFG.sheet), da = ro ? ro.r.blaetter.filter(function (b) { return planPos(b) >= 0; }) : [];
    return da[da.length - 1];
  }
  /* Moodle-Paket: Alle Lerneinheiten vor der geöffneten gelten als erledigt (nur Anzeige; Abschluss und Punkte in Moodle bleiben unberührt).
     Reserve und „Wenn Zeit bleibt“ zählen nicht mit, außer man arbeitet gerade in dieser Zusatzreihe. */
  function erledigtSolo(b) {
    if (!soloMode() || b === CFG.sheet) return false;
    var ro = reiheOf(b), cur = reiheOf(CFG.sheet); if (!ro || !cur) return false;
    var gleich = ro.r.id === cur.r.id, p = planPos(b), q = planPos(CFG.sheet);
    if (ro.r.optional ? !gleich : sheetMeta(b).ds === "Reserve") return false;
    if (q < 0) return gleich ? ro.r.blaetter.indexOf(b) < ro.r.blaetter.indexOf(CFG.sheet) : p >= 0 && p < planPos(soloKey());
    return p >= 0 && p < q;
  }
  function hereKey() { var f = folge(), k = soloMode() ? soloKey() : PS().here || KL().here; return planPos(k) >= 0 ? k : (f[0] ? f[0].key : null); }
  function hereIdx() { return Math.max(0, planPos(hereKey())); }
  function planText(key) { var o = PS().txt || {}; return o[key] != null ? o[key] : ((KL().txt || {})[key] || ""); }
  function entryTitle(e) { return e.typ === "blatt" ? e.id.split("-")[1] + " " + sheetMeta(e.id).titel : (e.z.typ === "wdh" ? "⟲ " : "◌ ") + e.z.t; }
  function hereTitle() { if (soloMode() && C.blaetter[CFG.sheet]) return entryTitle({ typ: "blatt", id: CFG.sheet }); var f = folge(), e = f[hereIdx()]; return e ? entryTitle(e) : "–"; }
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
  function itemState(it, hsw) { if (soloMode() && it.typ === "blatt") return it.id === CFG.sheet ? "now" : erledigtSolo(it.id) ? "past" : "next"; var p = it.w - 1, h = (hsw || hereSW()) - 1; return p === h ? "now" : p < h ? "past" : "next"; }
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
    h += '<div class="pop-a">' + (it.typ === "blatt" ? '<a class="btn small primary" href="#' + it.id + '">Lerneinheit öffnen</a>' : "") + (darfSetzen() && s !== "now" ? '<button class="btn small" data-act="phere" data-key="' + esc(it.key) + '">📍 Hier sind wir</button>' : "") + "</div>";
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
    var h = '<div class="plan-head"><div><span class="ls-kicker">🧭 Reihenplan · ' + (CFG.lehrkraft ? esc(S.k) + " · " : "") + "Schuljahr " + esc(P.schuljahr) + '</span><h2>' + esc(rr.h.id) + " · " + esc(rLong(r)) + ": " + esc(r.titel) + "</h2></div>" + kursSeg() + pid("PLAN-" + r.id) + '<button class="btn small" data-act="closemodal">✕ Schließen</button></div>';
    h += '<div class="plan-tabs" role="tablist">' + C.halbjahre.map(function (hj) {
      return '<span class="pt-h">' + hj.id + "</span>" + hj.reihen.map(function (x) { return '<button role="tab" data-act="planreihe" data-r="' + x.id + '" aria-selected="' + (x.id === r.id && planState.view !== "jahr") + '" class="pt ' + x.farbe + (x.optional ? " opt" : "") + '" title="' + esc(x.titel) + '">' + esc(rName(x)) + "</button>"; }).join("");
    }).join("") + '<button class="pt jahr" data-act="planjahr" aria-selected="' + (planState.view === "jahr") + '">📋 ganzer Ablauf</button></div>';
    h += '<div class="plan-here"><div><b>📍 ' + (soloMode() ? "Hier sind Sie" : "Hier sind wir") + (CFG.lehrkraft ? " (" + esc(S.k) + ")" : "") + ":</b> " + esc(hereTitle()) + (soloMode() && planPos(CFG.sheet) < 0 ? " (Reserve)" : " · Nr. " + hsw + " von " + folge().length) + (teacher() ? ' <span class="tier-note">(per Klick auf 📍 in einer Zeile ändern)</span>' : "") + "</div>" + yearStrip(r) + "</div>";
    if (planState.view === "jahr") { box.innerHTML = h + yearTable() + planFooter(); return; }
    h += '<div class="plan-ls ' + r.farbe + '"><div class="ls-kicker">Gesamthandlung (Lernsituation) · Auftraggeber: ' + esc(ls.auftraggeber || "") + "</div><h3>" + esc(ls.titel || r.titel) + "</h3><p>" + fmt(tri(ls.lage) || "") + "</p>" +
      (ls.problem ? '<p class="ls-problem">❓ <b>Hauptproblem:</b> ' + fmt(tri(ls.problem)) + "</p>" : "") + (ls.auftrag ? "<p><b>Auftrag:</b> " + fmt(tri(ls.auftrag)) + "</p>" : "") +
      '<div class="ls-ziel"><span>🏁 Handlungsprodukt: <b>' + esc(ls.produkt || "") + "</b></span>" + (ls.fertig ? '<div class="ls-kicker" style="margin-top:8px">Fertig ist es, wenn …</div>' + fertigList(r.id, planState.open) : "") + "</div></div>";
    var k = 0, n = ds.planned.length; ds.planned.forEach(function (x, i) { if (x.w <= hsw) k = i + 1; });
    h += '<div class="plan-pos"><div class="pp-bar">' + items.map(function (x) { var s = itemState(x); return '<i class="' + (s === "past" ? "past" : s === "now" ? "now" : "") + (x.typ !== "blatt" ? " z" : "") + '"></i>'; }).join("") + '</div><div class="pp-txt">' + (n ? "Doppelstunde " + Math.max(0, k) + " von " + n + ": <b>" + posLabel(k, n) + "</b>" + (items.length > n ? " · dazu " + (items.length - n) + " Puffer/Wiederholung" : "") : "Keine Doppelstunde eingeplant") + "</div></div>";
    var openId = planState.open && r.blaetter.indexOf(planState.open) >= 0 ? planState.open : (ds.planned[Math.max(0, k - 1)] || {}).id;
    var vh = openId && P.schritte[openId] ? P.schritte[openId].vh : [];
    h += '<div class="plan-vh"><div class="ls-kicker">Vollständige Handlung über die Reihe' + (openId ? " – markiert: " + esc(openId.split("-")[1]) : "") + "</div>" + vhStrip(vh) + vhReihe(r) + "</div>";
    h += '<div class="seq" style="--c:var(--' + r.farbe + ')"><div class="seq-head"><div class="seq-time">Nr.</div><div class="seq-lane">' +
      '<div class="part" style="left:16.6%"><b>:wheresoft</b><small>' + esc(ls.auftraggeber || "Auftraggeber") + "</small></div>" +
      '<div class="part kurs" style="left:50%"><b>:' + esc(CFG.lehrkraft ? S.k || "WG12" : "Kurs") + "</b><small>Ihr Kurs</small></div>" +
      '<div class="part prod" style="left:83.4%"><b>:' + esc((ls.produkt || "Produkt").split(" ")[0]) + "</b><small>" + esc(ls.produkt || "") + "</small></div></div></div>";
    h += '<div class="seq-body">';
    var kk = 0;
    items.forEach(function (it) { if (it.typ === "blatt") { kk++; h += seqRow(it.id, kk, n, hsw); } else h += seqZRow(it, hsw); });
    h += '<div class="seq-row goal"><div class="seq-time">🏁</div><div class="seq-lane"><div class="msg back" style="left:16.6%;right:16.6%"><span class="lbl"><b>Handlungsprodukt übergeben:</b> ' + esc(ls.produkt || "") + "</span></div></div></div>";
    if (ds.reserve.length) { h += '<div class="seq-sep">Reserve (nicht eingeplant)</div>'; ds.reserve.forEach(function (x) { h += seqRow(x.id, 0, n, hsw); }); }
    h += "</div></div>";
    box.innerHTML = h + planFooter();
    var cur = box.querySelector(".seq-row.open") || box.querySelector(".seq-row.now");
    if (planState.top) { planState.top = false; box.scrollTop = 0; if (box.parentNode) box.parentNode.scrollTop = 0; } // Version 14: beim Öffnen oben landen
    else if (cur) setTimeout(function () { cur.scrollIntoView({ block: "center" }); }, 40);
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
    var cls = p < 0 ? "reserve" : soloMode() ? (id === CFG.sheet ? "now" : erledigtSolo(id) ? "past" : "next") : p + 1 === hsw ? "now" : p + 1 < hsw ? "past" : "next";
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
      h += '<div class="chips"><span class="chip">' + ({ K: "Kern", V: "Vertiefung", A: "Abnahme" }[meta.art] || "Lerneinheit") + "</span>" + (k ? '<span class="chip">Schritt ' + k + " von " + n + "</span>" : "") + '<span class="chip">Lernstand: ' + STATUS[st] + "</span></div>";
      if (sh && sh.situation) h += '<p><b>Teilhandlung der Stunde (Lernsituation):</b> ' + fmt(sh.situation) + "</p>";
      if (sh && sh.ziel) h += '<p><b>Ziel:</b> ' + fmt(sh.ziel) + "</p>";
      if (sc.b) h += "<p><b>Beitrag zum Handlungsprodukt:</b> " + esc(sc.b) + "</p>";
      h += "<p><b>Vollständige Handlung:</b> " + vhChips(sc.vh) + "</p>";
      h += "</div><div><b>Kompetenzen laut Bildungsplan</b>" + kompHtml(sc.k) + "</div></div>";
      h += '<div class="actions"><a class="btn primary" href="#' + id + '" data-act="planopen" data-id="' + id + '">Lerneinheit öffnen</a>';
      if (teacher()) {
        if (p >= 0) {
          h += ptextInput(id) + '<button class="btn small" data-act="pmove" data-key="' + id + '" data-d="-1" title="eine Stelle früher">▲ früher</button><button class="btn small" data-act="pmove" data-key="' + id + '" data-d="1" title="eine Stelle später">▼ später</button>';
          h += (cls.indexOf("now") < 0 ? '<button class="btn small" data-act="phere" data-key="' + id + '">📍 Hier sind wir</button>' : "") + '<button class="btn small" data-act="zadd" data-key="' + id + '">＋ Puffer danach</button><button class="btn small" data-act="punplan" data-key="' + id + '">aus dem Plan nehmen</button>';
        } else h += '<button class="btn small" data-act="pplan" data-id="' + id + '">einplanen</button>';
      } else if (darfSetzen() && p >= 0 && cls.indexOf("now") < 0) h += '<button class="btn small" data-act="phere" data-key="' + id + '">📍 Hier sind wir</button>';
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
    h += '<p class="tier-note" style="margin:0">Der Plan ist eine Reihenfolge ohne Datum. ' + (teacher() ? "Das freie Feld beschreiben Sie selbst oder lassen es leer. Mit 📍 setzen Sie „Hier sind wir“. Änderungen bleiben auf diesem Gerät; sichern Sie sie als Datei." : CFG.lehrkraft ? "Im Lehrkraft-Modus lässt sich der Plan anpassen." : darfSetzen() ? "Klicken Sie auf eine Zeile und dann auf „📍 Hier sind wir“, um Ihre Stelle zu setzen. Das bleibt auf diesem Gerät gespeichert." : "") + "</p>";
    if (teacher()) h += '<div class="actions"><button class="btn small" data-act="pexport">⬇ Plan sichern</button><label class="btn small">⬆ Plan laden<input type="file" id="pimport3" accept=".json" hidden></label><button class="btn small" data-act="preset">Vorschlag wiederherstellen</button></div>';
    return h + "</div>";
  }
  function planButton(id) {
    if (!P) return "";
    var st = id ? stepOf(id) : null;
    return '<button class="planbtn" data-act="plan" title="Reihenplan als Sequenzdiagramm öffnen">🧭 <span>Reihenplan</span>' + (st && st.k ? "<small>DS " + st.k + "/" + st.n + "</small>" : "") + "</button>";
  }

  /* ---------- Version 4: Code des Tages, Phasen der vollständigen Handlung je Aufgabe, Mehr üben ---------- */
  function cdtBox(id) {
    var c = dk(id).cdt; if (!c) return "";
    var java = id.indexOf("12.1") === 0;
    var h = '<div class="cdt" id="' + id + '-E-C"><div class="cdt-head"><span class="cdt-k">🔁 Code des Tages</span><span class="tier-note">' + (soloMode() ? "Ein früheres Thema wiederholen" : "5 Minuten · ein früheres Thema wiederholen") + '</span>' + pid(id + "-E-C") + "</div>";
    h += codeBlock(c.code, null, java ? "Java" : "SQL / Datenmodell", null, false);
    h += '<div class="item"><div class="q"><b>' + fmt(c.q) + '</b> Erklären Sie es Ihrer Sitznachbarin oder Ihrem Sitznachbarn in ganzen Sätzen, mit Fachbegriffen.</div><textarea class="ans" data-k="E.cdt" placeholder="Stichworte" style="min-height:46px">' + esc(val(id, "E.cdt")) + "</textarea></div>";
    if (teacher()) h += '<details class="teacher-sol"><summary class="tt">Erwartete Erklärung</summary><p>' + fmt(c.a) + "</p></details>";
    return h + "</div>";
  }
  function sectionEinstieg(id, sh) {
    var ein = (sh.einstieg || []).slice(0, D45() ? 1 : 3), cdt = cdtBox(id);
    if (!ein.length && !cdt && !(sh.ichkann || []).length) return '<section class="block" id="' + id + '-E" hidden></section>';
    var h = '<section class="block" id="' + id + '-E">' + sectionHead(id, "E", "Anknüpfen", "Was wissen Sie schon?", mins(id, sh, "E"));
    h += cdt;
    if (ein.length) {
      h += '<h3 class="sub"' + (cdt ? "" : ' style="margin-top:0"') + ">Vorwissen für heute " + pid(id + "-E-W") + '</h3><p style="margin-top:0">' + ES("Was brauchen Sie für das Problem? Beantworten Sie die Fragen zuerst allein. Vergleichen Sie dann mit Ihrer Sitznachbarin oder Ihrem Sitznachbarn.", "Was brauchen Sie, um das Problem zu lösen? Beantworten Sie die Fragen allein und vergleichen Sie dann mit Ihrer Sitznachbarin oder Ihrem Sitznachbarn.") + "</p>";
      if (sh.einstiegIntro) h += renderBlocks(id, sh.einstiegIntro);
      h += renderTask(id, { id: "E", plain: true, items: ein, hints: [], solution: sh.einstiegLsg || null });
    }
    if (sh.ichkann && sh.ichkann.length) {
      h += '<h3 class="sub">Wo stehen Sie? ' + pid(id + "-E-SE") + '</h3><p style="margin-top:0">' + ES("Schätzen Sie sich ehrlich ein. Danach bekommen Sie eine Empfehlung für die Aufgaben. Am Ende der Stunde schauen Sie noch einmal hin.", "Schätzen Sie sich ehrlich ein. Daraus ergibt sich Ihre Empfehlung für die Erarbeitung, und am Ende schauen Sie noch einmal drauf.") + "</p>";
      h += selfAssess(id, sh, "pre");
    }
    return h + "</section>";
  }
  function einstiegTask(sh) { return { id: "E", plain: true, items: (sh.einstieg || []).slice(0, D45() ? 1 : 3), hints: [], solution: sh.einstiegLsg || null }; }

  /* Phase der vollständigen Handlung für jede Aufgabe (ausdrücklich mit t.vh oder abgeleitet) */
  function taskPhase(id, t) {
    if (t.vh) return t.vh[0] || t.vh;
    var ti = (pick(t.title) || "") + " " + (pick(t.x) || ""), ty = (t.items || []).map(function (i) { return i.type; });
    function has(x) { return ty.indexOf(x) >= 0; }
    if (/bewert|vergleich|begründ|stellung|beurteil|vor- und nachteil|vorteil|reflex|empfehl|entscheiden Sie sich/i.test(ti)) return 5;
    if (has("bugs") || /fehler|test|prüf|kontroll|korrig|überprüf/i.test(ti)) return 4;
    if (has("predict") || has("trace") || /verfolg|vorhersag|lesen|untersuch|analys|nachvollzieh|was gibt|ausgabe bestimm|wertetabelle/i.test(ti)) return 1;
    if (has("code") || has("gaps") || has("sql") || /schreib|implement|programmier|ergänz|anlegen|erstell|zeichn|überführ|formulier|entwickl/i.test(ti)) return 3;
    if (has("mc") || has("match") || has("parsons") || /welche|zuordn|auswähl|wähl|ordnen/i.test(ti)) return 2;
    return 3;
  }
  var VHN = ["", "Informieren", "Entscheiden", "Ausführen", "Kontrollieren", "Bewerten"];
  var VHT13 = ["", "Hier lesen und verstehen Sie etwas.", "Hier wählen Sie aus oder ordnen zu.", "Hier schreiben oder bauen Sie selbst etwas.", "Hier suchen Sie Fehler oder testen.", "Hier begründen oder bewerten Sie."];
  function vhBadge(id, t) {
    if (!t || t.plain || !P) return "";
    var n = taskPhase(id, t);
    return '<span class="vh-chip vh-task" style="background:' + VHC[n - 1] + ";color:" + (n >= 4 ? "#fff" : "#1f2a37") + '" title="Schritt ' + n + ' von 5 der vollständigen Handlung (Informieren, Entscheiden, Ausführen, Kontrollieren, Bewerten). ' + VHT13[n] + '">' + n + " " + VHN[n] + "</span>";
  }

  /* Arbeitsform: Abnahme als Rollenspiel mit dem Auftraggeber */
  function arbeitsform(id) {
    var meta = sheetMeta(id);
    if (meta.art === "A") {
      return '<div class="box pa"><span class="bt">👥 Arbeitsform: Abnahme im Rollenspiel</span><p><b>Entwickler/in</b> stellt das Produkt vor, testet und erklärt. <b>Auftraggeber/in</b> prüft mit der Checkliste, fragt nach und hakt ab, was überzeugt. Nach jedem Abschnitt tauschen Sie die Rollen.</p>' +
        '<p class="tier-note" style="margin:0">Die Abnahme ist keine Klassenarbeit und gibt keine Note. Sie zeigt, was schon sitzt und was Sie bis zur Übergabe noch nacharbeiten.</p></div>';
    }
    var code = /^12\.1-(E(0[3-9]|1\d|2\d)|A)|^12\.2-(E(0[7-9]|1\d)|A[67])/.test(id);
    var h = '<div class="box pa"><span class="bt">👥 Arbeitsform: Partnerarbeit mit Rollen</span>';
    h += code ? "<p><b>Fahrer/in</b> tippt und schreibt. <b>Lotse/Lotsin</b> liest mit, denkt voraus und prüft jede Zeile. Nach jeder Aufgabe tauschen Sie die Rollen.</p>"
      : "<p><b>Erklärer/in</b> erklärt den eigenen Lösungsweg. <b>Prüfer/in</b> vergleicht mit der Information und fragt nach. Nach jeder Aufgabe tauschen Sie die Rollen.</p>";
    h += '<p class="tier-note" style="margin:0">Wenn Sie nicht weiterkommen: 1. Tipp in der Aufgabe · 2. Partner/in · 3. Nachbarteam · 4. Lehrkraft. Fehlermeldungen gehören dazu: Lesen Sie die Zeilennummer und prüfen Sie zuerst Groß- und Kleinschreibung, Semikolon und Klammern.</p></div>';
    return h;
  }

  /* Mehr üben: selbstprüfend + Code erklären, mit „Neue Übungen“ */
  function ueSeed(id) { return SB(id).us || 0; }
  function mehrUeben(id) {
    var list = window.KUEBEN ? window.KUEBEN(id, 3, ueSeed(id)) : [];
    if (!list.length) return "";
    var h = '<div class="tier-head" id="' + id + '-U"><span class="tier zusatz">Mehr üben</span><span class="tier-note">Kurze Übungen, die sich selbst prüfen (✓ Prüfen zeigt richtig oder falsch), und eine Aufgabe „Code erklären“.</span><button class="btn small" data-act="uneu">🔀 Neue Übungen</button></div>';
    return h + list.map(function (t) { return renderTask(id, t, true); }).join("");
  }
  ACT.uneu = function () {
    var id = currentSheet(); if (!id) return; var b = SB(id); b.us = (b.us || 0) + 1;
    Object.keys(b.a).forEach(function (k) { if (/^U\d/.test(k)) delete b.a[k]; }); Object.keys(b.c || {}).forEach(function (k) { if (/^U\d/.test(k)) delete b.c[k]; });
    save(); renderSheetKeep(id, id + "-U");
  };
  function findTask(id, tid) {
    var sh = D[id]; if (!sh) return null;
    if (tid === "E") return einstiegTask(sh);
    if (tid === "R") return reflexionTask(sh);
    if (tid === "F") return fehlerTask(id);
    if (/^U\d+$/.test(tid) && window.KUEBEN) return window.KUEBEN(id, 3, ueSeed(id)).filter(function (t) { return t.id === tid; })[0];
    return (sh.aufgaben || []).filter(function (t) { return t.id === tid; })[0];
  }

  /* ---------- Version 4: Ergänzungen zu übernommenen Lerneinheiten ---------- */
  function applyErg(id, sh) {
    var e = (window.ERGAENZUNG || {})[id]; if (!e || sh._erg || sh.eigen) return; sh._erg = 1;
    (e.info || []).forEach(function (x) {
      sh.info = sh.info || []; var i = typeof x.after === "number" ? Math.min(x.after + 1, sh.info.length) : sh.info.length; sh.info.splice(i, 0, x.sec);
      ((window.FIGS || {})[id] || []).forEach(function (f) { if ((f.after || 0) >= i) f.after = (f.after || 0) + 1; }); // Abbildungen bleiben in ihrem Abschnitt
    });
    (e.aufgaben || []).forEach(function (x) {
      sh.aufgaben = sh.aufgaben || []; var i = sh.aufgaben.length;
      if (x.first) i = 0; else sh.aufgaben.forEach(function (t, j) { if (t.id === x.after) i = j + 1; });
      sh.aufgaben.splice(i, 0, x.task);
    });
    (e.quiz || []).forEach(function (q) { sh.quiz = sh.quiz || []; sh.quiz.push(q); });
  }
  function applyDK(id, sh) {
    applyErg(id, sh);
    var d = dk(id); sh._id = id; if (d.tls) sh.situation = tri(d.tls);
    (sh.aufgaben || []).forEach(function (t) { if (!(t.hints || []).length) t.hints = autoHints(id, sh, t); });
  }

  /* ---------- Version 4: Zeitplan mit Code des Tages; Abnahme-Stunden ---------- */
  function sheetKind(id) { return /-A\d$/.test(id) ? "A" : "K"; }
  function ablauf(id, sh) {
    var T = { K: { 90: [8, 10, 17, 35, 10, 5, 5], 45: [4, 5, 8, 17, 5, 3, 3] }, A: { 90: [5, 5, 10, 50, 10, 5, 5], 45: [3, 4, 5, 23, 5, 3, 2] } };
    var keys = ["S", "E", "I", "A", "V", "K", "R"], m = T[sheetKind(id)][S.p.d].slice(), d = dk(id);
    var has = { S: true, E: !!((sh.einstieg || []).length || (sh.ichkann || []).length || d.cdt), I: !!(sh.info || []).length, A: !!(sh.aufgaben || []).length,
      V: !!(d.praes || d.fehler), K: !!((sh.quiz || []).length || d.kern), R: true };
    var out = [], spare = 0;
    keys.forEach(function (k, i) { if (!m[i]) return; if (!has[k]) { spare += m[i]; return; } out.push({ k: k, l: (!teacher() && PH12S[k]) || PH_LABEL[k], m: m[i] }); });
    var a = out.filter(function (x) { return x.k === "A"; })[0] || out.filter(function (x) { return x.k === "I"; })[0];
    if (a) a.m += spare;
    return out;
  }

  /* ---------- Version 4: Pflichtaufgaben nach Zeitbudget (Komplexität senken) ---------- */
  // 21.12.2026: In der Einzelstunde auf Basis-Niveau ist bei einigen Kernaufgaben ein Teil schon vorgegeben (kurz45),
  // damit davor eine leichte Einstiegsaufgabe passt. Wechselt der Modus, gilt wieder die volle Fassung.
  function applyKurz45(A) {
    var on = D45() && S.p.n === 1;
    A.forEach(function (t) {
      if (!t.kurz45) return;
      if (t.min0 === undefined) t.min0 = t.min;
      t.min = on ? t.kurz45.min : t.min0;
      var it = (t.items || []).filter(function (x) { return x.type === "code"; })[0]; if (!it) return;
      if (it.starter0 === undefined) it.starter0 = it.starter || "";
      it.starter = on ? t.kurz45.starter : it.starter0;
      t.kurz = on;
    });
  }
  function taskPlan(sh) {
    var n = S.p.n, u = S.p.u, id = sh._id, pr = dk(id).praes, A = sh.aufgaben || [];
    applyKurz45(A);
    var budget = Math.round((D45() ? 17 : mins(id, sh, "A")) * (u === 1 ? 0.75 : 0.85));
    var pf = [], bonus = [], warm = [], later = [], used = 0;
    var main = A.filter(function (t) { return t.tier !== "zusatz" && !(u === 1 && t.core === false && t.id !== pr); });
    A.forEach(function (t) { if (t.tier === "zusatz") bonus.push(t); }); // Version 12: Zusatzaufgaben immer bei den Bonusaufgaben
    function tier(t) { return t.tier || "basis"; }
    // Reihenfolge der Auswahl: Präsentationsaufgabe zuerst, dann nach Niveau
    var prio = n === 1 ? ["basis", "standard"] : n === 2 ? ["standard", "basis"] : ["experte", "standard"];
    var pick = [];
    main.forEach(function (t) { if (t.id === pr && prio.indexOf(tier(t)) >= 0) pick.push(t); });
    prio.forEach(function (tr) { main.forEach(function (t) { if (tier(t) === tr && pick.indexOf(t) < 0) pick.push(t); }); });
    var chosen = [];
    pick.forEach(function (t) { var m = t.min || 8; if (!chosen.length || used + m <= budget || t.id === pr) { chosen.push(t); used += m; } });
    // Version 13: Auf Basis ist immer mindestens eine Basis-Aufgabe Pflicht (nie nur eine Standard-Aufgabe)
    var fb = null;
    if (n === 1 && !chosen.some(function (t) { return tier(t) === "basis"; })) {
      fb = main.filter(function (t) { return tier(t) === "basis"; })[0] || A.filter(function (t) { return tier(t) === "basis" && t.tier !== "zusatz"; })[0] || null;
      if (fb && main.indexOf(fb) >= 0) { chosen.push(fb); fb = null; }
    }
    // Basis in der Einzelstunde: nie nur eine Code-Aufgabe, davor steht eine kurze Einstiegsaufgabe (auch bei „kompakt“)
    if (n === 1 && D45() && chosen.length === 1 && (chosen[0].items || []).some(function (x) { return x.type === "code"; })) {
      var ein = main.filter(function (t) { return tier(t) === "basis" && t !== chosen[0] && !(t.items || []).some(function (x) { return x.type === "code"; }); })[0];
      if (ein && used + (ein.min || 8) <= 17) { chosen.push(ein); used += ein.min || 8; }
    }
    if (fb) pf.push(fb);
    main.forEach(function (t) {
      if (chosen.indexOf(t) >= 0) { pf.push(t); return; }
      var tr = tier(t);
      if ((n === 2 && tr === "basis") || (n === 3 && tr === "basis")) { warm.push(t); return; }
      if (D45() && prio.indexOf(tr) >= 0) { later.push(t); return; }
      bonus.push(t);
    });
    // 21.12.2026: Optionale Aufgaben aufsteigend nach Schwierigkeit (Basis, Standard, Experte, Zusatz)
    var RANK = { basis: 0, standard: 1, experte: 2, zusatz: 3 };
    function asc(l) { return l.map(function (t, i) { return [t, i]; }).sort(function (x, y) { return (RANK[x[0].tier || "basis"] - RANK[y[0].tier || "basis"]) || x[1] - y[1]; }).map(function (x) { return x[0]; }); }
    return { pflicht: pf, bonus: asc(bonus), warm: warm, later: asc(later) };
  }

  /* ---------- Version 4: „Rechtschreibprüfung“ für Java und Übersetzer für BlueJ-Fehlermeldungen ---------- */
  var JWORDS = ["String", "System", "Scanner", "ArrayList", "Math", "Integer", "Double", "println", "print", "nextInt", "nextDouble", "nextLine", "public", "private", "protected", "static", "void", "class", "int", "double", "boolean", "char", "return", "if", "else", "for", "while", "do", "switch", "case", "break", "default", "new", "this", "import", "main", "length", "size", "add", "get", "remove", "true", "false", "null", "extends", "super", "try", "catch", "equals"];
  var JLOW = {}; JWORDS.forEach(function (w) { JLOW[w.toLowerCase()] = w; });
  function lev(a, b) { // Editierabstand (klein, für Tippfehler)
    var m = a.length, n = b.length, d = [], i, j; for (i = 0; i <= m; i++) { d[i] = [i]; } for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? d[i - 2][j - 2] + 1 : 99);
    return d[m][n];
  }
  function stripJava(src) { // Texte und Kommentare durch Leerzeichen ersetzen, Zeilen bleiben erhalten
    var out = "", i = 0, s = src, inStr = false, inChr = false, inLine = false, inBlock = false;
    for (i = 0; i < s.length; i++) {
      var c = s[i], n = s[i + 1];
      if (inLine) { if (c === "\n") { inLine = false; out += c; } else out += " "; continue; }
      if (inBlock) { if (c === "*" && n === "/") { inBlock = false; out += "  "; i++; } else out += c === "\n" ? c : " "; continue; }
      if (inStr) { if (c === "\\") { out += "  "; i++; continue; } if (c === '"') { inStr = false; out += '"'; continue; } if (c === "\n") { inStr = false; out += c; continue; } out += "x"; continue; }
      if (inChr) { if (c === "\\") { out += "  "; i++; continue; } if (c === "'") { inChr = false; out += "'"; continue; } out += "x"; continue; }
      if (c === "/" && n === "/") { inLine = true; out += "  "; i++; continue; }
      if (c === "/" && n === "*") { inBlock = true; out += "  "; i++; continue; }
      if (c === '"') { inStr = true; out += '"'; continue; }
      if (c === "'") { inChr = true; out += "'"; continue; }
      out += c;
    }
    return out;
  }
  function javaLint(src) {
    var raw = src.split("\n"), L = stripJava(src).split("\n"), res = [], seen = {};
    function add(i, msg) { var k = i + "|" + msg; if (seen[k]) return; seen[k] = 1; res.push({ ln: i + 1, msg: msg }); }
    var full = /\bclass\s+\w+/.test(L.join("\n")), decl = {}, dm, dre = /\b(?:[A-Za-z_]\w*)(?:<[^>]*>)?(?:\[\])*\s+([a-z_]\w*)\s*(?=[=;,)])/g, WRAP = { Double: 1, Boolean: 1, Character: 1, Long: 1, Float: 1, Short: 1, Byte: 1 };
    while ((dm = dre.exec(L.join("\n")))) decl[dm[1]] = 1;
    L.forEach(function (line, i) {
      var t = line.trim(); if (!t) return;
      // 1. Groß- und Kleinschreibung bekannter Wörter
      (line.match(/[A-Za-z_]\w*/g) || []).forEach(function (w) {
        var c = JLOW[w.toLowerCase()];
        if (c && c !== w && !decl[w] && !WRAP[w] && !(w === "Main" && /class\s+Main/.test(line))) add(i, "`" + w + "` schreibt man `" + c + "` (Java unterscheidet Groß- und Kleinschreibung).");
      });
      // 2. Tippfehler bei println, System, Scanner-Methoden
      var m;
      var re1 = /\.\s*([A-Za-z]\w*)\s*\(/g;
      while ((m = re1.exec(line))) {
        var w = m[1], best = null, bd = 9, KN = ["println", "print", "nextInt", "nextDouble", "nextLine", "equals", "length", "size", "add", "get", "remove"];
        if (KN.indexOf(w) < 0 && !JLOW[w.toLowerCase()]) KN.forEach(function (c) { var dd = lev(w.toLowerCase(), c.toLowerCase()); if (dd < bd && dd <= (c.length > 5 ? 2 : 1)) { bd = dd; best = c; } });
        if (w === "printIn" || w === "printin") best = "println";
        if (best) add(i, "`" + w + "`: Meinten Sie `" + best + "`?" + (best === "println" ? " (am Ende ein kleines L, kein großes i)" : ""));
      }
      (line.match(/\b[A-Za-z]{5,7}(?=\s*\.\s*out\b)/g) || []).forEach(function (w) { if (w !== "System" && w.toLowerCase() !== "system" && lev(w.toLowerCase(), "system") <= 2) add(i, "`" + w + "`: Meinten Sie `System`?"); });
      // 3. Kommazahlen mit Komma
      if (/=\s*-?\d+,\d+\s*;/.test(line) || /\breturn\s+-?\d+,\d+\s*;/.test(line)) add(i, "Kommazahlen schreibt man in Java mit Punkt, zum Beispiel `12.5`.");
      // 4. = statt == in Bedingungen
      var cond = line.match(/\b(if|while)\s*\((.*)\)/);
      if (cond) { var c2 = cond[2].replace(/==|<=|>=|!=/g, ""); if (/=/.test(c2)) add(i, "In einer Bedingung vergleicht man mit `==`. Ein einzelnes `=` ist eine Zuweisung."); if (/"[^"]*"\s*==|==\s*"/.test(raw[i])) add(i, "Texte vergleicht man mit `equals`, nicht mit `==`."); }
      // 5. Semikolon direkt nach if/for/while
      if (/^\s*(if|for|while)\s*\(.*\)\s*;\s*$/.test(line) && !/^\s*\}/.test(line)) add(i, "Nach `" + RegExp.$1 + " (…)` steht kein Semikolon, sonst gehört der Block nicht mehr dazu.");
      // 6. new vergessen
      var nm = line.match(/\b([A-Z]\w*)(?:<[^>]*>)?\s+\w+\s*=\s*([A-Z]\w*)\s*(?:<[^>]*>)?\s*\(/);
      if (nm && nm[2] !== "Math" && nm[2] !== "Integer" && nm[2] !== "Double" && nm[2] !== "String") add(i, "Vor `" + nm[2] + "(…)` fehlt `new`, wenn hier ein Objekt entstehen soll.");
      // 7. Anführungszeichen
      var q = (raw[i].replace(/\\"/g, "").match(/"/g) || []).length; if (q % 2) add(i, "Ein Anführungszeichen \" ist nicht geschlossen.");
      var prev = ""; for (var pj = i - 1; pj >= 0; pj--) if (L[pj].trim()) { prev = L[pj].trim(); break; }
      var starts = !prev || /[;{}:]$/.test(prev);
      // 8. Klammern in einer Anweisung
      if (starts && /;\s*$/.test(t) && !/^for\b/.test(t)) { var o = (t.match(/\(/g) || []).length, cl = (t.match(/\)/g) || []).length; if (o !== cl) add(i, o > cl ? "Hier fehlt eine schließende Klammer )." : "Hier ist eine Klammer ) zu viel."); }
      // 9. fehlendes Semikolon
      var next = ""; for (var j = i + 1; j < L.length; j++) if (L[j].trim()) { next = L[j].trim(); break; }
      var head = /^(if|else|for|while|switch|try|catch|do|public|private|protected|static|class|abstract|final)\b/.test(t) || /^@/.test(t);
      var doWhileEnd = /\}\s*while\s*\(.*\)\s*$/.test(t);
      if (doWhileEnd) add(i, "Nach `while (…)` am Ende einer do-while-Schleife steht ein Semikolon.");
      else if (!(q % 2) && !head && /[\w)\]"'+-]$/.test(t) && !/^(case\b.*|default\s*):?$/.test(t) && !/[+\-*\/,&|(]$/.test(t.replace(/(\+\+|--)$/, "x")) && !/^[+\-*\/.&|?:]/.test(next) && next.charAt(0) !== "{" && !/^\w+\s*:$/.test(t)) add(i, "Am Ende fehlt vermutlich ein Semikolon `;`.");
    });
    // 10. geschweifte Klammern insgesamt
    var all = L.join("\n"), ob = (all.match(/{/g) || []).length, cb = (all.match(/}/g) || []).length;
    if (ob > cb) res.push({ ln: 0, msg: "Es fehlen " + (ob - cb) + " schließende geschweifte Klammer(n) `}`. Java meldet dann: „reached end of file while parsing“." });
    if (cb > ob) res.push({ ln: 0, msg: "Es gibt " + (cb - ob) + " schließende geschweifte Klammer(n) `}` zu viel." });
    // 11. import fehlt
    if (full && /\bScanner\b/.test(all) && !/import\s+java\.util\.(Scanner|\*)\s*;/.test(all)) res.push({ ln: 1, msg: "Für den Scanner fehlt oben `import java.util.Scanner;`." });
    if (full && /\bArrayList\b/.test(all) && !/import\s+java\.util\.(ArrayList|\*)\s*;/.test(all)) res.push({ ln: 1, msg: "Für die ArrayList fehlt oben `import java.util.ArrayList;`." });
    return res.sort(function (a, b) { return a.ln - b.ln; });
  }
  function lintHtml(src) {
    var r = javaLint(src);
    if (!r.length) return '<span class="ok">✓ Rechtschreibung:</span> keine typischen Tippfehler gefunden.';
    return '<span class="warn">Rechtschreibung und Zeichen (wie der Compiler sie sieht):</span>\n' + r.map(function (x) { return '<span class="bad">•</span> ' + (x.ln ? "Zeile " + x.ln + ": " : "") + fmt(x.msg); }).join("\n");
  }

  /* Code-Check: Rechtschreibung + inhaltliche Prüfungen (ohne Ausführung) */
  function codeCheck(id, t, taskEl) {
    var items = visibleItems(t).filter(function (it) { return it.type === "code"; });
    if (!items.length) return false;
    var lines = [], all = true, java = id.indexOf("12.1") === 0;
    items.forEach(function (it) {
      var raw = SB(id).a[aKey(t, it)] || "", src = raw.replace(/\/\/[^\n]*/g, "");
      if (java && raw.trim()) { var lr = javaLint(raw); if (lr.length) all = false; lines.push(lintHtml(raw)); }
      (it.checks || []).forEach(function (c) {
        var ok = new RegExp(c.re, "m").test(src); if (c.not) ok = !ok; if (!ok) all = false;
        lines.push((ok ? '<span class="ok">✓</span> ' : '<span class="bad">✗</span> ') + esc(ok ? c.ok : c.bad));
      });
      if (!java) { var open = (src.match(/{/g) || []).length, close = (src.match(/}/g) || []).length; if (open !== close) { all = false; lines.push('<span class="bad">✗</span> ' + esc("Klammern: " + open + " öffnende und " + close + " schließende geschweifte Klammern.")); } }
    });
    if (!lines.length) return false;
    taskEl.querySelector(".console-slot").innerHTML = '<div class="console"><span class="dim">$ code-check (ohne Ausführung)</span>\n' + lines.join("\n") + "\n" +
      (all ? '<span class="ok">Sieht gut aus.</span> Probieren Sie es mit ▶ Ausführen aus.' : '<span class="warn">Noch nicht vollständig.</span> Fehler gehören zum Programmieren dazu: Verbessern Sie Zeile für Zeile und prüfen Sie erneut.') + "</div>";
    return true;
  }

  /* Übersetzer für Fehlermeldungen aus BlueJ */
  var FEHLER_DE = [
    [/';' expected/, "Es fehlt ein Semikolon `;`. Schauen Sie in die markierte Zeile und in die Zeile davor."],
    [/cannot find symbol|cannot resolve symbol/, "Java kennt einen Namen nicht. Prüfen Sie: Tippfehler? Groß- und Kleinschreibung (String, System, println)? Ist die Variable deklariert? Fehlt ein import (Scanner, ArrayList)?"],
    [/reached end of file while parsing/, "Am Ende fehlt mindestens eine schließende geschweifte Klammer `}`. Zählen Sie öffnende und schließende Klammern."],
    [/class,? interface,? enum,? or record expected|class, interface, or enum expected/, "Hier steht Code außerhalb der Klasse, oft wegen einer `}` zu viel weiter oben."],
    [/illegal start of expression/, "Meist fehlt weiter oben eine schließende Klammer `}` oder `)`, oder eine Methode steht innerhalb einer anderen Methode."],
    [/illegal start of type/, "An dieser Stelle darf keine Anweisung stehen. Anweisungen gehören in eine Methode."],
    [/'\)' expected/, "Es fehlt eine schließende runde Klammer `)`."],
    [/'\(' expected/, "Es fehlt eine öffnende runde Klammer `(`, zum Beispiel nach if, while oder einem Methodennamen."],
    [/'\{' expected/, "Es fehlt eine öffnende geschweifte Klammer `{`."],
    [/<identifier> expected/, "Java erwartet hier einen Namen. Oft steht eine Anweisung außerhalb einer Methode, oder Datentyp bzw. Name fehlt."],
    [/not a statement/, "Diese Zeile ist keine vollständige Anweisung, z. B. nur ein Wert ohne Zuweisung oder `==` statt `=`."],
    [/unclosed string literal/, "Ein Text in Anführungszeichen ist nicht geschlossen. Jedes `\"` braucht ein zweites."],
    [/missing return statement/, "Die Methode hat einen Rückgabetyp (z. B. double), aber nicht jeder Weg endet mit `return`."],
    [/incompatible types: possible lossy conversion from double to int/, "Eine Kommazahl (double) soll in eine ganze Zahl (int) gespeichert werden. Nehmen Sie double als Datentyp."],
    [/incompatible types: (\w+) cannot be converted to (\w+)/, "Der Datentyp passt nicht: Ein Wert vom Typ $1 kann nicht als $2 gespeichert werden. Prüfen Sie Datentyp und Anführungszeichen."],
    [/incompatible types: unexpected return value/, "Die Methode ist `void`, gibt aber mit return einen Wert zurück. Ändern Sie den Rückgabetyp."],
    [/variable (\w+) might not have been initialized/, "Die Variable $1 hat noch keinen Wert. Geben Sie ihr bei der Deklaration einen Startwert, z. B. `= 0`."],
    [/variable (\w+) is already defined/, "Die Variable $1 ist schon deklariert. Lassen Sie beim zweiten Mal den Datentyp weg oder wählen Sie einen anderen Namen."],
    [/method (\w+) in class (\w+) cannot be applied to given types/, "Die Argumente beim Aufruf von $1 passen nicht zum Methodenkopf: Anzahl, Reihenfolge oder Datentypen stimmen nicht."],
    [/constructor (\w+) in class (\w+) cannot be applied to given types/, "Die Argumente bei `new $1(…)` passen nicht zum Konstruktor: Anzahl, Reihenfolge oder Datentypen prüfen."],
    [/non-static (method|variable) (\w+)\(?.*cannot be referenced from a static context/, "$2 gehört zu einem Objekt. In der static-Methode main brauchen Sie erst ein Objekt (mit new) oder Sie machen die Methode static."],
    [/else without if/, "Zu diesem else gibt es kein passendes if. Oft steht ein Semikolon nach `if (…)` oder eine Klammer fehlt."],
    [/bad operand types for binary operator/, "Diese Werte lassen sich nicht so verknüpfen, z. B. Text mit `<` vergleichen oder boolean mit Zahl rechnen."],
    [/unreachable statement/, "Diese Zeile wird nie erreicht, meist weil davor ein return oder break steht."],
    [/is public, should be declared in a file named (\w+)\.java/, "Klassenname und Dateiname müssen gleich sein: Die Datei muss $1.java heißen."],
    [/InputMismatchException/, "Die Eingabe passt nicht zum Datentyp: Text statt Zahl? Bei Kommazahlen erwartet der Scanner in BlueJ meist ein Komma, z. B. 12,5."],
    [/ArrayIndexOutOfBoundsException|IndexOutOfBoundsException/, "Zugriff auf einen Platz, den es nicht gibt. Der erste Index ist 0, der letzte length − 1 (bzw. size() − 1). Prüfen Sie den Schleifenkopf: `<` statt `<=`."],
    [/NullPointerException/, "Ein Objekt wird benutzt, das es noch nicht gibt (null). Fehlt ein `new`? Liefert eine Suche null?"],
    [/ArithmeticException: \/ by zero/, "Division durch 0 bei ganzen Zahlen. Prüfen Sie den Teiler, bevor Sie teilen."],
    [/NumberFormatException/, "Ein Text lässt sich nicht in eine Zahl umwandeln, z. B. „zwölf“ oder ein Komma statt Punkt bei parseDouble."]];
  function fehlerUebersetzen(msg) {
    var out = [];
    FEHLER_DE.forEach(function (f) { var m = msg.match(f[0]); if (m) out.push(f[1].replace(/\$(\d)/g, function (_, n) { return m[+n] || ""; })); });
    var z = msg.match(/:(\d+):|line (\d+)|Zeile (\d+)/i);
    return { zeile: z ? (z[1] || z[2] || z[3]) : null, text: out };
  }
  function fehlerHilfe(id, k) {
    return '<details class="more fehlerhilfe"><summary>🛟 BlueJ zeigt eine Fehlermeldung? Hier übersetzen</summary><p class="tier-note" style="margin:4px 0">' + ES("Kopieren Sie die Meldung aus BlueJ in das Feld. Sie steht unten im Editor oder im Terminal. Fehler sind normal – auch Profis lesen jeden Tag Fehlermeldungen.", "Kopieren Sie die Meldung aus BlueJ (unten im Editor oder im Terminal) in das Feld. Fehler gehören dazu – auch Profis lesen jeden Tag Fehlermeldungen.") + "</p>" +
      '<textarea class="fehlerin" data-k="' + esc(k) + '" rows="2" placeholder="z. B. cannot find symbol – variable betrg" spellcheck="false"></textarea><div class="fehlerout"></div></details>';
  }
  document.addEventListener("input", function (e) {
    if (!e.target.classList || !e.target.classList.contains("fehlerin")) return;
    var r = fehlerUebersetzen(e.target.value), o = e.target.parentNode.querySelector(".fehlerout");
    if (!e.target.value.trim()) { o.innerHTML = ""; return; }
    o.innerHTML = r.text.length ? "<ul>" + r.text.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul>" + (r.zeile ? '<p class="tier-note">Die Meldung bezieht sich auf Zeile ' + esc(r.zeile) + ". Der Fehler kann auch eine Zeile davor liegen.</p>" : "")
      : '<p class="tier-note">Diese Meldung kenne ich nicht. Lesen Sie die Zeilennummer und vergleichen Sie Ihre Zeile genau mit dem Beispiel aus der Information. Dann fragen Sie Ihre Partnerin oder Ihren Partner.</p>';
  });

  /* ==========================================================
     Version 5: Text auf Klick, Material im Einstieg, Exit-Ticket als Word-Datei,
     Lehrkraft-Menü, Ansicht-Knopf, Kurzanleitung
     ========================================================== */
  function memOpen(id, key, def) { var m = SB(id).mem || {}; return m[key] == null ? false : !!m[key]; }
  var printing = false, printOpened = [];
  document.addEventListener("toggle", function (e) {
    var d = e.target; if (printing || !d.matches || !d.matches("details[data-mem]")) return;
    var id = currentSheet(); if (!id) return; var b = SB(id); b.mem = b.mem || {}; b.mem[d.dataset.mem] = d.open ? 1 : 0; save();
  }, true);
  window.addEventListener("beforeprint", function () { printing = true; printOpened = []; document.querySelectorAll("details[data-mem]:not([open]), details.wdh-sheet:not([open])").forEach(function (d) { d.open = true; printOpened.push(d); }); });
  window.addEventListener("afterprint", function () { printOpened.forEach(function (d) { d.open = false; }); printOpened = []; setTimeout(function () { printing = false; }, 400); });
  document.addEventListener("click", function (e) { // Sprungziele in zugeklappten Abschnitten öffnen
    var a = e.target.closest && e.target.closest("[data-to], .toc a[href^='#']"); if (!a) return;
    var to = a.dataset.to || (a.getAttribute("href") || "").slice(1), el = to && document.getElementById(to); if (!el) return;
    if (el.tagName === "DETAILS") el.open = true;
    for (var d = el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
  }, true);
  ACT.foldall = function (el) { var sec = el.closest("section"); if (!sec) return; sec.querySelectorAll("details.sec").forEach(function (d) { d.open = el.dataset.v === "1"; }); };

  /* ---------- Material aus der Firma (E-Mail, Notiz, Beleg, Tabelle, Code) ---------- */
  function paras(x) { return String(pick(x) || "").split(/\n\n+/).map(function (p) { return "<p>" + fmt(p).replace(/\n/g, "<br>") + "</p>"; }).join(""); }
  function eur(v) { return Number(v).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " €"; }
  function belegHtml(m) {
    var netto = 0, rows = (m.pos || []).map(function (p, i) { var g = p[1] * p[2]; netto += g; return "<tr><td>" + (i + 1) + "</td><td>" + esc(p[0]) + '</td><td class="r">' + p[1] + '</td><td class="r">' + eur(p[2]) + '</td><td class="r">' + eur(g) + "</td></tr>"; }).join("");
    netto = Math.round(netto * 100) / 100; var ust = Math.round(netto * 19) / 100, brutto = Math.round((netto + ust) * 100) / 100;
    var h = '<div class="beleg"><div class="beleg-h"><img src="img/wheresoft.png" alt="" width="26" height="26"><b>wheresoft GmbH</b><span>Software · Kassensysteme · Schulungen</span></div>';
    h += '<div class="beleg-t">Rechnung</div><dl class="beleg-k"><dt>Rechnungsnr.</dt><dd>' + esc(m.nr) + "</dd><dt>Datum</dt><dd>" + esc(m.datum || "") + "</dd><dt>Kunde</dt><dd>" + esc(m.kunde) + "</dd></dl>";
    if (rows) h += '<table class="beleg-p"><thead><tr><th>Pos.</th><th>Artikel</th><th class="r">Menge</th><th class="r">Einzelpreis</th><th class="r">Gesamt</th></tr></thead><tbody>' + rows + "</tbody></table>";
    h += '<table class="beleg-s"><tr><td>Netto</td><td class="r">' + eur(netto) + "</td></tr><tr><td>Umsatzsteuer 19 %</td><td class=\"r\">" + eur(ust) + '</td></tr><tr class="sum"><td>Brutto</td><td class="r">' + (m.falsch ? '<s>' + esc(m.falsch) + '</s> <span class="hand">' + eur(brutto) + "?</span>" : eur(brutto)) + "</td></tr></table>";
    if (m.bezahlt != null) h += '<div class="beleg-z">' + (m.bezahlt ? "✔ bezahlt" : "○ noch offen") + "</div>";
    if (m.notiz) h += '<div class="beleg-n hand">' + esc(m.notiz) + "</div>";
    return h + "</div>";
  }
  function materialHtml(id, M) {
    var list = Array.isArray(M) ? M : [M], belege = list.filter(function (m) { return m.typ === "beleg"; });
    var h = '<div class="mats">';
    list.forEach(function (m, i) {
      var t = m.typ;
      if (t === "beleg") { if (m === belege[0]) h += '<div class="mat"><div class="mat-k">🧾 ' + esc(m.titel || (belege.length > 1 ? belege.length + " Rechnungen" : "Rechnung")) + '</div><div class="belege n' + belege.length + '">' + belege.map(belegHtml).join("") + "</div></div>"; return; }
      if (t === "mail") h += '<div class="mat mail"><div class="mat-k">✉️ E-Mail</div><div class="mail-h"><div><b>Von:</b> ' + esc(m.von) + "</div><div><b>An:</b> " + esc(m.an || "Sie") + "</div><div><b>Betreff:</b> " + esc(m.betreff) + '</div></div><div class="mail-b">' + paras(tri(m.text)) + "</div></div>";
      else if (t === "notiz") h += '<div class="mat notiz"><div class="mat-k">📝 Notiz' + (m.von ? " von " + esc(m.von) : "") + "</div>" + paras(tri(m.text)) + "</div>";
      else if (t === "tabelle") h += '<div class="mat"><div class="mat-k">📋 ' + esc(m.titel || "Tabelle") + "</div>" + renderBlock(id, { t: "table", head: m.head, rows: m.rows }) + "</div>";
      else if (t === "code") h += '<div class="mat"><div class="mat-k">💻 ' + esc(m.titel || "Code") + "</div>" + codeBlock(m.code, m.out || null, null, false, false) + "</div>";
      else if (t === "terminal") h += '<div class="mat"><div class="mat-k">🖥️ ' + esc(m.titel || "So soll es aussehen") + '</div><div class="code"><div class="terminal"><pre>' + esc(m.x) + "</pre></div></div></div>";
    });
    return h + "</div>";
  }

  /* ---------- Einstieg: Gesamthandlung auf Klick, Teilhandlung der Stunde mit Material ---------- */
  function lsFold(id, rid, ls, st, first) {
    var r = reiheById(rid).r, ms = milestones(rid), i = -1;
    ms.forEach(function (m, j) { if (m.id === id) i = j; });
    var prev = ms.slice(0, Math.max(0, i)).filter(function (m) { return m.st !== "res"; }).pop(), next = ms.slice(i + 1).filter(function (m) { return m.st !== "res"; })[0];
    var open = memOpen(id, "H", first);
    var h = '<details class="ls-fold" data-mem="H" id="' + id + '-S-H" style="--c:var(--' + r.farbe + ')"' + (open ? " open" : "") + "><summary>";
    h += '<span class="ls-kicker">' + rLong(r) + " · Gesamthandlung" + (first ? " · Start der Reihe" : "") + "</span><b>" + esc(ls.titel || r.titel) + "</b>" +
      '<span class="fold-hint">' + (st.k ? "Schritt " + st.k + " von " + st.n + " · " : "") + "🏁 " + esc(ls.produkt || "") + "</span></summary>";
    h += '<div class="ls-fold-b">';
    if (!first) h += '<div class="ls-stand">' + (prev ? '<span class="done">✓ <b>Geschafft:</b> ' + esc(prev.t) + "</span>" : "") + (i >= 0 ? '<span class="cur">➜ <b>Heute:</b> ' + esc(ms[i].t) + "</span>" : "") + (next ? '<span class="open">○ <b>Danach:</b> ' + esc(next.t) + "</span>" : '<span class="open">🏁 <b>Danach:</b> Übergabe des Handlungsprodukts</span>') + "</div>";
    h += '<div class="ls-start-grid"><div>' + paras(tri(ls.lage));
    if (ls.material) h += materialHtml(id, ls.material);
    if (ls.problem) h += '<div class="ls-problem">❓ <b>Das Hauptproblem:</b> ' + fmt(tri(ls.problem)) + "</div>";
    if (ls.auftrag) h += "<p><b>Ihr Auftrag:</b> " + fmt(tri(ls.auftrag)) + "</p>";
    h += '<div class="ls-produkt">🏁 Am Ende der Reihe übergeben Sie: <b>' + esc(ls.produkt || "") + "</b></div></div>";
    h += '<div><div class="ls-kicker">Fertig ist es, wenn …</div>' + fertigList(rid, id) + "</div></div>";
    return h + "</div></details>";
  }
  function sectionStart(id, sh) {
    var d = dk(id), st = P ? stepOf(id) : null, rid = st && st.ro.r.id, ls = rid ? lsOf(rid) : null;
    var h = '<section class="block" id="' + id + '-S">' + sectionHead(id, "S", "Einstieg", d.frage ? "Situation und Problem" : "Überblick", mins(id, sh, "S"));
    if (ls && ls.titel) h += lsFold(id, rid, ls, st, st.k === 1 || (!st.k && reiheDS(st.ro.r).planned.length === 0));
    h += '<div class="situation"><div>' + (sh.situation ? '<div id="' + id + '-S-T"><span class="tls">Teilhandlung der Stunde</span>' + paras(sh.situation) + "</div>" : "");
    if (d.material) h += materialHtml(id, d.material);
    if (d.erkunden) h += '<div class="item erkunden"><div class="q">🔎 <b>Schauen Sie genau hin:</b> ' + fmt(tri(d.erkunden)) + '</div><textarea class="ans" data-k="S.erk" placeholder="Ihre Beobachtung" style="min-height:46px">' + esc(val(id, "S.erk")) + "</textarea></div>";
    if (d.frage) {
      h += '<div class="problem" id="' + id + '-S-P"><div class="pb-q"><span class="pb-k">Problem</span>' + fmt(tri(d.frage)) + " " + pid(id + "-S-P") + "</div>";
      h += '<p class="pb-how">' + (soloMode() ? (D45() ? "Erst allein nachdenken · dann Ideen im Plenum sammeln" : "Erst allein nachdenken · dann mit Ihrer Partnerin oder Ihrem Partner austauschen · dann Ideen im Plenum sammeln") : (D45() ? "1 Minute allein nachdenken · Ideen im Plenum sammeln" : "1 Minute allein nachdenken · 2 Minuten mit Ihrer Partnerin oder Ihrem Partner austauschen · Ideen im Plenum sammeln")) + "</p>";
      h += '<div class="item"><div class="q">Unsere Lösungsidee:</div><textarea class="ans" data-k="S.idee" placeholder="Was könnte die wheresoft GmbH tun?" style="min-height:52px">' + esc(val(id, "S.idee")) + "</textarea></div>";
      if (teacher() && d.ideen) h += '<details class="teacher-sol"><summary class="tt">Erwartbare Ideen der Lernenden</summary><ul>' + d.ideen.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul></details>";
      h += '<details class="reveal" id="' + id + '-S-W"' + (SB(id).a["S.weg"] ? " open" : "") + '><summary>💡 So gehen wir heute vor (Weg und Ziel)</summary>' + (d.weg ? "<p>" + fmt(tri(d.weg)) + "</p>" : "");
      if (sh.ziel) h += '<div class="goal"><b>🎯 Ziel der Stunde:</b> ' + fmt(sh.ziel) + "</div>";
      h += "</details></div>";
    } else if (sh.ziel) h += '<div class="goal"><b>🎯 Ziel:</b> ' + fmt(sh.ziel) + "</div>";
    h += '<details class="tl-fold" data-mem="T"' + (memOpen(id, "T", true) ? " open" : "") + '><summary>So läuft die ' + (D45() ? "Einzelstunde" : "Doppelstunde") + "</summary>" + timeline(id, sh) + "</details></div>";
    h += "<div>" + (sh.bild ? renderBlock(id, { t: "img", id: sh.bild.id, alt: sh.bild.alt, prompt: sh.bild.prompt, cap: sh.bild.cap }) : "") + "</div></div>";
    return h + "</section>";
  }

  /* ---------- Information: jeder Abschnitt auf Klick ---------- */
  function sectionInfo(id, sh) {
    var h = '<section class="block" id="' + id + '-I">' + sectionHead(id, "I", "Erarbeitung", "Information", mins(id, sh, "I"));
    /* Version 14: In der Schülerversion steht das Ziel der Stunde hier – erst nach der Problem-Werkstatt, damit es nichts verrät */
    if (!teacher() && sh.ziel) h += '<div class="goal"><b>🎯 Ziel der Stunde:</b> ' + fmt(sh.ziel) + "</div>";
    if (S.p.s === 1 && sh.begriffe && sh.begriffe.length) {
      h += '<details class="sec wortfold" data-mem="W"' + (memOpen(id, "W", true) ? " open" : "") + '><summary><h3 class="sub">Wortspeicher für heute</h3></summary><div class="box wort"><dl class="wortspeicher">' + sh.begriffe.map(function (b) {
        return "<dt>" + esc(b) + "</dt><dd>" + esc(C.glossar[b] || "") + "</dd>"; }).join("") + "</dl></div></details>";
    }
    var cond = S.p.u === 1 || (D45() && S.p.u < 3), n = (sh.info || []).length;
    if (n > 1) h += '<div class="fold-bar"><span class="tier-note">Klick auf eine Überschrift öffnet oder schließt den Abschnitt.</span><button class="btn small" data-act="foldall" data-v="1">alle öffnen</button><button class="btn small" data-act="foldall" data-v="0">alle schließen</button></div>';
    (sh.info || []).forEach(function (sec, i) {
      var sid = id + "-I" + (i + 1), open = memOpen(id, "I" + (i + 1), i === 0);
      h += '<details class="sec" data-mem="I' + (i + 1) + '"' + (open ? " open" : "") + '><summary><h3 class="sub" id="' + sid + '">' + (i + 1) + ". " + fmt(sec.title) + "</h3>" + secBadges(sec, id) + pid(sid) + "</summary>";
      var key = (sec.blocks || []).filter(function (b) { return (b.t === "box" && /merke|achtung/.test(b.kind)) || b.t === "fig" || b.t === "pic" || b.t === "anim" || (D45() && b.t === "code"); });
      if (cond && key.length && key.length < (sec.blocks || []).length) {
        h += renderBlocks(id, key) + '<details class="more"><summary>Ganzen Abschnitt lesen</summary>' + renderBlocks(id, sec.blocks.filter(function (b) { return key.indexOf(b) < 0; })) + "</details>";
      } else h += renderMore(id, sec.blocks);
      h += "</details>";
    });
    return h + "</section>";
  }

  /* v9: Kästen (Merke, Achtung, Tipp …) im zugeklappten Abschnitt als farbige Marken in der Überschrift zeigen –
     ein Klick öffnet den Abschnitt und den Kasten */
  var BOXNAME = { merke: "Merke", achtung: "Achtung", tipp: "Tipp", bluej: "BlueJ", profi: "Profi-Wissen", schritt: "Schritt für Schritt" };
  function secBadges(sec, id) {
    var kinds = [];
    (sec.blocks || []).forEach(function (b) { if (b.t === "box" && BOXNAME[b.kind] && kinds.indexOf(b.kind) < 0) kinds.push(b.kind); });
    var nm = function (k) { return k === "bluej" && id && id.indexOf("12.2") === 0 ? "SQL-Labor" : BOXNAME[k]; };
    return kinds.length ? '<span class="sec-badges">' + kinds.map(function (k) { return '<button type="button" class="sec-badge ' + k + '" data-act="openbox" data-kind="' + k + '" title="' + nm(k) + ' öffnen">' + nm(k) + "</button>"; }).join("") + "</span>" : "";
  }
  ACT.openbox = function (el, e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    var sec = el.closest("details.sec"); if (!sec) return;
    if (!sec.open) sec.open = true;
    var boxes = [].slice.call(sec.querySelectorAll("details.box.bfold." + el.dataset.kind));
    boxes.forEach(function (d) { if (!d.open) d.open = true; });
    var first = boxes[0]; if (!first) return;
    var more = first.closest("details.more"); if (more && !more.open) more.open = true;
    setTimeout(function () { first.scrollIntoView({ behavior: "smooth", block: "center" }); first.classList.add("flash"); setTimeout(function () { first.classList.remove("flash"); }, 1600); }, 60);
  };

  /* ---------- Exit-Ticket als Word-Datei (für die Abgabe in Moodle) ---------- */
  function plainTxt2(x) { return String(pick(x) || "").replace(/\*\*/g, "").replace(/`/g, "").replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2").replace(/\[\[([^\]]+)\]\]/g, "$1"); }
  function xesc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function wP(text, o) {
    o = o || {}; var rpr = "<w:rPr>" + (o.b ? "<w:b/>" : "") + (o.i ? "<w:i/>" : "") + (o.col ? '<w:color w:val="' + o.col + '"/>' : "") + '<w:sz w:val="' + (o.sz || 22) + '"/></w:rPr>';
    var runs = String(text == null ? "" : text).split("\n").map(function (l, i) { return "<w:r>" + rpr + (i ? "<w:br/>" : "") + '<w:t xml:space="preserve">' + xesc(l) + "</w:t></w:r>"; }).join("");
    return "<w:p><w:pPr>" + (o.shade ? '<w:shd w:val="clear" w:color="auto" w:fill="' + o.shade + '"/>' : "") + '<w:spacing w:before="' + (o.before || 0) + '" w:after="' + (o.after == null ? 100 : o.after) + '"/></w:pPr>' + runs + "</w:p>";
  }
  function wTable(widths, rows, headFill) {
    var b = '<w:top w:val="single" w:sz="4" w:color="9AA3AF"/><w:left w:val="single" w:sz="4" w:color="9AA3AF"/><w:bottom w:val="single" w:sz="4" w:color="9AA3AF"/><w:right w:val="single" w:sz="4" w:color="9AA3AF"/>';
    var h = '<w:tbl><w:tblPr><w:tblW w:w="' + widths.reduce(function (a, c) { return a + c; }, 0) + '" w:type="dxa"/><w:tblBorders>' + b + '<w:insideH w:val="single" w:sz="4" w:color="9AA3AF"/><w:insideV w:val="single" w:sz="4" w:color="9AA3AF"/></w:tblBorders><w:tblCellMar><w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + widths.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join("") + "</w:tblGrid>";
    rows.forEach(function (r, ri) {
      h += "<w:tr>" + r.map(function (c, ci) { return '<w:tc><w:tcPr><w:tcW w:w="' + widths[ci] + '" w:type="dxa"/>' + (ri === 0 && headFill ? '<w:shd w:val="clear" w:color="auto" w:fill="' + headFill + '"/>' : "") + "</w:tcPr>" + wP(c, { b: ri === 0 && !!headFill, sz: 20, after: 40, before: 40 }) + "</w:tc>"; }).join("") + "</w:tr>";
    });
    return h + "</w:tbl>" + wP("", { after: 60 });
  }
  function exitDocx(id) {
    var sh = prepare(id), d = dk(id), b = SB(id), meta = sheetMeta(id), lab = ["–", "noch nicht", "ein bisschen", "ziemlich", "sicher"], name = (S.nm || "").trim() || (window.SCORM && SCORM.active() && SCORM.studentName()) || "";
    var heute = new Date(), dat = ("0" + heute.getDate()).slice(-2) + "." + ("0" + (heute.getMonth() + 1)).slice(-2) + "." + heute.getFullYear();
    var body = wP("Exit-Ticket", { b: true, sz: 36, after: 40 }) + wP("ByteBach · Wirtschaftsinformatik · Berufskolleg Bachstraße", { sz: 18, col: "4B5563", after: 200 });
    body += wTable([2600, 7038], [["Name", name || "(bitte eintragen)"]].concat(!CFG.lehrkraft ? [] : [["Kurs", S.k || ""]]).concat([["Datum", dat], ["Doppelstunde", id + " · " + meta.titel], ["Lernstand", STATUS[b.st] || ""], ["Blitzcheck", b.q ? b.q.s + " von " + b.q.m + " richtig" : "nicht bearbeitet"]]));
    if (d.frage) body += wP("Problem der Stunde", { b: true, before: 120 }) + wP(plainTxt2(tri(d.frage))) + wP("Meine Antwort", { b: true }) + wP(val(id, "K.antwort") || "–", { shade: "F3F4F6" });
    if ((sh.ichkann || []).length) body += wP("Selbsteinschätzung", { b: true, before: 160 }) + wTable([5838, 1900, 1900], [["Ich kann …", "zu Beginn", "am Ende"]].concat(sh.ichkann.map(function (t, i) { return [plainTxt2(t), lab[(b.pre || [])[i] || 0], lab[(b.post || [])[i] || 0]]; })), "E5E7EB");
    var kr = [["ziel", "Ich habe das Ziel der Stunde erreicht."], ["hilfe", "Ich habe Hilfen genutzt, bevor ich aufgegeben habe."], ["team", "Wir haben die Rollen gewechselt und uns gegenseitig geholfen."]];
    if (kr.some(function (c) { return b.a["R.k." + c[0]]; })) body += wP("Wie habe ich gearbeitet?", { b: true, before: 160 }) + wTable([7038, 2600], [["Aussage", "Einschätzung"]].concat(kr.map(function (c) { return [c[1], ["–", "stimmt nicht", "teils", "stimmt"][b.a["R.k." + c[0]] || 0]]; })), "E5E7EB");
    if (sh.reflexion && sh.reflexion.q) body += wP("Reflexionsfrage: " + plainTxt2(sh.reflexion.q), { b: true, before: 160 }) + wP(val(id, "R.f") || "–", { shade: "F3F4F6" });
    var pe = typeof praesExit12 === "function" ? praesExit12(id) : []; if (pe.length) body += wP("Präsentation & Auswertung", { b: true, before: 160 }) + pe.map(function (x) { return wP(x, { shade: "F3F4F6", after: 60 }); }).join("");
    body += wP("Das nehme ich heute mit", { b: true, before: 160 }) + wP(val(id, "X.mit") || "–", { shade: "F3F4F6" }) + wP("Das ist mir noch unklar", { b: true }) + wP(val(id, "X.unklar") || "–", { shade: "F3F4F6" });
    var doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + body +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>';
    var files = [
      { name: "[Content_Types].xml", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>' },
      { name: "_rels/.rels", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>' },
      { name: "word/_rels/document.xml.rels", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
      { name: "word/styles.xml", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial" w:eastAsia="Arial"/><w:sz w:val="22"/><w:lang w:val="de-DE"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="100" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Standard"><w:name w:val="Normal"/></w:style></w:styles>' },
      { name: "word/document.xml", data: doc }];
    return window.KLAUSUR_DOCX && window.KLAUSUR_DOCX.zip ? window.KLAUSUR_DOCX.zip(files) : null;
  }
  ACT.exitdoc = function () {
    var id = currentSheet(); if (!id) return;
    var inp = document.getElementById("exitName"); if (inp) { S.nm = inp.value.trim(); save(); }
    if (!(S.nm || (window.SCORM && SCORM.active() && SCORM.studentName()))) { toast("Bitte tragen Sie zuerst Ihren Namen ein."); if (inp) inp.focus(); return; }
    var blob = exitDocx(id); if (!blob) { toast("Word-Datei konnte nicht erstellt werden"); return; }
    var b = SB(id); b.x = 1; save();
    var nm = (S.nm || "Name").replace(/[^A-Za-zÄÖÜäöüß0-9]+/g, "_");
    download(blob, "Exit-Ticket_" + (CFG.lehrkraft ? (S.k || "WG12") + "_" : "") + id + "_" + nm + ".docx");
    toast("Exit-Ticket als Word-Datei gespeichert.");
  };
  document.addEventListener("change", function (e) { if (e.target.id === "exitName") { S.nm = e.target.value.trim(); save(); } });
  function sectionReflexionExit(id) {
    var b = SB(id), scorm = window.SCORM && SCORM.active();
    var h = '<div class="exit-word"><div class="item"><div class="q">Ihr Name (für die Datei):</div><input id="exitName" class="ans" value="' + esc(S.nm || (scorm && SCORM.studentName()) || "") + '" placeholder="Vorname Nachname" autocomplete="name"></div>';
    h += '<div class="actions"><button class="btn primary" data-act="exitdoc">📄 Exit-Ticket als Word-Datei speichern</button>' + (scorm ? '<button class="btn" data-act="exit">📨 in Moodle abgeben</button>' : "") +
      '<span class="tier-note">Die Datei enthält Ihre Selbsteinschätzung, Ihre Antworten zur Sicherung und zur Reflexion. Laden Sie sie in Moodle in die Abgabe hoch.</span>' + (b.x ? '<span class="tier-note">✓ gespeichert</span>' : "") + "</div></div>";
    return h;
  }

  /* ---------- Kopfzeile: Lehrkraft-Menü und Ansicht-Knopf ---------- */
  var popOpen = null;
  function lkMenu() {
    var id = currentSheet(), items = [
      ["🧭", "Reihenplan und „Hier sind wir“", 'data-act="plan"'],
      ["📄", "Klausur erstellen", 'href="#klausur"'],
      ["📝", "Überprüfung zu einer Lerneinheit", 'href="#test' + (id ? "?b=" + id : "") + '"'],
      ["🖼️", "Bildaufträge", 'href="#bilder"'],
      ["❓", "Kurzanleitung", 'data-act="guide"'],
      ["⚙️", "Einstellungen (Lehrkraft-Modus aus)", 'href="#einstellungen"']];
    if (id) items.splice(1, 0, ["🎬", "Regiekarte dieser Stunde", 'href="#' + id + '-L" data-act="jump" data-to="' + id + '-L"']);
    return '<span class="pop-wrap"><button class="teacher-flag lkbtn" data-act="pop" data-pop="lk" aria-expanded="' + (popOpen === "lk") + '">🧑‍🏫 Lehrkraft ▾</button><div class="popmenu lkpop"' + (popOpen === "lk" ? "" : " hidden") + ">" +
      items.map(function (x) { return (/^href/.test(x[2]) ? "<a " + x[2] + ">" : "<button " + x[2] + ">") + "<span>" + x[0] + "</span>" + esc(x[1]) + (/^href/.test(x[2]) ? "</a>" : "</button>"); }).join("") + "</div></span>";
  }
  function controls(id) {
    function seg(key, labels, title, vals) {
      vals = vals || [1, 2, 3];
      return '<div class="ctl"><span>' + title + '</span><span class="seg" role="group" aria-label="' + title + '">' + vals.map(function (v) {
        return '<button data-act="pref" data-k="' + key + '" data-v="' + v + '" aria-pressed="' + (S.p[key] === v) + '">' + labels[v] + "</button>"; }).join("") + "</span></div>";
    }
    var DUR = {}; DUR[90] = "90 Min."; DUR[45] = "45 Min.";
    var h = '<div class="controls no-print">' + planButton(id);
    h += '<span class="pop-wrap"><button class="btn small ansbtn" data-act="pop" data-pop="ans" aria-expanded="' + (popOpen === "ans") + '" title="Niveau, Sprache, Umfang und Dauer einstellen">👁 Ansicht: <b>' + NIV[S.p.n] + "</b> · " + SPR[S.p.s] + " · " + UMF[S.p.u] + " · " + DUR[S.p.d] + " ▾</button>";
    h += '<div class="popmenu anspop"' + (popOpen === "ans" ? "" : " hidden") + ">" + seg("n", NIV, "Niveau") + seg("s", SPR, "Sprache") + seg("u", UMF, "Umfang") + seg("d", DUR, "Dauer", [90, 45]) +
      '<p class="tier-note">Niveau: wie schwer die Pflichtaufgaben sind · Sprache: wie einfach die Texte sind · Umfang: wie viele Aufgaben · Dauer: Doppel- oder Einzelstunde</p></div></span>';
    if (teacher()) h += clockHtml(id);
    return h + "</div>";
  }
  ACT.pop = function (el) {
    var k = el.dataset.pop; popOpen = popOpen === k ? null : k;
    document.querySelectorAll(".popmenu").forEach(function (m) { m.hidden = true; });
    document.querySelectorAll("[data-act=pop]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    if (popOpen) { var m = el.parentNode.querySelector(".popmenu"); if (m) m.hidden = false; el.setAttribute("aria-expanded", "true"); }
  };
  document.addEventListener("click", function (e) {
    if (!popOpen) return;
    if (e.target.closest && (e.target.closest(".pop-wrap") && !e.target.closest(".lkpop a, .lkpop button"))) return;
    popOpen = null; document.querySelectorAll(".popmenu").forEach(function (m) { m.hidden = true; });
    document.querySelectorAll("[data-act=pop]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popOpen) { popOpen = null; document.querySelectorAll(".popmenu").forEach(function (m) { m.hidden = true; }); } });

  /* ---------- Kurzanleitung ---------- */
  ACT.guideno = function () { S.ui.guide = 1; save(); var g = document.querySelector('.guide-banner'); if (g) g.remove(); };
  ACT.guide = function () {
    S.ui.guide = 1; save(); popOpen = null;
    var steps = [
      ["Klasse wählen", "Oben zwischen <b>WG12a</b> und <b>WG12b</b> umschalten. Plan, „Hier sind wir“ und Fortschritt gelten je Klasse."],
      ["Stand setzen", "Im <b>🧭 Reihenplan</b> oder oben auf jeder Lerneinheit „📍 Hier sind wir“ anklicken. Reihenfolge mit ▲▼ ändern, ins freie Feld eintragen, was Sie möchten (z. B. einen Termin)."],
      ["Stunde zeigen", "Lerneinheit am LFD öffnen, <b>▶ Stunde starten</b>: Die Kopfzeile zeigt Phase und Restzeit. Die Regiekarte (Lehrkraft-Menü) sagt, was in jeder Phase zu tun ist."],
      ["Lernende stellen ihre Ansicht ein", "Unter <b>👁 Ansicht</b>: Niveau, Sprache, Umfang, Dauer. Gesamthandlung und Informationsabschnitte öffnen und schließen sich per Klick."],
      ["Ergebnisse einsammeln", "Am Ende jeder Stunde speichern die Lernenden ihr <b>Exit-Ticket als Word-Datei</b> und laden es in Moodle hoch. Klausuren erstellen Sie im Lehrkraft-Menü unter „Klausur erstellen“."]];
    modal('<h3>So arbeiten Sie mit ByteBach</h3><ol class="guide">' + steps.map(function (s) { return "<li><b>" + s[0] + "</b><br>" + s[1] + "</li>"; }).join("") + '</ol><div class="actions"><button class="btn primary" data-act="closemodal">Los geht’s</button></div>');
  };

  /* ==========================================================
     Version 6: weniger sichtbarer Text ohne Informationsverlust (einklappen),
     Exit-Ticket als Text kopieren, Wiederholen-Seite, Zeitansatz der ersten Doppelstunde einer Reihe
     ========================================================== */

  /* ---------- Zeitansatz: erste Doppelstunde einer Reihe mit 15 Minuten Einstieg (Gesamthandlung gemeinsam lesen) ---------- */
  function isReiheStart(id) { var st = P ? stepOf(id) : null; return !!(st && st.k === 1); }
  function ablauf(id, sh) {
    // 21.12.2026: Doppelstunde = 75 Minuten Inhalt (Laptops holen, starten, einräumen kosten real etwa 15 Minuten);
    // das Anknüpfen ist optional und zählt nicht mit (0). Einzelstunde = 45 Minuten als Mindestumfang des Themas, ohne Rüstzeit.
    var T = { K: { 90: [8, 0, 15, 39, 7, 3, 3], 45: [9, 0, 8, 17, 5, 3, 3] }, A: { 90: [5, 0, 10, 45, 7, 4, 4], 45: [5, 0, 5, 24, 5, 3, 3] } };
    var kind = sheetKind(id), m = T[kind][S.p.d].slice(), d = dk(id);
    if (kind === "K" && isReiheStart(id)) m = S.p.d === 90 ? [15, 0, 13, 34, 7, 3, 3] : [12, 0, 5, 17, 5, 3, 3];
    var keys = ["S", "E", "I", "A", "V", "K", "R"];
    var has = { S: true, E: !!((sh.einstieg || []).length || (sh.ichkann || []).length || d.cdt), I: !!(sh.info || []).length, A: !!(sh.aufgaben || []).length,
      V: !!(d.praes || d.fehler), K: !!((sh.quiz || []).length || d.kern), R: true };
    var out = [], spare = 0;
    keys.forEach(function (k, i) { if (!m[i]) return; if (!has[k]) { spare += m[i]; return; } out.push({ k: k, l: (!teacher() && PH12S[k]) || PH_LABEL[k], m: m[i] }); });
    var a = out.filter(function (x) { return x.k === "A"; })[0] || out.filter(function (x) { return x.k === "I"; })[0];
    if (a) a.m += spare;
    return out;
  }

  /* ---------- Gesamthandlung: Stand in der Reihe immer sichtbar ---------- */
  function lsFold(id, rid, ls, st, first) {
    var r = reiheById(rid).r, ms = milestones(rid), i = -1;
    ms.forEach(function (m, j) { if (m.id === id) i = j; });
    var prev = ms.slice(0, Math.max(0, i)).filter(function (m) { return m.st !== "res"; }).pop(), next = ms.slice(i + 1).filter(function (m) { return m.st !== "res"; })[0];
    var open = memOpen(id, "H", first);
    var h = '<details class="ls-fold" data-mem="H" id="' + id + '-S-H" style="--c:var(--' + r.farbe + ')"' + (open ? " open" : "") + "><summary>";
    h += '<span class="ls-kicker">' + rLong(r) + " · Gesamthandlung" + (first ? " · Start der Reihe" : "") + "</span><b>" + esc(ls.titel || r.titel) + "</b>" +
      '<span class="fold-hint">' + (st.k ? "Schritt " + st.k + " von " + st.n + " · " : "") + "🏁 " + esc(ls.produkt || "") + (first ? "" : " · Klick öffnet die ganze Gesamthandlung") + "</span>" + (first ? "" : '<div class="ls-stand">' + (prev ? '<span class="done">✓ <b>Geschafft:</b> ' + esc(prev.t) + "</span>" : "") + (i >= 0 ? '<span class="cur">➜ <b>Heute:</b> ' + esc(ms[i].t) + "</span>" : "") + (next ? '<span class="open">○ <b>Danach:</b> ' + esc(next.t) + "</span>" : '<span class="open">🏁 <b>Danach:</b> Abnahme und Übergabe</span>') + "</div>") + "</summary>";
    h += '<div class="ls-fold-b">';    h += '<div class="ls-start-grid"><div>' + paras(tri(ls.lage));
    if (ls.material) h += materialHtml(id, ls.material);
    if (ls.problem) h += '<div class="ls-problem">❓ <b>Das Hauptproblem:</b> ' + fmt(tri(ls.problem)) + "</div>";
    if (ls.auftrag) h += "<p><b>Ihr Auftrag:</b> " + fmt(tri(ls.auftrag)) + "</p>";
    h += '<div class="ls-produkt">🏁 Am Ende der Reihe übergeben Sie: <b>' + esc(ls.produkt || "") + "</b></div></div>";
    h += '<div><div class="ls-kicker">Fertig ist es, wenn …</div>' + fertigList(rid, id) + "</div></div>";
    return h + "</div></details>";
  }

  /* ---------- Einstieg: Teilhandlung der Stunde, Lösungsidee zum Aufklappen ---------- */
  function sectionStart(id, sh) {
    var d = dk(id), st = P ? stepOf(id) : null, rid = st && st.ro.r.id, ls = rid ? lsOf(rid) : null;
    var h = '<section class="block" id="' + id + '-S">' + sectionHead(id, "S", "Einstieg", d.frage ? "Situation und Problem" : "Überblick", mins(id, sh, "S"));
    var first = !!(st && (st.k === 1 || (!st.k && reiheDS(st.ro.r).planned.length === 0)));
    if (ls && ls.titel) h += lsFold(id, rid, ls, st, first);
    h += '<div class="situation"><div><div>' + (sh.situation ? '<div id="' + id + '-S-T"><span class="tls">Teilhandlung der Stunde</span>' + paras(sh.situation) + "</div>" : "");
    if (d.material) h += materialHtml(id, d.material);
    h += "</div>";
    if (d.erkunden) h += '<div class="item erkunden"><div class="q">🔎 <b>Schauen Sie genau hin:</b> ' + fmt(tri(d.erkunden)) + '</div><textarea class="ans" data-k="S.erk" placeholder="Ihre Beobachtung" style="min-height:46px">' + esc(val(id, "S.erk")) + "</textarea></div>";
    if (d.frage) {
      h += '<div class="problem" id="' + id + '-S-P"><div class="pb-q"><span class="pb-k">Problem</span>' + fmt(tri(d.frage)) + " " + pid(id + "-S-P") + "</div>";
      h += '<p class="pb-how">' + (soloMode() ? (D45() ? "Erst allein nachdenken · dann Ideen im Plenum sammeln" : "Erst allein nachdenken · dann mit Ihrer Partnerin oder Ihrem Partner austauschen · dann Ideen im Plenum sammeln") : (D45() ? "1 Minute allein nachdenken · Ideen im Plenum sammeln" : "1 Minute allein nachdenken · 2 Minuten mit Ihrer Partnerin oder Ihrem Partner austauschen · Ideen im Plenum sammeln")) + "</p>";
      var idee = '<div class="item"><div class="q">Unsere Lösungsidee:</div><textarea class="ans" data-k="S.idee" placeholder="Was könnte die wheresoft GmbH tun?" style="min-height:52px">' + esc(val(id, "S.idee")) + "</textarea></div>";
      h += d.erkunden ? '<details class="more idee-fold"' + (val(id, "S.idee") ? " open" : "") + '><summary>✏️ Lösungsidee notieren (freiwillig)</summary>' + idee + "</details>" : idee;
      if (teacher() && d.ideen) h += '<details class="teacher-sol"><summary class="tt">Erwartbare Ideen der Lernenden</summary><ul>' + d.ideen.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul></details>";
      h += '<details class="reveal" id="' + id + '-S-W"' + (SB(id).a["S.weg"] ? " open" : "") + '><summary>💡 So gehen wir heute vor (Weg und Ziel)</summary>' + (d.weg ? "<p>" + fmt(tri(d.weg)) + "</p>" : "");
      if (sh.ziel) h += '<div class="goal"><b>🎯 Ziel der Stunde:</b> ' + fmt(sh.ziel) + "</div>";
      h += "</details></div>";
    } else if (sh.ziel) h += '<div class="goal"><b>🎯 Ziel:</b> ' + fmt(sh.ziel) + "</div>";
    h += '<details class="tl-fold" data-mem="T"' + (memOpen(id, "T", false) ? " open" : "") + '><summary>So läuft die ' + (D45() ? "Einzelstunde" : "Doppelstunde") + " · Klick öffnet</summary>" + timeline(id, sh) + "</details></div>";
    h += "<div>" + (sh.bild ? renderBlock(id, { t: "img", id: sh.bild.id, alt: sh.bild.alt, prompt: sh.bild.prompt, cap: sh.bild.cap }) : "") + "</div></div>";
    return h + "</section>";
  }

  /* ---------- Arbeitsform: eine Zeile, Einzelheiten auf Klick ---------- */
  function arbeitsform(id) {
    var meta = sheetMeta(id), open = memOpen(id, "AF", false);
    function fold(titel, kurz, body) {
      return '<details class="box pa af-fold" data-mem="AF"' + (open ? " open" : "") + '><summary><span class="bt">👥 ' + titel + '</span><span class="af-kurz">' + kurz + "</span></summary>" + body + "</details>";
    }
    if (meta.art === "A") return fold("Abnahme im Rollenspiel", "Entwickler/in stellt vor · Auftraggeber/in prüft mit der Checkliste · Rollen tauschen",
      "<p><b>Entwickler/in</b> stellt das Produkt vor, testet und erklärt. <b>Auftraggeber/in</b> prüft mit der Checkliste, fragt nach und hakt ab, was überzeugt. Nach jedem Abschnitt tauschen Sie die Rollen.</p>" +
      '<p class="tier-note" style="margin:0">Die Abnahme ist keine Klassenarbeit und gibt keine Note. Sie zeigt, was schon sitzt und was Sie bis zur Übergabe noch nacharbeiten.</p>');
    var code = /^12\.1-(E(0[3-9]|1\d|2\d)|A)|^12\.2-(E(0[7-9]|1\d)|A[67])/.test(id);
    var body = code ? "<p><b>Fahrer/in</b> tippt und schreibt. <b>Lotse/Lotsin</b> liest mit, denkt voraus und prüft jede Zeile. Nach jeder Aufgabe tauschen Sie die Rollen.</p>"
      : "<p><b>Erklärer/in</b> erklärt den eigenen Lösungsweg. <b>Prüfer/in</b> vergleicht mit der Information und fragt nach. Nach jeder Aufgabe tauschen Sie die Rollen.</p>";
    body += '<p class="tier-note" style="margin:0">' + ES("Wenn Sie nicht weiterkommen: 1. Tipp in der Aufgabe · 2. Partner/in · 3. Nachbarteam · 4. Lehrkraft. Fehlermeldungen sind normal. Lesen Sie die Zeilennummer. Prüfen Sie zuerst: große und kleine Buchstaben, Semikolon, Klammern.", "Wenn Sie nicht weiterkommen: 1. Tipp in der Aufgabe · 2. Partner/in · 3. Nachbarteam · 4. Lehrkraft. Fehlermeldungen gehören dazu: Lesen Sie die Zeilennummer und prüfen Sie zuerst Groß- und Kleinschreibung, Semikolon und Klammern.") + "</p>";
    return fold("Partnerarbeit mit Rollen", code ? "Fahrer/in tippt · Lotse/Lotsin prüft · nach jeder Aufgabe tauschen" : "Erklärer/in erklärt · Prüfer/in fragt nach · nach jeder Aufgabe tauschen", body);
  }

  /* ---------- Exit-Ticket: für die eigenen Unterlagen, als Word-Datei oder als Text ---------- */
  function exitText(id) {
    var sh = prepare(id), d = dk(id), b = SB(id), meta = sheetMeta(id), lab = ["–", "noch nicht", "ein bisschen", "ziemlich", "sicher"];
    var name = (S.nm || "").trim() || (window.SCORM && SCORM.active() && SCORM.studentName()) || "";
    var heute = new Date(), dat = ("0" + heute.getDate()).slice(-2) + "." + ("0" + (heute.getMonth() + 1)).slice(-2) + "." + heute.getFullYear();
    var L = ["EXIT-TICKET – " + id + " " + meta.titel, (name ? "Name: " + name + " · " : "") + (!CFG.lehrkraft ? "" : "Kurs: " + (S.k || "") + " · ") + "Datum: " + dat,
      "Lernstand: " + (STATUS[b.st] || "–") + " · Blitzcheck: " + (b.q ? b.q.s + " von " + b.q.m + " richtig" : "nicht bearbeitet"), ""];
    if (d.frage) L.push("PROBLEM DER STUNDE: " + plainTxt2(tri(d.frage)), (val(id, "W.idee") ? "Meine Idee am Anfang: " + val(id, "W.idee") : ""), "Meine Antwort: " + (val(id, "K.antwort") || "–"), "");
    if ((sh.ichkann || []).length) { L.push("SELBSTEINSCHÄTZUNG (zu Beginn → am Ende)"); sh.ichkann.forEach(function (t, i) { L.push("– " + plainTxt2(t) + ": " + lab[(b.pre || [])[i] || 0] + " → " + lab[(b.post || [])[i] || 0]); }); L.push(""); }
    var kr = [["ziel", "Ich habe das Ziel der Stunde erreicht."], ["hilfe", "Ich habe Hilfen genutzt, bevor ich aufgegeben habe."], ["team", "Wir haben die Rollen gewechselt und uns gegenseitig geholfen."]];
    if (kr.some(function (c) { return b.a["R.k." + c[0]]; })) { L.push("WIE HABE ICH GEARBEITET?"); kr.forEach(function (c) { L.push("– " + c[1] + " " + ["–", "stimmt nicht", "teils", "stimmt"][b.a["R.k." + c[0]] || 0]); }); L.push(""); }
    if (sh.reflexion && sh.reflexion.q) L.push("REFLEXION: " + plainTxt2(tri(sh.reflexion.q)), val(id, "R.f") || "–", "");
    var pe = typeof praesExit12 === "function" ? praesExit12(id) : []; if (pe.length) { L.push("PRÄSENTATION & AUSWERTUNG"); pe.forEach(function (x) { L.push("– " + x); }); L.push(""); }
    L.push("DAS NEHME ICH HEUTE MIT: " + (val(id, "X.mit") || "–"), "DAS IST MIR NOCH UNKLAR: " + (val(id, "X.unklar") || "–"));
    return L.join("\n");
  }
  ACT.exittext = function () {
    var id = currentSheet(); if (!id) return;
    var inp = document.getElementById("exitName"); if (inp) { S.nm = inp.value.trim(); save(); }
    copy(exitText(id), "Exit-Ticket als Text kopiert – zum Beispiel in die Online-Texteingabe in Moodle einfügen");
    var b = SB(id); b.x = 1; save();
  };
  function sectionReflexionExit(id) {
    var b = SB(id), scorm = window.SCORM && SCORM.active(), rid = (reiheOf(id) || { r: {} }).r.id;
    var h = '<div class="exit-word"><p class="tier-note" style="margin-top:0">Das Exit-Ticket ist für <b>Ihre eigenen Unterlagen</b>: Speichern Sie es als Word-Datei oder kopieren Sie den Text. So können Sie später nachlesen, was Sie gelernt haben. Abgeben müssen Sie es nur, wenn Ihre Lehrkraft darum bittet.</p>';
    h += '<div class="item"><div class="q">Ihr Name (für die Datei):</div><input id="exitName" class="ans" value="' + esc(S.nm || (scorm && SCORM.studentName()) || "") + '" placeholder="Vorname Nachname" autocomplete="name"></div>';
    h += '<div class="actions"><button class="btn primary" data-act="exitdoc">📄 Als Word-Datei speichern</button><button class="btn" data-act="exittext">📋 Als Text kopieren</button>' + (scorm ? '<button class="btn" data-act="exit">📨 in Moodle abgeben</button>' : "") +
      (b.x ? '<span class="tier-note">✓ gesichert</span>' : "") + "</div>";
    if (rid && !soloMode()) h += '<p class="tier-note" style="margin:10px 0 0">🔁 Später wiederholen: <a href="#wiederholen?r=' + esc(rid) + '">Merkkästen, Kernsätze und Code des Tages dieser Reihe</a></p>';
    return h + "</div>";
  }

  /* ---------- Wiederholen: das Wichtigste nach Themen, ohne Gesamthandlung ---------- */
  function wdhSheet(id, open) {
    var sh = prepare(id), d = dk(id), meta = sheetMeta(id), b = SB(id), out = "";
    if (d.kern) out += '<div class="wdh-kern"><span class="wdh-k">Das Wichtigste in einem Satz</span>' + fmt(tri(d.kern)) + "</div>";
    var boxes = [];
    (sh.info || []).forEach(function (s, i) { (s.blocks || []).forEach(function (x) { if (x.t === "box" && /merke|achtung/.test(x.kind)) boxes.push({ b: x, s: s, i: i }); }); });
    if (boxes.length) out += '<div class="wdh-boxes">' + boxes.map(function (x) { return '<div><div class="wdh-src">' + fmt(x.s.title) + "</div>" + renderBlock(id, x.b) + "</div>"; }).join("") + "</div>";
    if ((sh.begriffe || []).length) out += '<div class="wdh-sub">Fachbegriffe</div><dl class="wortspeicher wdh-dl">' + sh.begriffe.map(function (w) { return "<dt>" + esc(w) + "</dt><dd>" + esc(C.glossar[w] || "") + "</dd>"; }).join("") + "</dl>";
    if (d.cdt) out += '<div class="wdh-sub">Code des Tages: Können Sie ihn erklären?</div>' + codeBlock(d.cdt.code) + "<p>" + fmt(tri(d.cdt.q)) + '</p><details class="reveal"><summary>✔ Erklärung zum Vergleichen</summary><p>' + fmt(tri(d.cdt.a)) + "</p></details>";
    if (!out) return "";
    var stc = b.st ? '<span class="chip st-' + b.st + '">' + esc(STATUS[b.st]) + "</span>" : "";
    return '<details class="sec wdh-sheet"' + (open ? " open" : "") + '><summary><h3 class="sub"><span class="mono">' + esc(id.split("-")[1]) + "</span> " + esc(meta.titel) + "</h3>" + stc + "</summary>" + out +
      '<div class="actions"><a class="btn small" href="#' + id + '">Zur Lerneinheit</a><button class="btn small" data-act="wdhueben" data-id="' + id + '">🔀 Mehr üben</button></div></details>';
  }
  function renderWiederholen(q) {
    document.title = "Wiederholen";
    var nurOffen = q && q.get("f") === "offen", rSel = q && q.get("r");
    var h = topbar([["Start", "#karte"], ["Wiederholen", "#wiederholen"]]) + '<main><div class="page-head"><h1>🔁 Wiederholen</h1>' + pid("WIEDERHOLEN") + "</div>";
    h += '<p class="lead">Das Wichtigste aus allen Doppelstunden, nach Themen geordnet – ohne Gesamthandlung: Kernsatz, Merkkästen, Fachbegriffe und der Code des Tages zum Erklären. Gut zur Vorbereitung auf Klausuren und auf das Abitur.</p>';
    h += '<div class="fold-bar no-print"><a class="btn small' + (nurOffen ? "" : " primary") + '" href="#wiederholen' + (rSel ? "?r=" + esc(rSel) : "") + '">Alle Themen</a><a class="btn small' + (nurOffen ? " primary" : "") + '" href="#wiederholen?f=offen' + (rSel ? "&r=" + esc(rSel) : "") + '">Nur, was noch nicht sitzt</a>' +
      (rSel ? '<a class="btn small" href="#wiederholen' + (nurOffen ? "?f=offen" : "") + '">alle Reihen zeigen</a>' : "") + '<button class="btn small" data-act="foldall" data-v="1">alle öffnen</button><button class="btn small" data-act="foldall" data-v="0">alle schließen</button><button class="btn small" onclick="window.print()">🖨 Drucken</button></div>';
    var n = 0;
    C.halbjahre.forEach(function (hj) {
      var hh = "";
      hj.reihen.forEach(function (r) {
        if (rSel && r.id !== rSel) return;
        var inner = r.blaetter.filter(function (id) { return D[id] && (!nurOffen || SB(id).st !== "sitzt"); }).map(function (id) { return wdhSheet(id, !!rSel); }).join("");
        if (!inner) return;
        n++;
        hh += '<section class="block wdh-reihe" style="--c:var(--' + r.farbe + ')"><div class="block-head"><h2><span class="ls-kicker">' + esc(rLong(r)) + "</span> " + esc(r.titel) + "</h2></div>" + inner + "</section>";
      });
      if (hh) h += '<h2 class="wdh-hj">' + esc(hj.titel) + "</h2>" + hh;
    });
    setTimeout(function () { window.scrollTo(0, 0); }, 0);
    if (!n) h += '<section class="block"><p>' + (nurOffen ? "Alles sitzt – stark! Wählen Sie „Alle Themen“, um trotzdem zu wiederholen." : "Noch keine Inhalte.") + "</p></section>";
    app.innerHTML = h + "</main>";
  }
  ACT.foldall = function (el) { var sec = el.closest("section") || document.querySelector("main"); if (!sec) return; sec.querySelectorAll("details.sec").forEach(function (d) { d.open = el.dataset.v === "1"; }); };
  ACT.wdhueben = function (el) { S.p.u = 3; save(); location.hash = el.dataset.id + "-U"; };

  /* ==========================================================
     Version 7: Regler wieder sichtbar, echte UML-Klassendiagramme, Belege mit Pflichtangaben
     ========================================================== */

  /* ---------- Regler für Niveau, Sprache, Umfang und Dauer: sichtbar in der Kopfzeile ---------- */
  function controls(id) {
    function seg(key, labels, title, vals, tips) {
      vals = vals || [1, 2, 3];
      return '<span class="ctl"><span>' + title + '</span><span class="seg" role="group" aria-label="' + title + '">' + vals.map(function (v, i) {
        return '<button data-act="pref" data-k="' + key + '" data-v="' + v + '" aria-pressed="' + (S.p[key] === v) + '"' + (tips ? ' title="' + tips[i] + '"' : "") + ">" + labels[v] + "</button>"; }).join("") + "</span></span>";
    }
    var DUR = {}; DUR[90] = "90 Min."; DUR[45] = "45 Min.";
    var h = '<div class="controls no-print"><span class="navgrp">' + (soloMode() ? '<button class="planbtn kartebtn" data-act="ueberblick" title="Alle Reihen des Schuljahres – und wo Sie gerade stehen">🗺️ <span>Überblick</span></button>' : '<a class="planbtn kartebtn" href="#karte" title="Zur Startseite: aktuelle Lerneinheit und alle Aufträge des Schuljahres">🏠 <span>Startseite</span></a>') + planButton(id) + "</span>" +
      seg("n", NIV, "Niveau", null, ["Pflichtaufgaben auf Basis-Niveau", "Pflichtaufgaben auf Standard-Niveau", "Pflichtaufgaben auf Experten-Niveau"]) +
      seg("s", SPR, "Sprache", [1, 2], ["Vereinfacht: kurze Sätze, einfache Wörter, Fachbegriffe erklärt, Hilfen zur Sprache", "Standard: Fachsprache, so wie sie nötig ist"]) +
      seg("u", UMF, "Umfang", [1, 2], ["Weniger Pflichtaufgaben; in der Information nur das Wichtigste, der Rest zum Aufklappen", "Normaler Umfang. „Mehr üben“ steht immer bei den Bonusaufgaben."]) +
      seg("d", DUR, "Dauer", [45, 90], ["Einzelstunde", "Doppelstunde"]);
    /* Reihenfolge überall gleich: links einfacher oder weniger, rechts anspruchsvoller oder mehr */
    if (teacher()) h += clockHtml(id);
    return h + "</div>";
  }

  /* ---------- Rollen in der Partnerarbeit (Schülerkasten und Regiekarte gleich) ---------- */
  function isCodeSheet(id) { return /^12\.1-(E(0[3-9]|1\d|2\d)|A)|^12\.2-(E(0[7-9]|1\d)|A[67])/.test(id); }
  function rollenPaar(id) { return sheetMeta(id).art === "A" ? "Entwickler/in – Auftraggeber/in" : isCodeSheet(id) ? "Fahrer/in – Lotse/Lotsin" : "Erklärer/in – Prüfer/in"; }

  /* ---------- UML-Klassendiagramm als Grafik (SVG) ----------
     { t: "uml", name, attrs, meths }                       eine Klasse
     { t: "uml", classes: [{ name, attrs, meths, abstract, stereo, row }], rel: [{ a, b, type: "assoc"|"inherit"|"dep", la, lb, label, dir }], cap } */
  function umlSvg(u) {
    var cls = (u.classes || [{ name: u.name, attrs: u.attrs, meths: u.meths, abstract: u.abstract, stereo: u.stereo }]).map(function (c) { return Object.assign({ attrs: [], meths: [] }, c); });
    var rel = u.rel || [], CW = 8.4, LH = 19, PADX = 14, GAPX = (u.rel || []).some(function (r) { return r.label; }) ? 150 : 110, GAPY = 70;
    rel.forEach(function (r) { if (r.type === "inherit") { if (cls[r.b].row == null) cls[r.b].row = 0; if (cls[r.a].row == null) cls[r.a].row = 1; } });
    cls.forEach(function (c) {
      c.row = c.row || 0;
      var lines = [c.name + (c.stereo ? "" : "")].concat(c.attrs, c.meths, c.stereo ? ["«" + c.stereo + "»"] : []);
      c.w = Math.max(120, Math.ceil(Math.max.apply(null, lines.map(function (x) { return String(pick(x)).length; })) * CW + 2 * PADX));
      c.hh = c.stereo ? 44 : 30; c.ha = Math.max(1, c.attrs.length) * LH + 10; c.hm = Math.max(1, c.meths.length) * LH + 10;
      if (!c.attrs.length) c.ha = 14; if (!c.meths.length) c.hm = 14;
      c.h = c.hh + c.ha + c.hm;
    });
    var rows = {}; cls.forEach(function (c) { (rows[c.row] = rows[c.row] || []).push(c); });
    var rowKeys = Object.keys(rows).map(Number).sort(), rowW = {}, rowH = {}, W = 0, y = 10;
    rowKeys.forEach(function (k) { rowW[k] = rows[k].reduce(function (a, c) { return a + c.w; }, 0) + GAPX * (rows[k].length - 1); rowH[k] = Math.max.apply(null, rows[k].map(function (c) { return c.h; })); W = Math.max(W, rowW[k]); });
    W += 40;
    rowKeys.forEach(function (k) { var x = (W - rowW[k]) / 2; rows[k].forEach(function (c) { c.x = x; c.y = y; x += c.w + GAPX; }); y += rowH[k] + GAPY; });
    var H = y - GAPY + 14, s = "";
    function tx(x, yy, t, o) { o = o || {}; return '<text x="' + x + '" y="' + yy + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : "") + (o.b ? ' font-weight="700"' : "") + (o.i ? ' font-style="italic"' : "") + (o.u ? ' text-decoration="underline"' : "") + (o.sz ? ' font-size="' + o.sz + '"' : "") + ">" + esc(pick(t)) + "</text>"; }
    rel.forEach(function (r) {
      var A = cls[r.a], B = cls[r.b], x1, y1, x2, y2;
      if (A.row === B.row) {
        var left = A.x < B.x; x1 = left ? A.x + A.w : A.x; x2 = left ? B.x : B.x + B.w; y1 = y2 = A.y + Math.min(A.h, B.h) / 2;
      } else { var up = A.y > B.y; x1 = A.x + A.w / 2; y1 = up ? A.y : A.y + A.h; x2 = B.x + B.w / 2; y2 = up ? B.y + B.h : B.y; }
      var dash = r.type === "dep" ? ' stroke-dasharray="6 4"' : "";
      if (A.row !== B.row && x1 !== x2) { var my = (y1 + y2) / 2; s += '<polyline points="' + x1 + "," + y1 + " " + x1 + "," + my + " " + x2 + "," + my + " " + x2 + "," + y2 + '" fill="none" stroke="#1f2a37" stroke-width="1.4"' + dash + "/>"; }
      else s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#1f2a37" stroke-width="1.4"' + dash + "/>";
      var dx = 0, dy = 0; if (A.row !== B.row) dy = y2 > y1 ? 1 : -1; else dx = x2 > x1 ? 1 : -1;
      if (r.type === "inherit") { // hohles Dreieck an der Oberklasse
        s += '<polygon points="' + x2 + "," + y2 + " " + (x2 - dx * 14 - dy * 9) + "," + (y2 - dy * 14 - dx * 9) + " " + (x2 - dx * 14 + dy * 9) + "," + (y2 - dy * 14 + dx * 9) + '" fill="#fff" stroke="#1f2a37" stroke-width="1.4"/>';
      } else if (r.dir || r.type === "dep") { // offene Pfeilspitze
        s += '<polyline points="' + (x2 - dx * 12 - dy * 6) + "," + (y2 - dy * 12 - dx * 6) + " " + x2 + "," + y2 + " " + (x2 - dx * 12 + dy * 6) + "," + (y2 - dy * 12 + dx * 6) + '" fill="none" stroke="#1f2a37" stroke-width="1.4"/>';
      }
      if (r.la) s += tx(x1 + (dx ? dx * 8 : 8), y1 + (dy ? dy * 16 : 18), r.la, { sz: 12.5, anchor: dx < 0 ? "end" : "start" });
      if (r.lb) s += tx(x2 - (dx ? dx * 16 : -8), y2 - (dy ? dy * 8 : -18), r.lb, { sz: 12.5, anchor: dx > 0 ? "end" : "start" });
      if (r.label) s += tx((x1 + x2) / 2, (A.row === B.row ? y1 - 7 : (y1 + y2) / 2 - 6), r.label + (r.dir && A.row === B.row ? (dx > 0 ? " ▸" : " ◂") : ""), { sz: 12.5, anchor: "middle", i: true });
    });
    cls.forEach(function (c) {
      s += '<g><rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" fill="#fff" stroke="#1f2a37" stroke-width="1.5"/>';
      s += '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.hh + '" fill="#eef3ff" stroke="#1f2a37" stroke-width="1.5"/>';
      if (c.stereo) s += tx(c.x + c.w / 2, c.y + 17, "«" + c.stereo + "»", { anchor: "middle", sz: 12.5 });
      s += tx(c.x + c.w / 2, c.y + (c.stereo ? 36 : 20), c.name, { anchor: "middle", b: true, i: !!c.abstract });
      var yy = c.y + c.hh;
      s += '<line x1="' + c.x + '" y1="' + (yy + c.ha) + '" x2="' + (c.x + c.w) + '" y2="' + (yy + c.ha) + '" stroke="#1f2a37" stroke-width="1.5"/>';
      c.attrs.forEach(function (a, i) { s += tx(c.x + PADX, yy + 18 + i * LH, a, { u: /^\s*_/.test(pick(a)) }); });
      yy += c.ha;
      c.meths.forEach(function (m, i) { s += tx(c.x + PADX, yy + 18 + i * LH, m, { i: / \{abstract\}$/.test(pick(m)) }); });
      s += "</g>";
    });
    return '<svg class="uml-svg" viewBox="0 0 ' + Math.ceil(W) + " " + Math.ceil(H) + '" width="' + Math.ceil(W) + '" style="max-width:100%;height:auto" role="img" aria-label="UML-Klassendiagramm: ' + esc(cls.map(function (c) { return c.name; }).join(", ")) + '" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13.5" fill="#1f2a37">' + s + "</svg>";
  }
  function umlFigure(id, b) {
    return '<figure class="fig umlfig">' + umlSvg(b) + (b.cap ? "<figcaption>" + fmt(b.cap) + "</figcaption>" : "") + "</figure>";
  }
  if (window.BB) window.BB.umlSvg = umlSvg;

  /* ---------- Belege mit Pflichtangaben einer Rechnung (§ 14 UStG) ---------- */
  function belegHtml(m) {
    var netto = 0, rows = (m.pos || []).map(function (p, i) { var g = p[1] * p[2]; netto += g; return "<tr><td>" + (i + 1) + "</td><td>" + esc(p[0]) + '</td><td class="r">' + p[1] + '</td><td class="r">' + eur(p[2]) + '</td><td class="r">' + eur(g) + "</td></tr>"; }).join("");
    netto = Math.round(netto * 100) / 100; var ust = Math.round(netto * 19) / 100, brutto = Math.round((netto + ust) * 100) / 100;
    var h = '<div class="beleg"><div class="beleg-h"><img src="img/wheresoft.png" alt="" width="26" height="26"><b>wheresoft GmbH</b><span>Software · Kassensysteme · Schulungen · Beispielweg 12 · 50667 Köln</span></div>';
    h += '<div class="beleg-t">Rechnung</div><dl class="beleg-k"><dt>Rechnungsnr.</dt><dd>' + esc(m.nr) + "</dd><dt>Datum</dt><dd>" + esc(m.datum || "") + "</dd><dt>Lieferung</dt><dd>" + esc(m.lieferung || m.datum || "") + "</dd><dt>Kunde</dt><dd>" + esc(m.kunde) + "</dd></dl>";
    if (rows) h += '<table class="beleg-p"><thead><tr><th>Pos.</th><th>Artikel</th><th class="r">Menge</th><th class="r">Einzelpreis</th><th class="r">Gesamt</th></tr></thead><tbody>' + rows + "</tbody></table>";
    h += '<table class="beleg-s"><tr><td>Netto</td><td class="r">' + eur(netto) + "</td></tr><tr><td>Umsatzsteuer 19 %</td><td class=\"r\">" + eur(ust) + '</td></tr><tr class="sum"><td>Brutto</td><td class="r">' + (m.falsch ? '<s>' + esc(m.falsch) + '</s> <span class="hand">' + eur(brutto) + "?</span>" : eur(brutto)) + "</td></tr></table>";
    if (m.bezahlt != null) h += '<div class="beleg-z">' + (m.bezahlt ? "✔ bezahlt" : "○ noch offen") + " · zahlbar innerhalb von 14 Tagen</div>";
    h += '<div class="beleg-f">Steuernr. 215/5810/0042 · Bank: Musterbank Köln</div>';
    if (m.notiz) h += '<div class="beleg-n hand">' + esc(m.notiz) + "</div>";
    return h + "</div>";
  }
  if (window.BB) window.BB.belegHtml = belegHtml;


  /* ---------- Struktogramm (Nassi-Shneiderman) als Grafik ----------
     { t: "nsd", title, body: [ "Anweisung", { if: "Bedingung", then: [...], else: [...] }, { while: "Bedingung", body: [...] },
       { do: [...], until: "Bedingung (Wiederholen solange …)" }, { for: "für monat von 1 bis 6", body: [...] }, { switch: "gruppe", cases: [["S", [...]], ["G", [...]], ["sonst", [...]]] } ] } */
  function nsdSvg(n) {
    var FS = 13, CH = 7.1, LH = 30, IND = 26, s = "";
    function tw(t) { return String(pick(t)).length * CH; }
    function txt(x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : "") + (o.sz ? ' font-size="' + o.sz + '"' : "") + (o.b ? ' font-weight="700"' : "") + ">" + esc(pick(t)) + "</text>"; }
    function minW(list) { return Math.max.apply(null, [140].concat(list.map(function (e) {
      if (typeof e === "string" || e.t) return tw(e) + 20;
      if (e.if) return Math.max(tw(e.if) + 40, minW(e.then || []) + minW(e["else"] || []));
      if (e.while || e.for) return Math.max(tw(e.while || e.for) + 20, minW(e.body) + IND);
      if (e.do) return Math.max(tw(e.until) + 20, minW(e.do) + IND);
      if (e.switch) return Math.max(tw(e.switch) + 40, e.cases.reduce(function (a, c) { return a + Math.max(minW(c[1]), tw(c[0]) + 20); }, 0));
      return 140; }))); }
    function h(list) { return list.reduce(function (a, e) {
      if (typeof e === "string" || e.t) return a + LH;
      if (e.if) return a + 46 + Math.max(h(e.then || []) || LH, h(e["else"] || []) || LH);
      if (e.while || e.for) return a + LH + (h(e.body) || LH);
      if (e.do) return a + LH + (h(e.do) || LH);
      if (e.switch) return a + 46 + Math.max.apply(null, e.cases.map(function (c) { return h(c[1]) || LH; }));
      return a + LH; }, 0); }
    function draw(list, x, y, w) {
      if (!list.length) { s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + LH + '" fill="#fff" stroke="#1f2a37"/>' + txt(x + w / 2, y + 19, "∅", { mid: true }); return y + LH; }
      list.forEach(function (e) {
        if (typeof e === "string" || e.t) { s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + LH + '" fill="#fff" stroke="#1f2a37"/>' + txt(x + 8, y + 19, e); y += LH; return; }
        if (e.if) {
          var ht = 46, mt = minW(e.then || []), me = minW(e["else"] || []), wl = Math.round(w * mt / (mt + me)), hb = Math.max(h(e.then || []) || LH, h(e["else"] || []) || LH);
          s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht + '" fill="#eef3ff" stroke="#1f2a37"/>';
          s += '<polyline points="' + x + "," + y + " " + (x + wl) + "," + (y + ht) + " " + (x + w) + "," + y + '" fill="none" stroke="#1f2a37"/>';
          s += txt(x + wl, y + 17, e.if + " ?", { mid: true, b: true }) + txt(x + 8, y + ht - 6, "ja", { sz: 12 }) + '<text x="' + (x + w - 8) + '" y="' + (y + ht - 6) + '" text-anchor="end" font-size="12">nein</text>';
          var y1 = draw(e.then || [], x, y + ht, wl), y2 = draw(e["else"] || [], x + wl, y + ht, w - wl), yb = y + ht + hb;
          if (y1 < yb) s += '<rect x="' + x + '" y="' + y1 + '" width="' + wl + '" height="' + (yb - y1) + '" fill="#fff" stroke="#1f2a37"/>';
          if (y2 < yb) s += '<rect x="' + (x + wl) + '" y="' + y2 + '" width="' + (w - wl) + '" height="' + (yb - y2) + '" fill="#fff" stroke="#1f2a37"/>';
          y = yb; return;
        }
        if (e.while || e.for) {
          var hb2 = h(e.body) || LH;
          s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (LH + hb2) + '" fill="#fff7e0" stroke="#1f2a37"/>' + txt(x + 8, y + 19, e.while ? "solange " + pick(e.while) : e.for, { b: true });
          draw(e.body, x + IND, y + LH, w - IND); y += LH + hb2; return;
        }
        if (e.do) {
          var hb3 = h(e.do) || LH;
          s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (LH + hb3) + '" fill="#fff7e0" stroke="#1f2a37"/>';
          draw(e.do, x + IND, y, w - IND); s += txt(x + 8, y + hb3 + 19, "solange " + pick(e.until), { b: true }); y += LH + hb3; return;
        }
        if (e.switch) {
          var ht2 = 46, n = e.cases.length, cw = w / n, hb4 = Math.max.apply(null, e.cases.map(function (c) { return h(c[1]) || LH; }));
          s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht2 + '" fill="#eef3ff" stroke="#1f2a37"/>';
          s += '<polyline points="' + x + "," + y + " " + (x + w - cw) + "," + (y + ht2) + " " + (x + w) + "," + y + '" fill="none" stroke="#1f2a37"/>';
          s += txt(x + w - cw, y + 17, e.switch, { mid: true, b: true });
          e.cases.forEach(function (c, i) {
            var cx = x + i * cw;
            if (i) s += '<line x1="' + cx + '" y1="' + (y + ht2 - 18) + '" x2="' + cx + '" y2="' + (y + ht2) + '" stroke="#1f2a37"/>';
            s += txt(cx + cw / 2, y + ht2 - 5, c[0], { mid: true, sz: 12 });
            var yy = draw(c[1], cx, y + ht2, cw);
            if (yy < y + ht2 + hb4) s += '<rect x="' + cx + '" y="' + yy + '" width="' + cw + '" height="' + (y + ht2 + hb4 - yy) + '" fill="#fff" stroke="#1f2a37"/>';
          });
          y += ht2 + hb4; return;
        }
      });
      return y;
    }
    var W = Math.max(360, Math.ceil(minW(n.body))), top = n.title ? 30 : 0, H = top + h(n.body);
    if (n.title) s += '<rect x="1" y="1" width="' + W + '" height="' + top + '" fill="#f1f3f6" stroke="#1f2a37"/>' + txt(10, 20, n.title, { b: true });
    draw(n.body, 1, 1 + top, W);
    return '<svg class="nsd-svg" viewBox="0 0 ' + (W + 2) + " " + (H + 2) + '" width="' + (W + 2) + '" style="max-width:100%;height:auto" role="img" aria-label="Struktogramm' + (n.title ? ": " + esc(pick(n.title)) : "") + '" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="' + FS + '" fill="#1f2a37">' + s + "</svg>";
  }
  function nsdFigure(id, b) { return '<figure class="fig umlfig">' + nsdSvg(b) + (b.cap ? "<figcaption>" + fmt(b.cap) + "</figcaption>" : "") + "</figure>"; }
  if (window.BB) window.BB.nsdSvg = nsdSvg;


  /* ---------- UML-Sequenzdiagramm als Grafik ----------
     { t: "seq", objs: ["main", "rb : Rechnungsbuch", "r : Rechnung"], msgs: [{ a: 0, b: 1, m: "bezahlen(1032)" }, { a: 1, b: 0, m: "", ret: true }], cap } */
  function seqSvg(q) {
    var CH = 7.4, GAP = 70, top = 14, HB = 34, ST = 36, xs = [], ws = [], x = 20, s = "";
    q.objs.forEach(function (o, i) {
      var w = Math.max(90, String(pick(o)).length * CH + 24);
      var need = 0; q.msgs.forEach(function (m) { if (Math.min(m.a, m.b) === i - 1 && Math.max(m.a, m.b) === i) need = Math.max(need, String(pick(m.m)).length * CH + 30); });
      if (i) x += Math.max(GAP, need - (ws[i - 1] / 2 + w / 2) + 20);
      xs.push(x + w / 2); ws.push(w); x += w;
    });
    var selfExtra = 0; q.msgs.forEach(function (m) { if (m.a === m.b) selfExtra = Math.max(selfExtra, String(pick(m.m)).length * CH + 50); });
    var W = x + 20 + Math.max(0, selfExtra - 60), H = top + HB + 26 + q.msgs.length * ST + 20;
    q.objs.forEach(function (o, i) {
      var label = String(pick(o)), ux = xs[i] - ws[i] / 2;
      s += '<rect x="' + ux + '" y="' + top + '" width="' + ws[i] + '" height="' + HB + '" fill="#eef3ff" stroke="#1f2a37" stroke-width="1.4"/>';
      s += '<text x="' + xs[i] + '" y="' + (top + 22) + '" text-anchor="middle"' + (label === "main" ? "" : ' text-decoration="underline"') + ">" + esc(label) + "</text>";
      s += '<line x1="' + xs[i] + '" y1="' + (top + HB) + '" x2="' + xs[i] + '" y2="' + (H - 8) + '" stroke="#6b7280" stroke-dasharray="5 4"/>';
    });
    q.msgs.forEach(function (m, k) {
      var y = top + HB + 26 + k * ST, x1 = xs[m.a], x2 = xs[m.b], dash = m.ret ? ' stroke-dasharray="6 4"' : "";
      if (m.a === m.b) {
        s += '<polyline points="' + x1 + "," + (y - 8) + " " + (x1 + 44) + "," + (y - 8) + " " + (x1 + 44) + "," + (y + 10) + " " + (x1 + 4) + "," + (y + 10) + '" fill="none" stroke="#1f2a37" stroke-width="1.4"/>';
        s += '<polygon points="' + (x1 + 2) + "," + (y + 10) + " " + (x1 + 12) + "," + (y + 5) + " " + (x1 + 12) + "," + (y + 15) + '" fill="#1f2a37"/>';
        s += '<text x="' + (x1 + 50) + '" y="' + (y + 5) + '">' + esc(pick(m.m)) + "</text>";
        return;
      }
      var dir = x2 > x1 ? 1 : -1;
      s += '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - dir * 2) + '" y2="' + y + '" stroke="#1f2a37" stroke-width="1.4"' + dash + "/>";
      if (m.ret) s += '<polyline points="' + (x2 - dir * 11) + "," + (y - 6) + " " + x2 + "," + y + " " + (x2 - dir * 11) + "," + (y + 6) + '" fill="none" stroke="#1f2a37" stroke-width="1.4"/>';
      else s += '<polygon points="' + x2 + "," + y + " " + (x2 - dir * 12) + "," + (y - 6) + " " + (x2 - dir * 12) + "," + (y + 6) + '" fill="#1f2a37"/>';
      if (m.m) s += '<text x="' + ((x1 + x2) / 2) + '" y="' + (y - 7) + '" text-anchor="middle"' + (m.ret ? ' font-style="italic"' : "") + ">" + esc(pick(m.m)) + "</text>";
    });
    return '<svg class="seq-svg" viewBox="0 0 ' + Math.ceil(W) + " " + Math.ceil(H) + '" width="' + Math.ceil(W) + '" style="max-width:100%;height:auto" role="img" aria-label="UML-Sequenzdiagramm" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13" fill="#1f2a37">' + s + "</svg>";
  }
  function seqFigure(id, b) { return '<figure class="fig umlfig">' + seqSvg(b) + (b.cap ? "<figcaption>" + fmt(b.cap) + "</figcaption>" : "") + "</figure>"; }
  if (window.BB) window.BB.seqSvg = seqSvg;

  /* ===== v8: Einstieg neu gesetzt – Bild rechts, Text fließt darunter weiter, Material über die volle Breite ===== */
  function sectionStart(id, sh) {
    var d = dk(id), st = P ? stepOf(id) : null, rid = st && st.ro.r.id, ls = rid ? lsOf(rid) : null;
    var h = '<section class="block" id="' + id + '-S">' + sectionHead(id, "S", "Einstieg", d.frage ? "Situation und Problem" : "Überblick", mins(id, sh, "S"));
    var first = !!(st && (st.k === 1 || (!st.k && reiheDS(st.ro.r).planned.length === 0)));
    if (ls && ls.titel) h += lsFold(id, rid, ls, st, first);
    h += '<div class="sit2">';
    if (sh.bild) h += '<div class="sit-img">' + renderBlock(id, { t: "img", id: sh.bild.id, alt: sh.bild.alt, prompt: sh.bild.prompt, cap: sh.bild.cap }) + "</div>";
    if (sh.situation) h += '<div id="' + id + '-S-T"><span class="tls">Teilhandlung der Stunde</span>' + paras(sh.situation) + "</div>";
    h += '<div class="sit-clear"></div>';
    if (d.material) h += materialHtml(id, d.material);
    h += problemHtml(id, sh, d);
    h += '<details class="tl-fold" data-mem="T"' + (memOpen(id, "T", false) ? " open" : "") + '><summary>So läuft die ' + (D45() ? "Einzelstunde" : "Doppelstunde") + " · Klick öffnet</summary>" + timeline(id, sh) + "</details>";
    return h + "</div></section>";
  }
  function problemHtml(id, sh, d) {
    if (d.pw && d.frage) return pwHtml(id, sh, d);
    var h = "";
    if (d.erkunden) h += '<div class="item erkunden"><div class="q">🔎 <b>Schauen Sie genau hin:</b> ' + fmt(tri(d.erkunden)) + '</div><textarea class="ans" data-k="S.erk" placeholder="Ihre Beobachtung" style="min-height:46px">' + esc(val(id, "S.erk")) + "</textarea></div>";
    if (d.frage) {
      h += '<div class="problem" id="' + id + '-S-P"><div class="pb-q"><span class="pb-k">Problem</span>' + fmt(tri(d.frage)) + " " + pid(id + "-S-P") + "</div>";
      h += '<p class="pb-how">' + (soloMode() ? (D45() ? "Erst allein nachdenken · dann Ideen im Plenum sammeln" : "Erst allein nachdenken · dann mit Ihrer Partnerin oder Ihrem Partner austauschen · dann Ideen im Plenum sammeln") : (D45() ? "1 Minute allein nachdenken · Ideen im Plenum sammeln" : "1 Minute allein nachdenken · 2 Minuten mit Ihrer Partnerin oder Ihrem Partner austauschen · Ideen im Plenum sammeln")) + "</p>";
      h += '<div class="item"><div class="q">Unsere Lösungsidee:</div><textarea class="ans" data-k="S.idee" placeholder="Was könnte die wheresoft GmbH tun?" style="min-height:52px">' + esc(val(id, "S.idee")) + "</textarea></div>";
      if (teacher() && d.ideen) h += '<details class="teacher-sol"><summary class="tt">Erwartbare Ideen der Lernenden</summary><ul>' + d.ideen.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul></details>";
      h += '<details class="reveal" id="' + id + '-S-W"><summary>💡 So gehen wir heute vor (Weg und Ziel)</summary>' + (d.weg ? "<p>" + fmt(tri(d.weg)) + "</p>" : "");
      if (sh.ziel) h += '<div class="goal"><b>🎯 Ziel der Stunde:</b> ' + fmt(sh.ziel) + "</div>";
      h += "</details></div>";
    } else if (sh.ziel) h += '<div class="goal"><b>🎯 Ziel:</b> ' + fmt(sh.ziel) + "</div>";
    return h;
  }

  /* ===== v8: Problem-Werkstatt – erst selbst denken (mit Stütze), dann vergleichen, dann im Plenum die Brücke zur Fachsprache =====
     dk(id).pw = { stolper: { q, opts: [..], ok, fb }, start: [..], anstoss: [..], ideen: [{ x, k }], passt, bruecke }   Texte als [vereinfacht, standard] */
  var LET = ["A", "B", "C", "D", "E"];
  function pwState(id) {
    var a = SB(id).a, ht = (a["W.hakentxt"] || "").trim(), gr = (a["W.grund"] || "").trim();
    var st = { s1: a["W.st"] != null, s2: !!a["W.fest"], s3: a["W.wahl"] != null && a["W.haken"] != null && ht.length >= 8, s4: a["W.partner"] != null && gr.length >= 6 };
    st.offen = st.s3 || teacher();
    return st;
  }
  function pwStep(n, titel, wer, state, body, lockText) {
    return '<li class="pw-step ' + state + '"><div class="pw-h"><span class="pw-n">' + (state === "done" ? "✓" : n) + "</span><b>" + titel + '</b><span class="pw-m">' + wer + "</span></div>" +
      (state === "lock" ? '<div class="pw-lock">🔒 ' + lockText + "</div>" : '<div class="pw-b">' + body + "</div>") + "</li>";
  }
  function pwHtml(id, sh, d) {
    var pw = d.pw, a = SB(id).a, st = pwState(id), T = teacher(), kurz = D45();
    var h = '<div class="pw" id="' + id + '-S-PW" data-sig="' + pwSig(st) + '">';
    h += '<div class="pw-q" id="' + id + '-S-P"><span class="pb-k">Problem</span>' + fmt(tri(d.frage)) + " " + pid(id + "-S-P") + "</div>";
    h += '<p class="pw-intro">' + ES("Zuerst denken Sie allein nach. Dann vergleichen Sie mit anderen Ideen. Danach einigen Sie sich zu zweit. Im Plenum lösen Sie gemeinsam auf." + " Fachwörter brauchen Sie noch nicht. Ihre eigenen Worte reichen.",
      "Erst denken Sie allein nach, dann vergleichen Sie mit anderen Ideen und einigen sich zu zweit. Im Plenum lösen Sie gemeinsam auf." + " Fachbegriffe brauchen Sie dafür noch nicht – Ihre eigenen Worte reichen.") + "</p>";
    h += '<ol class="pw-steps">';
    // 1 Stolpern
    var s1 = "";
    if (pw.stolper) {
      var ch = a["W.st"], ok = pw.stolper.ok;
      s1 += '<div class="pw-sq">' + fmt(tri(pw.stolper.q)) + '</div><div class="pw-opts">' + pw.stolper.opts.map(function (o, i) {
        var cls = ch == null ? "" : (i === ok ? " ok" : i === ch ? " bad" : " dim");
        return '<button class="pw-opt' + cls + (i === ch ? " sel" : "") + '" data-act="pwst" data-v="' + i + '">' + fmt(tri(o)) + "</button>"; }).join("") + "</div>";
      if (ch != null) s1 += '<div class="pw-fb">' + (ch === ok ? "✓ Richtig. " : "Nicht ganz. ") + fmt(tri(pw.stolper.fb)) + "</div>";
    }
    h += pwStep(1, "Hinschauen", pwT("allein", 1), st.s1 ? "done" : "now", s1);
    // 2 Eigene Idee
    var s2 = '<div class="pw-sq">Wie würden Sie das Problem lösen? Schreiben Sie Ihre Idee in ein bis zwei Sätzen auf.</div>';
    if (pw.start) s2 += '<div class="pw-starts"><span>Satzanfang:</span>' + pw.start.map(function (x, i) { return '<button class="chip pw-start" data-act="pwstart" data-v="' + i + '">' + esc(plainTxt2(tri(x))) + "</button>"; }).join("") + "</div>";
    s2 += '<textarea class="ans pw-idee" data-k="W.idee" placeholder="Ich würde …, damit …" style="min-height:64px">' + esc(a["W.idee"] || "") + "</textarea>";
    var na = Math.min(+(a["W.ans"] || 0), (pw.anstoss || []).length);
    for (var i = 0; i < na; i++) s2 += '<div class="pw-anstoss">🤔 <b>Denkanstoß ' + (i + 1) + ":</b> " + fmt(tri(pw.anstoss[i])) + "</div>";
    s2 += '<div class="pw-row"><button class="btn primary" data-act="pwfest">' + (st.s2 ? "✓ Idee festgehalten" : "✔ Idee festhalten") + "</button>";
    if (na < (pw.anstoss || []).length) s2 += '<button class="btn" data-act="pwanstoss">🤔 ' + (na ? "Noch ein Denkanstoß" : "Ich habe noch keine Idee") + "</button>";
    s2 += '<span class="pw-sicher">Wie sicher sind Sie? ' + ["sicher", "ziemlich", "unsicher"].map(function (x) { return '<button class="chip' + (a["W.sicher"] === x ? " on" : "") + '" data-act="pwsicher" data-v="' + x + '">' + x + "</button>"; }).join("") + "</span></div>";
    s2 += '<div class="pw-msg" aria-live="polite"></div>';
    h += pwStep(2, "Ihre Idee", pwT("allein", 2), st.s2 ? "done" : (st.s1 || T ? "now" : "next"), s2);
    // 3 Vergleichen
    var s3 = '<div class="pw-sq">' + ES("Andere Azubis bei der wheresoft GmbH hatten diese Ideen. Markieren Sie: Welche Idee ist wie Ihre? Und welche Idee hat einen Haken (ein Problem)?", "Andere Azubis bei der wheresoft GmbH hatten diese Ideen. Markieren Sie: Welche ist Ihrer Idee am ähnlichsten? Und welche hat einen Haken?") + '</div><div class="pw-cards">';
    pw.ideen.forEach(function (o, i) {
      s3 += '<div class="pw-card' + (a["W.wahl"] === i ? " wahl" : "") + (a["W.haken"] === i ? " haken" : "") + '"><span class="pw-l">' + LET[i] + '</span><div class="pw-cx">' + fmt(tri(o.x)) + '</div><div class="pw-cb">' +
        '<button class="chip' + (a["W.wahl"] === i ? " on" : "") + '" data-act="pwwahl" data-v="' + i + '">≈ ähnlich wie meine</button><button class="chip warn' + (a["W.haken"] === i ? " on" : "") + '" data-act="pwhaken" data-v="' + i + '">⚠ hat einen Haken</button></div></div>';
    });
    s3 += '</div><div class="pw-row"><button class="chip' + (a["W.wahl"] === -1 ? " on" : "") + '" data-act="pwwahl" data-v="-1">Meine Idee ist ganz anders</button></div>';
    if (a["W.haken"] != null) s3 += '<div class="item"><div class="q">Der Haken bei Idee ' + LET[a["W.haken"]] + ":</div><textarea class=\"ans\" data-k=\"W.hakentxt\" placeholder=\"Das Problem dabei ist, dass …\" style=\"min-height:46px\">" + esc(a["W.hakentxt"] || "") + "</textarea></div>";
    h += pwStep(3, "Vergleichen", pwT("allein", 1), st.s3 ? "done" : (st.s2 || T ? "now" : "lock"), s3, "Halten Sie zuerst Ihre eigene Idee fest (Schritt 2).");
    // 4 Zu zweit (seit 21.12. auch in der Einzelstunde)
    {
      var s4 = '<div class="pw-sq">' + ES("Zeigen Sie sich gegenseitig Ihre Idee und Ihre Markierungen. Einigen Sie sich auf die beste Idee. Das darf auch eine eigene sein. Schreiben Sie einen Grund auf.", "Zeigen Sie sich gegenseitig Ihre Idee und Ihre Markierungen. Einigen Sie sich auf die beste Idee – das darf auch eine eigene sein – und auf einen Grund.") + '</div><div class="pw-row">' +
        pw.ideen.map(function (o, i) { return '<button class="chip' + (a["W.partner"] === i ? " on" : "") + '" data-act="pwpartner" data-v="' + i + '">Idee ' + LET[i] + "</button>"; }).join("") +
        '<button class="chip' + (a["W.partner"] === -1 ? " on" : "") + '" data-act="pwpartner" data-v="-1">eine eigene Idee</button></div>' +
        '<textarea class="ans" data-k="W.grund" placeholder="Unser Grund: weil …" style="min-height:46px">' + esc(a["W.grund"] || "") + "</textarea>";
      h += pwStep(4, "Zu zweit", pwT("Partnerarbeit", 2), st.s4 ? "done" : (st.s3 || T ? "now" : "lock"), s4, "Erst nach Schritt 3.");
    }
    // 5 Plenum
    var s5 = '<div class="pw-sq">' + ES("Ihre Lehrkraft sammelt die Ideen der Klasse. Sie stimmen ab. Dann erfahren Sie: Wie heißt die Idee in der Fachsprache?", "Ihre Lehrkraft sammelt die Ideen der Klasse, Sie stimmen ab. Dann wird aufgelöst, was aus den Ideen in der Fachsprache wird.") + "</div>";
    if (st.offen) {
      s5 += '<details class="pw-bridge"><summary>🌉 Brücke zur Fachsprache – erst nach dem Plenum öffnen</summary><p>' + fmt(tri(pw.bruecke)) + '</p><ul class="pw-kom">' + pw.ideen.map(function (o, i) {
        return "<li" + (i === pw.passt ? ' class="passt"' : "") + "><b>Idee " + LET[i] + ":</b> " + fmt(tri(o.k)) + "</li>"; }).join("") + "</ul></details>";
    }
    if (T) s5 += '<div class="pw-row"><button class="btn" data-act="pwplenum">📺 Plenum auf dem LFD zeigen</button></div>' + (d.ideen ? '<details class="teacher-sol"><summary class="tt">Erwartbare Ideen der Lernenden</summary><ul>' + d.ideen.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul></details>" : "");
    h += pwStep(5, "Plenum", "mit Ihrer Lehrkraft", st.offen ? "now" : "lock", s5, "Erst nach Schritt 3.");
    h += "</ol>";
    // Weg und Ziel: sichtbar, sobald selbst gedacht wurde
    if (st.offen && teacher()) h += '<div class="pw-weg">' + (d.weg ? "<p><b>💡 So gehen wir heute vor:</b> " + fmt(tri(d.weg)) + "</p>" : "") + (sh.ziel ? '<div class="goal"><b>🎯 Ziel der Stunde:</b> ' + fmt(sh.ziel) + "</div>" : "") + "</div>";
    else if (teacher()) h += '<div class="pw-weg wait">💡 Weg und 🎯 Ziel der Stunde erscheinen hier, sobald Sie Schritt 3 erledigt haben.</div>';
    if (T) h += '<div class="pw-reset no-print"><button class="btn ghost small" data-act="pwreset" title="Löscht Hinschauen, Idee, Vergleich, Partnerwahl und die Plenums-Stimmen dieser Lerneinheit">↺ Problematisierung zurücksetzen</button><span class="tier-note">nur in der Lehrkraft-Ansicht</span></div>';
    return h + "</div>";
  }
  function pwSig(st) { return [st.s1, st.s2, st.s3, st.s4, st.offen].map(function (x) { return x ? 1 : 0; }).join(""); }
  /* Beim Tippen: sobald ein Schritt dadurch erledigt ist, die Werkstatt neu zeichnen – ohne den Cursor zu verlieren */
  document.addEventListener("input", function (e) {
    var t = e.target, k = t.dataset && t.dataset.k; if (!k || !/^W\./.test(k)) return;
    var id = currentSheet(), box = t.closest(".pw"); if (!id || !box) return;
    if (pwSig(pwState(id)) === box.dataset.sig) return;
    var pos = t.selectionStart; pwRefresh(id);
    var n = document.querySelector('.pw [data-k="' + k + '"]'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) { /* */ } }
  });
  function pwRefresh(id) {
    var el = document.getElementById(id + "-S-PW"); if (el) el.outerHTML = pwHtml(id, prepare(id), dk(id));
    var r = document.getElementById(id + "-K-RUECK"); if (r && !r.contains(document.activeElement)) r.innerHTML = pwRueckIn(id);
  }
  function pwSet(el, k, v) { var id = currentSheet(); if (!id) return; var a = SB(id).a; a[k] = v; save(); pwRefresh(id); refreshToc(id); }
  ACT.pwst = function (el) { pwSet(el, "W.st", +el.dataset.v); };
  ACT.pwsicher = function (el) { pwSet(el, "W.sicher", el.dataset.v); };
  ACT.pwwahl = function (el) { pwSet(el, "W.wahl", +el.dataset.v); };
  ACT.pwhaken = function (el) { pwSet(el, "W.haken", +el.dataset.v); };
  ACT.pwpartner = function (el) { pwSet(el, "W.partner", +el.dataset.v); };
  ACT.pwanstoss = function (el) { var id = currentSheet(); pwSet(el, "W.ans", +(SB(id).a["W.ans"] || 0) + 1); };
  /* Lehrkraft: Problematisierung dieser Lerneinheit zurücksetzen (zweiter Klick bestätigt) */
  ACT.pwreset = function (el) {
    var id = currentSheet(); if (!id || !teacher()) return;
    if (el.dataset.sure !== "1") {
      el.dataset.sure = "1"; el.classList.add("warn"); el.textContent = "Wirklich zurücksetzen? Zum Bestätigen noch einmal klicken";
      setTimeout(function () { if (el.isConnected && el.dataset.sure === "1") { el.dataset.sure = ""; el.classList.remove("warn"); el.textContent = "↺ Problematisierung zurücksetzen"; } }, 5000);
      return;
    }
    var a = SB(id).a; Object.keys(a).forEach(function (k) { if (/^W\./.test(k)) delete a[k]; });
    if (S.pl) delete S.pl[(S.k || "") + "|" + id];
    save(); pwRefresh(id); refreshToc(id); toast("Problematisierung zurückgesetzt");
  };
  ACT.pwstart = function (el) {
    var id = currentSheet(), pw = dk(id).pw, ta = el.closest(".pw-b").querySelector(".pw-idee"), x = plainTxt2(tri(pw.start[+el.dataset.v])).replace(/…/g, " ").replace(/\s+/g, " ").trim();
    var first = x.split(",")[0].trim() + " ";
    if (!ta.value.trim()) ta.value = first; else ta.value = ta.value.replace(/\s*$/, " ") + first;
    SB(id).a["W.idee"] = ta.value; save(); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
  };
  ACT.pwfest = function (el) {
    var id = currentSheet(), a = SB(id).a, x = (a["W.idee"] || "").trim(), msg = el.closest(".pw-b").querySelector(".pw-msg");
    var words = x.split(/\s+/).filter(function (w) { return /[A-Za-zÄÖÜäöüß]{2,}/.test(w); }).length;
    if (words < 5) { msg.textContent = "Schreiben Sie einen ganzen Gedanken auf – mindestens einen Satz mit „…, damit …“ oder „…, weil …“. Wenn Ihnen nichts einfällt: Holen Sie sich einen Denkanstoß."; msg.className = "pw-msg on"; return; }
    a["W.fest"] = Date.now(); save(); pwRefresh(id); refreshToc(id);
  };
  ACT.pwplenum = function () {
    var id = currentSheet(), d = dk(id), pw = d.pw, pk = (S.k || "") + "|" + id; S.pl = S.pl || {}; var pl = S.pl[pk] = S.pl[pk] || { n: [], txt: "", br: false };
    function draw() {
      return '<div class="pwp-head"><span class="pb-k">Problem</span><span>' + fmt(tri(d.frage)) + '</span><span class="pwp-kl">' + esc(CFG.lehrkraft ? S.k || "" : "") + '</span><button class="btn small" data-x="reset" title="Stimmen, Notizen und Brücke für diese Klasse zurücksetzen">↺ neu</button><button class="btn small" data-x="close">✕ schließen</button></div><div class="pwp-cards">' +
        pw.ideen.map(function (o, i) { return '<div class="pwp-card' + (pl.br && i === pw.passt ? " passt" : "") + '"><span class="pw-l">' + LET[i] + '</span><div class="pwp-x">' + fmt(tri(o.x)) + "</div>" +
          (pl.br ? '<div class="pwp-k">' + fmt(tri(o.k)) + "</div>" : "") + '<div class="pwp-n"><button class="btn small" data-x="m" data-i="' + i + '">−</button><b>' + (pl.n[i] || 0) + '</b><button class="btn small" data-x="p" data-i="' + i + '">+</button></div></div>'; }).join("") + "</div>" +
        '<div class="pwp-own"><b>Ideen der Klasse</b><textarea id="pwp-txt" placeholder="Hier tippen Sie Formulierungen der Schülerinnen und Schüler mit …">' + esc(pl.txt) + "</textarea></div>" +
        '<div class="pwp-foot">' + (pl.br ? '<div class="pwp-br">🌉 ' + fmt(tri(pw.bruecke)) + "</div>" : '<button class="btn primary" data-x="br">🌉 Brücke zur Fachsprache zeigen</button>') + "</div>";
    }
    var m = modal('<div class="pwp">' + draw() + "</div>"); m.classList.add("pwp-back");
    m.addEventListener("click", function (e) {
      var b = e.target.closest("[data-x]"); if (!b) return; var x = b.dataset.x;
      if (x === "close") { closeOverlays(); return; }
      if (x === "p") pl.n[+b.dataset.i] = (pl.n[+b.dataset.i] || 0) + 1;
      if (x === "m") pl.n[+b.dataset.i] = Math.max(0, (pl.n[+b.dataset.i] || 0) - 1);
      if (x === "br") pl.br = true;
      if (x === "reset") { if (!window.confirm("Stimmen, Notizen und Brücke für " + (CFG.lehrkraft && S.k || "diese Klasse") + " zurücksetzen?")) return; pl.n = []; pl.txt = ""; pl.br = false; m.querySelector(".pwp").innerHTML = draw(); save(); return; }
      var t = m.querySelector("#pwp-txt"); if (t) pl.txt = t.value; save(); m.querySelector(".pwp").innerHTML = draw();
    });
    m.addEventListener("input", function (e) { if (e.target.id === "pwp-txt") { pl.txt = e.target.value; save(); } });
  };
  function pwRueck(id) { return dk(id).pw ? '<div id="' + id + '-K-RUECK">' + pwRueckIn(id) + "</div>" : ""; }
  function pwRueckIn(id) {
    var d = dk(id), a = SB(id).a; if (!d.pw || !a["W.fest"] || !(a["W.idee"] || "").trim()) return "";
    var w = a["W.wahl"], txt = '💭 <b>Ihr Gedanke am Anfang:</b> „' + esc(a["W.idee"].trim()) + "“" + (a["W.sicher"] ? " (" + esc(a["W.sicher"]) + ")" : "") + (w != null && w >= 0 ? " – am ähnlichsten fanden Sie Idee " + LET[w] + "." : "");
    return '<div class="pw-rueck">' + txt + '<div class="item"><div class="q">Was war an Ihrer Idee schon richtig? Was fehlte noch?</div><textarea class="ans" data-k="K.rueck" style="min-height:46px">' + esc(val(id, "K.rueck")) + "</textarea></div></div>";
  }
  var _ablaufV7 = ablauf;
  ablauf = function (id, sh) {
    var out = _ablaufV7(id, sh), d = dk(id); if (!d.pw || sheetKind(id) !== "K") return out;
    var plus = S.p.d === 90 ? 3 : 2, take = S.p.d === 90 ? { E: 2, I: 1 } : { E: 1, I: 1 };
    var S_ = out.filter(function (x) { return x.k === "S"; })[0]; if (!S_) return out;
    var got = 0; out.forEach(function (x) { var t = take[x.k]; if (t && x.m - t >= 2) { x.m -= t; got += t; } });
    S_.m += got; return out;
  };

  /* ===== v8: Vereinfachte Sprache – Texte aus window.VX[id] = { "info.0.blocks.2.x": "…" } als einfache Fassung einmischen ===== */
  function vxSet(root, p, val) {
    var ks = p.split("."), o = root;
    for (var i = 0; i < ks.length - 1; i++) { if (o == null) return; o = o[ks[i]]; }
    if (o == null) return; var k = ks[ks.length - 1], cur = o[k];
    if (typeof cur === "string") o[k] = { e: val, s: cur, f: cur };
    else if (cur && typeof cur === "object" && !Array.isArray(cur) && (cur.s != null || cur.e != null)) { if (cur.s == null) cur.s = cur.e; if (cur.f == null) cur.f = cur.s; cur.e = val; }
  }
  var _prepareV7 = prepare;
  prepare = function (id) {
    var sh = D[id], fresh = sh && !sh._prep;
    if (fresh && window.VX && window.VX[id] && !sh._vx) {
      var vx = window.VX[id], erg = (window.ERGAENZUNG || {})[id], ergNeu = erg && !erg._vx;
      Object.keys(vx).forEach(function (p) {
        if (p.indexOf("erg.") === 0) { if (ergNeu) vxSet(erg, p.slice(4), vx[p]); } // Ergänzungen (Pfad relativ zu ERGAENZUNG[id])
        else vxSet(sh, p, vx[p]);
      });
      if (erg) erg._vx = true; sh._vx = true;
    }
    return _prepareV7(id);
  };

  /* ===== v9: Schülerversion in Moodle (ein Lernpaket je Doppelstunde) =====
     – Reihenleiste und Überblick über alle Reihen, auch wenn das Paket nur das eigene Lerneinheit enthält
     – geführte Tour (nur in den Schülerpaketen, CFG.tour) */
  function soloMode() { return CFG.mode === "scorm" && !!CFG.sheet; }
  /* Name des Moodle-Abschnitts wie in tools/make_schuelerkurs.py */
  function moodleAbschnitt(ro) { return ro.h.id + " · " + (ro.r.optional ? ro.r.titel : "Reihe " + ro.r.nr + ": " + ro.r.titel); }
  function soloRow(id) {
    var ro = reiheOf(id); if (!ro) return "";
    var r = ro.r, ls = DK.haupt[r.id] || {}, k = r.blaetter.indexOf(id) + 1;
    var h = '<div class="hb-row3 solo-reihe"><div class="hb-prog" style="--c:var(--' + r.farbe + ')">';
    h += '<span class="hb-ls solo-ls"><span class="hb-r">' + rName(r) + '</span><span class="hb-lt">' + esc(ls.titel || r.titel) + "</span></span>";
    h += '<div class="hb-track" role="list">' + r.blaetter.map(function (b) {
      var cur = b === id;
      return '<button role="listitem" class="hb-seg' + (cur ? " now cur" : "") + '" data-act="soloseg" data-id="' + b + '" title="' + esc(b.split("-")[1] + " " + sheetMeta(b).titel) + (cur ? " – hier sind Sie" : "") + '"><span>' + esc(b.split("-")[1]) + "</span></button>";
    }).join("") + '<span class="hb-fin" title="Ziel der Reihe: ' + esc(ls.produkt || "") + '">🏁</span></div>';
    h += '<span class="hb-txt">' + (k ? "Lerneinheit " + k + " von " + r.blaetter.length : "") + "</span>";
    if (CFG.tour) h += '<button class="iconbtn solo-hilfe" data-act="tour" title="Kurze Anleitung zu ByteBach">❓ <span class="hide-sm">Anleitung</span></button>';
    return h + "</div></div>";
  }
  var _topbarV8 = topbar;
  topbar = function (crumbs, id) {
    var h = _topbarV8(crumbs, id);
    if (!soloMode() || !id) return h;
    var i = h.lastIndexOf("</header>");
    return h.slice(0, i) + soloRow(id) + h.slice(i);
  };
  /* Schülerversion: Die Beispielfirma öffnet sich als Fenster (die Firmenseite gibt es im Lernpaket nicht) */
  var _wsBrandV9 = wsBrand;
  wsBrand = function () {
    if (!soloMode()) return _wsBrandV9();
    return '<button type="button" class="ws-brand" data-act="wsinfo" title="Die Beispielfirma dieses Kurses"><img src="img/wheresoft.png" alt="" width="30" height="30"><span>wheresoft GmbH<small>Beispielfirma</small></span></button>';
  };
  ACT.wsinfo = function () {
    modal('<div class="ws-modal"><div class="ueb-head"><h2>Die wheresoft GmbH</h2><button class="btn small" data-act="closemodal">✕ schließen</button></div>' +
      '<section class="block ws-page"><img src="img/wheresoft-logo.png" alt="Logo der wheresoft GmbH" width="160" height="160"><div><p class="lead">Die wheresoft GmbH ist ein kleines Softwarehaus. Sie verkauft Software, Kassensysteme und Schulungen und entwickelt eigene Programme. Sie arbeiten im Entwicklungsteam mit: Jede Reihe ist ein Auftrag einer Abteilung, jede Stunde löst ein Teilproblem.</p>' +
      '<p>Alle Aufträge des Schuljahres finden Sie im <b>🗺️ Überblick</b>.</p><p class="tier-note">Die Firma und alle Daten sind erfunden.</p></div></section></div>');
  };
  ACT.soloseg = function (el) {
    var b = el.dataset.id, ro = reiheOf(b);
    if (b === CFG.sheet) { toast("Hier sind Sie gerade: " + b.split("-")[1] + " " + sheetMeta(b).titel); return; }
    toast(b.split("-")[1] + " " + sheetMeta(b).titel + " – diese Lerneinheit öffnen Sie in Moodle im Abschnitt „" + moodleAbschnitt(ro) + "“, sobald Ihre Lehrkraft es freigibt.");
  };
  ACT.ueberblick = function () {
    var cur = CFG.sheet || currentSheet(), h = '<div class="ueb"><div class="ueb-head"><h2>🗺️ Ihr Weg durch das Schuljahr</h2><button class="btn small" data-act="ueberzu">✕ schließen</button></div>';
    h += '<p class="tier-note">Jede Reihe ist ein Auftrag für die wheresoft GmbH. Jede Lerneinheit ist eine Unterrichtsstunde. Die Lerneinheiten öffnen Sie in Moodle, sobald Ihre Lehrkraft sie freigibt.</p>';
    C.halbjahre.forEach(function (hj) {
      h += '<h3 class="ueb-hj">' + esc(hj.titel) + "</h3><div class=\"ueb-grid\">";
      hj.reihen.forEach(function (r) {
        var ls = DK.haupt[r.id] || {}, hier = r.blaetter.indexOf(cur) >= 0;
        h += '<div class="ueb-r' + (hier ? " hier" : "") + '" style="--c:var(--' + r.farbe + ')"><div class="ueb-rk"><b>' + esc(rLong(r)) + "</b>" + (hier ? ' <span class="ueb-pin">📍 hier sind Sie</span>' : "") + "</div>";
        h += '<div class="ueb-rt">' + esc(r.titel.replace(/^Wenn Zeit bleibt:\s*/, "")) + "</div>";
        if (ls.produkt) h += '<div class="ueb-prod">🏁 ' + esc(ls.produkt) + "</div>";
        h += "<ol>" + r.blaetter.map(function (b) { return "<li" + (b === cur ? ' class="cur"' : "") + '><span class="mono">' + esc(b.split("-")[1]) + "</span> " + esc(sheetMeta(b).titel) + (sheetMeta(b).ds === "Reserve" ? ' <span class="res13" title="Nur, wenn im Schuljahr Zeit bleibt">Reserve</span>' : "") + "</li>"; }).join("") + "</ol></div>";
      });
      h += "</div>";
    });
    modal(h + "</div>").classList.add("ueb-back");
  };
  ACT.ueberzu = function () { closeOverlays(); };
  /* Schülerversion: Ein Lernpaket enthält nur sein eigene Lerneinheit. Links auf andere Lerneinheiten führen deshalb nicht ins Leere,
     sondern sagen, in welchem Moodle-Abschnitt die Lerneinheit liegt. */
  if (soloMode()) document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || a.hasAttribute("data-act")) return;
    var h = decodeURIComponent(a.getAttribute("href").slice(1)).replace(/^\//, ""), own = CFG.sheet;
    if (!h || h === own || h.indexOf(own + "-") === 0) return;
    var sid = allSheets().filter(function (x) { return h === x || h.indexOf(x + "-") === 0; })[0];
    e.preventDefault(); e.stopPropagation();
    if (sid) ACT.soloseg({ dataset: { id: sid } });
    else toast("Diese Seite gehört nicht zu diesem Lernpaket.");
  }, true);

  /* ---------- Tour: die wichtigsten Bedienelemente in neun Schritten ---------- */
  var TOUR = [
    { t: "Willkommen bei ByteBach!", x: "Sie sind Azubi bei der wheresoft GmbH. Jede Lerneinheit ist eine Unterrichtsstunde. Diese kurze Tour zeigt Ihnen die wichtigsten Knöpfe. Sie dauert eine Minute." },
    { sel: ".solo-reihe", t: "Ihre Reihe", x: "Hier sehen Sie alle Lerneinheiten Ihrer Reihe. Das dunkle Feld ist die Lerneinheit von heute. Die anderen Lerneinheiten öffnen Sie in Moodle." },
    { sel: ".hb-row2 .navgrp", t: "Überblick und Reihenplan", x: "Mit 🗺️ Überblick sehen Sie alle Reihen des Schuljahres – und wo Sie gerade stehen. Der 🧭 Reihenplan zeigt, wie die Stunden Ihrer Reihe aufeinander aufbauen." },
    { sel: ".hb-row2 .ctl, .hb-row2", t: "So arbeiten Sie heute", x: "<b>Niveau:</b> Basis, Standard oder Experte. <b>Sprache:</b> „vereinfacht“ erklärt alles in kurzen Sätzen. <b>Umfang:</b> kompakt heißt weniger, ausführlich heißt mehr Übungen. Bei allen Reglern gilt: links einfacher oder weniger, rechts mehr. Ihre Lehrkraft sagt Ihnen, was heute gilt." },
    { sel: ".toc", t: "Der Ablauf der Stunde", x: "Links steht der Ablauf der Doppelstunde. Ein Klick springt zum Abschnitt. Erledigte Schritte bekommen einen Haken." },
    { sel: ".pw, section[id$='-S']", t: "Zuerst das Problem", x: "Jede Stunde beginnt mit einem Problem. Denken Sie zuerst selbst nach und schreiben Sie Ihre Idee auf. Erst danach sehen Sie die Ideen der anderen." },
    { sel: "section[id$='-I']", t: "Information", x: "Hier lernen Sie das Neue. Ein Klick auf eine Überschrift öffnet den Abschnitt. Die farbigen Marken wie 💡 Merke oder ⚠️ Achtung öffnen wichtige Kästen." },
    { sel: "section[id$='-A'] .task", t: "Aufgaben", x: "Bausteine ziehen Sie mit der Maus an ihren Platz – oder Sie klicken erst den Baustein und dann die Stelle an. Mit ✓ Prüfen sehen Sie, was stimmt, und bekommen einen Hinweis zum Fehler. Kommen Sie nicht weiter? Es gibt drei 💡 Tipps, sie kosten nichts. Mit ↺ beginnen Sie eine Aufgabe neu." },
    { sel: ".pt-panel, .pt-show", t: "Ihre Punkte", x: "Für jede Aufgabe, die ByteBach prüft, gibt es Punkte. Jede Aufgabe zählt einmal. Tipps kosten nichts, die Lösung ansehen bringt nur wenige Punkte. Ab " + ((((window.COURSE || {}).belohnung) || {}).schwelle || 90) + " % gibt es eine kleine Belohnung von Ihrer Lehrkraft. Die Punkte sind keine Note. Mit „ausblenden“ verstecken Sie die Anzeige." },
    { sel: "section[id$='-R'], section[id$='-K']", t: "Am Ende der Stunde", x: "Machen Sie den Blitzcheck und füllen Sie das Exit-Ticket aus. Klicken Sie dann auf 📨 in Moodle abgeben." },
    { sel: ".solo-hilfe", t: "Alles gespeichert", x: "Ihre Antworten speichert Moodle automatisch. Auch an einem anderen Computer sind sie wieder da. Diese Tour finden Sie jederzeit hier unter ❓ Anleitung." }];
  var tourI = -1, tourEls = null;
  function tourEnd(done) {
    tourI = -1; if (tourEls) { tourEls.spot.remove(); tourEls.box.remove(); tourEls.shade.remove(); tourEls = null; }
    window.removeEventListener("resize", tourPlace); window.removeEventListener("scroll", tourPlace, true);
    if (done !== false) try { localStorage.setItem("bytebach-tour-gesehen", "1"); } catch (e) { /* egal */ }
  }
  function tourTarget(st) {
    if (!st.sel) return null;
    var found = null;
    st.sel.split(",").some(function (s) {
      return [].slice.call(document.querySelectorAll(s.trim())).some(function (el) { var r = el.getBoundingClientRect(); if (r.width > 0 && r.height > 0) { found = el; return true; } return false; });
    });
    return found;
  }
  function tourPlace() {
    if (tourI < 0 || !tourEls) return;
    // Auf großen Bildschirmen ist die Seite gezoomt (html { zoom }): Positionen dann in Seiten-Pixel umrechnen
    var zf = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    var st = TOUR[tourI], el = tourTarget(st), box = tourEls.box, spot = tourEls.spot, pad = 8, vw = innerWidth / zf, vh = innerHeight / zf;
    if (!el) {
      spot.style.display = "none"; tourEls.shade.style.display = "block";
      box.style.left = Math.max(12, (vw - box.offsetWidth) / 2) + "px"; box.style.top = Math.max(12, (vh - box.offsetHeight) / 2) + "px"; return;
    }
    tourEls.shade.style.display = "none"; spot.style.display = "block";
    var R = el.getBoundingClientRect(), r = { left: R.left / zf, right: R.right / zf, top: R.top / zf, bottom: R.bottom / zf, width: R.width / zf };
    var top = Math.max(4, r.top - pad), bot = Math.min(vh - 4, r.bottom + pad);
    spot.style.left = (r.left - pad) + "px"; spot.style.top = top + "px"; spot.style.width = (r.width + 2 * pad) + "px"; spot.style.height = Math.max(24, bot - top) + "px";
    var bw = box.offsetWidth, bh = box.offsetHeight, below = vh - bot, above = top, x = Math.min(Math.max(12, r.left), vw - bw - 12), y;
    var right = vw - (r.right + pad), left = r.left - pad;
    if (below >= bh + 16) y = bot + 12;
    else if (above >= bh + 16) y = top - bh - 12;
    else if (right >= bw + 24) { x = r.right + pad + 14; y = Math.min(vh - bh - 12, Math.max(12, top + 12)); }
    else if (left >= bw + 24) { x = r.left - pad - 14 - bw; y = Math.min(vh - bh - 12, Math.max(12, top + 12)); }
    else { y = Math.min(vh - bh - 12, Math.max(12, top + 12)); x = Math.min(vw - bw - 12, Math.max(12, r.right - bw - 12)); }
    box.style.left = x + "px"; box.style.top = y + "px";
  }
  function tourShow(i) {
    if (i < 0) return; if (i >= TOUR.length) { tourEnd(); return; }
    tourI = i; var st = TOUR[i], el = tourTarget(st);
    if (!tourEls) {
      tourEls = { spot: document.createElement("div"), box: document.createElement("div"), shade: document.createElement("div") };
      tourEls.spot.className = "tour-spot"; tourEls.shade.className = "tour-shade"; tourEls.box.className = "tour-box"; tourEls.box.setAttribute("role", "dialog"); tourEls.box.setAttribute("aria-live", "polite");
      document.body.appendChild(tourEls.shade); document.body.appendChild(tourEls.spot); document.body.appendChild(tourEls.box);
      window.addEventListener("resize", tourPlace); window.addEventListener("scroll", tourPlace, true);
    }
    tourEls.box.innerHTML = '<div class="tour-k">Schritt ' + (i + 1) + " von " + TOUR.length + '</div><h3>' + esc(st.t) + "</h3><p>" + st.x + '</p><div class="tour-btns">' +
      '<button class="btn small" data-act="tourzu">Tour beenden</button><span class="spacer"></span>' + (i ? '<button class="btn small" data-act="tourback">← Zurück</button>' : "") +
      '<button class="btn small primary" data-act="tournext">' + (i === TOUR.length - 1 ? "Fertig ✓" : "Weiter →") + "</button></div>";
    if (el && !el.closest("header")) {
      var rr = el.getBoundingClientRect(), tb = document.getElementById("topbar"), hdr = tb ? tb.getBoundingClientRect().height : 0, vh = innerHeight;
      if (rr.top < hdr + 10 || rr.bottom > vh - 10) {
        var abs = rr.top + window.scrollY, y = rr.height > vh - hdr - 80 ? abs - hdr - 24 : abs - Math.max(hdr + 24, (vh - rr.height) / 2);
        window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
      }
    }
    requestAnimationFrame(function () { tourPlace(); var b = tourEls && tourEls.box.querySelector('[data-act="tournext"]'); if (b) b.focus(); });
  }
  ACT.tour = function () { closeOverlays(); tourShow(0); };
  ACT.tournext = function () { tourShow(tourI + 1); };
  ACT.tourback = function () { tourShow(tourI - 1); };
  ACT.tourzu = function () { tourEnd(); };
  document.addEventListener("keydown", function (e) {
    if (tourI < 0) return;
    if (e.key === "Escape") tourEnd(); else if (e.key === "ArrowRight") tourShow(tourI + 1); else if (e.key === "ArrowLeft" && tourI > 0) tourShow(tourI - 1);
  });
  if (CFG.tour && soloMode()) {
    var gesehen = false; try { gesehen = !!localStorage.getItem("bytebach-tour-gesehen"); } catch (e) { gesehen = true; }
    if (!gesehen) setTimeout(function () { if (document.querySelector("main")) tourShow(0); }, 900);
  }


  /* ==========================================================
     Version 10 (16.12.2026): Lerneinheiten, Tipp-Leiter, Ziehen und Ablegen, Markieren im Code,
     fehlerspezifische Rückmeldung, Punkte und Belohnung, Anknüpfen eingeklappt, Stand ein- und ausblendbar
     ========================================================== */

  /* Präsentationsaufgabe je Niveau: praes ist "A5" oder { 1: "A3", 2: "A5", 3: "A6" } */
  function dk(id) {
    var x = (DK.blatt && DK.blatt[id]) || {};
    if (x.praes && typeof x.praes === "object") return Object.assign({}, x, { praes: x.praes[S.p.n] || x.praes[2] || null });
    return x;
  }
  /* Teilaufgaben je Niveau (gestufter Code): it.nv = [1] nur Basis, [2, 3] Standard und Experte … */
  function visibleItems(t) {
    return (t.items || []).filter(function (it) { return visibleBlock(it) && !(S.p.u === 1 && it.core === false) && (!it.nv || it.nv.indexOf(S.p.n) >= 0); });
  }

  /* ---------- Tipp-Leiter: Richtung → Gerüst → Fast-Lösung, danach die Lösung als Notausgang ---------- */
  var TIPNAME = ["Richtung", "Gerüst", "Fast-Lösung"];
  function tipList(t) {
    if (!t.tips) return t.hints || [];
    if (S.p.n === 1) return t.tips.slice(0, 3);
    if (S.p.n === 2) return t.tips.slice(0, 2).concat(t.tip3s ? [t.tip3s] : t.tips.slice(2, 3));
    return t.tips.slice(0, 2);
  }
  function hintLvl(id, t) {
    var v = SB(id).h[t.id]; if (v != null) return v;
    return !t.tips && S.p.n === 1 && (t.hints || []).length && !t.plain ? 1 : 0;
  }
  function hintBack(t, i) { return '<button class="hint-x" data-act="hintback" data-t="' + t.id + '" data-i="' + i + '" title="Diese Hilfe' + (i < tipList(t).length ? " (und alle danach)" : "") + ' wieder ausblenden">↺ ausblenden</button>'; }

  /* ---------- Punkte: je Lerneinheit ab 0, nur einmal je Aufgabe, Tipps kosten nichts ---------- */
  var PT = { voll: 10, min: 5, lsg: 3, frei: 3, quiz: 10, bonus: 5 };
  var BEL = Object.assign({ schwelle: 90, marken: [50, 75], namen: ["Auftrag erledigt", "Gute Arbeit", "Belohnung"] }, C.belohnung || {});
  function ptOn() { return !teacher() && !(CFG.punkte === false); }
  function ptStore(id) { var b = SB(id); b.pt = b.pt || {}; return b.pt; }
  function ptKind(t) {
    var its = visibleItems(t);
    if (its.some(function (it) { return AUTO[it.type] || (it.type === "code" && it.checks); })) return "auto";
    if (its.some(function (it) { return it.type === "open" || it.type === "code"; })) return "frei";
    return null;
  }
  function ptGuess(t) { return visibleItems(t).every(function (it) { return !AUTO[it.type] || it.type === "mc" || (it.type === "dd" && it.lay === "pairs"); }); }
  function ptMaxTask(t) { var k = ptKind(t); return k === "auto" ? PT.voll : k === "frei" ? PT.frei : 0; }
  function ptStand(id) {
    var sh = prepare(id); if (!sh || !sh.aufgaben) return { p: 0, m: 0, pct: 0 };
    var plan = taskPlan(sh), st = ptStore(id), m = 0, p = 0, inPf = {};
    plan.pflicht.forEach(function (t) { inPf[t.id] = 1; m += ptMaxTask(t); });
    if ((sh.quiz || []).length) m += PT.quiz;
    Object.keys(st).forEach(function (k) { p += st[k].p || 0; });
    var pct = m ? Math.min(100, Math.round(p / m * 100)) : 0, x = Math.max(0, p - m);
    return { p: p - x, x: x, m: m, pct: pct }; // x: Extrapunkte über dem Höchstwert (Bonus-Aufgaben)
  }
  function ptGive(id, key, rec, msg) {
    var st = ptStore(id); if (st[key]) return false;
    st[key] = rec; save();
    if (ptOn() && rec.p) { toast("+" + rec.p + " Punkte" + (msg ? " · " + msg : "")); ptCheer(id); }
    return true;
  }
  function ptBonus(id, t) { // Aufgaben außerhalb des Pflichtpfads bringen weniger
    var plan = taskPlan(prepare(id)); return plan.pflicht.indexOf(t) < 0 && plan.pflicht.every(function (x) { return x.id !== t.id; });
  }
  function ptSolved(id, t) {
    var st = ptStore(id), rec = st[t.id];
    if (rec || !ptKind(t)) return;
    var f = (SB(id).pf || {})[t.id] || 0, full = ptBonus(id, t) ? Math.min(PT.bonus, ptMaxTask(t)) : ptMaxTask(t);
    var minus = (ptGuess(t) ? 3 : 1) * f, p = ptKind(t) === "frei" ? full : Math.max(Math.min(full, PT.min), full - minus);
    ptGive(id, t.id, { p: p, k: "ok", f: f });
  }
  function ptFailed(id, t) {
    if (ptStore(id)[t.id]) return;
    var b = SB(id); b.pf = b.pf || {}; b.pf[t.id] = (b.pf[t.id] || 0) + 1; save();
  }
  function ptSolution(id, t) {
    if (!ptKind(t) || ptStore(id)[t.id]) return;
    ptGive(id, t.id, { p: ptBonus(id, t) || ptKind(t) === "frei" ? 1 : PT.lsg, k: "lsg" }, "Lösung angesehen");
  }
  function ptQuiz(id) {
    var q = SB(id).q; if (!q || !q.m || ptStore(id).K) return;
    ptGive(id, "K", { p: Math.round(PT.quiz * q.s / q.m), k: "quiz" }, "Blitzcheck");
  }
  var ptLastPct = {};
  function ptCheer(id) {
    var s = ptStand(id), before = ptLastPct[id] || 0; ptLastPct[id] = s.pct;
    if (before < BEL.schwelle && s.pct >= BEL.schwelle) setTimeout(function () { toast("🎟 Belohnungsschwelle erreicht! Zeigen Sie am Ende Ihren Prüfcode."); }, 1500);
  }
  function ptStars(pct) { return [BEL.marken[0], BEL.marken[1], BEL.schwelle].map(function (g) { return pct >= g ? "★" : "☆"; }).join(""); }
  function studentName() { try { return (window.SCORM && SCORM.active() && SCORM.studentName()) || S.nm || ""; } catch (e) { return S.nm || ""; } }
  function normName(n) { return String(n || "").toLowerCase().replace(/[^a-zäöüß]/g, ""); }
  function pruefcode(sid, name, pct, n) {
    var x = hash(["ByteBach", sid, normName(name), pct, n, "wheresoft-2026"].join("|")), abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", c = "";
    for (var i = 0; i < 6; i++) { c += abc.charAt(x % abc.length); x = Math.floor(x / abc.length) ^ (i * 2654435761 >>> 0); x = x >>> 0; }
    return c.slice(0, 3) + "-" + c.slice(3);
  }
  /* Der Punktebalken mit drei Marken */
  function ptBar(id, big) {
    var s = ptStand(id), w = Math.max(3, s.pct);
    var h = '<div class="pt-bar' + (big ? " big" : "") + '" role="img" aria-label="' + s.pct + ' Prozent der Punkte"><i style="width:' + w + '%"></i>';
    [BEL.marken[0], BEL.marken[1], BEL.schwelle].forEach(function (g, i) { h += '<b class="pt-mark' + (s.pct >= g ? " on" : "") + '" style="left:' + g + '%" title="' + esc(BEL.namen[i]) + " ab " + g + ' %"></b>'; });
    return h + "</div>";
  }
  function ptPanel(id) {
    if (!ptOn() || !D[id] || !(D[id].aufgaben || []).length) return "";
    if (S.ui && S.ui.pz) return '<button class="pt-show" data-act="ptshow" title="Punkte und Fortschritt wieder anzeigen">📊 Stand anzeigen</button>';
    var s = ptStand(id);
    var h = '<div class="pt-panel"><div class="pt-top"><b>Ihr Stand</b><button class="pt-hide" data-act="pthide" title="Punkte und Fortschritt ausblenden">ausblenden</button></div>';
    h += ptBar(id) + '<div class="pt-txt"><span class="pt-stars" aria-hidden="true">' + ptStars(s.pct) + "</span> " + s.p + " von " + s.m + " Punkten" + (s.x ? " + " + s.x + " extra" : "") + "</div>";
    var next = s.pct < BEL.marken[0] ? BEL.namen[0] + " ab " + BEL.marken[0] + " %" : s.pct < BEL.marken[1] ? BEL.namen[1] + " ab " + BEL.marken[1] + " %" : s.pct < BEL.schwelle ? "🎟 Belohnung ab " + BEL.schwelle + " %" : "🎟 Belohnung erreicht" + (S.p.n === 3 ? " · 🧪 Experte" : "");
    return h + '<div class="pt-next">' + next + "</div></div>";
  }
  ACT.pthide = function () { S.ui = S.ui || {}; S.ui.pz = 1; save(); var id = currentSheet(); if (id) refreshToc(id); };
  ACT.ptshow = function () { S.ui = S.ui || {}; S.ui.pz = 0; save(); var id = currentSheet(); if (id) refreshToc(id); };
  ACT.ptinfo = function () {
    modal('<h3>So funktionieren die Punkte</h3><ul class="pt-rules">' +
      "<li>Punkte gibt es für Aufgaben, die ByteBach selbst prüft (✓ Prüfen), und für den Blitzcheck. Jede Aufgabe zählt nur einmal.</li>" +
      "<li>Tipps kosten nichts. Nutzen Sie sie!</li>" +
      "<li>Wer die Lösung ansieht, bekommt für diese Aufgabe nur noch " + PT.lsg + " von " + PT.voll + " Punkten.</li>" +
      "<li>Raten lohnt sich nicht: Jeder falsche Versuch kostet einen Punkt, bei Auswahlaufgaben drei.</li>" +
      "<li>Freie Antworten bringen " + PT.frei + " Punkte, wenn Sie sie bearbeitet haben.</li>" +
      "<li>Bonus-Aufgaben bringen zusätzliche Punkte.</li>" +
      "<li>Die Punkte sind keine Note und werden nicht verglichen. Ab " + BEL.schwelle + " % gibt es eine kleine Belohnung von Ihrer Lehrkraft.</li></ul>" +
      '<div class="actions"><button class="btn primary" data-act="closemodal">Verstanden</button></div>');
  };
  function ptSummary(id) {
    if (!ptOn() || !D[id] || !(D[id].aufgaben || []).length) return "";
    var s = ptStand(id), nm = studentName(), code = pruefcode(id, nm, s.pct, S.p.n);
    var h = '<div class="pt-sum"><div class="pt-sum-head"><b>⭐ Ihre Punkte in dieser Lerneinheit</b><button class="btn small ghost" data-act="ptinfo">So funktionieren die Punkte</button></div>';
    h += ptBar(id, true) + '<p class="pt-big"><span class="pt-stars">' + ptStars(s.pct) + "</span> " + s.p + " von " + s.m + " Punkten (" + s.pct + " %)" + (s.x ? " + " + s.x + " Extrapunkte" : "") + " · Niveau " + NIV[S.p.n] + "</p>";
    if (s.pct >= BEL.schwelle) h += '<p class="pt-win">🎟 <b>Belohnung erreicht!</b> Zeigen Sie diese Seite Ihrer Lehrkraft. Prüfcode: <code class="pt-code">' + code + "</code>" + (nm ? " · " + esc(nm) : "") + (S.p.n === 3 ? ' <span class="pt-badge">🧪 Experten-Abzeichen</span>' : "") + "</p>";
    else h += '<p class="tier-note">Bis zur Belohnung fehlen noch ' + (BEL.schwelle - s.pct) + " Prozentpunkte. Bonus-Aufgaben und der Blitzcheck helfen.</p>";
    return h + "</div>";
  }
  function ptExitField(id) { var s = ptStand(id); return s.p + " von " + s.m + " (" + s.pct + " %)" + (s.x ? " + " + s.x + " extra" : "") + ", Niveau " + NIV[S.p.n] + (s.pct >= BEL.schwelle ? ", Prüfcode " + pruefcode(id, studentName(), s.pct, S.p.n) : " (noch keine Belohnung)"); }

  /* ---------- Aufgabe darstellen: mit Tipp-Leiter und Punkten ---------- */
  function renderTask(id, t, optional) {
    var st = SB(id), full = taskDomId(id, t.id), done = st.c[t.id] === 1, items = visibleItems(t), rec = (st.pt || {})[t.id];
    var aidHtml = langAid(t, id), aidHas = !!aidHtml, aidOpen = !!(SB(id).a["aid." + t.id]);
    var h = '<div class="task' + (done ? " done" : "") + (optional ? " optional" : "") + (aidOpen ? " aid-open" : "") + '" id="' + full + '" data-task="' + t.id + '">';
    if (!t.plain) {
      h += '<div class="task-head"><h4>' + esc(t.kind || "Aufgabe") + " " + esc(t.nr) + " – " + fmt(t.title) + "</h4>" + pid(full);
      if (t.tier === "zusatz") h += '<span class="tier zusatz">Zusatz</span>';
      h += vhBadge(id, t);
      if (t.produkt) h += '<span class="meta prod" title="Diese Aufgabe baut am Handlungsprodukt der Reihe weiter">🧩 Baustein fürs Produkt</span>';
      if (t.min && !soloMode()) h += '<span class="meta">⏱ ca. ' + t.min + " Min.</span>";
      if (t.kurz) h += '<span class="meta" title="In der Einzelstunde ist ein Teil des Codes schon vorgegeben. Sie ergänzen die markierten Stellen.">✂️ gekürzte Fassung</span>';
      if (t.pa) h += '<span class="meta" title="Bearbeiten Sie diese Aufgabe zu zweit.">👥 Partnerarbeit</span>';
      if (teacher() && t.afb) h += '<span class="badge afb">AFB ' + t.afb + "</span>";
      if (ptOn() && ptKind(t)) {
        var mx = ptBonus(id, t) ? Math.min(PT.bonus, ptMaxTask(t)) : ptMaxTask(t);
        h += rec ? '<span class="meta pts got" title="' + (rec.k === "lsg" ? "Lösung angesehen" : "erhaltene Punkte") + '">⭐ ' + rec.p + " P.</span>" : '<span class="meta pts" title="So viele Punkte bringt diese Aufgabe höchstens">⭐ ' + mx + " P.</span>";
      }
      if (aidHas) h += '<button class="aid-btn" data-act="aidtask" aria-expanded="' + aidOpen + '" title="Satzanfänge und wichtige Wörter zu dieser Aufgabe ' + (aidOpen ? "ausblenden" : "einblenden") + '">Hilfen zur Sprache ' + (aidOpen ? "▴" : "▾") + "</button>";
      h += (done ? '<span class="badge" style="background:#d5f2e3;color:#13694a">✓ erledigt</span>' : "") + "</div>";
    }
    if (t.x) h += "<p>" + fmt(D[id] && D[id].auto ? linkTerms(pick(t.x)) : t.x) + "</p>";
    h += aidHtml;
    if (t.blocks) h += renderBlocks(id, t.blocks);
    h += items.map(function (it) { return renderItem(id, t, it); }).join("");
    var hasAuto = items.some(function (it) { return AUTO[it.type]; });
    var hasOpen = items.some(function (it) { return it.type === "open" || it.type === "code" || it.type === "show"; });
    h += '<div class="actions">';
    if (hasAuto) h += '<button class="btn primary" data-act="check" data-t="' + t.id + '">✓ Prüfen</button>';
    var hints = tipList(t), lvl = hintLvl(id, t);
    if (hints.length || t.solution) {
      var next = "", tt = "";
      if (lvl < hints.length) { next = "💡 Tipp " + (lvl + 1) + (t.tips ? ": " + TIPNAME[lvl] : ""); tt = "Tipps kosten keine Punkte."; }
      else if (t.solution && lvl === hints.length && (CFG.loesungen || teacher())) { next = "✅ Lösung zeigen"; tt = ptOn() && ptKind(t) && !rec ? "Notausgang: Mit der Lösung gibt es für diese Aufgabe nur noch wenige Punkte." : ""; }
      if (next) h += '<button class="btn' + (lvl === hints.length ? " sol-btn" : "") + '" data-act="hint" data-t="' + t.id + '"' + (tt ? ' title="' + esc(tt) + '"' : "") + ">" + next + "</button>";
      if (t.tips && lvl < hints.length && lvl === 0) h += '<span class="tier-note">' + hints.length + " Tipps, kosten nichts</span>";
    }
    var hasCode = items.some(function (it) { return it.type === "code"; });
    if (hasCode) h += '<button class="btn' + (hasAuto ? "" : " primary") + '" data-act="selfdone" data-t="' + t.id + '">🔍 Code prüfen</button>';
    else if (hasOpen && !hasAuto) h += '<button class="btn" data-act="selfdone" data-t="' + t.id + '">✓ Erledigt</button>';
    if (taskTouched(id, t)) h += '<button class="btn ghost small t-reset" data-act="taskreset" data-t="' + t.id + '" title="Eingaben, Prüfergebnis und Hilfen dieser Aufgabe löschen (die Punkte bleiben)">↺ Aufgabe neu beginnen</button>';
    h += '</div><div class="console-slot"></div><div class="hints">';
    for (var i = 0; i < Math.min(lvl, hints.length); i++) h += '<div class="hint' + (t.tips ? " tip" + (i + 1) : "") + '"><span class="ht">Tipp ' + (i + 1) + (t.tips ? ": " + TIPNAME[i] : "") + "</span>" + hintBack(t, i) + tipHtml(id, hints[i]) + "</div>";
    if (t.solution && lvl > hints.length) h += solutionHtml(id, t).replace('<span class="ht">Lösung</span>', '<span class="ht">Lösung</span>' + hintBack(t, hints.length));
    h += "</div>";
    if (teacher() && t.solution && lvl <= hints.length) h += '<details class="teacher-sol"><summary class="tt">Lösung für die Lehrkraft</summary>' + renderBlocks(id, t.solution) + (t.tips ? '<p class="tier-note"><b>Tipp-Leiter:</b></p><ol class="tier-note">' + t.tips.map(function (x) { return "<li>" + tipHtml(id, x) + "</li>"; }).join("") + "</ol>" + (t.tip3s ? '<p class="tier-note">Tipp 3 auf Standard: ' + tipHtml(id, t.tip3s) + "</p>" : "") : "") + "</details>";
    return h + "</div>";
  }
  /* Ein Tipp ist Text oder eine Liste von Bausteinen (z. B. Code-Gerüst mit ___ als Lücke) */
  function tipHtml(id, x) { return Array.isArray(x) ? renderBlocks(id, x) : (x && typeof x === "object" && x.t ? renderBlocks(id, [x]) : fmt(x)); }

  /* ---------- Neue Aufgabentypen: Ziehen und Ablegen (dd) und Markieren im Code (mark) ---------- */
  AUTO.dd = 1; AUTO.mark = 1;
  var JKW = /^(public|private|protected|class|static|void|int|double|boolean|String|char|long|new|return|if|else|while|do|for|switch|case|break|default|import|this|true|false|null|extends|abstract|try|catch|throw|SELECT|FROM|WHERE|ORDER|BY|GROUP|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|JOIN|ON|LEFT|INNER|AND|OR|NOT|COUNT|SUM|AVG|MIN|MAX|AS|PRIMARY|KEY|FOREIGN|REFERENCES|INTEGER|VARCHAR|DECIMAL|DATE|HAVING|LIKE|IS|ASC|DESC)$/;
  function ddCards(it) { var o = {}; (it.cards || []).forEach(function (c) { o[c.id] = c; }); return o; }
  function ddState(id, k) { var v = SB(id).a[k]; return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function ddPoolIds(it, k, st) {
    var used = {}; Object.keys(st).forEach(function (z) { (st[z] || []).forEach(function (c) { used[c] = 1; }); });
    return shuffle((it.cards || []).map(function (c) { return c.id; }), rng(hash(k + "|" + (it.cards || []).length))).filter(function (c) { return !used[c]; });
  }
  function ddCardHtml(it, k, c, placed) {
    var code = c.code !== false && it.code !== false;
    return '<span class="dd-card' + (code ? " dd-code" : "") + (c.big ? " big" : "") + '" draggable="true" tabindex="0" role="button" data-dd="' + esc(k) + '" data-c="' + esc(c.id) + '"><span class="dd-t">' +
      (code ? (it.sql ? hlSql(String(c.x)) : hlLine(c.x)) : fmt(c.x)) + "</span>" + (placed ? '<button class="dd-x" data-act="ddback" data-dd="' + esc(k) + '" data-c="' + esc(c.id) + '" title="zurück in die Auswahl" aria-label="zurück">×</button>' : "") + "</span>";
  }
  function hlLine(x) { try { return hl(String(x)); } catch (e) { return esc(x); } }
  function ddZoneHtml(it, k, z, st, cards, extraCls) {
    var list = (st[z.id] || []).filter(function (c) { return cards[c]; });
    return '<div class="dd-zone' + (z.one ? " one" : "") + (z.ord ? " ord" : "") + (extraCls ? " " + extraCls : "") + (list.length ? "" : " empty") + '" data-dd="' + esc(k) + '" data-z="' + esc(z.id) + '"' + (z.ph ? ' data-ph="' + esc(z.ph) + '"' : "") + ">" +
      list.map(function (c) { return ddCardHtml(it, k, cards[c], true); }).join("") + "</div>";
  }
  function ddFrame(it, k, node, st, cards, zones) {
    if (node.zone) return ddZoneHtml(it, k, zones[node.zone], st, cards, "slot");
    var h = '<div class="dd-frame' + (node.cls ? " " + node.cls : "") + '">';
    if (node.label) h += '<div class="dd-flabel">' + fmt(node.label) + "</div>";
    if (node.head) h += '<div class="dd-fhead">' + hlLine(node.head) + "</div>";
    h += '<div class="dd-fbody">' + (node.kids || []).map(function (n) { return n.code ? '<div class="dd-fixed">' + hlLine(n.code) + "</div>" : ddFrame(it, k, n, st, cards, zones); }).join("") + "</div>";
    if (node.foot) h += '<div class="dd-ffoot">' + hlLine(node.foot) + "</div>";
    return h + "</div>";
  }
  function ddHtml(id, t, it, k) {
    var st = ddState(id, k), cards = ddCards(it), zones = {}, lay = it.lay || "order";
    (it.zones || []).forEach(function (z) { zones[z.id] = z; });
    var pool = ddPoolIds(it, k, st);
    var h = '<div class="dd lay-' + lay + '" data-dd="' + esc(k) + '">';
    var poolHtml = '<div class="dd-poolwrap"><div class="dd-cap">' + (it.poolLabel || (lay === "gaps" || lay === "pairs" ? "Bausteine – ziehen Sie sie an die passende Stelle" : "Bausteine – ziehen Sie sie hinüber")) + '</div><div class="dd-zone dd-pool' + (pool.length ? "" : " empty") + '" data-dd="' + esc(k) + '" data-z="_pool">' + pool.map(function (c) { return ddCardHtml(it, k, cards[c], false); }).join("") + "</div></div>";
    var target = "";
    if (lay === "gaps") {
      var parts = String(it.code).split(/⟦(\w+)⟧/);
      target = '<div class="code dd-gapcode"><pre><code>' + parts.map(function (p, i) { return i % 2 ? ddZoneHtml(it, k, zones[p], st, cards, "gap") : hlLine(p); }).join("") + "</code></pre></div>";
    } else if (lay === "pairs") {
      target = '<div class="dd-pairs">' + it.zones.map(function (z) { return '<div class="dd-pair"><div class="dd-left">' + fmt(z.label) + '</div><div class="dd-arrow">→</div>' + ddZoneHtml(it, k, z, st, cards) + "</div>"; }).join("") + "</div>";
    } else if (lay === "groups") {
      target = '<div class="dd-groups" style="--n:' + it.zones.length + '">' + it.zones.map(function (z) { return '<div class="dd-group"><div class="dd-glabel">' + fmt(z.label) + "</div>" + ddZoneHtml(it, k, z, st, cards) + "</div>"; }).join("") + "</div>";
    } else if (lay === "nest") {
      target = '<div class="dd-nest">' + ddFrame(it, k, it.frame, st, cards, zones) + "</div>";
    } else {
      var z0 = it.zones[0];
      var HL = it.sql ? function (x) { return hlSql(String(x)); } : hlLine;
      target = '<div class="dd-orderwrap"><div class="dd-cap">' + fmt(z0.label || (it.sql ? "Ihre Abfrage" : "Ihr Programm")) + "</div>" + (z0.head ? '<div class="dd-fixed">' + HL(z0.head) + "</div>" : "") + ddZoneHtml(it, k, z0, st, cards, "code-zone") + (z0.foot ? '<div class="dd-fixed">' + HL(z0.foot) + "</div>" : "") +
        (it.sql && MS ? '<div class="sqlp-run"><button class="btn small" data-act="sqlprun" data-dd="' + esc(k) + '">▶ Abfrage ausführen</button><span class="tier-note"> zeigt, was die Datenbank mit Ihrer Reihenfolge macht</span><div class="sqlp-out"></div></div>' : "") + "</div>";
    }
    h += lay === "gaps" || lay === "pairs" ? target + poolHtml : '<div class="dd-cols">' + poolHtml + '<div class="dd-target">' + target + "</div></div>";
    h += '<div class="tier-note dd-help">Ziehen mit der Maus. Oder: Baustein anklicken, dann die Stelle anklicken. × legt einen Baustein zurück.</div>';
    return h + "</div>";
  }
  /* Markieren im Code: richtige Stellen stehen in der Quelle zwischen ⟪ und ⟫ */
  function markTokens(it) {
    if (it._tok) return it._tok;
    var src = String(it.code), clean = "", ranges = [], i = 0, inM = false, start = 0;
    while (i < src.length) {
      if (src.charAt(i) === "⟪") { inM = true; start = clean.length; i++; continue; }
      if (src.charAt(i) === "⟫") { inM = false; ranges.push([start, clean.length]); i++; continue; }
      clean += src.charAt(i); i++;
    }
    var re = /("(?:[^"\\\n]|\\.)*"|'[^'\n]*'|[A-Za-zÄÖÜäöüß_][\wÄÖÜäöüß]*|\d+(?:\.\d+)?|\s+|.)/g, m, toks = [], pos = 0;
    while ((m = re.exec(clean))) {
      var x = m[0], a = m.index, b = a + x.length, click = /^["'\wÄÖÜäöüß]/.test(x) && !/^\s+$/.test(x);
      toks.push({ x: x, click: click, ok: click && ranges.some(function (r) { return a >= r[0] && b <= r[1]; }) });
      pos = b;
    }
    it._tok = toks; return toks;
  }
  function markHtml(id, t, it, k) {
    var sel = SB(id).a[k] || [], toks = markTokens(it);
    return '<div class="code markcode"><pre><code>' + toks.map(function (tk, i) {
      if (!tk.click) return esc(tk.x);
      var cls = "mk" + (JKW.test(tk.x) ? " kw" : /^["']/.test(tk.x) ? " str" : /^\d/.test(tk.x) ? " num" : "") + (sel.indexOf(i) >= 0 ? " sel" : "");
      return '<span class="' + cls + '" data-act="mark" data-k="' + esc(k) + '" data-i="' + i + '" role="button" tabindex="0">' + esc(tk.x) + "</span>";
    }).join("") + '</code></pre></div><div class="tier-note">' + esc(it.hilfe || "Klicken Sie die gesuchten Stellen an. Ein zweiter Klick nimmt die Markierung zurück.") + "</div>";
  }
  ACT.mark = function (el) {
    var id = currentSheet(), k = el.dataset.k, i = +el.dataset.i, b = SB(id), sel = (b.a[k] || []).slice();
    var at = sel.indexOf(i); if (at >= 0) sel.splice(at, 1); else sel.push(i);
    b.a[k] = sel; el.classList.toggle("sel"); el.classList.remove("ok", "bad", "miss"); save();
  };

  function renderItemV11(id, t, it) {
    if (it.type === "er" || it.type === "nf") {
      var k2 = aKey(t, it), q2h = it.q ? '<div class="q">' + (it.lbl ? '<span class="lbl">' + esc(it.lbl) + ")</span>" : "") + fmt(it.q) + "</div>" : (it.lbl ? '<div class="q"><span class="lbl">' + esc(it.lbl) + ")</span></div>" : "");
      return '<div class="item" data-item="' + it.id + '">' + q2h + (it.type === "er" ? erHtml(id, t, it, k2) : nfHtml(id, t, it, k2)) + "</div>";
    }
    if (it.type === "dd" || it.type === "mark") {
      var k = aKey(t, it), q = it.q ? '<div class="q">' + (it.lbl ? '<span class="lbl">' + esc(it.lbl) + ")</span>" : "") + fmt(it.q) + "</div>" : (it.lbl ? '<div class="q"><span class="lbl">' + esc(it.lbl) + ")</span></div>" : "");
      return '<div class="item" data-item="' + it.id + '">' + q + (it.type === "dd" ? ddHtml(id, t, it, k) : markHtml(id, t, it, k)) + "</div>";
    }
    return renderItemAlt(id, t, it);
  }

  /* Prüfen mit fehlerspezifischer Rückmeldung */
  function fbFrom(list, v) { // list: [[Muster, Meldung], …]
    var s = String(v == null ? "" : v); if (!list) return null;
    for (var i = 0; i < list.length; i++) { try { if (new RegExp(list[i][0], "i").test(s)) return list[i][1]; } catch (e) { /* ungültiges Muster */ } }
    return null;
  }
  function checkItem(id, t, it, k, el) {
    var a = SB(id).a[k], r, fb = [];
    if (it.type === "dd") return ddCheck(id, t, it, k, el);
    if (it.type === "er") return erCheck(id, t, it, k, el);
    if (it.type === "nf") return nfCheck(id, t, it, k, el);
    if (it.type === "mark") return markCheck(id, t, it, k, el);
    r = checkItemAlt(id, t, it, k, el);
    if (r.ok) return r;
    if (it.type === "mc" && it.why) {
      var ch = Array.isArray(a) ? a : (a === "" || a == null ? [] : [a]);
      ch.forEach(function (i) { if (it.a.indexOf(i) < 0 && it.why[i]) fb.push(it.why[i]); });
    } else if ((it.type === "field" || it.type === "predict") && it.fb) {
      var m = fbFrom(it.fb, a); if (m) fb.push(m);
    } else if (it.type === "sql" && it.fb) { /* typische Fehler in SQL-Aufgaben: [[Muster, Hinweis], …] auf den eingegebenen Text */
      var taF = el.querySelector("textarea"), m3 = fbFrom(it.fb, taF ? taF.value : a); if (m3) fb.push(m3);
    } else if (it.type === "gaps" && it.fb) {
      (a || []).forEach(function (v, i) { var ok = it.gaps[i] && it.gaps[i].some(function (x) { return same(v, x); }); if (!ok && it.fb[i]) { var m2 = fbFrom(it.fb[i], v); if (m2) fb.push(m2); } });
    } else if (it.type === "bugs") {
      var sel = a || [];
      Object.keys(it.errors).forEach(function (g) { var ns = g.split("|").map(Number); if (ns.some(function (n) { return sel.indexOf(n) >= 0; }) && it.zeigen !== false) fb.push("Zeile " + ns[0] + ": " + it.errors[g]); });
      if (it.ok) sel.forEach(function (n) { if (it.ok[n]) fb.push("Zeile " + n + " ist richtig: " + it.ok[n]); });
    }
    r.fb = fb; return r;
  }
  function ddCheck(id, t, it, k, el) {
    var st = ddState(id, k), cards = ddCards(it), right = 0, total = 0, fb = [], allOk = true;
    function tx(c) { return cards[c] ? cards[c].x : ""; }
    (it.zones || []).forEach(function (z) {
      var got = (st[z.id] || []).filter(function (c) { return cards[c]; }), want = z.want || [], gotT = got.map(tx), zl = z.label ? String(z.label).replace(/[*`]/g, "") : "";
      total += want.length;
      var okCard = got.map(function () { return false; });
      if (z.ord) {
        var alts = [want].concat(z.alt || []), seqOk = alts.some(function (w) { return JSON.stringify(w) === JSON.stringify(gotT); });
        if (seqOk) { okCard = got.map(function () { return true; }); right += want.length; }
        else {
          gotT.forEach(function (x, i) { if (want[i] === x) { okCard[i] = true; right++; } });
          var setOk = want.length === gotT.length && want.slice().sort().join("\n") === gotT.slice().sort().join("\n");
          if (setOk) fb.push("Die Bausteine " + (zl ? "in „" + zl + "“ " : "") + "stimmen, aber die Reihenfolge noch nicht." + (z.ordWhy ? " " + z.ordWhy : ""));
          allOk = false;
        }
      } else {
        var rem = want.slice();
        gotT.forEach(function (x, i) { var p = rem.indexOf(x); if (p >= 0) { rem.splice(p, 1); okCard[i] = true; right++; } });
        if (rem.length || okCard.indexOf(false) >= 0) allOk = false;
        if (rem.length && !gotT.length) fb.push((zl ? "„" + zl + "“" : "Eine Stelle") + " ist noch leer.");
      }
      got.forEach(function (c, i) {
        if (okCard[i]) return;
        var cd = cards[c], m = (cd.fb && cd.fb[z.id]) || cd.why;
        if (!z.ord || want.indexOf(cd.x) < 0) fb.push(m || "„" + String(cd.x).replace(/\s+/g, " ") + "“ passt nicht " + (zl ? "in „" + zl + "“." : "an diese Stelle."));
      });
      if (el) { var zEl = el.querySelector('.dd-zone[data-z="' + z.id + '"]'); if (zEl) zEl.querySelectorAll(".dd-card").forEach(function (ce, i) { ce.classList.remove("ok", "bad"); ce.classList.add(okCard[i] ? "ok" : "bad"); }); }
    });
    // Ablenker, die noch in der Auswahl liegen, sind richtig; fehlende Bausteine nennen
    var ok = allOk && right === total;
    var seen = {}; fb = fb.filter(function (x) { if (seen[x]) return false; seen[x] = 1; return true; });
    return { ok: ok, msg: ok ? "alle Bausteine an der richtigen Stelle" : right + " von " + total + " Bausteinen richtig", fb: fb.slice(0, 4) };
  }
  function markCheck(id, t, it, k, el) {
    var sel = SB(id).a[k] || [], toks = markTokens(it), want = [], fb = [], wrong = 0, hit = 0;
    toks.forEach(function (tk, i) { if (tk.ok) want.push(i); });
    sel.forEach(function (i) { if (toks[i] && toks[i].ok) hit++; else { wrong++; var m = it.fb && toks[i] && it.fb[toks[i].x]; fb.push(m || "„" + (toks[i] ? toks[i].x : "?") + "“ gehört nicht dazu."); } });
    if (el) el.querySelectorAll(".mk").forEach(function (s) { var i = +s.dataset.i; s.classList.remove("ok", "bad", "miss"); if (sel.indexOf(i) >= 0) s.classList.add(toks[i].ok ? "ok" : "bad"); });
    var ok = hit === want.length && wrong === 0;
    if (!ok && hit < want.length) fb.push("Es fehlen noch " + (want.length - hit) + " Stelle" + (want.length - hit > 1 ? "n" : "") + ".");
    return { ok: ok, msg: hit + " von " + want.length + " Stellen gefunden" + (wrong ? ", " + wrong + " zu viel markiert" : ""), fb: fb.slice(0, 4) };
  }
  function checkTask(id, t, taskEl) {
    var items = visibleItems(t), lines = [], okAll = true, any = false, b = SB(id);
    items.forEach(function (it) {
      if (!AUTO[it.type]) return;
      any = true;
      var k = aKey(t, it), el = taskEl.querySelector('[data-item="' + it.id + '"]'), lbl = it.lbl ? it.lbl + ") " : "";
      var r = checkItem(id, t, it, k, el);
      if (!r.ok) okAll = false;
      lines.push((r.ok ? '<span class="ok">✓</span> ' : '<span class="bad">✗</span> ') + esc(lbl + r.msg));
      (r.fb || []).forEach(function (m) { lines.push('<span class="fbk">  → ' + fmt(m) + "</span>"); });
    });
    if (!any) return;
    if (okAll) { b.c[t.id] = 1; taskEl.classList.add("done"); if (!t.plain) ptSolved(id, t); }
    else if (!t.plain) ptFailed(id, t);
    var head = okAll ? '<span class="ok">BUILD SUCCESSFUL</span> – alles richtig. Stark!' : '<span class="warn">BUILD FAILED</span> – noch nicht ganz. Schauen Sie sich die markierten Stellen an' + (tipList(t).length ? " oder holen Sie sich einen Tipp." : ".");
    taskEl.querySelector(".console-slot").innerHTML = '<div class="console"><span class="dim">$ pruefe Aufgabe ' + esc(t.nr || t.id) + "</span>\n" + lines.join("\n") + "\n" + head + "</div>";
    save(); refreshToc(id);
    if (okAll && !t.plain) { var hd = taskEl.querySelector(".task-head"); if (hd) { var tmpT = document.createElement("div"); tmpT.innerHTML = renderTask(id, t, taskEl.classList.contains("optional")); var nh = tmpT.querySelector(".task-head"); if (nh) hd.replaceWith(nh); } }
  }

  /* Ziehen und Ablegen: mit der Maus oder per Klick (erst Baustein, dann Stelle) */
  var ddSel = null;
  function ddMove(id, k, cid, zid, before) {
    var t = findTask(id, k.split(".")[0]); if (!t) return;
    var it = (t.items || []).filter(function (x) { return aKey(t, x) === k; })[0]; if (!it) return;
    var st = JSON.parse(JSON.stringify(ddState(id, k))), from = null;
    Object.keys(st).forEach(function (z) { var p = (st[z] || []).indexOf(cid); if (p >= 0) { from = z; st[z].splice(p, 1); } });
    if (zid !== "_pool") {
      var z = (it.zones || []).filter(function (x) { return x.id === zid; })[0]; if (!z) return;
      var list = st[zid] = st[zid] || [];
      if (z.one && list.length) { var old = list.splice(0, 1)[0]; if (from && from !== "_pool") { st[from] = st[from] || []; st[from].push(old); } }
      var at = before != null ? list.indexOf(before) : -1;
      if (at >= 0) list.splice(at, 0, cid); else list.push(cid);
    }
    Object.keys(st).forEach(function (z) { if (!st[z] || !st[z].length) delete st[z]; });
    SB(id).a[k] = st; save();
    var te = document.getElementById(taskDomId(id, t.id)), cs = te && te.querySelector(".console-slot"), keep = cs ? cs.innerHTML : "";
    rerenderTask(id, t);
    ddSel = null;
  }
  ACT.ddback = function (el, e) { if (e) e.stopPropagation(); ddMove(currentSheet(), el.dataset.dd, el.dataset.c, "_pool"); };
  function ddInsertBefore(zone, y, x) {
    var cards = Array.prototype.slice.call(zone.querySelectorAll(":scope > .dd-card")), horiz = zone.classList.contains("dd-pool") || zone.closest(".lay-groups");
    for (var i = 0; i < cards.length; i++) {
      var r = cards[i].getBoundingClientRect();
      if (horiz ? (y < r.top || (y <= r.bottom && x < r.left + r.width / 2)) : y < r.top + r.height / 2) return cards[i].dataset.c;
    }
    return null;
  }
  app.addEventListener("dragstart", function (e) {
    var c = e.target.closest && e.target.closest(".dd-card"); if (!c) return;
    e.dataTransfer.setData("text/plain", c.dataset.dd + "\u0001" + c.dataset.c); e.dataTransfer.effectAllowed = "move";
    c.classList.add("dragging"); ddSel = { k: c.dataset.dd, c: c.dataset.c };
  });
  app.addEventListener("dragend", function (e) { var c = e.target.closest && e.target.closest(".dd-card"); if (c) c.classList.remove("dragging"); document.querySelectorAll(".dd-zone.over").forEach(function (z) { z.classList.remove("over"); }); });
  app.addEventListener("dragover", function (e) {
    var z = e.target.closest && e.target.closest(".dd-zone"); if (!z || !ddSel || z.dataset.dd !== ddSel.k) return;
    e.preventDefault(); e.dataTransfer.dropEffect = "move";
    document.querySelectorAll(".dd-zone.over").forEach(function (x) { if (x !== z) x.classList.remove("over"); }); z.classList.add("over");
  });
  app.addEventListener("drop", function (e) {
    var z = e.target.closest && e.target.closest(".dd-zone"); if (!z) return;
    e.preventDefault();
    var raw = e.dataTransfer.getData("text/plain") || "", p = raw.split("\u0001"), k = p[0], c = p[1];
    if (!k || k !== z.dataset.dd) return;
    var zoneOne = z.classList.contains("one");
    ddMove(currentSheet(), k, c, z.dataset.z, zoneOne ? null : ddInsertBefore(z, e.clientY, e.clientX));
  });
  app.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".dd-x")) return;
    var card = e.target.closest && e.target.closest(".dd-card"), zone = e.target.closest && e.target.closest(".dd-zone");
    if (!card && !zone) return;
    var id = currentSheet();
    if (card && (!ddSel || ddSel.k !== card.dataset.dd || ddSel.c === card.dataset.c)) {
      var was = ddSel && ddSel.c === card.dataset.c && ddSel.k === card.dataset.dd;
      document.querySelectorAll(".dd-card.picked").forEach(function (x) { x.classList.remove("picked"); });
      ddSel = was ? null : { k: card.dataset.dd, c: card.dataset.c };
      if (!was) card.classList.add("picked");
      return;
    }
    if (ddSel && zone && zone.dataset.dd === ddSel.k) {
      var before = card && card.parentNode === zone && !zone.classList.contains("one") ? card.dataset.c : null;
      ddMove(id, ddSel.k, ddSel.c, zone.dataset.z, before);
    }
  });
  app.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && (e.target.classList.contains("dd-card") || e.target.classList.contains("mk"))) { e.preventDefault(); e.target.click(); }
  });

  /* Code prüfen: wie bisher, dazu fehlerspezifische Hinweise (it.fb) und Punkte.
     Seit 20.12.2026 zweistufig: Fehlt eine Stelle, steht zuerst nur ein Hinweis ohne Code da (c.tip, aus tools/codetipps.js).
     Die fertige Zeile (c.bad) erscheint erst, wenn dieselbe Stelle nach einer Änderung am Code beim nächsten Prüfen immer noch fehlt.
     Gemerkt in SB(id).cf (Stufe je Prüfung: 1 = Hinweis, 2 = auch die Zeile) und SB(id).cs (Fingerabdruck des Codes beim letzten Prüfen).
     Im Lehrkraft-Modus stehen Hinweis und Zeile sofort da. Prüfungen ohne tip zeigen ihren Text wie bisher. */
  function codeSpur(s) { s = s.replace(/\s+/g, ""); var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function codeCheck(id, t, taskEl) {
    var items = visibleItems(t).filter(function (it) { return it.type === "code" && it.checks; });
    if (!items.length) return false;
    var b = SB(id), lines = [], all = true, nurTipp = false;
    b.cf = b.cf || {}; b.cs = b.cs || {};
    items.forEach(function (it) {
      var ak = aKey(t, it), src = (b.a[ak] || "").replace(/\/\/[^\n]*/g, ""), spur = codeSpur(src), geaendert = b.cs[ak] !== spur;
      b.cs[ak] = spur;
      it.checks.forEach(function (c, ci) {
        var ok = new RegExp(c.re, "m").test(src); if (c.not) ok = !ok; if (!ok) all = false;
        if (ok || !c.tip) { lines.push((ok ? '<span class="ok">✓</span> ' : '<span class="bad">✗</span> ') + esc(ok ? c.ok : c.bad)); return; }
        var k = ak + "#" + ci, st = b.cf[k] || 0;
        st = !st ? 1 : st === 1 && geaendert ? 2 : st;
        b.cf[k] = st;
        lines.push('<span class="bad">✗</span> ' + esc(pick(c.tip)));
        if (st > 1 || teacher()) lines.push('<span class="fbk">  → ' + esc("Genauer: " + c.bad) + "</span>");
        else nurTipp = true;
      });
      var open = (src.match(/{/g) || []).length, close = (src.match(/}/g) || []).length;
      if (open !== close) { all = false; lines.push('<span class="bad">✗</span> ' + esc("Klammern: " + open + " öffnende und " + close + " schließende geschweifte Klammern.")); }
      (it.fb || []).forEach(function (f) { try { if (new RegExp(f[0], "m").test(src)) { lines.push('<span class="fbk">  → ' + fmt(f[1]) + "</span>"); all = false; } } catch (e) { /* Muster ungültig */ } });
    });
    // Java-Labor und Java-Blöcke: wirklich übersetzen, Ausgabe vergleichen, Rückmeldung der Blöcke (vor der Punktvergabe)
    var ex = codeCheckExtra(id, t, items);
    if (ex.block) all = false;
    taskEl.querySelector(".console-slot").innerHTML = '<div class="console"><span class="dim">' + (ex.javac ? "Prüfung: übersetzen und testen" : "Prüfung (ohne Ausführung)") + "</span>\n" + lines.concat(ex.lines).join("\n") + "\n" +
      (all ? (ex.hint ? '<span class="ok">Die Tests laufen.</span> Schauen Sie sich den gestrichelt umrandeten Block trotzdem noch einmal an.' : '<span class="ok">Sieht gut aus.</span>') : '<span class="warn">Noch nicht vollständig.</span>' +
      (nurTipp ? '\n<span class="dim">' + ES("Ändern Sie Ihren Code. Prüfen Sie dann noch einmal. Fehlt die Stelle immer noch, zeigt die Prüfung genauer, wie es geht.", "Ändern Sie Ihren Code und prüfen Sie erneut. Fehlt eine Stelle dann immer noch, zeigt die Prüfung genauer, wie sie aussehen kann.") + "</span>" : "")) + "</div>";
    if (all) ptSolved(id, t); else ptFailed(id, t);
    return true;
  }
  /* Freie Antworten: „✓ Erledigt“ bringt wenige Punkte, wenn wirklich etwas dasteht */
  ACT.ptfrei = function () {};
  function ptFrei(id, t) {
    if (ptKind(t) !== "frei") return;
    var b = SB(id), pre = t.id + ".", len = 0;
    Object.keys(b.a).forEach(function (k) { if (k.indexOf(pre) === 0 && typeof b.a[k] === "string") len += b.a[k].trim().length; });
    if (len >= 15) ptSolved(id, t); else toast("Schreiben Sie zuerst Ihre Antwort auf.");
  }

  /* ---------- Anknüpfen anfangs eingeklappt (Einklappen statt Löschen) ---------- */
  function sectionEinstieg(id, sh) {
    var ein = (sh.einstieg || []).slice(0, D45() ? 1 : 3), cdt = cdtBox(id);
    if (!ein.length && !cdt && !(sh.ichkann || []).length) return '<section class="block" id="' + id + '-E" hidden></section>';
    var h = '<section class="block" id="' + id + '-E">' + sectionHead(id, "E", "Anknüpfen", "Was wissen Sie schon?", mins(id, sh, "E"));
    var teile = [cdt ? "Code des Tages" : "", ein.length ? "Vorwissen" : "", (sh.ichkann || []).length ? "Selbsteinschätzung" : ""].filter(Boolean);
    h += '<details class="sec ank" data-mem="ANK"' + (memOpen(id, "ANK") ? " open" : "") + '><summary><span class="ank-sum">▸ Anknüpfen öffnen</span> <span class="tier-note">' + esc(teile.join(" · ")) + "</span></summary>";
    h += cdt;
    if (ein.length) {
      h += '<h3 class="sub"' + (cdt ? "" : ' style="margin-top:0"') + ">Vorwissen für heute " + pid(id + "-E-W") + '</h3><p style="margin-top:0">' + ES("Was brauchen Sie für das Problem? Beantworten Sie die Fragen zuerst allein. Vergleichen Sie dann mit Ihrer Sitznachbarin oder Ihrem Sitznachbarn.", "Welches Vorwissen brauchen Sie für das Problem? Beantworten Sie die Fragen zuerst allein und vergleichen Sie dann mit Ihrer Sitznachbarin oder Ihrem Sitznachbarn.") + "</p>";
      if (sh.einstiegIntro) h += renderBlocks(id, sh.einstiegIntro);
      h += renderTask(id, { id: "E", plain: true, items: ein, hints: [], solution: sh.einstiegLsg || null });
    }
    if (sh.ichkann && sh.ichkann.length) {
      h += '<h3 class="sub">Wo stehen Sie? ' + pid(id + "-E-SE") + '</h3><p style="margin-top:0">' + ES("Schätzen Sie sich ehrlich ein. Danach bekommen Sie eine Empfehlung für die Aufgaben. Am Ende der Stunde schauen Sie noch einmal hin.", "Schätzen Sie sich ehrlich ein. Daraus ergibt sich Ihre Empfehlung für die Aufgaben. Am Ende der Stunde vergleichen Sie.") + "</p>";
      h += selfAssess(id, sh, "pre");
    }
    return h + "</details></section>";
  }

  /* ---------- Inhaltsleiste mit „Ihr Stand“ (ein- und ausblendbar) ---------- */
  var tocHtmlAlt = tocHtmlV8;
  function tocHtml(id) { return ptPanel(id) + tocHtmlAlt(id); }

  /* ---------- Exit-Ticket mit Punkten und Prüfcode ---------- */
  function sectionReflexionExit(id) {
    var b = SB(id), scorm = window.SCORM && SCORM.active(), rid = (reiheOf(id) || { r: {} }).r.id;
    var h = ptSummary(id);
    h += '<div class="exit-word"><p class="tier-note" style="margin-top:0">Das Exit-Ticket ist für <b>Ihre eigenen Unterlagen</b>: Speichern Sie es als Word-Datei oder kopieren Sie den Text. So können Sie später nachlesen, was Sie gelernt haben. Abgeben müssen Sie es nur, wenn Ihre Lehrkraft das möchte.</p>';
    h += '<div class="item"><div class="q">Ihr Name (für die Datei):</div><input id="exitName" class="ans" value="' + esc(S.nm || (scorm && SCORM.studentName()) || "") + '" placeholder="Vorname Nachname" autocomplete="name"></div>';
    h += '<div class="actions"><button class="btn primary" data-act="exitdoc">📄 Als Word-Datei speichern</button><button class="btn" data-act="exittext">📋 Als Text kopieren</button>' + (scorm ? '<button class="btn" data-act="exit">📨 in Moodle abgeben</button>' : "") +
      (b.x ? '<span class="tier-note">✓ gesichert</span>' : "") + "</div>";
    if (rid && !soloMode()) h += '<p class="tier-note" style="margin:10px 0 0">🔁 Später wiederholen: <a href="#wiederholen?r=' + esc(rid) + '">Merkkästen, Kernsätze und Code des Tages dieser Reihe</a></p>';
    return h + "</div>";
  }

  /* ---------- Lehrerversion: Prüfcode nachrechnen ---------- */
  ACT.pcheck = function () {
    var g = function (x) { var e = document.getElementById(x); return e ? e.value : ""; };
    var out = document.getElementById("pc-out"); if (!out) return;
    var sid = g("pc-id").trim(), pct = parseInt(g("pc-pct"), 10), n = +g("pc-n");
    out.innerHTML = sid && pct >= 0 ? "Erwarteter Prüfcode: <code class=\"pt-code\">" + pruefcode(sid, g("pc-name"), pct, n) + "</code>" : "Bitte Lerneinheit, Name und Prozent eintragen.";
  };
  function pcheckHtml() {
    return '<section class="block"><div class="block-head"><h2>Prüfcode einer Belohnung nachrechnen</h2></div>' +
      '<p class="tier-note">Name genau so, wie Moodle ihn zeigt (z. B. „Muster, Lea“). Groß- und Kleinschreibung, Leerzeichen und Komma spielen keine Rolle.</p>' +
      '<div class="pc-grid"><label>Lerneinheit <input id="pc-id" class="ans" placeholder="12.1-E07"></label><label>Name <input id="pc-name" class="ans" placeholder="Muster, Lea"></label>' +
      '<label>Prozent <input id="pc-pct" class="ans" type="number" min="0" max="100" placeholder="92"></label><label>Niveau <select id="pc-n" class="ans"><option value="1">Basis</option><option value="2" selected>Standard</option><option value="3">Experte</option></select></label></div>' +
      '<div class="actions"><button class="btn primary" data-act="pcheck">Prüfcode berechnen</button><span id="pc-out"></span></div>' +
      '<p class="tier-note">Belohnungsschwelle zurzeit: ' + BEL.schwelle + " % der Punkte im gewählten Niveau (einstellbar in <code>src/data/course.js</code> unter <code>belohnung</code>).</p></section>";
  }

  /* Word-Downloads nur anzeigen, wo die Dateien wirklich liegen (das Claude-Artefakt kann keine .docx ausliefern) */
  (function () {
    var L = window.DOWNLOADS || {}, k = Object.keys(L)[0];
    if (!k || location.protocol === "file:" || !window.fetch) return;
    fetch("downloads/" + L[k].datei, { method: "HEAD" }).then(function (r) { var ct = (r.headers && r.headers.get("content-type")) || ""; if (!r.ok || /text\/html/i.test(ct)) { window.DOWNLOADS = {}; route(); } }).catch(function () { window.DOWNLOADS = {}; route(); });
  })();

  /* ==========================================================
     Stufe 2 (16.12.2026): Java im Browser – Ausführen, Schritt für Schritt, Objekt-Werkbank
     ========================================================== */
  var JL_OK = !!(window.JAVA && window.JLAB);
  function jlIsJavaSheet(id) { return !!id && id.indexOf("12.1") === 0; }
  function jlClassNames(code) { var out = [], re = /\b(?:class|interface)\s+([A-Z]\w*)/g, m; while ((m = re.exec(code))) out.push(m[1]); return out; }
  function jlBalanced(code) { var c = code.replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, ""); return (c.match(/\{/g) || []).length === (c.match(/\}/g) || []).length; }
  function jlIsFull(code) { return /^\s*(?:(?:\/\/[^\n]*|\/\*[\s\S]*?\*\/|import\s+[\w.*]+\s*;)\s*)*(?:public\s+)?(?:abstract\s+|final\s+)?(?:class|interface)\s+[A-Z]\w*/.test(code) && /\}\s*$/.test(code.trim()) && jlBalanced(code) && !jlHasGap(code); }
  // Lückenzeichen (⟦ ___ …) zählen nur im Code selbst, nicht in Kommentaren oder Texten wie "Bitte warten…"
  function jlHasGap(code) { return /⟦|___|…/.test(String(code).replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "")); }
  function jlIsMethods(code) { return /^\s*(?:(?:\/\/[^\n]*|\/\*[\s\S]*?\*\/|@\w+)\s*)*(?:(?:public|private|protected|static|final|abstract)\s+)*[\w<>\[\],]+\s+\w+\s*\([^)]*\)\s*(?:throws\s+[\w,\s]+)?\{/.test(code) && !/^\s*(?:if|for|while|switch|return|new)\b/.test(code) && jlBalanced(code) && !jlHasGap(code); }
  // ---- Projektstand für das Java-Labor ----
  // Wie in BlueJ wächst ein Projekt Aufgabe für Aufgabe. Der Stand vor Aufgabe ti entsteht aus:
  // Stand zu Beginn der Lerneinheit (data/jlbasis.js) → Material → je Aufgabe die eigene Antwort
  // (oder, falls keine übersetzbare Antwort da ist, unsichtbar die Musterlösung). Jeder Schritt wird übersetzt.
  function jlCodesOf(o, out) {
    if (!o || typeof o !== "object") return out;
    if (Array.isArray(o)) { o.forEach(function (x) { jlCodesOf(x, out); }); return out; }
    if (o.t === "code" && typeof o.code === "string") out.push(o.code);
    Object.keys(o).forEach(function (k) { if (k !== "code" && !/^(tips|tip3s|hints|solution|lsg|loesung|einstiegLsg)$/.test(k)) jlCodesOf(o[k], out); });
    return out;
  }
  function jlApply(st, code, src, hidden, noMerge) {
    // Version 12: neue Fassung einer Klasse erweitert die bisherige (fehlende Attribute und Methoden bleiben), wenn das übersetzt
    if (!noMerge && JLAB.mergeClass && jlApply(st, code, src, hidden, "probe")) return true;
    if (noMerge === "probe") noMerge = false; else noMerge = true;
    if (!code || !(jlIsFull(code) || jlIsMethods(code.trim()))) return false;
    var sp = JLAB.splitClasses(code), next = {}, changed = [], n;
    for (n in st) next[n] = st[n];
    var imp = sp.imports.length ? sp.imports.join("\n") + "\n" : "";
    var restBlank = !sp.rest.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "").trim();
    if (sp.classes.length && (restBlank || jlIsMethods(sp.rest.trim()))) sp.classes.forEach(function (c) { var nc = imp + c.code.trim() + "\n"; next[c.name] = { code: !noMerge && st[c.name] && !st[c.name].hidden ? JLAB.mergeClass(st[c.name].code, nc) : nc, src: src, hidden: hidden }; changed.push(c.name); });
    var rest = sp.classes.length ? sp.rest.trim() : code.trim();
    if (rest && jlIsMethods(rest) && JLAB.methodNames(rest).length) {
      var codes = {}; for (n in next) codes[n] = next[n].code;
      var host = JLAB.hostFor(rest, codes);
      if (host) { next[host] = { code: JLAB.mergeInto(next[host].code, rest), src: next[host].src === "antwort" || src === "antwort" ? "antwort" : src, hidden: next[host].hidden || hidden }; changed.push(host); }
    }
    if (!changed.length) return false;
    var r = JLAB.compileFiles(Object.keys(next).map(function (x) { return { name: x + ".java", code: next[x].code }; }));
    if (!r.ok && (r.errors || []).some(function (e) { return changed.indexOf(String(e.file).replace(/\.java$/, "")) >= 0; })) return false;
    for (n in next) st[n] = next[n];
    return true;
  }
  function jlSolutionCodes(sol) { var out = []; (function walk(o) { if (!o || typeof o !== "object") return; if (Array.isArray(o)) { o.forEach(walk); return; } if (o.t === "code" && typeof o.code === "string") out.push(o.code); Object.keys(o).forEach(function (k) { if (k !== "code") walk(o[k]); }); })(sol); return out; }
  var jlStateCache = {};
  function jlState(id, ti, exceptKey) {
    var sh = D[id] || {}, b = SB(id);
    var sig = id + "|" + ti + "|" + exceptKey + "|" + Object.keys(b.a).map(function (k) { return typeof b.a[k] === "string" && /[{;]/.test(b.a[k]) ? k + ":" + b.a[k].length + ":" + b.a[k].slice(-40) : ""; }).join(",");
    if (jlStateCache[sig]) return jlStateCache[sig];
    var st = {};
    ((window.JLBASIS || {})[id] || []).forEach(function (c) { st[c.name] = { code: c.code, src: "vorher", hidden: false }; });
    jlCodesOf([sh.info, sh.material, sh.einstieg], []).forEach(function (c) { jlApply(st, c, "material", false); });
    (sh.aufgaben || []).forEach(function (t, j) {
      if (j > ti) return;
      jlCodesOf([t.blocks, t.material], []).forEach(function (c) { jlApply(st, c, "material", false); });
      var own = false;
      (t.items || []).forEach(function (it) {
        if (it.type !== "code") return;
        var k = aKey(t, it), a = b.a[k];
        if (k !== exceptKey && typeof a === "string" && a.trim() && jlApply(st, a, "antwort", false)) own = true;
        else if (j < ti && typeof it.solution === "string" && jlApply(st, it.solution, "loesung", true)) own = true;
      });
      if (j < ti && !own) jlSolutionCodes(t.solution).forEach(function (c) { jlApply(st, c, "loesung", true); });
    });
    jlStateCache = {}; jlStateCache[sig] = st;
    return st;
  }
  // Dateien für das Java-Labor: eigener Code + benötigte Klassen aus dem Projektstand
  // ctx: weiterer Text (Aufgabenstellung), dessen Klassennamen ebenfalls ins Labor kommen
  // own: Klassen, die in dieser Aufgabe selbst zu schreiben sind (nie unsichtbar aus der Lösung nachladen)
  // anders(name, code): true, wenn die Klasse nicht als vorgegebener Reiter erscheinen soll
  function jlFiles(id, code, ti, exceptKey, run, ctx, own, anders) {
    var st = jlState(id, ti, exceptKey), files = [], have = {}, main = run && run.main, kind, codes = {}, n;
    run = run || {}; own = own || [];
    for (n in st) codes[n] = st[n].code;
    var sp = JLAB.splitClasses(code || ""), restBlank = !sp.rest.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "").trim();
    if (sp.classes.length && restBlank) { kind = "class"; sp.classes.forEach(function (c) { have[c.name] = 1; }); files.push({ name: sp.classes[0].name + ".java", code: code }); }
    else if (jlIsMethods(code)) {
      kind = "into";
      var host = run.into && st[run.into] ? run.into : JLAB.hostFor(code, codes);
      if (host) { have[host] = 1; files.push({ name: "Ihr Code", code: code, wrap: { kind: "into", file: host + ".java" } }); files.push({ name: host + ".java", code: st[host].code, ro: true, hidden: st[host].hidden, note: st[host].src }); }
      else { kind = "class"; files.push({ name: "Test.java", code: "public class Test\n{\n" + code + "\n}\n", wrapNote: true }); have.Test = 1; }
    } else {
      kind = sp.classes.length ? "mixed" : "main";
      var cls = st.Test ? "Programm" : "Test";
      files.push({ name: "Ihr Code", code: code, wrap: { kind: "main", cls: cls } }); have[cls] = 1; main = main || cls;
    }
    // benötigte Klassen ergänzen (auch indirekt)
    for (var round = 0; round < 6; round++) {
      var added = false, all = files.map(function (f) { return f.code; }).join("\n") + (round === 0 && ctx ? "\n" + ctx : "");
      Object.keys(st).forEach(function (x) {
        if (have[x] || !new RegExp("\\b" + x + "\\b").test(all)) return;
        if (st[x].hidden && own.indexOf(x) >= 0) return;
        if (anders && anders(x, st[x].code)) return;
        have[x] = 1; added = true;
        files.push({ name: x + ".java", code: st[x].code, ro: true, hidden: st[x].hidden, note: st[x].src });
      });
      if (!added) break;
    }
    return { files: files, kind: kind, main: main };
  }
  function jlTaskIndex(id, t) { return ((D[id] || {}).aufgaben || []).indexOf(t); }

  // ---- Werkzeugleiste unter Code-Aufgaben und „Ausprobieren“ an Code-Beispielen ----
  function jlEnhance() {
    var id = currentSheet(); if (!JL_OK || !jlIsJavaSheet(id)) return;
    document.querySelectorAll("textarea.code-in[data-k]:not(.sql-in):not([data-jl])").forEach(function (ta) {
      ta.setAttribute("data-jl", "1");
      var bar = document.createElement("div"); bar.className = "jl-tools no-print";
      bar.innerHTML = '<button class="btn small" data-act="jlopen" data-k="' + esc(ta.dataset.k) + '" data-m="run">▶ Ausführen</button><button class="btn small" data-act="jlopen" data-k="' + esc(ta.dataset.k) + '" data-m="debug">👣 Schritt für Schritt</button><button class="btn small" data-act="jlopen" data-k="' + esc(ta.dataset.k) + '" data-m="bench">🧪 Objekt-Werkbank</button><span class="tier-note">Java läuft hier im Browser – wie in BlueJ.</span>';
      ta.parentNode.insertBefore(bar, ta.nextSibling);
    });
    document.querySelectorAll(".sheet .code:not([data-jl]), main .code:not([data-jl])").forEach(function (box) {
      box.setAttribute("data-jl", "1");
      if (box.classList.contains("sql") || box.closest(".dd-zone, .gapcode, .dd-pool, .bugs, .item")) return;
      var pre = box.querySelector("pre"); if (!pre || !box.querySelector(".copy")) return;
      // textContent statt innerText: in eingeklappten Abschnitten liefert innerText leere Texte
      var cl = pre.cloneNode(true); Array.prototype.forEach.call(cl.querySelectorAll(".ln"), function (n) { n.remove(); });
      var code = cl.textContent;
      if (!/[;{}]/.test(code) || /⟦|___|…|\?\?\?/.test(code) || code.length > 6000) return;
      var sec = box.closest("[id]"), tid = null; if (sec) { var mt = /-(A\d+)/.exec(sec.id); if (mt) tid = mt[1]; }
      var ti = tid ? jlTaskIndex(id, findTask(id, tid)) : -1;
      var fs = jlFiles(id, code, ti < 0 ? 99 : ti, null, null), res;
      res = JLAB.compileFiles(fs.files);
      if (!res || !res.ok) return;
      var btn = document.createElement("button"); btn.className = "copy jrun no-print"; btn.textContent = "▶ Ausprobieren"; btn.title = "Diesen Code im Java-Labor ausführen und verändern";
      btn.addEventListener("click", function () { jlModal(id, fs, box.querySelector(".ttl") ? box.querySelector(".ttl").textContent : "Code ausprobieren"); });
      box.insertBefore(btn, box.querySelector(".copy"));
    });
  }
  function jlModal(id, fs, title) {
    var m = modal('<div class="jl-modal"><div class="jl-mh"><h3>☕ Java-Labor: ' + esc(title) + '</h3><button class="btn small" data-act="closemodal">✕ Schließen</button></div><p class="tier-note">Ändern Sie den Code und probieren Sie aus. Ihre Lösungen in den Aufgaben bleiben davon unberührt.</p><div class="jl-host"></div></div>');
    m.classList.add("jl-back");
    var files = fs.files.map(function (f) { return Object.assign({}, f); });
    var lab = JLAB.mount(m.querySelector(".jl-host"), { files: files, main: fs.main, active: 0 });
    return lab;
  }
  ACT.jlopen = function (el) {
    var id = currentSheet(), k = el.dataset.k, tid = k.split(".")[0], t = findTask(id, tid); if (!t) return;
    var it = (t.items || []).filter(function (x) { return aKey(t, x) === k; })[0];
    var item = el.closest(".item"), ta = item && item.querySelector('textarea.code-in[data-k="' + k + '"]');
    if (!ta) return;
    var host = item.querySelector(".jl-host");
    if (host && host.__jlab) { // schon offen: nur Modus wechseln
      var L = host.__jlab; if (el.dataset.m === "run") L.a_run(); else if (el.dataset.m === "debug") L.a_debug(); else L.openBench(true);
      return;
    }
    var code = ta.value || it.starter || "";
    var ctx = JSON.stringify([t.title, t.x, t.text, t.blocks, t.material, (t.items || []).map(function (x) { return [x.q, x.out]; })]);
    var own = jlClassNames(typeof it.solution === "string" ? it.solution : "");
    var fs = jlFiles(id, code, jlTaskIndex(id, t), k, it.run, ctx, own);
    host = document.createElement("div"); host.className = "jl-host";
    var close = document.createElement("div"); close.className = "jl-tools no-print"; close.innerHTML = '<button class="btn small" data-act="jlclose" data-k="' + esc(k) + '">✕ Java-Labor schließen</button><span class="tier-note">Der Code im Labor ist Ihre Antwort. Änderungen werden gespeichert.</span>';
    ta.style.display = "none"; var bar = ta.nextSibling; if (bar && bar.classList && bar.classList.contains("jl-tools")) bar.style.display = "none";
    ta.parentNode.insertBefore(host, bar ? bar.nextSibling : ta.nextSibling); host.parentNode.insertBefore(close, host);
    var lab = JLAB.mount(host, {
      files: fs.files, main: fs.main, active: 0,
      onChange: function (name, c, f) { if (f === lab.files[0] || name === fs.files[0].name) { ta.value = c; ta.dispatchEvent(new Event("input", { bubbles: true })); } }
    });
    if (el.dataset.m === "run") lab.a_run(); else if (el.dataset.m === "debug") lab.a_debug(); else lab.openBench(true);
  };
  ACT.jlclose = function (el) {
    var item = el.closest(".item"); if (!item) return;
    var host = item.querySelector(".jl-host"); if (host && host.__jlab) { host.__jlab.sync(); host.__jlab.a_stop(true); }
    if (host) host.remove(); el.parentNode.remove();
    var ta = item.querySelector("textarea.code-in"); if (ta) { ta.style.display = ""; var bar = ta.nextSibling; if (bar && bar.style) bar.style.display = ""; }
  };
  if (JL_OK && typeof MutationObserver !== "undefined") {
    var jlT = null;
    new MutationObserver(function () { clearTimeout(jlT); jlT = setTimeout(jlEnhance, 60); }).observe(app, { childList: true, subtree: true });
  }

  // ---- Java-Blöcke an Code-Aufgaben (Umschalter Blöcke ↔ Code) ----
  // Die Bausteine kommen aus der Musterlösung. Anfangs in einer Reihe stehen die Blöcke vorn,
  // später der Code; die Blöcke bleiben als Hilfe. Gespeichert wird nur der Code.
  var JB_OK = !!(window.JBLK && JL_OK), jbModels = {}, jbView = {};
  function jbSolution(t, it) {
    if (typeof it.solution === "string") return it.solution;
    var codeItems = (t.items || []).filter(function (x) { return x.type === "code"; });
    return codeItems.length === 1 ? jlSolutionCodes(t.solution).join("\n\n") : "";
  }
  function jbModel(id, t, it) {
    var k = id + "|" + aKey(t, it);
    if (!(k in jbModels)) { try { jbModels[k] = JBLK.derive(jbSolution(t, it), { seed: k }); } catch (e) { jbModels[k] = null; } }
    return jbModels[k];
  }
  // Blöcke zuerst: in den ersten beiden Lerneinheiten einer Reihe (auf Niveau Basis in den ersten drei)
  function jbBlocksFirst(id) {
    if (!/-E\d/.test(id) || !window.COURSE) return false;
    var pos = -1;
    COURSE.halbjahre.forEach(function (h) { h.reihen.forEach(function (r) { var es = r.blaetter.filter(function (x) { return /-E\d/.test(x); }); if (es.indexOf(id) >= 0) pos = es.indexOf(id); }); });
    return pos >= 0 && pos < (S.p.n === 1 ? 3 : 2);
  }
  function jbEnhance() {
    var id = currentSheet(); if (!JB_OK || !jlIsJavaSheet(id)) return;
    document.querySelectorAll("textarea.code-in[data-k]:not(.sql-in):not([data-jb])").forEach(function (ta) {
      ta.setAttribute("data-jb", "1");
      var k = ta.dataset.k, t = findTask(id, k.split(".")[0]); if (!t) return;
      var it = (t.items || []).filter(function (x) { return aKey(t, x) === k; })[0]; if (!it || it.type !== "code") return;
      var model = jbModel(id, t, it); if (!model) return;
      var bar = document.createElement("div"); bar.className = "jb-toggle no-print"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Ansicht");
      bar.innerHTML = '<button class="jb-tg" data-act="jbview" data-k="' + esc(k) + '" data-v="b">🧩 Blöcke</button><button class="jb-tg" data-act="jbview" data-k="' + esc(k) + '" data-v="c">⌨️ Code</button><span class="tier-note">Beide zeigen dasselbe Programm. Bauen Sie es aus Blöcken oder schreiben Sie den Code.</span>';
      var host = document.createElement("div"); host.className = "jb-host";
      ta.parentNode.insertBefore(bar, ta); ta.parentNode.insertBefore(host, ta);
      ta.addEventListener("input", function () { if (host.__jblk && !host.__jbBusy) host.__jblk.setCode(ta.value); });
      jbShow(id, k, jbView[id + "|" + k] || (jbBlocksFirst(id) ? "b" : "c"));
    });
  }
  function jbShow(id, k, v) {
    var ta = document.querySelector('textarea.code-in[data-k="' + k + '"]'); if (!ta) return;
    var item = ta.closest(".item") || ta.parentNode, bar = item.querySelector(".jb-toggle"), host = item.querySelector(".jb-host"); if (!bar || !host) return;
    var t = findTask(id, k.split(".")[0]), it = (t.items || []).filter(function (x) { return aKey(t, x) === k; })[0], model = jbModel(id, t, it);
    jbView[id + "|" + k] = v;
    bar.querySelectorAll(".jb-tg").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === v ? "true" : "false"); });
    var labOpen = item.querySelector(".jl-host");
    if (v === "b") {
      ta.classList.add("jb-hidden"); host.hidden = false;
      if (!host.__jblk) JBLK.mount(host, model, { code: ta.value, onChange: function (code) { host.__jbBusy = true; ta.value = code; ta.dispatchEvent(new Event("input", { bubbles: true })); host.__jbBusy = false; var lab = item.querySelector(".jl-host"); if (lab && lab.__jlab) { lab.__jlab.files[0].code = code; if (lab.__jlab.cur === 0) lab.__jlab.render(); } } });
      else host.__jblk.setCode(ta.value);
    } else {
      host.hidden = true; if (!labOpen) ta.classList.remove("jb-hidden");
    }
  }
  ACT.jbview = function (el) { jbShow(currentSheet(), el.dataset.k, el.dataset.v); };
  // Rückmeldung der Blöcke beim Prüfen: offene Lücken, Ablenker, fehlende Blöcke
  function jbFeedback(id, t, it) {
    var ta = document.querySelector('textarea.code-in[data-k="' + aKey(t, it) + '"]'), host = ta && (ta.closest(".item") || ta.parentNode).querySelector(".jb-host");
    if (!host || !host.__jblk || host.hidden) return [];
    // In der Code-Ansicht ist nicht host, sondern der Rahmen .jl-bks ausgeblendet: Dann zählt nur der geschriebene Code
    var bks = host.closest(".jl-bks"); if (bks && bks.style.display === "none") return [];
    return host.__jblk.feedback();
  }
  if (JB_OK && typeof MutationObserver !== "undefined") {
    var jbT = null;
    new MutationObserver(function () { clearTimeout(jbT); jbT = setTimeout(jbEnhance, 70); }).observe(app, { childList: true, subtree: true });
  }

  // ---- Code prüfen: zusätzlich wirklich übersetzen (und mit run.expect ausführen) ----
  // Ausgaben vergleichen; eine Zeile „…“ im Beispiel steht für beliebig viele Zeilen
  function jlOutMatch(expect, out) {
    if (expect === out) return true;
    var lines = expect.split("\n"); if (!lines.some(function (l) { return /^\s*(…|\.\.\.)\s*$/.test(l); })) return false;
    var re = lines.map(function (l) { return /^\s*(…|\.\.\.)\s*$/.test(l) ? "[\\s\\S]*?" : l.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("\n").replace(/\n\[\\s\\S\]\*\?\n/g, "\n(?:[\\s\\S]*\n)?");
    return new RegExp("^" + re + "$").test(out);
  }
  function jlCheckItem(id, t, it) {
    var k = aKey(t, it), code = SB(id).a[k] || "";
    if (!code.trim() || !JL_OK || !jlIsJavaSheet(id)) return null;
    var fs = jlFiles(id, code, jlTaskIndex(id, t), k, it.run), tmp = document.createElement("div");
    var L = JLAB.mount(tmp, { files: fs.files, main: fs.main, bench: false }), r = L.compile();
    if (!r.ok) {
      var e = r.errors[0], p = L.mapLine(e.file, e.line);
      // Nur vollständige Klassen werden verlässlich übersetzt. Code-Stücke (einzelne Methoden, Anweisungen)
      // hängen vom übrigen Projekt ab – dort lieber schweigen als falsch melden.
      if (fs.kind !== "class" || fs.files[0].wrapNote || p.file !== fs.files[0].name) return null;
      // fehlt nur eine Klasse, die es im Projekt nicht gibt, sagt der Übersetzer nichts Verlässliches
      if (/symbol:\s+class/.test(e.msg) && !/import/.test(e.de)) return null;
      return { ok: false, block: fs.kind === "class", errFile: p.file, errLine: p.line, errInfo: e.de || e.msg.split("\n")[0], line: '<span class="bad">✗</span> ' + esc("Übersetzen klappt noch nicht – " + (p.file === "Ihr Code" ? "" : p.file + ", ") + "Zeile " + p.line + ": " + (e.de || e.msg.split("\n")[0])) + (e.de && !(S.p.s === 1 && !teacher()) ? '\n<span class="dim">  Meldung von Java: ' + esc(e.msg.split("\n")[0]) + "</span>" : "") }; // Version 13: Deutsch zuerst
    }
    var res = { ok: true, line: '<span class="ok">✓</span> Lässt sich übersetzen (javac im Browser)' };
    // Erwartete Ausgabe: verbindlich aus run.expect, sonst als Hinweis aus „So soll die Ausgabe aussehen“ (nur ohne Eingaben)
    var run = it.run || {}, strict = run.expect !== undefined, expect = strict ? run.expect : null;
    if (!strict && typeof it.out === "string" && it.out.trim() && !/\b(Scanner|JOptionPane)\b/.test(fs.files.map(function (f) { return f.code; }).join("\n"))) expect = it.out;
    var main = expect !== null && r.prog.mains.length ? L.pickMain(r.prog) : null;
    if (main) {
      var out = "", m = JAVA.machine(r.prog, { out: function (s, kd) { if (kd !== "in") out += s; }, headless: true, answers: (run.answers || []).slice() });
      var th = JAVA.runMain(m, main, {}); th.runAll((run.input || []).slice(), 2e6);
      var norm = function (s) { return String(s).replace(/\r/g, "").replace(/[ \t]+$/gm, "").replace(/\s+$/, ""); };
      if (th.state === "error") res = { ok: false, block: true, line: '<span class="bad">✗</span> ' + esc("Beim Ausführen: " + (th.text || "").split("\n")[0].replace('Exception in thread "main" ', "")) + (th.hint ? '\n<span class="fbk">  → ' + esc(th.hint) + "</span>" : "") };
      else if (th.state !== "done") res.line += '\n<span class="warn">!</span> Das Programm wurde nicht fertig (Endlosschleife oder wartet auf eine Eingabe?).';
      else if (jlOutMatch(norm(expect), norm(out))) res.line += '\n<span class="ok">✓</span> Das Programm läuft und gibt das Richtige aus.';
      else {
        var diff = '\n<span class="dim">  erwartet:</span>\n' + esc(expect) + '\n<span class="dim">  erhalten:</span>\n' + esc(out || "(keine Ausgabe)");
        if (strict) res = { ok: false, block: true, line: res.line + '\n<span class="bad">✗</span> Die Ausgabe stimmt noch nicht.' + diff };
        else res.line += '\n<span class="warn">!</span> Die Ausgabe weicht vom Beispiel ab. Vergleichen Sie:' + diff;
      }
    }
    return res;
  }
  function codeCheckExtra(id, t, items) {
    var out = { lines: [], block: false, javac: false };
    if (!JL_OK || !jlIsJavaSheet(id)) return out;
    out.javac = true;
    items.forEach(function (it) {
      jbFeedback(id, t, it).forEach(function (m) { out.lines.push('<span class="bad">✗</span> ' + esc(m)); out.block = true; });
      var r = jlCheckItem(id, t, it); if (r) { out.lines.push(r.line); if (!r.ok && r.block) out.block = true; }
    });
    return out;
  }

  /* ---------- Version 11 (17.12.2026): Datenbank-Aufgaben und Karteikarten ----------
     er    : ER-Modell mit Kardinalitäten verbinden (Entitätstypen anklicken, Kardinalitäten wählen)
     nf    : Tabellen aufteilen (Attribute auf Tabellen verteilen, Primär- und Fremdschlüssel markieren)
     dd+sql: SQL-Puzzle (Klauseln ordnen, Ergebnis direkt ausführen)
     Block er/rel: ER-Diagramm (Chen) und Relationenmodell als Abbildung */
  AUTO.er = 1; AUTO.nf = 1;
  function itemOf(id, k) { var t = findTask(id, k.split(".")[0]); if (!t) return null; var it = (t.items || []).filter(function (x) { return aKey(t, x) === k; })[0]; return it ? { t: t, it: it } : null; }
  function q2(x) { return "„" + x + "“"; }
  function uniqMsgs(a) { var s = {}; return a.filter(function (x) { if (s[x]) return false; s[x] = 1; return true; }); }

  /* ---- ER-Diagramm als Abbildung (Chen-Notation: Rechteck, Raute, Ellipse, 1/n/m) ---- */
  function erGeom(b) {
    var W = 1000, H = b.h || 360, E = {};
    (b.ents || []).forEach(function (e) { var w = Math.max(130, e.name.length * 13 + 40); E[e.id] = { e: e, x: e.x * W / 100, y: e.y * H / 100, w: w, h: 46 }; });
    return { W: W, H: H, E: E };
  }
  function boxHit(bx, tx, ty) { // Schnittpunkt der Linie Mitte→(tx,ty) mit dem Rechteck
    var dx = tx - bx.x, dy = ty - bx.y; if (!dx && !dy) return [bx.x, bx.y];
    var sx = dx ? (bx.w / 2) / Math.abs(dx) : Infinity, sy = dy ? (bx.h / 2) / Math.abs(dy) : Infinity, s = Math.min(sx, sy);
    return [bx.x + dx * s, bx.y + dy * s];
  }
  function svgT(x, y, s, cls, anchor) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '"' + (cls ? ' class="' + cls + '"' : "") + ' text-anchor="' + (anchor || "middle") + '" dominant-baseline="central">' + esc(s) + "</text>"; }
  function erAttrs(cx, cy, list, below, avoid) {
    var out = "", n = list.length; if (!n) return out;
    var gap = n > 2 ? 128 : 150, y = below ? cy + 78 : cy - 78;
    list.forEach(function (a, i) {
      var pk = /\*$/.test(a), nm = a.replace(/\*$/, ""), rx = Math.max(42, nm.length * 5.6 + 18), x = cx + (i - (n - 1) / 2) * gap;
      out += '<line x1="' + x.toFixed(1) + '" y1="' + (below ? y - 19 : y + 19) + '" x2="' + cx.toFixed(1) + '" y2="' + (below ? cy + 23 : cy - 23) + '"/>';
      out += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y + '" rx="' + rx.toFixed(1) + '" ry="19"/>' + svgT(x, y, nm, pk ? "pk" : "");
      if (pk) out += '<line class="ul" x1="' + (x - nm.length * 4.3).toFixed(1) + '" y1="' + (y + 10) + '" x2="' + (x + nm.length * 4.3).toFixed(1) + '" y2="' + (y + 10) + '"/>';
    });
    return out;
  }
  function erSvg(b) {
    var g = erGeom(b), s = "", top = "";
    (b.rels || []).forEach(function (r) {
      var A = g.E[r.a], B = g.E[r.b]; if (!A || !B) return;
      var mx = r.mx != null ? r.mx * g.W / 100 : (A.x + B.x) / 2, my = r.my != null ? r.my * g.H / 100 : (A.y + B.y) / 2, dw = Math.max(64, (r.verb || "").length * 6.4 + 34), dh = 30;
      s += '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + mx + '" y2="' + my + '"/><line x1="' + mx + '" y1="' + my + '" x2="' + B.x + '" y2="' + B.y + '"/>';
      top += '<polygon class="dia" points="' + mx + "," + (my - dh) + " " + (mx + dw) + "," + my + " " + mx + "," + (my + dh) + " " + (mx - dw) + "," + my + '"/>' + svgT(mx, my, r.verb || "");
      [[A, r.ca], [B, r.cb]].forEach(function (pc) {
        if (!pc[1]) return;
        var p = boxHit(pc[0], mx, my), dx = mx - p[0], dy = my - p[1], L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
        var px = -uy, py = ux; if (py > 0 || (py === 0 && px < 0)) { px = -px; py = -py; } // Beschriftung immer oberhalb bzw. rechts der Linie
        var lx = p[0] + ux * 18 + px * 15, ly = p[1] + uy * 18 + py * 15;
        if (Math.abs(uy) > 0.8) { lx = p[0] + 18; ly = p[1] + uy * 18; }
        top += svgT(lx, ly, pc[1], "card");
      });
      (r.attrs || []).forEach(function (a, i) { var ay = my + 66 + i * 44, nm = a.replace(/\*$/, ""), rx = Math.max(42, nm.length * 5.6 + 18); s += '<line x1="' + mx + '" y1="' + (my + dh) + '" x2="' + mx + '" y2="' + (ay - 19) + '"/>'; top += '<ellipse cx="' + mx + '" cy="' + ay + '" rx="' + rx + '" ry="19"/>' + svgT(mx, ay, nm); });
    });
    Object.keys(g.E).forEach(function (k) {
      var B = g.E[k], e = B.e, at = e.attrs || [], up = e.unten ? [] : at.slice(0, Math.ceil(at.length / 2)), dn = e.unten ? at : at.slice(Math.ceil(at.length / 2));
      if (e.oben) { up = at; dn = []; }
      top += erAttrs(B.x, B.y, up, false) + erAttrs(B.x, B.y, dn, true);
      top += '<rect x="' + (B.x - B.w / 2) + '" y="' + (B.y - B.h / 2) + '" width="' + B.w + '" height="' + B.h + '"/>' + svgT(B.x, B.y, e.name, "ent");
    });
    return '<svg class="erfig" viewBox="0 0 ' + g.W + " " + g.H + '" role="img" aria-label="' + esc(b.alt || b.cap || "ER-Diagramm") + '">' + s + top + "</svg>";
  }
  function erFigure(id, b) {
    return '<figure class="fig erblock">' + erSvg(b) + (b.cap ? "<figcaption>" + fmt(b.cap) + "</figcaption>" : "") + "</figure>";
  }
  /* Relationenmodell: tabs [{n, a: [...], pk: [...], fk: [...]}] → kunde(<u>kundennr</u>, firma, ↑ort) */
  function relSchema(b) {
    return '<div class="relmod">' + (b.title ? '<div class="ttl">' + esc(b.title) + "</div>" : "") + (b.tabs || []).map(function (t) {
      return '<div class="relrow"><b>' + esc(t.n) + "</b>(" + t.a.map(function (a) {
        var pk = (t.pk || []).indexOf(a) >= 0, fk = (t.fk || []).indexOf(a) >= 0, x = (fk ? "↑" : "") + esc(a);
        return pk ? "<u>" + x + "</u>" : x;
      }).join(", ") + ")</div>";
    }).join("") + "</div>";
  }

  /* ---- Aufgabe: ER-Modell verbinden ---- */
  function erPair(a, b) { return a < b ? a + "|" + b : b + "|" + a; }
  function erState(id, k, it) {
    var v = SB(id).a[k];
    if (v && v.rels) return v;
    if (it.fest) return { rels: it.want.map(function (w) { return { a: w.a, b: w.b, ca: "", cb: "", v: w.verb || "" }; }) };
    return { rels: (it.vor || []).map(function (w) { return { a: w.a, b: w.b, ca: w.ca || "", cb: w.cb || "", v: w.verb || "", fix: 1 }; }) };
  }
  var erSel = null;
  function erCardSel(k, i, f, v, x, y) {
    return '<select class="er-sel er-card" data-erk="' + esc(k) + '" data-i="' + i + '" data-f="' + f + '" style="left:' + x.toFixed(2) + "%;top:" + y.toFixed(2) + '%" aria-label="Kardinalität">' +
      ["", "1", "n", "m"].map(function (o) { return '<option value="' + o + '"' + (o === (v || "") ? " selected" : "") + ">" + (o || "?") + "</option>"; }).join("") + "</select>";
  }
  function erHtml(id, t, it, k) {
    var st = erState(id, k, it), E = {}, h = it.h || 320, lines = "", over = "", vl = 0;
    (it.verbs || []).concat(st.rels.map(function (r) { return r.v || ""; })).forEach(function (v) { vl = Math.max(vl, String(v).length); });
    var dw = Math.round(Math.max(118, vl * 7.4 + (it.verbs && !it.fest ? 66 : 44)));
    it.ents.forEach(function (e) { E[e.id] = e; });
    st.rels.forEach(function (r, i) {
      var A = E[r.a], B = E[r.b]; if (!A || !B) return;
      var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, ct = it.ct || 0.3;
      lines += '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + B.x + '" y2="' + B.y + '" vector-effect="non-scaling-stroke"/>';
      var verb = it.fest || r.fix || !it.verbs ? '<span class="er-verb">' + esc(r.v || "") + "</span>" :
        '<select class="er-sel er-v" data-erk="' + esc(k) + '" data-i="' + i + '" data-f="v" aria-label="Verb der Beziehung"><option value="">Verb?</option>' + it.verbs.map(function (o) { return '<option' + (o === r.v ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>";
      over += '<div class="er-rel" data-i="' + i + '" data-a="' + esc(r.a) + '" data-b="' + esc(r.b) + '" style="left:' + mx + "%;top:" + my + "%;width:" + dw + 'px"><svg class="er-dia" viewBox="0 0 160 64" preserveAspectRatio="none"><polygon points="80,2 158,32 80,62 2,32"/></svg>' + verb +
        (it.fest || r.fix ? "" : '<button class="er-x" data-act="erdel" data-erk="' + esc(k) + '" data-i="' + i + '" title="Beziehung löschen" aria-label="Beziehung löschen">×</button>') + "</div>";
      over += erCardSel(k, i, "ca", r.ca, A.x + (B.x - A.x) * ct, A.y + (B.y - A.y) * ct) + erCardSel(k, i, "cb", r.cb, B.x + (A.x - B.x) * ct, B.y + (A.y - B.y) * ct);
    });
    var ents = it.ents.map(function (e) {
      var sel = erSel && erSel.k === k && erSel.e === e.id;
      return '<div class="er-ent' + (sel ? " picked" : "") + (it.fest ? " fest" : "") + '" data-eid="' + esc(e.id) + '" style="left:' + e.x + "%;top:" + e.y + '%"' + (it.fest ? "" : ' data-act="erent" data-erk="' + esc(k) + '" data-e="' + esc(e.id) + '" role="button" tabindex="0"') + "><b>" + esc(e.name) + "</b>" +
        (e.attrs && e.attrs.length ? '<span class="er-attrs">' + e.attrs.map(function (a) { var pk = /\*$/.test(a); a = a.replace(/\*$/, ""); return pk ? "<u>" + esc(a) + "</u>" : esc(a); }).join(", ") + "</span>" : "") + "</div>";
    }).join("");
    return '<div class="er-task" data-erk="' + esc(k) + '"><div class="er-canvas" style="height:' + h + 'px"><svg class="er-lines" viewBox="0 0 100 100" preserveAspectRatio="none">' + lines + "</svg>" + ents + over + "</div>" +
      '<div class="tier-note">' + esc(it.hilfe || (it.fest ? "Wählen Sie an jedem Ende der Beziehung die Kardinalität: 1, n oder m." : "Beziehung anlegen: erst einen Entitätstyp anklicken, dann den zweiten. Danach " + (it.verbs ? "das Verb und " : "") + "an beiden Enden die Kardinalität wählen. × löscht eine Beziehung.")) + "</div></div>";
  }
  /* Nach dem Zeichnen: Rauten zwischen die Kanten der Rechtecke, Kardinalitäten direkt neben die Rechtecke (in Pixeln) */
  function erLayout(task) {
    var cv = task.querySelector(".er-canvas"); if (!cv) return;
    var R = cv.getBoundingClientRect(); if (!R.width) return;
    var B = {};
    cv.querySelectorAll(".er-ent").forEach(function (e) { var r = e.getBoundingClientRect(); B[e.dataset.eid] = { x: r.left - R.left + r.width / 2, y: r.top - R.top + r.height / 2, w: r.width + 6, h: r.height + 6 }; });
    var svg = cv.querySelector(".er-lines"); if (svg) { svg.setAttribute("viewBox", "0 0 " + R.width + " " + R.height); svg.setAttribute("preserveAspectRatio", "none"); }
    var ls = svg ? svg.querySelectorAll("line") : [];
    cv.querySelectorAll(".er-rel").forEach(function (d, n) {
      var A = B[d.dataset.a], Bb = B[d.dataset.b], i = d.dataset.i; if (!A || !Bb) return;
      var pa = boxHit(A, Bb.x, Bb.y), pb = boxHit(Bb, A.x, A.y), mx = (pa[0] + pb[0]) / 2, my = (pa[1] + pb[1]) / 2;
      d.style.left = mx + "px"; d.style.top = my + "px";
      if (ls[n]) { ls[n].setAttribute("x1", A.x); ls[n].setAttribute("y1", A.y); ls[n].setAttribute("x2", Bb.x); ls[n].setAttribute("y2", Bb.y); }
      var dx = Bb.x - A.x, dy = Bb.y - A.y, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, px = -uy, py = ux;
      if (py > 0 || (py === 0 && px < 0)) { px = -px; py = -py; }
      [["ca", pa, 1], ["cb", pb, -1]].forEach(function (c) {
        var se = cv.querySelector('select.er-card[data-i="' + i + '"][data-f="' + c[0] + '"]'); if (!se) return;
        var vert = Math.abs(uy) > 0.75, x = c[1][0] + ux * c[2] * (vert ? 22 : 30) + px * (vert ? 34 : 20), y = c[1][1] + uy * c[2] * (vert ? 22 : 30) + py * (vert ? 34 : 20);
        se.style.left = x + "px"; se.style.top = y + "px";
      });
    });
  }
  if (window.MutationObserver) new MutationObserver(function (ms) {
    ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType !== 1) return; if (n.classList.contains("er-task")) erLayout(n); else n.querySelectorAll && n.querySelectorAll(".er-task").forEach(erLayout); }); });
  }).observe(app, { childList: true, subtree: true });
  window.addEventListener("resize", function () { document.querySelectorAll(".er-task").forEach(erLayout); });
  document.addEventListener("toggle", function (e) { if (e.target.querySelectorAll) e.target.querySelectorAll(".er-task").forEach(erLayout); }, true);
  ACT.erent = function (el) {
    var id = currentSheet(), k = el.dataset.erk, e = el.dataset.e, ti = itemOf(id, k); if (!ti) return;
    if (!erSel || erSel.k !== k) { erSel = { k: k, e: e }; document.querySelectorAll(".er-ent.picked").forEach(function (x) { x.classList.remove("picked"); }); el.classList.add("picked"); return; }
    if (erSel.e === e) { erSel = null; el.classList.remove("picked"); return; }
    var st = JSON.parse(JSON.stringify(erState(id, k, ti.it))), p = erPair(erSel.e, e);
    if (!st.rels.some(function (r) { return erPair(r.a, r.b) === p; })) st.rels.push({ a: erSel.e, b: e, ca: "", cb: "", v: "" });
    else toast("Diese Beziehung gibt es schon.");
    erSel = null; SB(id).a[k] = st; save(); rerenderTask(id, ti.t);
  };
  ACT.erdel = function (el, ev) {
    if (ev) ev.stopPropagation();
    var id = currentSheet(), k = el.dataset.erk, ti = itemOf(id, k); if (!ti) return;
    var st = JSON.parse(JSON.stringify(erState(id, k, ti.it))); st.rels.splice(+el.dataset.i, 1); SB(id).a[k] = st; save(); rerenderTask(id, ti.t);
  };
  function erNorm(c) { c = String(c || "").trim().toLowerCase(); return c === "1" ? "1" : c === "n" || c === "m" || c === "*" ? "n" : ""; }
  function erCheck(id, t, it, k, el) {
    var st = erState(id, k, it), E = {}, fb = [], right = 0, extra = 0, used = {}, mark = {};
    it.ents.forEach(function (e) { E[e.id] = e; });
    function nm(x) { return q2(E[x] ? E[x].name : x); }
    it.want.forEach(function (w) {
      var p = erPair(w.a, w.b), i = -1;
      st.rels.forEach(function (r, j) { if (i < 0 && erPair(r.a, r.b) === p) i = j; });
      if (i < 0) { fb.push(w.miss || "Es fehlt noch eine Beziehung. Welche Entitätstypen hängen noch direkt zusammen?"); return; }
      used[i] = 1;
      var r = st.rels[i], sw = r.a !== w.a, ca = erNorm(sw ? r.cb : r.ca), cb = erNorm(sw ? r.ca : r.cb), ok = true;
      if (!ca || !cb) { ok = false; fb.push("Bei der Beziehung " + nm(w.a) + " – " + nm(w.b) + " fehlt noch eine Kardinalität."); }
      else if (ca !== erNorm(w.ca) || cb !== erNorm(w.cb)) { ok = false; fb.push(w.why || "Die Kardinalitäten zwischen " + nm(w.a) + " und " + nm(w.b) + " stimmen noch nicht. Fragen Sie in beide Richtungen: Wie viele …?"); }
      if (it.verbs && !it.fest && !r.fix && w.verb && r.v !== w.verb && (w.auch || []).indexOf(r.v) < 0) { ok = false; fb.push(r.v ? q2(r.v) + " beschreibt die Beziehung zwischen " + nm(w.a) + " und " + nm(w.b) + " nicht gut." : "Wählen Sie für die Beziehung zwischen " + nm(w.a) + " und " + nm(w.b) + " ein Verb."); }
      if (ok) right++;
      mark[i] = ok;
    });
    st.rels.forEach(function (r, i) {
      if (used[i]) return; extra++; mark[i] = false;
      fb.push((it.nein && it.nein[erPair(r.a, r.b)]) || "Zwischen " + nm(r.a) + " und " + nm(r.b) + " gibt es keine direkte Beziehung.");
    });
    if (el) el.querySelectorAll(".er-rel").forEach(function (d) { var i = +d.dataset.i; d.classList.remove("ok", "bad"); if (mark[i] != null) d.classList.add(mark[i] ? "ok" : "bad"); });
    var ok = right === it.want.length && !extra;
    return { ok: ok, msg: right + " von " + it.want.length + " Beziehungen richtig" + (extra ? ", " + extra + " zu viel" : ""), fb: uniqMsgs(fb).slice(0, 4) };
  }

  /* ---- Aufgabe: Tabellen aufteilen (Normalisierung) ---- */
  function nfState(id, k, it) {
    var v = SB(id).a[k]; if (v && v.t) return v;
    var n = it.names ? it.names.length : (it.tabs || it.want.length), t = [];
    for (var i = 0; i < n; i++) t.push({ n: it.names ? it.names[i] : "", a: [], pk: [], fk: [] });
    return { t: t, act: 0 };
  }
  function nfHtml(id, t, it, k) {
    var st = nfState(id, k, it), cnt = {}, keys = it.keys !== false;
    st.t.forEach(function (tb) { tb.a.forEach(function (a) { cnt[a] = (cnt[a] || 0) + 1; }); });
    var h = '<div class="nf" data-nfk="' + esc(k) + '"><div class="nf-pool"><div class="dd-cap">Attribute</div>' + it.attrs.map(function (a) {
      return '<button class="nf-attr' + (cnt[a] ? " used" : "") + '" data-act="nfadd" data-nfk="' + esc(k) + '" data-a="' + esc(a) + '">' + esc(a) + (cnt[a] ? '<span class="nf-n">' + (cnt[a] > 1 ? "×" + cnt[a] : "✓") + "</span>" : "") + "</button>";
    }).join("") + "</div>";
    h += '<div class="nf-tabs">' + st.t.map(function (tb, i) {
      var cur = st.act === i;
      return '<div class="nf-tab' + (cur ? " act" : "") + '" data-act="nfpick" data-nfk="' + esc(k) + '" data-i="' + i + '" data-ti="' + i + '"><div class="nf-head">' +
        (it.names ? "<b>" + esc(tb.n) + "</b>" : '<input class="nf-name" data-nfk="' + esc(k) + '" data-i="' + i + '" value="' + esc(tb.n) + '" placeholder="Tabellenname" aria-label="Tabellenname">') +
        (!it.names && st.t.length > 1 ? '<button class="nf-del" data-act="nfdeltab" data-nfk="' + esc(k) + '" data-i="' + i + '" title="Tabelle löschen" aria-label="Tabelle löschen">×</button>' : "") + "</div>" +
        (tb.a.length ? tb.a.map(function (a) {
          var pk = tb.pk.indexOf(a) >= 0, fk = tb.fk.indexOf(a) >= 0, d = ' data-nfk="' + esc(k) + '" data-i="' + i + '" data-a="' + esc(a) + '"';
          return '<div class="nf-row"><span class="nf-an' + (pk ? " pk" : "") + '">' + (fk ? "↑" : "") + esc(a) + "</span>" +
            (keys ? '<button class="nf-k' + (pk ? " on" : "") + '" data-act="nfpk"' + d + ' title="Primärschlüssel an/aus" aria-label="Primärschlüssel">🔑</button><button class="nf-k fk' + (fk ? " on" : "") + '" data-act="nffk"' + d + ' title="Fremdschlüssel an/aus" aria-label="Fremdschlüssel">↑</button>' : "") +
            '<button class="nf-x" data-act="nfdel"' + d + ' title="aus der Tabelle nehmen" aria-label="entfernen">×</button></div>';
        }).join("") : '<div class="nf-empty">' + (cur ? "Klicken Sie links Attribute an." : "Hier klicken, dann Attribute wählen.") + "</div>") + "</div>";
    }).join("") + (!it.names && st.t.length < (it.max || it.want.length + 1) ? '<button class="btn small nf-plus" data-act="nftab" data-nfk="' + esc(k) + '">+ Tabelle</button>' : "") + "</div>";
    return h + '<div class="tier-note">' + esc(it.hilfe || "Tabelle anklicken, dann links die Attribute. Ein Attribut darf in mehreren Tabellen stehen (als Fremdschlüssel)." + (keys ? " 🔑 markiert den Primärschlüssel, ↑ einen Fremdschlüssel." : "")) + "</div></div>";
  }
  function nfDo(el, fn) {
    var id = currentSheet(), k = el.dataset.nfk, ti = itemOf(id, k); if (!ti) return;
    var st = JSON.parse(JSON.stringify(nfState(id, k, ti.it)));
    if (fn(st, ti.it) === false) return;
    SB(id).a[k] = st; save(); rerenderTask(id, ti.t);
  }
  function tog(list, a) { var p = list.indexOf(a); if (p >= 0) list.splice(p, 1); else list.push(a); }
  ACT.nfpick = function (el, ev) {
    if (ev && ev.target && ev.target.classList && ev.target.classList.contains("nf-name")) { // Name tippen: nur aktiv setzen, nicht neu zeichnen
      var id = currentSheet(), k = el.dataset.nfk, ti = itemOf(id, k); if (!ti) return;
      var st = JSON.parse(JSON.stringify(nfState(id, k, ti.it))); st.act = +el.dataset.i; SB(id).a[k] = st; save();
      el.parentNode.querySelectorAll(".nf-tab").forEach(function (x) { x.classList.toggle("act", x === el); }); return;
    }
    nfDo(el, function (st) { if (st.act === +el.dataset.i) return false; st.act = +el.dataset.i; });
  };
  ACT.nfadd = function (el) { nfDo(el, function (st) { var tb = st.t[st.act || 0]; if (!tb) return false; if (tb.a.indexOf(el.dataset.a) >= 0) { toast(q2(el.dataset.a) + " steht schon in dieser Tabelle."); return false; } tb.a.push(el.dataset.a); }); };
  ACT.nfdel = function (el, ev) { if (ev) ev.stopPropagation(); nfDo(el, function (st) { var tb = st.t[+el.dataset.i], a = el.dataset.a; [tb.a, tb.pk, tb.fk].forEach(function (l) { var p = l.indexOf(a); if (p >= 0) l.splice(p, 1); }); st.act = +el.dataset.i; }); };
  ACT.nfpk = function (el, ev) { if (ev) ev.stopPropagation(); nfDo(el, function (st) { tog(st.t[+el.dataset.i].pk, el.dataset.a); st.act = +el.dataset.i; }); };
  ACT.nffk = function (el, ev) { if (ev) ev.stopPropagation(); nfDo(el, function (st) { tog(st.t[+el.dataset.i].fk, el.dataset.a); st.act = +el.dataset.i; }); };
  ACT.nftab = function (el) { nfDo(el, function (st) { st.t.push({ n: "", a: [], pk: [], fk: [] }); st.act = st.t.length - 1; }); };
  ACT.nfdeltab = function (el, ev) { if (ev) ev.stopPropagation(); nfDo(el, function (st) { st.t.splice(+el.dataset.i, 1); st.act = 0; }); };
  function sameSet(a, b) { a = (a || []).slice().sort(); b = (b || []).slice().sort(); return a.join("\n") === b.join("\n"); }
  function nfCheck(id, t, it, k, el) {
    var st = nfState(id, k, it), all = st.t.map(function (tb, i) { return { tb: tb, i: i }; }), tabs = all.filter(function (x) { return x.tb.a.length; }), want = it.want, fb = [], right = 0, wj = {}, ti = {}, keys = it.keys !== false, why = it.why || {};
    var used = {}; tabs.forEach(function (x) { x.tb.a.forEach(function (a) { used[a] = 1; }); });
    var miss = it.attrs.filter(function (a) { return !used[a]; });
    if (miss.length) fb.push("Noch in keiner Tabelle: " + miss.map(q2).join(", ") + ".");
    if (it.names) want.forEach(function (w, j) { tabs.forEach(function (x) { if (x.tb.n === w.name) { wj[j] = x; ti[x.i] = j; } }); });
    else {
      var pairs = [];
      var nn = function (v) { return String(v || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]/g, ""); };
      tabs.forEach(function (x) { want.forEach(function (w, j) {
        var ov = x.tb.a.filter(function (a) { return w.attrs.indexOf(a) >= 0; }).length, a1 = nn(x.tb.n), b1 = nn(w.name);
        var nb = a1 && b1 && (a1 === b1 || (a1.length > 3 && b1.indexOf(a1) === 0) || (b1.length > 3 && a1.indexOf(b1) === 0)) ? 1000 : 0;
        if (ov || nb) pairs.push([nb + ov * 10 - (x.tb.a.length + w.attrs.length - 2 * ov), x, j]); }); });
      pairs.sort(function (p, q) { return q[0] - p[0]; });
      pairs.forEach(function (p) { if (ti[p[1].i] == null && wj[p[2]] == null) { ti[p[1].i] = p[2]; wj[p[2]] = p[1]; } });
    }
    if (tabs.length !== want.length) fb.push(tabs.length < want.length ? "Der Entwurf braucht " + want.length + " Tabellen. Welche Angaben hängen noch von etwas anderem ab?" : "Das sind zu viele Tabellen. Der Entwurf braucht nur " + want.length + ".");
    var okT = {};
    want.forEach(function (w, j) {
      var x = wj[j]; if (!x) return;
      var tb = x.tb, ok = true, nm = q2(it.names ? w.name : (tb.n || w.name));
      var extra = tb.a.filter(function (a) { return w.attrs.indexOf(a) < 0; }), lack = w.attrs.filter(function (a) { return tb.a.indexOf(a) < 0; });
      extra.forEach(function (a) { ok = false; fb.push(why[a + "@" + w.name] || why[a] || q2(a) + " gehört nicht in die Tabelle " + nm + "."); });
      lack.forEach(function (a) { ok = false; fb.push((w.fk || []).indexOf(a) >= 0 ? "In der Tabelle " + nm + " fehlt ein Fremdschlüssel: Woran erkennt man, zu welchem Datensatz der anderen Tabelle eine Zeile gehört?" : "In der Tabelle " + nm + " fehlt noch ein Attribut."); });
      if (keys && !extra.length && !lack.length) {
        if (!sameSet(tb.pk, w.pk)) { ok = false; fb.push(w.pkWhy || "Der Primärschlüssel von " + nm + " stimmt noch nicht. Welche Spalte – oder welche Kombination – ist in jeder Zeile eindeutig?"); }
        if (!sameSet(tb.fk, w.fk || [])) { ok = false; fb.push(w.fkWhy || "Die Fremdschlüssel in " + nm + " stimmen noch nicht. Welche Spalte verweist auf eine andere Tabelle?"); }
      }
      if (ok) right++;
      okT[x.i] = ok;
    });
    if (el) el.querySelectorAll(".nf-tab").forEach(function (d) { var i = +d.dataset.ti; d.classList.remove("ok", "bad"); if (st.t[i] && st.t[i].a.length) d.classList.add(okT[i] ? "ok" : "bad"); });
    var ok = right === want.length && tabs.length === want.length && !miss.length;
    return { ok: ok, msg: right + " von " + want.length + " Tabellen richtig", fb: uniqMsgs(fb).slice(0, 5) };
  }
  app.addEventListener("change", function (e) {
    var s = e.target; if (!s.classList || !s.classList.contains("er-sel")) return;
    var id = currentSheet(), k = s.dataset.erk, ti = itemOf(id, k); if (!ti) return;
    var st = JSON.parse(JSON.stringify(erState(id, k, ti.it))), r = st.rels[+s.dataset.i]; if (!r) return;
    r[s.dataset.f] = s.value; SB(id).a[k] = st; save();
    var d = s.closest(".er-task"); if (d) d.querySelectorAll(".er-rel").forEach(function (x) { x.classList.remove("ok", "bad"); });
  });
  app.addEventListener("input", function (e) {
    var s = e.target; if (!s.classList || !s.classList.contains("nf-name")) return;
    var id = currentSheet(), k = s.dataset.nfk, ti = itemOf(id, k); if (!ti) return;
    var st = JSON.parse(JSON.stringify(nfState(id, k, ti.it))); st.t[+s.dataset.i].n = s.value; SB(id).a[k] = st; save();
  });

  /* ---- SQL-Puzzle: dd mit sql: true – Klauseln ordnen und das Ergebnis direkt ausführen ---- */
  function startScript(id) {
    var dbs = window.SQL_DBS || {}, rid = null;
    (C.halbjahre || []).forEach(function (ku) { (ku.reihen || []).forEach(function (r) { if ((r.blaetter || []).indexOf(id) >= 0) rid = r.id; }); });
    return (rid && dbs[rid]) || window.SQL_START || "";
  }
  ACT.sqlprun = function (el) {
    var id = currentSheet(), k = el.dataset.dd, ti = itemOf(id, k); if (!ti) return;
    var it = ti.it, st = ddState(id, k), cards = ddCards(it), z0 = it.zones[0];
    var sql = [z0.head].concat((st[z0.id] || []).map(function (c) { return cards[c] ? cards[c].x : ""; }), [z0.foot]).filter(function (x) { return x; }).join("\n");
    var out = el.parentNode.querySelector(".sqlp-out");
    if (!(st[z0.id] || []).length) { out.innerHTML = '<div class="sqlok">Ziehen Sie zuerst Bausteine in die Abfrage.</div>'; return; }
    out.innerHTML = '<div class="code sql"><pre><code>' + hlSql(sql) + "</code></pre></div>" + runSqlHtml(freshDb((it.base === "" ? "" : startScript(id)) + "\n" + (it.pre || "")), sql);
  };

  /* ---- Karteikarten mit Wiederholung (Leitner-System, 5 Fächer) ----
     Stapel: alle Fachbegriffe des Halbjahrs bis zu dieser Lerneinheit (src/data/karten.js, Erklärung aus dem Glossar).
     Gewusst → ein Fach weiter (wieder fällig nach 1, 3, 7, 21 Tagen); nicht gewusst → zurück in Fach 1.
     Ab Fach 3 wird die Karte umgedreht gefragt: Erklärung vorn, Begriff hinten.
     Der Stand liegt im Browser (localStorage) und gilt für alle Lerneinheiten auf diesem Gerät. */
  var KK_KEY = "bytebach.karten.v1", KK_TAGE = [0, 1, 3, 7, 21], KK_NEU = 8, KK_MAX = 12, KK = null, KK_MEM = null;
  function kkLoad() { if (KK_MEM) return KK_MEM; try { KK_MEM = JSON.parse(localStorage.getItem(KK_KEY)) || {}; } catch (e) { KK_MEM = {}; } return KK_MEM; }
  function kkSave() { try { localStorage.setItem(KK_KEY, JSON.stringify(KK_MEM || {})); } catch (e) { /* ohne Speicherung */ } }
  function kkDeck(id) {
    var K = window.KARTEN; if (!K || !C.glossar) return [];
    var hj = id.slice(0, 4), out = [], seen = {};
    for (var i = 0; i < K.order.length; i++) {
      var s = K.order[i];
      if (s.slice(0, 4) === hj) (K.b[s] || []).forEach(function (t) { if (!seen[t] && C.glossar[t]) { seen[t] = 1; out.push(t); } });
      if (s === id) break;
    }
    return out;
  }
  function kkStand(id) {
    var deck = kkDeck(id), m = kkLoad(), now = Date.now(), f = [0, 0, 0, 0, 0], due = 0, neu = 0;
    deck.forEach(function (t) { var r = m[t]; if (!r) { neu++; return; } f[r.b - 1]++; if (r.d <= now) due++; });
    return { deck: deck, f: f, due: due, neu: neu };
  }
  function kkBlock(id) {
    var s = kkStand(id); if (!s.deck.length) return "";
    var faell = s.due + Math.min(KK_NEU, s.neu);
    return '<details class="karten no-print" data-mem="KK"' + (memOpen(id, "KK", false) ? " open" : "") + '><summary class="sub">🗂 Karteikarten ' + (faell ? '<span class="kk-badge">' + faell + " fällig</span>" : '<span class="kk-badge ok">alles wiederholt</span>') + '</summary><div class="kk-body" id="kk-' + id + '">' + kkHtml(id) + "</div></details>";
  }
  function kkFaecher(s) {
    return '<div class="kk-faecher" aria-label="Leitner-Fächer">' + s.f.map(function (n, i) { return '<div class="kk-fach f' + (i + 1) + '" title="Fach ' + (i + 1) + (i ? ": wieder nach " + KK_TAGE[i] + (KK_TAGE[i] === 1 ? " Tag" : " Tagen") : ": jedes Mal") + '"><b>' + n + "</b><span>Fach " + (i + 1) + "</span></div>"; }).join("") + '<div class="kk-fach neu"><b>' + s.neu + "</b><span>neu</span></div></div>";
  }
  function kkHtml(id) {
    var s = kkStand(id);
    if (!KK || KK.id !== id || KK.i >= KK.q.length) {
      var faell = s.due + Math.min(KK_NEU, s.neu), fertig = KK && KK.id === id && KK.q.length;
      return '<p class="kk-lead">' + (fertig ? "<b>Runde geschafft: " + KK.ok + " von " + KK.n + " gewusst.</b> " : "") + "Alle " + s.deck.length + " Fachbegriffe des Halbjahrs bis zu dieser Lerneinheit. Was Sie wissen, wandert ein Fach weiter und kommt erst nach einigen Tagen wieder. Was Sie noch nicht wissen, kommt bald wieder dran.</p>" + kkFaecher(s) +
        '<div class="actions">' + (faell ? '<button class="btn primary" data-act="kkstart">▶ ' + Math.min(KK_MAX, faell) + " Karten üben</button>" : '<span class="tier-note">Heute ist nichts mehr fällig. Schauen Sie morgen wieder vorbei.</span>') + (s.deck.length - s.neu ? '<button class="btn ghost small" data-act="kkreset" title="Alle Karten wieder auf Fach 1 und neu">↺ Stand löschen</button>' : "") + "</div>";
    }
    var t = KK.q[KK.i], r = kkLoad()[t], fach = r ? r.b : 1, umg = fach >= 3, vorn = umg ? C.glossar[t] : t, hinten = umg ? t : C.glossar[t];
    return '<div class="kk-meta">Karte ' + (KK.i + 1) + " von " + KK.q.length + " · " + (r ? "Fach " + fach : "neue Karte") + (umg ? " · umgedreht: Welcher Begriff ist gemeint?" : " · Was bedeutet der Begriff?") + "</div>" +
      '<div class="kk-card' + (KK.flip ? " flip" : "") + (umg ? " umg" : "") + '"><div class="kk-front">' + fmt(vorn) + "</div>" + (KK.flip ? '<div class="kk-back">' + fmt(hinten) + "</div>" : "") + "</div>" +
      '<div class="actions">' + (KK.flip ? '<button class="btn kk-ok" data-act="kkok">✓ Gewusst</button><button class="btn kk-no" data-act="kkno">✗ Noch nicht</button>' : '<button class="btn primary" data-act="kkflip">↻ Umdrehen</button><span class="tier-note">Erst selbst überlegen, dann umdrehen.</span>') + "</div>";
  }
  function kkPaint(id) {
    var el = document.getElementById("kk-" + id); if (el) el.innerHTML = kkHtml(id);
    var sm = el && el.parentNode.querySelector("summary .kk-badge"), s = kkStand(id), faell = s.due + Math.min(KK_NEU, s.neu);
    if (sm) { sm.textContent = faell ? faell + " fällig" : "alles wiederholt"; sm.classList.toggle("ok", !faell); }
  }
  ACT.kkstart = function () {
    var id = currentSheet(), s = kkStand(id), m = kkLoad(), now = Date.now();
    var due = s.deck.filter(function (t) { return m[t] && m[t].d <= now; }).sort(function (a, b) { return m[a].b - m[b].b || m[a].d - m[b].d; });
    var neu = s.deck.filter(function (t) { return !m[t]; }).slice(0, KK_NEU);
    var q = shuffle(due.slice(0, KK_MAX), rng(now % 100000)).concat(neu).slice(0, KK_MAX);
    KK = { id: id, q: q, i: 0, flip: false, ok: 0, n: q.length, nochmal: {} }; kkPaint(id);
  };
  ACT.kkflip = function () { if (!KK) return; KK.flip = true; kkPaint(KK.id); };
  function kkNext(gewusst) {
    if (!KK) return; var t = KK.q[KK.i], m = kkLoad(), r = m[t] || { b: 1, d: 0 }, now = Date.now();
    if (gewusst) { if (!KK.nochmal[t]) KK.ok++; r.b = Math.min(5, r.b + (m[t] ? 1 : 1)); r.d = now + KK_TAGE[r.b - 1] * 864e5; }
    else { r.b = 1; r.d = now; if (!KK.nochmal[t]) { KK.nochmal[t] = 1; KK.q.push(t); } }
    m[t] = r; kkSave(); KK.i++; KK.flip = false; kkPaint(KK.id);
  }
  ACT.kkok = function () { kkNext(true); };
  ACT.kkno = function () { kkNext(false); };
  ACT.kkreset = function () {
    var id = currentSheet(), m = kkLoad(); kkDeck(id).forEach(function (t) { delete m[t]; }); kkSave(); KK = null; kkPaint(id); toast("Karteikarten zurückgesetzt");
  };


  /* ==== v12 BEGIN ==== */
  /* ==========================================================
     Version 12 (19.12.2026): Umbau nach den Wünschen der Lehrkraft vom 19.12.
     – Phasenfarben, Phasen-Leiste für die Lernenden (Lehrkraft: Umschalter Phasen | Klassisch)
     – Gesamthandlung als kompakte Karte, Teilhandlung der Stunde, Platz in zwei Spalten
     – Info-Symbol für Empfehlung und Einstellungen, neue Rollennamen, neuer Basis-Satz
     – Blitzcheck zeigt richtig und falsch, Karteikarten als eigener Abschnitt
     – Schülerversion ohne IDs, Minuten und Zeitstrahl
     ========================================================== */
  var PH12 = { S: "Einstieg", E: "Anknüpfen", I: "Information", A: "Erarbeitung", V: "Präsentation & Auswertung", K: "Sicherung", R: "Reflexion", X: "Karteikarten" };
  /* Schülerversion: Phasennamen in der Sprache der Lernenden (die Lehrkraft-Ansicht behält die Fachbegriffe) */
  var PH12S = { S: "Das Problem", E: "Auffrischen", I: "So wird es gemacht", A: "Selbst machen", V: "Zeigen & vergleichen", K: "Das Wichtigste", R: "Wie lief es?", X: "Karteikarten" };
  function ph12(k) { return (!teacher() && PH12S[k]) || PH12[k]; }
  /* Verweise in Aufgaben und Tipps auf die Phasen nutzen in der Schülerversion die neuen Namen */
  function phText14(t) {
    return t.replace(/\b(aus|in|von|mit) der Information\b/g, "$1 „So wird es gemacht“").replace(/\bder Information\b/g, "aus „So wird es gemacht“")
      .replace(/\b(dem|im) Informationsteil\b/g, "„So wird es gemacht“").replace(/\bim Einstieg\b/g, "bei „Das Problem“")
      .replace(/\bam Ende der Erarbeitung\b/g, "am Ende von „Selbst machen“");
  }
  var TI12 = { E: "Was wissen Sie schon? (optional)", I: "Das Neue für heute", V: "Ergebnisse vorstellen und auswerten", K: "Zurück zum Problem", R: "Rückblick und Exit-Ticket", X: "Karteikarten zum Üben" };
  PH_LABEL.V = "Präsentation & Auswertung";

  /* Kopf eines Abschnitts: Phase in der Phasenfarbe, Minuten nur für die Lehrkraft */
  function sectionHead(id, key, phase, title, minutes) {
    var vh = P ? (/-A\d$/.test(id) ? ({ S: [1], E: [1], I: [1], A: [4, 5], V: [4], K: [5], R: [5] })[key] : P.phasenImBlatt[key]) || [] : [];
    var ph = ph12(key) || phase, ti = TI12[key] || title;
    return '<div class="block-head"><span class="phase">' + esc(ph) + "</span><h2>" + esc(ti) + "</h2>" + (minutes && !soloMode() ? '<span class="time">ca. ' + minutes + " Min.</span>" : "") +
      (vh.length ? '<span class="vh-mini" title="Phase der vollständigen Handlung">' + vh.map(function (n) { return '<i style="background:' + VHC[n - 1] + '"></i>' + esc(P.phasen[n - 1].kurz); }).join(" / ") + "</span>" : "") +
      '<span class="spacer"></span>' + pid(id + "-" + key) + "</div>";
  }

  /* Zeitangaben nur für die Lehrkraft (Problem-Werkstatt) */
  function pwT(art, min) { return soloMode() ? art : art + " · " + min + " Min."; }

  /* ---------- Gesamthandlung: kompakte Karte, aufgeklappt in zwei Spalten, am Ende Geschafft · Heute · Danach ---------- */
  function lsFold(id, rid, ls, st, first) {
    var r = reiheById(rid).r, ms = milestones(rid), i = -1;
    ms.forEach(function (m, j) { if (m.id === id) i = j; });
    var prev = ms.slice(0, Math.max(0, i)).filter(function (m) { return m.st !== "res"; }).pop(), next = ms.slice(i + 1).filter(function (m) { return m.st !== "res"; })[0];
    var isAbn = function (m) { return /-A\d+$/.test(m.id); };
    var hatAbn = ms.some(isAbn), nachAbn = i >= 0 && ms.slice(0, i + 1).some(isAbn);
    var vert = !(st && st.k) && i >= 0 && ms[i].st === "res"; // Vertiefung, die nicht im Plan steht (z. B. E14 nach der Abnahme)
    var n = st && st.n ? st.n : ms.length, k = vert ? n + 1 : st && st.k ? st.k : i + 1, open = memOpen(id, "H", first);
    var danach = next ? next.t : !hatAbn ? "Ende der Zusatzreihe." : nachAbn ? "Die Reihe ist abgeschlossen." : "Abnahme und Übergabe";
    var bar = ""; for (var j = 1; j <= n; j++) bar += '<i class="' + (j < k ? "d" : j === k ? "c" : "") + '"></i>';
    var h = '<details class="gh" data-mem="H" id="' + id + '-S-H" style="--c:var(--' + r.farbe + ')"' + (open ? " open" : "") + "><summary>";
    h += '<span class="gh-badge" aria-hidden="true">' + esc(String(rid).split("-")[1] || "") + "</span>";
    h += '<span class="gh-mid"><span class="gh-k">Gesamthandlung · ' + esc(rLong(r)) + (first ? " · Start der Reihe" : "") + "</span>" + pid(id + "-S-H") +
      '<span class="gh-t">' + esc(ls.titel || r.titel) + '</span><span class="gh-p">🏁 Am Ende übergeben Sie: ' + esc(ls.produkt || "") + "</span></span>";
    if (vert && n > 0) h += '<span class="gh-steps" title="Vertiefung' + (nachAbn ? " nach der Abnahme" : "") + '"><span class="bar">' + bar + "</span><small>Vertiefung" + (nachAbn ? " nach der Abnahme" : "") + "</small></span>";
    else if (k > 0 && n > 0) h += '<span class="gh-steps" title="Schritt ' + k + " von " + n + ' in der Gesamthandlung"><span class="bar">' + bar + "</span><small>Schritt " + k + " von " + n + "</small></span>";
    h += '<span class="gh-btn"><span class="o">Gesamthandlung lesen ▾</span><span class="c">schließen ▴</span></span></summary>';
    h += '<div class="gh-body"><div class="gh-cols">' + paras(tri(ls.lage));
    if (ls.material) h += materialHtml(id, ls.material);
    if (ls.problem) h += '<div class="ls-problem">❓ <b>Das Hauptproblem:</b> ' + fmt(tri(ls.problem)) + "</div>";
    if (ls.auftrag) h += '<p class="gh-auftrag"><b>Ihr Auftrag:</b> ' + fmt(tri(ls.auftrag)) + "</p>";
    h += "</div>";
    h += '<div class="gh-end"><span class="gh-k">Wo stehen wir in der Gesamthandlung?</span><div class="gh-strip">';
    h += '<div class="gh-card d"><b>✓ Geschafft</b>' + (prev ? esc(prev.t) : "Noch nichts: Heute beginnt die Gesamthandlung.") + "</div>";
    h += '<div class="gh-card c"><b>➜ Heute</b>' + (i >= 0 ? esc(ms[i].t) : "Vertiefung") + "</div>";
    h += '<div class="gh-card n"><b>○ Danach</b>' + esc(danach) + "</div></div>";
    /* Leiste und Liste nach derselben Regel: nach Position in der Reihe (nicht nach dem Jahresplan) */
    var cls = ms.map(function (m, j) { return j === i ? "c" : m.st === "res" ? "r" : (i >= 0 && j < i) ? "d" : ""; });
    var ico = { d: "✓", c: "➜", r: "＋", "": "○" };
    h += '<div class="gh-chips"><span class="gh-chl">Alle Schritte:</span>' + ms.map(function (m, j) {
      return '<span class="' + cls[j] + '" title="' + esc(m.t) + '">' + ico[cls[j]] + " " + esc(m.id.split("-")[1]) + "</span>";
    }).join("") + "</div>";
    h += '<details class="more gh-all"><summary>Alle Schritte mit Beschreibung</summary><div class="ls-kicker">Fertig ist es, wenn …</div><ol class="ls-fertig">' + ms.map(function (m, j) {
      var lc = { d: "done", c: "now cur", r: "res", "": "open" }[cls[j]];
      return '<li class="' + lc + '"><span class="ic">' + ico[cls[j]] + '</span><a href="#' + m.id + '"><code>' + esc(m.id.split("-")[1]) + "</code></a> " + esc(m.t) + (m.st === "res" && m.t.indexOf("(Vertiefung)") < 0 ? ' <span class="tier-note">(Vertiefung)</span>' : "") + "</li>";
    }).join("") + "</ol></details>";
    return h + "</div></div></details>";
  }

  /* ---------- Einstieg: Teilhandlung der Stunde, Zeitstrahl nur für die Lehrkraft ---------- */
  function sectionStart(id, sh) {
    var d = dk(id), st = P ? stepOf(id) : null, rid = st && st.ro.r.id, ls = rid ? lsOf(rid) : null;
    var h = '<section class="block" id="' + id + '-S">' + sectionHead(id, "S", "Einstieg", d.frage ? "Situation und Problem" : "Überblick", mins(id, sh, "S"));
    var first = !!(st && (st.k === 1 || (!st.k && reiheDS(st.ro.r).planned.length === 0)));
    if (ls && ls.titel) h += lsFold(id, rid, ls, st, first);
    h += '<div class="sit2">';
    if (sh.bild) h += '<div class="sit-img">' + renderBlock(id, { t: "img", id: sh.bild.id, alt: sh.bild.alt, prompt: sh.bild.prompt, cap: sh.bild.cap }) + "</div>";
    if (sh.situation) h += '<div id="' + id + '-S-T"><span class="tls">Teilhandlung der Stunde</span>' + (st && st.k && st.n ? '<span class="tls-step">Schritt ' + st.k + " von " + st.n + "</span>" : "") + paras(sh.situation) + "</div>";
    h += '<div class="sit-clear"></div>';
    if (d.material) h += materialHtml(id, d.material);
    h += problemHtml(id, sh, d);
    if (teacher()) h += '<details class="tl-fold" data-mem="T"' + (memOpen(id, "T", false) ? " open" : "") + '><summary>So läuft die ' + (D45() ? "Einzelstunde" : "Doppelstunde") + " · Klick öffnet</summary>" + timeline(id, sh) + "</details>";
    return h + "</div></section>";
  }

  /* ---------- Anknüpfen: als freiwillig gekennzeichnet ---------- */
  function sectionEinstieg(id, sh) {
    var ein = (sh.einstieg || []).slice(0, D45() ? 1 : 3), cdt = cdtBox(id);
    if (!ein.length && !cdt && !(sh.ichkann || []).length) return '<section class="block" id="' + id + '-E" hidden></section>';
    var h = '<section class="block" id="' + id + '-E">' + sectionHead(id, "E", "Anknüpfen", "Was wissen Sie schon? (optional)", mins(id, sh, "E"));
    var teile = [cdt ? "Code des Tages" : "", ein.length ? "Vorwissen" : "", (sh.ichkann || []).length ? "Selbsteinschätzung" : ""].filter(Boolean);
    h += '<details class="sec ank" data-mem="ANK"' + (memOpen(id, "ANK") ? " open" : "") + '><summary><span class="ank-sum">▸ Anknüpfen öffnen</span> <span class="tier-note">' + esc(teile.join(" · ")) + " · freiwillig</span></summary>";
    h += cdt;
    if (ein.length) {
      h += '<h3 class="sub"' + (cdt ? "" : ' style="margin-top:0"') + ">Vorwissen für heute " + pid(id + "-E-W") + '</h3><p style="margin-top:0">' + ES("Was brauchen Sie für das Problem? Beantworten Sie die Fragen zuerst allein. Vergleichen Sie dann mit Ihrer Sitznachbarin oder Ihrem Sitznachbarn.", "Welches Vorwissen brauchen Sie für das Problem? Beantworten Sie die Fragen zuerst allein und vergleichen Sie dann mit Ihrer Sitznachbarin oder Ihrem Sitznachbarn.") + "</p>";
      if (sh.einstiegIntro) h += renderBlocks(id, sh.einstiegIntro);
      h += renderTask(id, { id: "E", plain: true, items: ein, hints: [], solution: sh.einstiegLsg || null });
    }
    if (sh.ichkann && sh.ichkann.length) {
      h += '<h3 class="sub">Wo stehen Sie? ' + pid(id + "-E-SE") + '</h3><p style="margin-top:0">' + ES("Schätzen Sie sich ehrlich ein. Danach bekommen Sie eine Empfehlung für die Aufgaben. Sie finden sie bei den Aufgaben unter ⓘ. Am Ende der Stunde schauen Sie noch einmal hin.", "Schätzen Sie sich ehrlich ein. Daraus ergibt sich Ihre Empfehlung für die Aufgaben (bei den Aufgaben unter ⓘ). Am Ende der Stunde vergleichen Sie.") + "</p>";
      h += selfAssess(id, sh, "pre");
    }
    return h + "</details></section>";
  }

  /* ---------- Partnerarbeit: Schreiber/in und Prüfer/in statt Fahrer/in und Lotse/Lotsin ---------- */
  function arbeitsform(id) {
    var meta = sheetMeta(id), open = memOpen(id, "AF", false);
    function fold(titel, kurz, body) {
      return '<details class="box pa af-fold" data-mem="AF"' + (open ? " open" : "") + '><summary><span class="bt">👥 ' + titel + '</span><span class="af-kurz">' + kurz + "</span></summary>" + body + "</details>";
    }
    if (meta.art === "A") return fold("Abnahme im Rollenspiel", "Entwickler/in stellt vor · Auftraggeber/in prüft mit der Checkliste · Rollen tauschen",
      "<p><b>Entwickler/in</b> stellt das Produkt vor, testet und erklärt. <b>Auftraggeber/in</b> prüft mit der Checkliste, fragt nach und hakt ab, was überzeugt. Nach jedem Abschnitt tauschen Sie die Rollen.</p>" +
      '<p class="tier-note" style="margin:0">Die Abnahme ist keine Klassenarbeit und gibt keine Note. Sie zeigt, was schon sitzt und was Sie bis zur Übergabe noch nacharbeiten.</p>');
    var code = isCodeSheet(id);
    var body = code ? "<p><b>Schreiber/in</b> sitzt an der Tastatur und schreibt den Code. <b>Prüfer/in</b> liest jede Zeile mit, denkt voraus und sagt sofort, wenn etwas nicht passt. Nach jeder Aufgabe tauschen Sie die Rollen.</p>"
      : "<p><b>Erklärer/in</b> erklärt den eigenen Lösungsweg. <b>Prüfer/in</b> vergleicht mit der Information und fragt nach. Nach jeder Aufgabe tauschen Sie die Rollen.</p>";
    body += '<p class="tier-note" style="margin:0">' + ES("Wenn Sie nicht weiterkommen: 1. Tipp in der Aufgabe · 2. Partner/in · 3. Nachbarteam · 4. Lehrkraft. Fehlermeldungen sind normal. Lesen Sie die Zeilennummer. Prüfen Sie zuerst: große und kleine Buchstaben, Semikolon, Klammern.", "Wenn Sie nicht weiterkommen: 1. Tipp in der Aufgabe · 2. Partner/in · 3. Nachbarteam · 4. Lehrkraft. Fehlermeldungen gehören dazu: Lesen Sie die Zeilennummer und prüfen Sie zuerst Groß- und Kleinschreibung, Semikolon und Klammern.") + "</p>";
    return fold("Partnerarbeit mit Rollen", code ? "Schreiber/in tippt · Prüfer/in liest mit und prüft · nach jeder Aufgabe tauschen" : "Erklärer/in erklärt · Prüfer/in fragt nach · nach jeder Aufgabe tauschen", body);
  }
  function rollenPaar(id) { return sheetMeta(id).art === "A" ? "Entwickler/in – Auftraggeber/in" : isCodeSheet(id) ? "Schreiber/in – Prüfer/in" : "Erklärer/in – Prüfer/in"; }

  /* ---------- Empfehlung und Einstellungen im Info-Symbol (ⓘ) neben „Aufgaben“ ---------- */
  function niveauInfo12(id, sh) {
    var plan = taskPlan(sh), h = '<div class="ni-pop" id="ni-pop" hidden role="dialog" aria-label="Empfehlung und Einstellungen">';
    h += '<button class="ni-x" data-act="nizu" title="Schließen" aria-label="Schließen">✕</button>';
    h += empfehlung(id, sh) || "";
    h += '<div class="ni-set"><b>Ihre Einstellungen:</b> Niveau <b>' + NIV[S.p.n] + "</b> · Sprache <b>" + SPR[S.p.s] + "</b> · Umfang <b>" + UMF[S.p.u] + "</b> · " + (D45() ? "45" : "90") + " Minuten</div>";
    if (!soloMode()) h += '<p class="tier-note" style="margin:6px 0 0">Nur Lehrkraft: Pfad mit ' + plan.pflicht.length + " Aufgaben, ca. " + pathMinutes(id, sh) + " Minuten.</p>";
    h += '<p class="tier-note" style="margin:6px 0 0">Ändern können Sie die Einstellungen oben in der Kopfzeile. Ihre Lehrkraft sagt Ihnen, was heute gilt.</p>';
    return h + "</div>";
  }
  function niBtn12() { return '<button class="ni-btn" data-act="niinfo" aria-expanded="false" aria-controls="ni-pop" title="Empfehlung und Einstellungen">ⓘ <span>Empfehlung</span></button>'; }
  ACT.niinfo = function (el) {
    var p = document.getElementById("ni-pop"); if (!p) return;
    p.hidden = !p.hidden; el.setAttribute("aria-expanded", String(!p.hidden)); el.classList.remove("pulse");
  };
  ACT.nizu = function () { niClose12(); };
  function niClose12() { var p = document.getElementById("ni-pop"); if (p && !p.hidden) { p.hidden = true; var b = document.querySelector(".ni-btn"); if (b) b.setAttribute("aria-expanded", "false"); } }
  document.addEventListener("click", function (e) {
    var p = document.getElementById("ni-pop"); if (!p || p.hidden) return;
    if (e.target.closest && (e.target.closest("#ni-pop") || e.target.closest(".ni-btn"))) return;
    niClose12();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") niClose12(); });
  document.addEventListener("click", function (e) { // neue Empfehlung nach der Selbsteinschätzung: Symbol leuchtet kurz auf
    var el = e.target.closest && e.target.closest('[data-act="sae"]'); if (!el || el.dataset.w === "post") return;
    setTimeout(function () { var b = document.querySelector(".ni-btn"); if (b) { b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); } }, 60);
  });

  /* ---------- Erarbeitung: ohne Pfad-Satz und Minuten für die Lernenden, Empfehlung im Info-Symbol ---------- */
  var TIERS12 = [["basis", "Basis", ""], ["standard", "Standard", "Das Ziel der Stunde."], ["experte", "Experte", "Für alle, die mehr wollen."]];
  function basisSatz12() { return ES("Diese Aufgaben sind die Grundlage für alles, was danach kommt.", "Die Beherrschung der Inhalte dieser Aufgaben wird im weiteren Verlauf als Grundlage vorausgesetzt."); }
  function sectionTasks(id, sh) {
    var plan = taskPlan(sh);
    var head = sectionHead(id, "A", "Erarbeitung", "Aufgaben", mins(id, sh, "A")).replace('<span class="spacer"></span>', niBtn12() + '<span class="spacer"></span>');
    var h = '<section class="block" id="' + id + '-A">' + head.replace('<div class="block-head">', '<div class="block-head ni-wrap">' + niveauInfo12(id, sh));
    if (!(sh.aufgaben || []).length) return h + "<p>Auf dieser Lerneinheit gibt es keine Aufgaben.</p></section>";
    if (sh.ziel) h += '<div class="goal small"><b>🎯 Ziel:</b> ' + fmt(sh.ziel) + "</div>";
    h += arbeitsform(id);
    if (plan.warm.length) h += '<details class="more"><summary>Zum Aufwärmen (optional): Basis-Aufgaben</summary>' + plan.warm.map(function (t) { return renderTask(id, t); }).join("") + "</details>";
    var pr = dk(id).praes;
    TIERS12.forEach(function (tr) {
      var list = plan.pflicht.filter(function (t) { return (t.tier || "basis") === tr[0]; });
      if (!list.length) return;
      h += '<div class="tier-head"><span class="tier ' + tr[0] + '">' + tr[1] + '</span><span class="tier-note">' + (tr[0] === "basis" ? basisSatz12() : tr[2]) + "</span></div>";
      h += list.map(function (t) { return (t.id === pr ? '<div class="praes-flag">🎤 Diese Aufgabe wird in der Auswertung vorgestellt.</div>' : "") + renderTask(id, t); }).join("");
    });
    if (plan.later.length) {
      h += '<details class="more"><summary>Für später: ' + plan.later.length + " Aufgabe" + (plan.later.length > 1 ? "n" : "") + " aus der Doppelstunden-Fassung (Hausaufgabe oder nächste Stunde)</summary>";
      h += plan.later.map(function (t) { return renderTask(id, t, true); }).join("") + "</details>";
    }
    // Paket 5: Weiche und Bonusaufgaben am Ende der Erarbeitung
    var bon = bonusHtml12(id, plan), pt = dk(id).praes && findTask(id, dk(id).praes);
    h += weiche12(id, !!bon, !!pt) + bon;
    return h + "</section>";
  }

  /* ---------- Paket 5: Weiche, Bonusaufgaben, Präsentation & Auswertung ---------- */
  function weiche12(id, hasBonus, hasPraes) {
    if (!hasBonus && !hasPraes) return "";
    var h = '<div class="weiche12 no-print">';
    if (hasBonus) h += '<button class="w12 w12-b" data-act="gobonus"><b>Schon fertig?</b><span>Hier geht es zu den Bonusaufgaben.</span></button>';
    if (hasPraes) h += '<button class="w12 w12-p" data-act="gopraes"><b>Sie möchten Ihre Lösung präsentieren?</b><span>Hier geht es zur Vorbereitung der Präsentation.</span></button>';
    return h + "</div>";
  }
  function bonusHtml12(id, plan) {
    var parts = [], f = fehlerTask(id), mu = mehrUeben(id);
    if (plan.bonus.length) parts.push(["BB", "Bonus: " + plan.bonus.length + " weitere Aufgabe" + (plan.bonus.length > 1 ? "n" : ""), plan.bonus.map(function (t) { return renderTask(id, t, true); }).join("")]);
    if (mu) parts.push(["BU", "Mehr üben", mu]);
    if (f) parts.push(["BF", "Fehler der Stunde", '<p style="margin-top:0">' + ES("Aus Fehlern lernt man. Finden Sie den Fehler. Erklären Sie ihn. Decken Sie erst danach die Lösung auf.", "Fehler sind Lerngelegenheiten. Finden und erklären Sie den Fehler, bevor Sie die Lösung aufdecken.") + "</p>" + renderTask(id, f) + fehlerAnimHtml(id)]);
    if (!parts.length) return "";
    var h = '<details class="bonus12" id="' + id + '-B" data-mem="BO"' + (memOpen(id, "BO", false) ? " open" : "") + '><summary><span class="b12-k">⭐ Bonusaufgaben</span><span class="b12-n">' + parts.map(function (p) { return p[1].replace(/^Bonus: /, ""); }).join(" · ") + "</span></summary>";
    h += '<p class="tier-note b12-intro">' + ES("Für alle, die schon fertig sind. Klappen Sie auf, was Sie machen möchten.", "Für alle, die mit den Aufgaben fertig sind und noch Zeit haben. Jeder Teil lässt sich einzeln aufklappen.") + "</p>";
    parts.forEach(function (p) { h += '<details class="b12-part" id="' + id + "-" + p[0] + '" data-mem="' + p[0] + '"' + (memOpen(id, p[0], false) ? " open" : "") + "><summary>" + esc(p[1]) + "</summary><div class=\"b12-in\">" + p[2] + "</div></details>"; });
    return h + "</details>";
  }
  function openGo12(id, mems, target) {
    var b = SB(id); b.mem = b.mem || {}; mems.forEach(function (m) { b.mem[m] = 1; }); save();
    mems.forEach(function (m) { var d = document.querySelector('details[data-mem="' + m + '"]'); if (d) d.open = true; });
    var el = document.getElementById(target); if (el) setTimeout(function () { el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30);
  }
  ACT.gobonus = function () { var id = currentSheet(); if (id) openGo12(id, ["BO"], id + "-B"); };
  ACT.gopraes = function () { var id = currentSheet(); if (id) openGo12(id, ["PV"], id + "-V-PV"); };
  ACT.wdhueben = function (el) { var b = SB(el.dataset.id); b.mem = b.mem || {}; b.mem.BO = 1; b.mem.BU = 1; save(); location.hash = el.dataset.id + "-U"; };

  // Art der vorgestellten Aufgabe: Java, SQL oder anderes Ergebnis
  function praesArt12(t) {
    var its = (t && t.items) || [];
    return its.some(function (it) { return it.type === "code"; }) ? "java" : its.some(function (it) { return it.type === "sql"; }) ? "sql" : "andere";
  }
  var PV12 = {
    java: [["Das Problem in einem Satz", "„Unser Auftrag war … Dafür brauchten wir …“"], ["Das Programm vorführen", "„Wir starten das Programm mit ▶ Ausführen. Jetzt sehen Sie …“"], ["Eine Stelle im Code erklären", "„In Zeile … steht … Das bewirkt, dass …“"], ["Sagen, was schwierig war", "„Schwierig war für uns … Gelöst haben wir es, indem …“"]],
    sql: [["Das Problem in einem Satz", "„Wir sollten herausfinden, … Dafür brauchten wir …“"], ["Die Abfrage vorführen", "„Wir führen die Abfrage aus. Das Ergebnis zeigt …“"], ["Eine Stelle der Abfrage erklären", "„Mit … wählen wir nur … aus, weil …“"], ["Sagen, was schwierig war", "„Schwierig war für uns … Gelöst haben wir es, indem …“"]],
    andere: [["Das Problem in einem Satz", "„Unser Auftrag war … Dafür brauchten wir …“"], ["Das Ergebnis zeigen", "„Unser Ergebnis sieht so aus: …“"], ["Einen Schritt erklären", "„Zuerst haben wir …, weil …“"], ["Sagen, was schwierig war", "„Schwierig war für uns … Gelöst haben wir es, indem …“"]]
  };
  function pvHtml12(id, t) {
    var art = praesArt12(t), h = '<p class="tier-note" style="margin-top:0">' + ES("Für das Team, das vorstellt. Haken Sie ab, was Sie vorbereitet haben.", "Für das Team, das vorstellt: Haken Sie ab, was vorbereitet ist. Die Satzanfänge helfen beim Sprechen.") + ' Sie stellen <a href="#' + id + "-" + t.id + '" data-act="jump" data-to="' + id + "-" + t.id + '">Aufgabe ' + esc(t.nr) + "</a> vor.</p><ol class=\"pv12-list\">";
    PV12[art].forEach(function (x, i) {
      var k = "V.pv." + (i + 1);
      h += '<li><label><input type="checkbox" class="pv12-cb" data-k="' + k + '"' + (val(id, k) ? " checked" : "") + "> <b>" + esc(x[0]) + '</b></label><span class="pv12-s">' + esc(x[1]) + "</span></li>";
    });
    return h + '</ol><div class="item"><div class="q">Ihre Stichpunkte für die Präsentation:</div><textarea class="ans" data-k="V.pv.notiz" style="min-height:48px">' + esc(val(id, "V.pv.notiz")) + "</textarea></div>";
  }
  document.addEventListener("change", function (e) {
    var cb = e.target; if (!cb.classList || !cb.classList.contains("pv12-cb")) return;
    var id = currentSheet(); if (!id) return; SB(id).a[cb.dataset.k] = cb.checked ? 1 : 0; save();
  });
  // Feedback-Karte: drei Kriterien, je erfüllt, teilweise oder noch nicht
  function fbKrit12(art) {
    return art === "java" ? [["p", "Problem verständlich erklärt"], ["l", "Programm läuft"], ["c", "Code nachvollziehbar erklärt"]] :
      art === "sql" ? [["p", "Problem verständlich erklärt"], ["l", "Abfrage liefert das richtige Ergebnis"], ["c", "Abfrage nachvollziehbar erklärt"]] :
      [["p", "Problem verständlich erklärt"], ["l", "Ergebnis ist vollständig und richtig"], ["c", "Lösungsweg nachvollziehbar erklärt"]];
  }
  var FBW12 = ["", "erfüllt", "teilweise", "noch nicht"];
  function fbHtml12(id, t) {
    var n = Math.min(3, Math.max(1, +val(id, "V.fb.n") || 1)), kr = fbKrit12(praesArt12(t)), h = '<div class="fb12-cards">';
    for (var i = 1; i <= n; i++) {
      h += '<div class="fb12-card"><div class="fb12-h">Feedback zur Präsentation' + (n > 1 || i > 1 ? " " + i : "") + '</div><div class="fb12-t">';
      kr.forEach(function (c) {
        var k = "V.fb." + i + "." + c[0], v = +val(id, k) || 0;
        h += '<div class="fb12-row"><span class="fb12-k">' + esc(c[1]) + '</span><span class="fb12-seg" role="group" aria-label="' + esc(c[1]) + '">' + [1, 2, 3].map(function (w) { return '<button class="fb12-b fb12-' + w + '" data-act="fbset" data-k="' + k + '" data-v="' + w + '" aria-pressed="' + (v === w) + '">' + FBW12[w] + "</button>"; }).join("") + "</span></div>";
      });
      h += '</div><div class="fb12-txt"><label>Besonders gut fand ich …<textarea class="ans" data-k="V.fb.' + i + '.gut" style="min-height:40px">' + esc(val(id, "V.fb." + i + ".gut")) + '</textarea></label><label>Ich würde noch …<textarea class="ans" data-k="V.fb.' + i + '.noch" style="min-height:40px">' + esc(val(id, "V.fb." + i + ".noch")) + "</textarea></label></div></div>";
    }
    h += "</div>";
    if (n < 3) h += '<button class="btn small no-print" data-act="fbadd">＋ Feedback zu einer weiteren Präsentation</button>';
    return h;
  }
  ACT.fbset = function (el) {
    var id = currentSheet(); if (!id) return;
    var b = SB(id), k = el.dataset.k, v = +el.dataset.v; b.a[k] = b.a[k] === v ? 0 : v; save();
    el.parentNode.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(+x.dataset.v === b.a[k])); });
  };
  ACT.fbadd = function () { var id = currentSheet(); if (!id) return; var b = SB(id); b.a["V.fb.n"] = Math.min(3, (+b.a["V.fb.n"] || 1) + 1); save(); renderSheetKeep(id, id + "-V-FB"); };

  /* Lösungsvergleich: eigene Lösung neben der Musterlösung, Unterschiede einordnen */
  function h12(s) { var x = 5381; for (var i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) | 0; return (x >>> 0).toString(36); }
  function javaZeilen12(code) {
    var out = [], tree = null;
    try { tree = window.JBLK ? JBLK.parseTree(code || "") : null; } catch (e) { tree = null; }
    if (!tree) return String(code || "").split("\n").map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) { return { t: x, d: 0, key: x.replace(/\s+/g, " ") }; });
    (function w(list, d) {
      list.forEach(function (n) {
        if (n.kids) { out.push({ t: n.t + " {", d: d }); w(n.kids, d + 1); out.push({ t: "}" + (n.foot ? " " + n.foot : ""), d: d }); }
        else n.t.split("\n").forEach(function (x) { out.push({ t: x, d: d }); });
      });
    })(tree, 0);
    out.forEach(function (z) { z.key = z.t; });
    return out;
  }
  function sqlZeilen12(q) {
    var out = [];
    String(q || "").replace(/--[^\n]*/g, "").split(";").forEach(function (st) {
      st = st.replace(/\s+/g, " ").trim(); if (!st) return;
      st.split(/\s(?=(?:SELECT|FROM|WHERE|GROUP BY|HAVING|ORDER BY|LIMIT|INNER JOIN|LEFT JOIN|RIGHT JOIN|JOIN|ON|AND|OR|INSERT INTO|VALUES|UPDATE|SET|DELETE FROM|CREATE TABLE|UNION)\b)/i).forEach(function (p) {
        p = p.trim(); if (!p) return;
        out.push({ t: p, d: /^(AND|OR|ON)\b/i.test(p) ? 1 : 0, key: p.replace(/('[^']*')|([^']+)/g, function (m, qq, o) { return qq ? qq : o.toLowerCase().replace(/\s*([,=<>()])\s*/g, "$1"); }) });
      });
    });
    return out;
  }
  // Zeilen vergleichen (längste gemeinsame Teilfolge) → [{ eq: Zeile } | { a: [meine], b: [Muster] }]
  function diff12(A, B) {
    var n = A.length, m = B.length, L = [], i, j;
    for (i = 0; i <= n; i++) { L[i] = new Array(m + 1).fill(0); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) L[i][j] = A[i].key === B[j].key ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    var out = [], cur = null; i = 0; j = 0;
    function flush() { if (cur) { out.push(cur); cur = null; } }
    while (i < n || j < m) {
      if (i < n && j < m && A[i].key === B[j].key) { flush(); out.push({ eq: A[i], eqB: B[j] }); i++; j++; }
      else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) { cur = cur || { a: [], b: [] }; cur.b.push(B[j++]); }
      else { cur = cur || { a: [], b: [] }; cur.a.push(A[i++]); }
    }
    flush();
    return out;
  }
  // Je Teilaufgabe: eigene Antwort und Musterlösung
  function lvTeile12(id, t) {
    var parts = [];
    (t.items || []).forEach(function (it) {
      var k = aKey(t, it), own = SB(id).a[k];
      if (it.type === "code") {
        var pre = null; try { pre = cwPrefill(id, t, it, k, true); } catch (e) { pre = null; }
        var mus = pre && pre.msrc ? pre.msrc : jbSolution(t, it);
        // Vorlage ist die ganze Klasse, die Musterlösung nur die Methode (z. B. E22): Methode an ihrer Stelle in die Vorlage setzen
        var ownC = typeof own === "string" ? own : "";
        if (it.starter && jlIsFull(it.starter) && JLAB.replaceInPlace) {
          if (mus && !jlIsFull(mus) && jlIsMethods(mus.trim())) mus = JLAB.replaceInPlace(it.starter, mus);
          if (ownC.trim() && !jlIsFull(ownC) && jlIsMethods(ownC.trim())) ownC = JLAB.replaceInPlace(it.starter, ownC); // nur die Methode geschrieben
        }
        if (mus) parts.push({ art: "java", k: k, q: it.q, own: ownC, mus: mus });
      } else if (it.type === "sql" && typeof it.solution === "string") parts.push({ art: "sql", k: k, q: it.q, own: typeof own === "string" ? own : "", mus: it.solution });
      else if (it.type === "open" || it.type === "field") parts.push({ art: "text", k: k, q: it.q, own: typeof own === "string" ? own : "" });
      else parts.push({ art: "auto", k: k, q: it.q || it.title || "" });
    });
    return parts;
  }
  var LVW12 = { g: "gleichwertig", w: "anderer Weg", f: "Fehler bei mir" };
  function lvSegHtml(id, key, was) {
    var v = val(id, key);
    return '<span class="lv12-seg" role="group" aria-label="' + (was || "Unterschied") + ' einordnen">' + ["g", "w", "f"].map(function (x) { return '<button class="lv12-b lv12-' + x + '" data-act="lvset" data-k="' + key + '" data-v="' + x + '" aria-pressed="' + (v === x) + '">' + LVW12[x] + "</button>"; }).join("") + "</span>";
  }
  function lvZeile12(z, cls, art) {
    if (!z) return '<div class="lv12-c lv12-leer"></div>';
    var pad = new Array(z.d * 2 + 1).join("  ");
    return '<div class="lv12-c ' + cls + '"><code>' + pad + (art === "java" && window.JLAB && JLAB.hl ? JLAB.hl(z.t) : esc(z.t)) + "</code></div>";
  }
  // Ergebnis für Exit-Ticket und Zusammenfassung
  function lvStand12(id, t) {
    var r = { n: 0, nd: 0, nt: 0, g: 0, w: 0, f: 0, offen: 0, ohne: 0, code: 0, auto: 0 };
    lvTeile12(id, t).forEach(function (p) {
      var keys = [];
      if (p.art === "auto") { r.auto++; return; }
      if (p.art === "java" || p.art === "sql") {
        if (!p.own.trim()) { r.ohne++; return; }
        r.code++;
        var fn = p.art === "java" ? javaZeilen12 : sqlZeilen12;
        diff12(fn(p.own), fn(p.mus)).forEach(function (x) { if (!x.eq) keys.push("V.lv." + h12(p.k + "|" + x.a.map(function (z) { return z.key; }).join("\n") + "|" + x.b.map(function (z) { return z.key; }).join("\n"))); });
        r.nd += keys.length;
      } else if (p.art === "text") { if (!p.own.trim()) { r.ohne++; return; } keys.push("V.lv." + h12(p.k + "|text")); r.nt++; }
      keys.forEach(function (k) { r.n++; var v = val(id, k); if (v) r[v]++; else r.offen++; });
    });
    return r;
  }
  // „2 Unterschiede“, „3 Antworten“ oder „1 Unterschied und 2 Antworten“
  function lvWas12(st) {
    var a = [];
    if (st.nd) a.push(st.nd + " Unterschied" + (st.nd > 1 ? "e" : ""));
    if (st.nt) a.push(st.nt + " Antwort" + (st.nt > 1 ? "en" : ""));
    return a.join(" und ");
  }
  function lvHtml12(id, t) {
    var tl = '<a href="#' + id + "-" + t.id + '" data-act="jump" data-to="' + id + "-" + t.id + '">Aufgabe ' + esc(t.nr) + "</a>";
    var gate = ptOn() && ptKind(t) && !ptStore(id)[t.id];
    var h = '<details class="lv12" id="' + id + '-V-L" data-mem="LV"' + (memOpen(id, "LV", false) ? " open" : "") + '><summary>🔍 Aufgabe ' + esc(t.nr) + ': Ihre Lösung neben der Musterlösung</summary><div class="lv12-in">';
    if (gate) return h + '<p>Sie haben ' + tl + " noch nicht gelöst. Lösen Sie sie zuerst und prüfen Sie sie. Wenn Sie jetzt vergleichen, gilt die Musterlösung als angesehen: Für die Aufgabe gibt es dann nur noch wenige Punkte.</p><button class=\"btn\" data-act=\"lvopen\">Trotzdem vergleichen</button></div></details>";
    var nr = 0, any = false;
    lvTeile12(id, t).forEach(function (p) {
      if (p.q) h += '<div class="lv12-q">' + fmt(p.q) + "</div>";
      if (p.art === "java" || p.art === "sql") {
        if (!p.own.trim()) { h += '<p class="tier-note">Hier haben Sie noch nichts geschrieben.</p>'; return; }
        var fn = p.art === "java" ? javaZeilen12 : sqlZeilen12, D2 = diff12(fn(p.own), fn(p.mus)), rows = "";
        // lange gleiche Strecken zusammenfassen
        var near = D2.map(function (x, i) { return !x.eq || (D2[i - 1] && !D2[i - 1].eq) || (D2[i + 1] && !D2[i + 1].eq) || (D2[i - 2] && !D2[i - 2].eq) || (D2[i + 2] && !D2[i + 2].eq); });
        var skip = 0;
        D2.forEach(function (x, i) {
          if (x.eq) {
            if (!near[i] && D2.some(function (y) { return !y.eq; })) { skip++; if (i === D2.length - 1 || near[i + 1]) { rows += '<div class="lv12-skip">⋯ ' + skip + " gleiche Zeile" + (skip > 1 ? "n" : "") + "</div>"; skip = 0; } return; }
            rows += lvZeile12(x.eq, "lv12-eq", p.art) + lvZeile12(x.eqB, "lv12-eq", p.art); return;
          }
          nr++; any = true;
          var key = "V.lv." + h12(p.k + "|" + x.a.map(function (z) { return z.key; }).join("\n") + "|" + x.b.map(function (z) { return z.key; }).join("\n"));
          rows += '<div class="lv12-hd"><b>Unterschied ' + nr + "</b>" + lvSegHtml(id, key) + "</div>";
          for (var r = 0; r < Math.max(x.a.length, x.b.length); r++) rows += lvZeile12(x.a[r], "lv12-mine", p.art) + lvZeile12(x.b[r], "lv12-mus", p.art);
        });
        h += '<div class="lv12-grid"><div class="lv12-th">Ihre Lösung</div><div class="lv12-th">Musterlösung</div>' + rows + "</div>";
        if (!D2.some(function (y) { return !y.eq; })) h += '<p class="lv12-ok">✓ Ihre Lösung stimmt Zeile für Zeile mit der Musterlösung überein.</p>';
      } else if (p.art === "text") {
        if (!p.own.trim()) { h += '<p class="tier-note">Hier haben Sie noch nichts geschrieben.</p>'; return; }
        nr++; any = true;
        h += '<div class="lv12-hd"><b>Ihre Antwort</b>' + lvSegHtml(id, "V.lv." + h12(p.k + "|text"), "Antwort") + '</div><div class="lv12-own">' + esc(p.own) + "</div>";
      } else if (p.art === "auto" && p.q) h += '<p class="tier-note">Diesen Teil prüft ByteBach selbst.</p>';
    });
    var tl12 = lvTeile12(id, t);
    if (!any && tl12.length && tl12.every(function (p) { return p.art === "auto"; })) h += '<p class="tier-note">Diese Aufgabe prüft ByteBach selbst. Vergleichen Sie Ihre Lösung trotzdem mit der Musterlösung: Was haben Sie anders gemacht?</p>';
    if ((t.solution || []).length && tl12.some(function (p) { return p.art === "text" || p.art === "auto"; })) h += '<div class="lv12-mtext"><b>Musterlösung:</b>' + renderBlocks(id, t.solution) + "</div>";
    var st = lvStand12(id, t);
    if (any) {
      h += '<div class="lv12-sum">' + lvWas12(st) + ": " + st.g + " gleichwertig · " + st.w + " anderer Weg · " + st.f + " Fehler bei mir" + (st.offen ? " · " + st.offen + " noch nicht eingeordnet" : "") + "</div>";
      if (st.f) h += '<p class="lv12-fix">✏️ Verbessern Sie den Fehler direkt in ' + tl + ' und prüfen Sie dort neu. Danach zeigt <button class="btn small" data-act="lvneu">🔄 Neu vergleichen</button> den neuen Stand.</p>';
      else h += '<p class="tier-note"><button class="btn small" data-act="lvneu">🔄 Neu vergleichen</button></p>';
    }
    if (!SB(id).a["V.lv.seen"] && memOpen(id, "LV", false)) { SB(id).a["V.lv.seen"] = 1; save(); }
    return h + "</div></details>";
  }
  ACT.lvset = function (el) {
    var id = currentSheet(); if (!id) return;
    var b = SB(id), k = el.dataset.k; b.a[k] = b.a[k] === el.dataset.v ? "" : el.dataset.v; b.a["V.lv.seen"] = 1; save();
    var t = findTask(id, dk(id).praes); renderSheetKeep(id, id + "-V-L");
  };
  ACT.lvopen = function () { var id = currentSheet(); if (!id) return; var t = findTask(id, dk(id).praes); if (t) ptSolution(id, t); var b = SB(id); b.mem = b.mem || {}; b.mem.LV = 1; b.a["V.lv.seen"] = 1; save(); renderSheetKeep(id, id + "-V-L"); };
  ACT.lvneu = function () { var id = currentSheet(); if (id) renderSheetKeep(id, id + "-V-L"); };
  document.addEventListener("toggle", function (e) { var d = e.target; if (d && d.classList && d.classList.contains("lv12") && d.open && !printing) { var id = currentSheet(); if (id && !SB(id).a["V.lv.seen"] && !d.querySelector('[data-act="lvopen"]')) { SB(id).a["V.lv.seen"] = 1; save(); } } }, true);

  function sectionPraes(id, sh) {
    var d = dk(id), t = d.praes ? findTask(id, d.praes) : null;
    if (!t) return '<section class="block" id="' + id + '-V" hidden></section>';
    var h = '<section class="block" id="' + id + '-V">' + sectionHead(id, "V", "Auswertung", "Präsentation und Auswertung", mins(id, sh, "V"));
    h += '<details class="pv12" id="' + id + '-V-PV" data-mem="PV"' + (memOpen(id, "PV", false) ? " open" : "") + '><summary>🎤 Vorbereitung der Präsentation <span class="tier-note">Zum Aufklappen, wenn Sie es brauchen: Checkliste mit Satzanfängen</span></summary><div class="pv12-in">' + pvHtml12(id, t) + "</div></details>";
    h += '<h3 class="sub" id="' + id + '-V-P">Ergebnisse vorstellen ' + pid(id + "-V-P") + "</h3>";
    h += '<div class="box praes"><p><b>' + (D45() ? "Ein Team stellt" : "Zwei Teams stellen") + "</b> " + (D45() ? "seine" : "ihre") + ' Lösung zu <a href="#' + id + "-" + t.id + '" data-act="jump" data-to="' + id + "-" + t.id + '">Aufgabe ' + esc(t.nr) + " – " + fmt(t.title) + "</a> vor. Ihre Lehrkraft schaltet dafür Ihren Bildschirm auf den LFD, Sie bleiben an Ihrem Platz." + (D45() ? "" : " Das zweite Team ergänzt oder zeigt einen anderen Lösungsweg.") + "</p>";
    h += '<details class="more praes-more"><summary>So läuft das Vorstellen: Regeln und Satzbausteine</summary><div class="praes-grid"><div><b>Wer vorstellt …</b><ul><li>zeigt das Ergebnis,</li><li>erklärt den Weg mit Fachbegriffen,</li><li>nennt eine Stelle, die schwierig war.</li></ul></div><div><b>Wer zuhört …</b><ul><li>vergleicht mit der eigenen Lösung,</li><li>gibt mit der Feedback-Karte eine Rückmeldung,</li><li>notiert, was er oder sie übernimmt.</li></ul></div></div>';
    h += '<div class="satz"><b>Satzbausteine:</b> <span>„Mir ist aufgefallen, dass …“</span><span>„Bei uns sieht das anders aus, weil …“</span><span>„Könnt ihr erklären, warum …?“</span><span>„Eine Verbesserung wäre …“</span></div></details></div>';
    h += '<details class="fb-fold" id="' + id + '-V-FB" data-mem="FB"' + (memOpen(id, "FB", false) ? " open" : "") + '><summary><b>📝 Feedback-Karte</b> ' + pid(id + "-V-FB") + ' <span class="tier-note">Für alle, die zuhören. Die Karte bleibt bei Ihnen. Aufklappen, um die Feedback-Karte zu verwenden (optional).</span></summary><div class="fb-fold-in">' + fbHtml12(id, t) + "</div></details>";
    h += '<div class="item"><div class="q">Das übernehme ich aus der Präsentation:</div><textarea class="ans" data-k="V.mit" style="min-height:48px">' + esc(val(id, "V.mit")) + "</textarea></div>";
    h += '<h3 class="sub">Lösungsvergleich ' + pid(id + "-V-L") + '</h3><p class="tier-note" style="margin-top:0">' + ES("Nach der Präsentation: Legen Sie Ihre Lösung neben die Musterlösung. Ordnen Sie jeden Unterschied ein.", "Nach der Präsentation: Vergleichen Sie Ihre Lösung mit der Musterlösung und ordnen Sie jeden Unterschied ein.") + "</p>" + lvHtml12(id, t);
    if (teacher() && d.fehler) h += '<div class="teacher-note no-print">🧑‍🏫 Fürs Plenum: Der <a href="#' + id + '-BF" data-act="gofehler">Fehler der Stunde</a> steht bei den Bonusaufgaben am Ende der Erarbeitung.</div>';
    return h + "</section>";
  }
  ACT.gofehler = function () { var id = currentSheet(); if (id) openGo12(id, ["BO", "BF"], id + "-BF"); };
  // Exit-Ticket: Präsentation & Auswertung in Kürze
  function praesExit12(id) {
    var d = dk(id), t = d.praes ? findTask(id, d.praes) : null, L = [];
    if (!t) return L;
    if (val(id, "V.mit")) L.push("Das übernehme ich aus der Präsentation: " + val(id, "V.mit"));
    var n = Math.min(3, Math.max(1, +val(id, "V.fb.n") || 1)), kr = fbKrit12(praesArt12(t));
    for (var i = 1; i <= n; i++) {
      var w = kr.map(function (c) { var v = +val(id, "V.fb." + i + "." + c[0]) || 0; return v ? c[1] + ": " + FBW12[v] : ""; }).filter(Boolean), gut = val(id, "V.fb." + i + ".gut"), noch = val(id, "V.fb." + i + ".noch");
      if (w.length || gut || noch) L.push("Feedback-Karte" + (n > 1 ? " " + i : "") + ": " + (w.length ? w.join(" · ") : "–") + (gut ? " · Besonders gut fand ich " + gut : "") + (noch ? " · Ich würde noch " + noch : ""));
    }
    if (val(id, "V.lv.seen")) {
      var st = lvStand12(id, t);
      L.push("Lösungsvergleich zu Aufgabe " + (t.nr0 || t.nr) + ": " + (st.n ? lvWas12(st) + " (" + st.g + " gleichwertig, " + st.w + " anderer Weg, " + st.f + " Fehler bei mir" + (st.offen ? ", " + st.offen + " nicht eingeordnet" : "") + ")" : st.code ? "keine Unterschiede zur Musterlösung" : "Musterlösung angesehen"));
    }
    return L;
  }

  /* ---------- Karteikarten zum Üben: eigener Abschnitt nach der Reflexion ---------- */
  function kkFaellig12(id) { var s = kkStand(id); return s.deck.length ? s.due + Math.min(KK_NEU, s.neu) : -1; }
  function sectionKarten12(id) {
    var s = kkStand(id); if (!s.deck.length) return "";
    var h = '<section class="block kk-sec no-print" id="' + id + '-X">' + sectionHead(id, "X", "Karteikarten", "Karteikarten zum Üben", 0);
    h += '<p class="kk-intro tier-note">' + ES("Das Üben geht auch nach dem Exit-Ticket. Und an jedem anderen Tag.", "Das Üben geht auch nach dem Exit-Ticket und an jedem anderen Tag.") + "</p>";
    return h + '<div class="kk-body" id="kk-' + id + '">' + kkHtml(id) + "</div></section>";
  }
  function kkPaint(id) {
    var el = document.getElementById("kk-" + id); if (el) el.innerHTML = kkHtml(id);
    var f = kkFaellig12(id), nb = document.querySelector(".pbtn.ph-X .kkn");
    if (nb) { nb.textContent = f > 0 ? f + " fällig" : "alles wiederholt"; nb.classList.toggle("ok", f <= 0); }
  }

  /* ---------- Lerneinheit: Karteikarten hinter der Reflexion ---------- */
  function renderSheet(id, anchor) {
    var meta = sheetMeta(id), sh = prepare(id);
    document.title = id + " " + meta.titel + " – " + NAME;
    if (!sh) return renderPlaceholder(id);
    nr13(id, sh); // Version 13: Aufgaben fortlaufend nummerieren (Lernende)
    linked = { _h: id.slice(0, 4) };
    var st = SB(id), lk = LK[id];
    var h = topbar(crumbsFor(id), id) + "<main>";
    h += printHead(id, meta.titel);
    h += '<div class="page-head"><h1>' + esc(meta.titel) + "</h1>" + pid(id) + (teacher() && meta.thema ? '<div class="lk-thema">Fachthema: ' + esc(meta.thema) + "</div>" : "") + "</div>";
    h += '<div class="chips">' + (meta.art === "K" && !teacher() ? "" : '<span class="chip ' + (meta.art === "K" ? "k" : meta.art === "V" ? "v" : meta.art === "A" ? "a" : "s") + '" title="' + (ART13[meta.art] || "") + '">' + ({ K: "Kern", V: "Vertiefung", S: "Selbstlernblatt", A: "Abnahme" }[meta.art] || meta.art) + "</span>");

    if (teacher() && P) h += '<span class="chip">' + esc(S.k) + ": " + esc(planLabel(id)) + "</span>" + (hereKey() === id ? '<span class="chip here-chip">📍 Hier sind wir</span>' : '<button class="chip btnchip" data-act="phere" data-key="' + id + '" title="Diese Doppelstunde als aktuelle Stelle markieren">📍 Hier sind wir setzen</button>');
    h += '<span class="status13 no-print"><span class="status13-l" id="' + id + '-stl">Mein Stand:</span><span class="seg status-seg" role="group" aria-labelledby="' + id + '-stl" title="Schätzen Sie selbst ein, wie gut Sie das Thema dieser Lerneinheit können. Nur Sie sehen das.">' + ["offen", "ueben", "sitzt"].map(function (s) {
      return '<button data-act="status" data-s="' + s + '" aria-pressed="' + (st.st === s) + '" title="' + STATUS13[s] + '">' + STATUS[s] + "</button>"; }).join("") + "</span></span>" + headActions(id) + "</div>";
    h += '<div class="sheet-layout"><nav class="toc" id="toc" aria-label="Inhalt dieser Lerneinheit">' + tocHtml(id) + "</nav><div class=\"sheet-body\">";
    if (teacher() && lk) h += '<details class="tpanel no-print" data-mem="L"' + (memOpen(id, "L", false) ? " open" : "") + '><summary>🧑‍🏫 Planung, Regiekarte und QA-Check <span class="tier-note">(nur Lehrkraft, Klick öffnet)</span></summary>' + teacherPanel(id, sh, lk) + "</details>";
    h += sectionStart(id, sh);
    h += sectionEinstieg(id, sh);
    h += sectionInfo(id, sh);
    h += sectionTasks(id, sh);
    h += sectionPraes(id, sh);
    h += sectionQuiz(id, sh);
    h += sectionReflexion(id, sh);
    h += sectionKarten12(id);
    h += pager(id);
    h += "</div></div></main>";
    h += '<button class="iconbtn toc-fab no-print" data-act="toc">☰ Inhalt</button>';
    app.innerHTML = h;
    afterRender(id);
    headerHeight(); markPhase(id);
    if (anchor) { var el = document.getElementById(anchor); if (el) setTimeout(function () { el.scrollIntoView({ block: "start" }); el.classList.add("flash"); }, 30); }
    else window.scrollTo(0, 0);
  }

  /* ---------- Phasen-Leiste: eine farbige Schaltfläche je Phase, ohne Unterpunkte und ohne Minuten ---------- */
  /* Voreinstellung seit 26.12.2026: farbige Phasen. „Klassisch“ gilt nur nach einem Klick (navk); der frühere Wert S.ui.nav zählt nicht mehr. */
  function nav12Phasen() { return soloMode() || !(S.ui && S.ui.navk); }
  function phDone12(id, k) {
    var b = SB(id), sh = D[id];
    if (k === "A") { var pf = taskPlan(sh).pflicht; return pf.length > 0 && pf.every(function (t) { return b.c[t.id] === 1; }); }
    if (k === "K") return !!b.q;
    if (k === "R") return !!(b.x || (b.post && b.post.some(Boolean)));
    if (k === "E") return !!(b.pre && b.pre.some(Boolean));
    return !!(b.vis && b.vis[k]);
  }
  function tocPhasen12(id) {
    var sh = D[id], steps = ablauf(id, sh);
    var h = '<div class="pnav-h">Ihr Weg durch die ' + (D45() ? "Einzelstunde" : "Doppelstunde") + '</div><div class="pnav">';
    steps.forEach(function (s, i) {
      var dn = phDone12(id, s.k);
      h += '<a class="pbtn ph-' + s.k + (dn ? " done" : "") + '" href="#' + id + "-" + s.k + '" data-act="jump" data-to="' + id + "-" + s.k + '" data-p12="' + s.k + '"><span class="n" data-n="' + (i + 1) + '">' + (dn ? "✓" : i + 1) + '</span><span class="lb">' + esc(ph12(s.k)) +
        (s.k === "E" ? ' <small class="opt">(optional)</small>' : "") + '<span class="hier">● Sie sind hier</span></span></a>';
    });
    var f = kkFaellig12(id);
    if (f >= 0) h += '<a class="pbtn ph-X" href="#' + id + '-X" data-act="jump" data-to="' + id + '-X" data-p12="X"><span class="n" aria-hidden="true"></span><span class="lb">' + (teacher() ? "Karteikarten zum Üben" : "Karteikarten") + '<span class="kkn' + (f > 0 ? "" : " ok") + '">' + (f > 0 ? f + " fällig" : "alles wiederholt") + '</span><span class="hier">● Sie sind hier</span></span></a>';
    h += "</div>";
    return h;
  }
  function navSwitch12() {
    if (soloMode()) return "";
    var p = nav12Phasen();
    return '<div class="navsw" role="group" aria-label="Navigation">Navigation <span class="seg"><button data-act="navsw" data-v="p" aria-pressed="' + p + '">Phasen</button><button data-act="navsw" data-v="k" aria-pressed="' + !p + '">Klassisch</button></span></div>';
  }
  ACT.navsw = function (el) { S.ui = S.ui || {}; S.ui.navk = el.dataset.v === "k" ? 1 : 0; save(); var id = currentSheet(); if (id) { refreshToc(id); nav12Scroll(); } };
  function tocHtml(id) { return ptPanel(id) + navSwitch12() + (nav12Phasen() ? tocPhasen12(id) : tocHtmlV8(id)); }

  /* Laufender Balken in der aktuellen Phase, Haken für durchlaufene Phasen */
  var nav12Raf = 0;
  function nav12Scroll() {
    var id = currentSheet(); if (!id || !document.getElementById(id + "-S")) return;
    var secs = [].slice.call(document.querySelectorAll(".sheet-body > section.block.ph:not([hidden])"));
    if (!secs.length) return;
    var hh = (document.getElementById("topbar") || { offsetHeight: 0 }).offsetHeight || 0, line = hh + (innerHeight - hh) * 0.3, cur = secs[0], idx = 0;
    secs.forEach(function (s, i) { if (s.getBoundingClientRect().top <= line) { cur = s; idx = i; } });
    if (innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) { cur = secs[secs.length - 1]; idx = secs.length - 1; }
    var r = cur.getBoundingClientRect(), prog = Math.max(0.04, Math.min(1, (line - r.top) / Math.max(1, r.height))), k = cur.dataset.ph;
    document.querySelectorAll(".pbtn[data-p12]").forEach(function (a) {
      var on = a.dataset.p12 === k; a.classList.toggle("cur", on);
      if (on) a.style.setProperty("--prog", Math.round(prog * 100) + "%");
    });
    // durchlaufene Phasen merken (für Einstieg, Information und Präsentation)
    var b = SB(id), neu = false;
    secs.slice(0, idx).forEach(function (s) { var kk = s.dataset.ph; if (/[SIV]/.test(kk) && !(b.vis && b.vis[kk])) { b.vis = b.vis || {}; b.vis[kk] = 1; neu = true; } });
    if (neu) {
      save();
      document.querySelectorAll(".pbtn[data-p12]").forEach(function (a) { var kk = a.dataset.p12; if (kk !== "X" && phDone12(id, kk) && !a.classList.contains("done")) { a.classList.add("done"); var n = a.querySelector(".n"); if (n) n.textContent = "✓"; } });
    }
  }
  window.addEventListener("scroll", function () { if (nav12Raf) return; nav12Raf = requestAnimationFrame(function () { nav12Raf = 0; nav12Scroll(); }); }, { passive: true });
  window.addEventListener("resize", function () { nav12Scroll(); });

  /* ---------- Blitzcheck: richtig grün, falsch rot, die richtige Antwort grün umrandet ---------- */
  function quizMark12(id) {
    var sh = D[id], res = SB(id).q; if (!sh || !res) return;
    quizList(sh).forEach(function (q, i) {
      var box = document.getElementById(id + "-K" + (i + 1)); if (!box) return;
      var el = box.querySelector('[data-item="q"]'); if (!el) return;
      var it = Object.assign({ id: "q" }, q), t = { id: "K" + (i + 1) }, r = checkItem(id, t, it, aKey(t, it), el);
      box.classList.remove("q-ok", "q-bad"); box.classList.add(r.ok ? "q-ok" : "q-bad");
      if (!box.querySelector(".q-res")) box.insertAdjacentHTML("afterbegin", '<span class="q-res">' + (r.ok ? "✓ richtig" : "✗ noch nicht richtig") + "</span>");
      if (!r.ok && it.type === "mc") el.querySelectorAll("label").forEach(function (l, j) { if ((it.a || []).indexOf(j) >= 0) l.classList.add("want"); });
    });
  }

  /* ---------- nach jedem Aufbau der Lerneinheit ---------- */
  function v12After(id) {
    ["S", "E", "I", "A", "V", "K", "R", "X"].forEach(function (k) { var s = document.getElementById(id + "-" + k); if (s && s.tagName === "SECTION") { s.classList.add("ph", "ph-" + k); s.dataset.ph = k; } });
    quizMark12(id);
    nav12Scroll();
    v13After(id); // Version 13
  }

  /* ---------- Anleitung an die neue Leiste angepasst ---------- */
  TOUR.forEach(function (st) {
    if (st.sel === ".toc") { st.t = "Ihr Weg durch die Doppelstunde"; st.x = "Links stehen die Phasen der Doppelstunde. Jede Phase hat eine eigene Farbe, und der Abschnitt auf der Seite hat dieselbe Farbe. So sehen Sie immer, wo Sie gerade sind. Ein Klick springt zur Phase. Erledigte Phasen bekommen einen Haken."; }
    if (/-A'\] \.task/.test(st.sel || "")) st.x += " Oben bei den Aufgaben zeigt ⓘ Ihre Niveau-Empfehlung.";
    if (st.t === "So arbeiten Sie heute") st.x = st.x.replace("kompakt heißt weniger, ausführlich heißt mehr Übungen.", "kompakt heißt weniger Pflichtaufgaben. „Mehr üben“ finden Sie immer bei den Bonusaufgaben.");
    if (/-R'\]/.test(st.sel || "")) { st.x = "Machen Sie den Blitzcheck und füllen Sie das Exit-Ticket aus. Klicken Sie dann auf 📨 in Moodle abgeben. Danach können Sie mit den Karteikarten üben."; }
  });

  /* ---------- Paket 3: Ein Code-Fenster je Code-Aufgabe (Reiter, Blöcke/Code, Ausführen, Objektansicht) ---------- */
  // Ergänzungsaufgaben: Die ganze Klasse steht im Editor, die Stelle zum Ergänzen ist markiert.
  function cwPrefill(id, t, it, k, ignoreAnswer) {
    var a = ignoreAnswer ? "" : val(id, k);
    if (it.starter) return cwPrefillStarter(id, t, it, k, a);
    var sol = jbSolution(t, it); if (!sol || !jlIsMethods(sol.trim())) return null;
    if (a && !jlIsFull(a)) return null; // ältere Antwort als Code-Stück: so lassen
    var ti = jlTaskIndex(id, t), st = cwBaseState(id, ti, k), codes = {}, n;
    for (n in st) codes[n] = st[n].code;
    var host = it.run && it.run.into && st[it.run.into] ? it.run.into : JLAB.hostFor(sol, codes);
    if (!host || !st[host] || st[host].hidden) return null;
    var hc = st[host].code.replace(/\s+$/, ""), names = JLAB.methodNames(sol), had = [], add = [];
    names.forEach(function (nm) { (new RegExp("\\b" + nm + "\\s*\\(").test(JLAB.mask(hc).replace(/\bnew\s+\w+\s*\(/g, "")) ? had : add).push(nm); });
    var code = hc;
    had.forEach(function (nm) {
      var re = new RegExp("\\n([ \\t]*)((?:(?:public|private|protected|static|final|abstract)\\s+)*(?:[\\w<>\\[\\],]+\\s+)?" + nm + "\\s*\\([^)]*\\)\\s*(?:throws[^{]*)?\\{)"), m = re.exec(code);
      if (m) code = code.slice(0, m.index) + "\n" + m[1] + "// ▼ Hier ändern: " + nm + (/^[A-Z]/.test(nm) ? " (Konstruktor)" : "()") + code.slice(m.index);
    });
    // Ein neuer Konstruktor gehört unter die Attribute und vor die erste Methode
    var kon = add.filter(function (nm) { return nm === host; }), erste = kon.length ? /\n[ \t]*(?:(?:public|private|protected|static|final|abstract)\s+)*[\w<>\[\],]+\s+\w+\s*\([^)]*\)\s*(?:throws[^{]*)?\{/.exec(JLAB.mask(code)) : null;
    if (erste) {
      code = code.slice(0, erste.index).replace(/\s+$/, "") + "\n\n    // ▼ Hier ergänzen: Konstruktor " + host + "\n\n" + code.slice(erste.index).replace(/^\n+/, "");
      add = add.filter(function (nm) { return nm !== host; });
      if (!add.length) code += "\n";
    }
    if (add.length) {
      var cut = code.lastIndexOf("}");
      code = code.slice(0, cut).replace(/\s+$/, "") + "\n\n    // ▼ Hier ergänzen: " + add.map(function (nm) { return /^[A-Z]/.test(nm) ? "Konstruktor " + nm : nm + "()"; }).join(", ") + "\n\n}\n";
    } else if (!erste) code += "\n";
    var model = null, msrc = JLAB.mergeInto(st[host].code, sol);
    try { model = JB_OK ? JBLK.derive(msrc, { seed: id + "|" + k + "|voll" }) : null; } catch (e) { model = null; }
    // Für die Blöcke: zu ändernde Methoden fehlen anfangs – sie werden aus Blöcken neu gebaut
    var bstart = code; had.forEach(function (nm) { bstart = JLAB.removeMethod(bstart.replace(new RegExp("\\n[ \\t]*// ▼ Hier ändern: " + nm + "[^\\n]*"), ""), nm); });
    return { host: host, code: a || code, fresh: code, bstart: bstart, model: model, msrc: msrc };
  }
  // Projektstand vor der Aufgabe ohne das Material dieser Lerneinheit (das Material zeigt oft schon die Lösung)
  function cwBaseState(id, ti, exceptKey) {
    var sh = D[id] || {}, b = SB(id), st = {};
    ((window.JLBASIS || {})[id] || []).forEach(function (c) { st[c.name] = { code: c.code, src: "vorher", hidden: false }; });
    (sh.aufgaben || []).forEach(function (t, j) {
      if (j >= ti) return;
      var own = false;
      (t.items || []).forEach(function (it) {
        if (it.type !== "code") return;
        var k = aKey(t, it), a = b.a[k];
        if (k !== exceptKey && typeof a === "string" && a.trim() && jlApply(st, a, "antwort", false)) own = true;
        else if (typeof it.solution === "string" && jlApply(st, it.solution, "loesung", true)) own = true;
      });
      if (!own) jlSolutionCodes(t.solution).forEach(function (c) { jlApply(st, c, "loesung", true); });
    });
    return st;
  }
  function cwFiles(id, t, it, k, code) {
    var ctx = JSON.stringify([t.title, t.x, t.text, t.blocks, t.material, (t.items || []).map(function (x) { return [x.q, x.out]; })]);
    var own = jlClassNames(typeof it.solution === "string" ? it.solution : "");
    // Ist ein Testprogramm zu schreiben, stört ein älteres mit demselben Namen (z. B. BonusTest aus der letzten Lerneinheit)
    var soll = {}; JLAB.splitClasses(jbSolution(t, it) || "").classes.forEach(function (c) { if (/\bstatic\s+void\s+main\s*\(/.test(c.code)) soll[c.name] = c.code.replace(/\s+/g, ""); });
    var fs = jlFiles(id, code, jlTaskIndex(id, t), k, it.run, ctx, own, function (n, c) {
      if (!soll[n]) return false;
      var alt = JLAB.splitClasses(c).classes.filter(function (x) { return x.name === n; })[0];
      return !!alt && /\bstatic\s+void\s+main\s*\(/.test(alt.code) && alt.code.replace(/\s+/g, "") !== soll[n];
    });
    // vorgegebenes Testprogramm (run.test): eigener Reiter mit main, damit ▶ Ausführen die Objekte zeigt
    if (it.run && it.run.test) {
      var cn = (/class\s+(\w+)/.exec(it.run.test) || [])[1] || "Probelauf";
      if (!fs.files.some(function (f) { return f.name === cn + ".java"; })) fs.files.push({ name: cn + ".java", code: it.run.test, ro: true, note: "Testprogramm" });
      fs.main = cn;
    }
    return fs;
  }
  /* ---------- Paket 4: große Bausteine, Fehler an den Blöcken ----------
     Was der Kern der Stunde ist, bleibt auch bei großen Bausteinen einzeln (fld Attribute, this Zuweisungen,
     obj Objekte erzeugen, out Ausgaben). */
  var JB_KERN = { "12.1-E01": ["fld"], "12.1-E02": ["fld"], "12.1-E03": ["out"], "12.1-E05": ["this", "obj"], "12.1-E13": ["fld", "obj"], "12.1-E15": ["obj"], "12.1-E20": ["out"] };
  function jbLevel() { return S.p.jbg === "grob" || S.p.jbg === "einzeln" ? S.p.jbg : (S.p.n === 1 ? "grob" : "einzeln"); }
  var jbModelsG = {};
  function jbModelGrob(id, k, src) {
    var key = id + "|" + k;
    if (!(key in jbModelsG)) { try { jbModelsG[key] = src ? JBLK.derive(src, { seed: key + "|grob", grob: true, einzeln: JB_KERN[id] || [] }) : null; } catch (e) { jbModelsG[key] = null; } }
    return jbModelsG[key];
  }
  function jbHostOf(lab) { var el = lab && lab.root && lab.root.querySelector('.jl-bks [data-bk="0"]'); return el && el.__jblk ? el.__jblk : null; }
  function jbMarksToBlocks(lab, mk) {
    var inst = jbHostOf(lab); if (!inst) return;
    var e = mk && mk.err, f0 = lab.files && lab.files[0];
    inst.markLine(e && f0 && e.file === f0.name ? e.line : 0, e ? e.info : "");
  }
  if (window.JBLK) { JBLK.levelUi = true; JBLK.level = "einzeln"; }
  document.addEventListener("jb-level", function (e) {
    var v = e.detail === "grob" ? "grob" : "einzeln";
    S.p.jbg = v; save(); if (window.JBLK) JBLK.level = v;
    Object.keys(cwLabs).forEach(function (k) { var L = cwLabs[k]; if (L && L.root && document.body.contains(L.root)) L.applyView(); else if (/^modal\|/.test(k)) delete cwLabs[k]; });
    toast(v === "grob" ? "Große Bausteine: Zusammengehöriges ist ein Block." : "Einzelne Bausteine: jede Zeile ein Block.");
  });
  var cwLabs = {};
  function cwMount(id, ta) {
    if (window.JBLK) JBLK.level = jbLevel();
    var k = ta.dataset.k, t = findTask(id, k.split(".")[0]); if (!t) return;
    var it = (t.items || []).filter(function (x) { return aKey(t, x) === k; })[0]; if (!it || it.type !== "code") return;
    var pre = cwPrefill(id, t, it, k, true), a0 = ta.value, code;
    // Code-Stück (nur Methoden, z. B. aus älteren Ständen): in die ganze Klasse einsetzen
    function upgrade(v) { return pre && v && !jlIsFull(v) && jlIsMethods(v.trim()) ? JLAB.mergeInto(pre.fresh, v) : v; }
    if (pre) { code = a0 ? upgrade(a0) : pre.fresh; if (a0 && code !== a0) { ta.value = code; SB(id).a[k] = code; save(); } }
    else code = a0 || it.starter || "";
    var fs = cwFiles(id, t, it, k, code), model = pre ? pre.model : (JB_OK ? jbModel(id, t, it) : null);
    var modelG = model ? jbModelGrob(id, k, pre ? pre.msrc : jbSolution(t, it)) : null;
    var host = document.createElement("div"); host.className = "jl-host cw";
    ta.classList.add("cw-hidden"); ta.parentNode.insertBefore(host, ta.nextSibling);
    var lk = id + "|" + k, lab;
    lab = JLAB.mount(host, {
      files: fs.files, main: fs.main, active: 0,
      bench: teacher(), debug: teacher(), debugLabel: "👣 Zeile für Zeile ausführen", termLazy: true, objView: true,
      views: jbView[lk] ? { 0: jbView[lk] } : {},
      onMarks: function (mk) { jbMarksToBlocks(lab, mk); },
      defaultView: model ? (jbBlocksFirst(id) ? "b" : "c") : "c",
      noMainHtml: "<b>✓ Übersetzt – ohne Fehler.</b> " + ES("Ihre Klasse hat keine Methode <code>main</code>. Deshalb ruft ByteBach Ihre Methoden selbst auf. Was dabei herauskommt, steht direkt darunter.", "Ihre Klasse hat keine Methode <code>main</code>; ByteBach ruft Ihre Methoden deshalb zum Testen selbst auf. Ausgabe und Testergebnis stehen direkt darunter."),
      canBlocks: function (i, f) { return i === 0 ? !!model : !!(window.JBLK && JBLK.viewable && f.ro && JBLK.viewable(f.code)); },
      blocks: function (i, el, c, f) {
        if (i === 0) {
          var start = pre && c === pre.fresh && pre.bstart !== pre.fresh && !JBLK.fromCode(model, c) ? pre.bstart : c;
          // große oder einzelne Bausteine (Paket 4); passt das Programm nicht zu den großen, bleibt es bei einzelnen
          var useM = model, note = "";
          if (jbLevel() === "grob" && modelG) {
            if (!start.trim() || JBLK.fromCode(modelG, start)) useM = modelG;
            else if (JBLK.fromCode(model, start)) note = "Ihr Programm besteht schon aus einzelnen Bausteinen. Große Bausteine gibt es nach ↺ Neu beginnen.";
          }
          if (!el.__jblk || el.__jblk.m !== useM || el.__jblk.o.note !== note) {
            el.classList.add("jb-host"); el.__jblk = null; el.innerHTML = "";
            JBLK.mount(el, useM, { code: start, levels: !!modelG, note: note,
              onChange: function (nc) { el.__busy = true; lab.setCode(0, nc); el.__busy = false; },
              onReset: function () { setTimeout(function () { lab.applyView(); }, 0); } });
            if (lab) jbMarksToBlocks(lab, lab.marks || {});
          }
          else if (!el.__busy && el.__jblk.code !== start) el.__jblk.setCode(start);
        } else el.innerHTML = JBLK.viewHtml(c) || "";
      },
      onView: function (i, v) { if (i === 0) jbView[lk] = v; },
      refresh: function (L) { return cwFiles(id, t, it, k, L.files[0].code).files; },
      onChange: function (name, c, f) {
        if (f === lab.files[0] && ta.value !== c) { ta.value = c; ta.dispatchEvent(new Event("input", { bubbles: true })); }
        clearTimeout(lab.__rt); lab.__rt = setTimeout(function () { if (!lab.run) lab.refreshFiles(); }, 700);
      }
    });
    cwLabs[lk] = lab;
    cw13Btn(id, t, host); // Version 13: „Code prüfen“ direkt neben „Ausführen“
    // Antwortfeld von außen geändert (Lösung zeigen, Zurücksetzen, Prüfskripte): Fenster nachziehen
    ta.addEventListener("input", function () {
      var up = upgrade(ta.value); if (up !== ta.value) ta.value = up;
      var nv = ta.value || (pre ? pre.fresh : ""); if (lab.files[0].code !== nv) lab.setCode(0, nv, true);
    });
  }
  function jbEnhance() { /* Version 12: Blöcke sitzen im Code-Fenster (cwMount) */ }
  function fehlerHilfe() { return ""; } /* Version 12: Fehlerübersetzer für BlueJ nur noch in der BlueJ-Ecke */
  function jlEnhance() {
    var id = currentSheet(); if (!JL_OK || !jlIsJavaSheet(id)) return;
    if (window.JBLK) JBLK.level = jbLevel();
    document.querySelectorAll("textarea.code-in[data-k]:not(.sql-in):not([data-jl])").forEach(function (ta) {
      ta.setAttribute("data-jl", "1"); ta.setAttribute("data-jb", "1");
      try { cwMount(id, ta); } catch (e) { ta.classList.remove("cw-hidden"); if (window.console) console.error(e); }
    });
    document.querySelectorAll(".sheet .code:not([data-jl]), main .code:not([data-jl])").forEach(function (box) {
      box.setAttribute("data-jl", "1");
      if (box.classList.contains("sql") || box.closest(".dd-zone, .gapcode, .dd-pool, .bugs, .item, .cw")) return;
      var pre = box.querySelector("pre"); if (!pre || !box.querySelector(".copy")) return;
      var cl = pre.cloneNode(true); Array.prototype.forEach.call(cl.querySelectorAll(".ln"), function (n) { n.remove(); });
      var code = cl.textContent;
      if (!/[;{}]/.test(code) || /⟦|___|…|\?\?\?/.test(code) || code.length > 6000) return;
      var sec = box.closest("[id]"), tid = null; if (sec) { var mt = /-(A\d+)/.exec(sec.id); if (mt) tid = mt[1]; }
      var ti = tid ? jlTaskIndex(id, findTask(id, tid)) : -1;
      var fs = jlFiles(id, code, ti < 0 ? 99 : ti, null, null), res;
      res = JLAB.compileFiles(fs.files);
      if (!res || !res.ok) return;
      var btn = document.createElement("button"); btn.className = "copy jrun no-print"; btn.textContent = "▶ Ausprobieren"; btn.title = "Diesen Code ausführen und verändern";
      btn.addEventListener("click", function () { jlModal(id, fs, box.querySelector(".ttl") ? box.querySelector(".ttl").textContent : "Code ausprobieren"); });
      box.insertBefore(btn, box.querySelector(".copy"));
    });
  }
  function jlModal(id, fs, title) {
    var m = modal('<div class="jl-modal"><div class="jl-mh"><h3>☕ Ausprobieren: ' + esc(title) + '</h3><button class="btn small" data-act="closemodal">✕ Schließen</button></div><p class="tier-note">Ändern Sie den Code und probieren Sie aus. Ihre Lösungen in den Aufgaben bleiben davon unberührt.</p><div class="jl-host"></div></div>');
    m.classList.add("jl-back");
    var files = fs.files.map(function (f) { return Object.assign({}, f); });
    var L = JLAB.mount(m.querySelector(".jl-host"), { files: files, main: fs.main, active: 0, bench: teacher(), debug: teacher(), debugLabel: "👣 Zeile für Zeile ausführen", objView: true,
      canBlocks: function (i, f) { return !!(window.JBLK && JBLK.viewable && JBLK.viewable(f.code)); }, blocks: function (i, el, c) { el.innerHTML = JBLK.viewHtml(c) || ""; } });
    cwLabs["modal|" + Date.now()] = L; // Paket 4: Stufe der Bausteine auch hier umschalten
    return L;
  }

  /* ---------- Paket 3: Testläufe statt Häkchenlisten „In BlueJ erledigt“ (Aufgabentyp probe) ----------
     { type: "probe", q, tests: [{ t: Text, code: Anweisungen für main | main: Klasse, input: [Zeilen],
       expect: Ausgabe | re: Muster | lines: Anzahl Zeilen | objs: { var: { attr: Wert } } | compile: true | compileFail: true }] }
     Paket 6 (Fenster): fenster: [{ feld: Attributname, text } | { wahl: Attributname, index } | { klick: Aufschrift }, …],
       zeigt: { Attributname: Muster } prüft danach die Texte im Fenster; antworten: Antworten für Dialogfenster während der Klicks */
  var probeDet = {};
  function renderItem(id, t, it) {
    if (it.type === "probe") return probeHtml(id, t, it);
    return renderItemV11(id, t, it);
  }
  function probeListHtml(id, t, it) {
    var k = aKey(t, it), res = typeof SB(id).a[k] === "string" ? SB(id).a[k] : "", det = probeDet[id + "|" + k] || [];
    return it.tests.map(function (ts, i) {
      var c = res.charAt(i), cls = c === "1" ? "ok" : c === "0" ? "bad" : "";
      return '<li class="' + cls + '"><span class="pi">' + (c === "1" ? "✓" : c === "0" ? "✗" : "○") + "</span><span>" + fmt(ts.t) + (c === "0" && det[i] ? '<span class="probe-got">' + esc(det[i]) + "</span>" : "") + "</span></li>";
    }).join("");
  }
  function probeHtml(id, t, it) {
    return '<div class="item probe" data-item="' + it.id + '"><div class="q">🧪 ' + fmt(it.q || "ByteBach testet Ihren Code:") + '</div><ul class="probe-list">' + probeListHtml(id, t, it) + "</ul>" +
      '<p class="tier-note">' + ES("Die Tests laufen, wenn Sie auf <b>▶ Ausführen und prüfen</b> klicken.", "Die Tests laufen beim Klick auf <b>▶ Ausführen und prüfen</b>: ByteBach führt Ihren Code aus und vergleicht das Ergebnis.") + "</p></div>";
  }
  var probeGot14 = null, probeOuts14 = {}, probeRunGot14 = {};
  function probeVal(m, v) { return v && typeof v === "object" && JAVA.isS(v) ? JAVA.sv(v) : v; }
  function probeOne(id, t, codeIt, k, code, ts) {
    var ctx = JSON.stringify([t.title, t.x, t.text, (t.items || []).map(function (x) { return x.q; })]) + "\n" + (ts.code || "") + " " + (ts.main || "");
    var fs = jlFiles(id, code, jlTaskIndex(id, t), k, codeIt.run, ctx, jlClassNames(typeof codeIt.solution === "string" ? codeIt.solution : ""));
    var files = fs.files.map(function (f) { return Object.assign({}, f); }), main = ts.main || fs.main;
    if (ts.code) { files.push({ name: "PruefTest.java", code: "import java.util.*;\npublic class PruefTest\n{\n    public static void main(String[] args)\n    {\n        " + ts.code.replace(/\n/g, "\n        ") + "\n    }\n}\n" }); main = "PruefTest"; }
    var L = JLAB.mount(document.createElement("div"), { files: files, main: main, bench: false }), r = L.compile();
    if (!r.ok) {
      var e = r.errors[0], p = L.mapLine(e.file, e.line);
      if (ts.compileFail) return e.file === "PruefTest.java" ? { ok: true } : { ok: false, why: "Fehler in " + p.file + ", Zeile " + p.line + ": " + (e.de || e.msg) };
      if (e.file === "PruefTest.java") return { ok: false, why: "Der Test passt nicht zu Ihrer Klasse: " + (e.de || e.msg.split("\n")[0]) };
      return { ok: false, why: "Übersetzen klappt noch nicht (" + p.file + ", Zeile " + p.line + "): " + (e.de || e.msg.split("\n")[0]) };
    }
    if (ts.compileFail) return { ok: false, why: "Das wird noch übersetzt – es sollte aber einen Fehler geben." };
    if (ts.compile) return { ok: true };
    if (!main || r.prog.mains.indexOf(main) < 0) main = L.pickMain(r.prog);
    if (!main) return { ok: false, why: "Es gibt keine main-Methode zum Starten." };
    var out = "", m = JAVA.machine(r.prog, { out: function (s2, kd) { if (kd !== "in" && kd !== "sys") out += s2; }, headless: true, answers: (ts.answers || []).slice() });
    var run = JAVA.runMain(m, main, {}), st = run.runAll((ts.input || []).slice(), 3000000);
    if (st === "error") return { ok: false, why: (run.text || "Fehler beim Ausführen").split("\n")[0].replace(/^Exception in thread "[^"]*" /, "") };
    if (ts.fenster || ts.zeigt) { var fw = probeFenster(m, ts); if (fw) return fw; }
    var got = out.replace(/\r/g, "").replace(/\s+$/, "");
    if (ts.expect !== undefined && got.trim() !== String(ts.expect).trim()) return { ok: false, why: "Ausgabe: " + (got.trim() ? got.trim().split("\n").slice(-3).join(" / ") : "(keine)") };
    if (ts.re && !new RegExp(ts.re, "m").test(got)) return { ok: false, why: "Ausgabe: " + (got.trim() ? got.trim().split("\n").slice(-3).join(" / ") : "(keine)") };
    if (ts.lines !== undefined && got.trim().split("\n").filter(function (x) { return x.trim(); }).length !== ts.lines) return { ok: false, why: got.trim().split("\n").filter(function (x) { return x.trim(); }).length + " Zeilen statt " + ts.lines };
    probeGot14 = got;
    if (ts.objs) {
      var kept = m.kept ? m.kept.v : {}, bad = null;
      Object.keys(ts.objs).some(function (vn) {
        var o = kept[vn]; if (!o || typeof o !== "object") { bad = "Objekt " + vn + " fehlt"; return true; }
        var fl = JAVA.fieldsOf(m, o);
        return Object.keys(ts.objs[vn]).some(function (an) {
          var f = fl.filter(function (x) { return x.name === an; })[0];
          if (!f) { bad = "Attribut " + an + " fehlt in " + o.cls; return true; }
          var want = ts.objs[vn][an], have = probeVal(m, f.v);
          var same = typeof want === "number" ? typeof have === "number" && Math.abs(have - want) < 1e-9 : have === want;
          if (!same) { bad = vn + "." + an + " ist " + JAVA.show(m, f.v, f.t) + " statt " + (typeof want === "string" ? '"' + want + '"' : String(want)); return true; }
          return false;
        });
      });
      if (bad) return { ok: false, why: bad };
    }
    return { ok: true };
  }
  // Paket 6: Klicks im Fenster nachspielen
  function probeFenster(m, ts) {
    if (!(m.frames || []).some(function (f) { return f.g && f.g.vis; })) return { ok: false, why: "Es öffnet sich kein Fenster. Fehlt fenster.setVisible(true)?" };
    var steps = ts.fenster || [];
    for (var i = 0; i < steps.length; i++) {
      var s = steps[i];
      if (s.klick) {
        var b = JAVA.guiByText(m, s.klick); if (!b) return { ok: false, why: "Im Fenster gibt es keine Schaltfläche „" + s.klick + "“." };
        if (!b.g.ls.length) return { ok: false, why: "Ein Klick auf „" + s.klick + "“ bewirkt nichts. Fehlt addActionListener(this)?" };
        var r = JAVA.fire(m, b); m.io.answers = (s.antworten || ts.antworten || []).slice();
        var st = r.runAll([], 3000000);
        if (st === "error") return { ok: false, why: "Nach dem Klick auf „" + s.klick + "“: " + (r.text || "Fehler").split("\n")[0].replace(/^Exception in thread "[^"]*" /, "") };
        if (st !== "done") return { ok: false, why: "Nach dem Klick auf „" + s.klick + "“ wird das Programm nicht fertig." };
        continue;
      }
      var nm = s.feld || s.wahl, o = JAVA.guiFind(m, nm);
      if (!o) return { ok: false, why: "Im Fenster fehlt " + nm + "." };
      if (s.feld) o.g.text = String(s.text);
      else o.g.sel = s.index;
    }
    var z = ts.zeigt || {}, bad = null;
    Object.keys(z).some(function (nm) {
      var o = JAVA.guiFind(m, nm); if (!o) { bad = "Im Fenster fehlt " + nm + "."; return true; }
      var txt = o.g.kind === "JComboBox" ? (o.g.sel >= 0 ? String(probeVal(m, o.g.items[o.g.sel])) : "") : o.g.text;
      if (!new RegExp(z[nm]).test(txt)) { bad = nm + " zeigt „" + txt + "“."; return true; }
      return false;
    });
    return bad ? { ok: false, why: bad } : null;
  }
  function probeRun(id, t, it) {
    var codeIt = (t.items || []).filter(function (x) { return x.type === "code"; })[0]; if (!codeIt) return [];
    var k = aKey(t, codeIt), code = SB(id).a[k] || "";
    if (!code.trim()) return it.tests.map(function () { return { ok: false, why: "Noch kein Code." }; });
    // Code-Stück (nur Methoden): in die Klasse einsetzen, wie sie im Code-Fenster steht
    if (!jlIsFull(code) && jlIsMethods(code.trim())) {
      var pf = cwPrefill(id, t, codeIt, k, true);
      if (pf) code = JLAB.mergeInto(pf.fresh, code);
      else if (codeIt.starter && jlIsFull(codeIt.starter)) code = JLAB.mergeInto(codeIt.starter, code); // E22: nur die Methode geschrieben, die Vorlage ist die ganze Klasse
    }
    var gots = probeRunGot14[id + "|" + t.id] = [];
    return it.tests.map(function (ts) { probeGot14 = null; try { var r14 = probeOne(id, t, codeIt, k, code, ts); gots.push(probeGot14); return r14; } catch (e) { gots.push(null); if (window.console) console.error(e); return { ok: false, why: "Test ließ sich nicht ausführen." }; } });
  }
  function codeCheckExtra(id, t, items) {
    var out = { lines: [], block: false, javac: false };
    if (!JL_OK || !jlIsJavaSheet(id)) return out;
    out.javac = true;
    var fail = false;
    items.forEach(function (it) {
      jbFeedback(id, t, it).forEach(function (m) { out.lines.push('<span class="bad">✗</span> ' + esc(m)); out.block = true; });
      var r = jlCheckItem(id, t, it); if (r) { out.lines.push(r.line); if (!r.ok && r.block) out.block = true; }
      // Paket 4: Übersetzungsfehler auch im Code-Fenster und am Block zeigen
      var lab = cwLabs[id + "|" + aKey(t, it)];
      if (lab && r && r.errLine && lab.files[0] && r.errFile === lab.files[0].name) lab.setMark(r.errFile, r.errLine, "err", r.errInfo);
      if (regexFails(id, t, it)) fail = true;
    });
    (t.items || []).filter(function (x) { return x.type === "probe"; }).forEach(function (p) {
      probeOuts14[id + "|" + t.id] = [];
      var k = aKey(t, p), res = probeRun(id, t, p);
      SB(id).a[k] = res.map(function (x) { return x.ok ? "1" : "0"; }).join(""); probeDet[id + "|" + k] = res.map(function (x) { return x.why || ""; });
      (probeRunGot14[id + "|" + t.id] || []).forEach(function (g, i) { if (g) probeOuts14[id + "|" + t.id].push({ t: p.tests[i], got: g }); });
      res.forEach(function (x, i) { out.lines.push((x.ok ? '<span class="ok">✓</span> Test: ' : '<span class="bad">✗</span> Test: ') + esc(p.tests[i].t.replace(/[`*]/g, "")) + (x.ok ? "" : " – " + esc(x.why))); if (!x.ok) out.block = true; });
      var li = document.querySelector('[id="' + id + "-" + t.id + '"] .item.probe[data-item="' + p.id + '"] .probe-list'); if (li) li.innerHTML = probeListHtml(id, t, p);
      save();
    });
    // Paket 4: Stimmt etwas nicht, fragen die Blöcke nach, die anders stehen als in der Musterlösung
    items.forEach(function (it) {
      var inst = jbHostOf(cwLabs[id + "|" + aKey(t, it)]); if (!inst) return;
      var bad = fail || out.block, n = inst.markDev(bad ? 2 : 1);
      if (n && inst.el.offsetParent && !bad) out.hint = true;
      if (n && inst.el.offsetParent) out.lines.push('<span class="warn">?</span> ' + (n > 1 ? n + " Blöcke stehen" : "Ein Block steht") + (bad ? " an einer anderen Stelle" : " in einer anderen Methode") + " als in der Musterlösung (gestrichelt umrandet). Prüfen Sie, ob " + (n > 1 ? "sie" : "er") + " dort richtig " + (n > 1 ? "stehen" : "steht") + ".");
    });
    return out;
  }
  function regexFails(id, t, it) {
    var src = (SB(id).a[aKey(t, it)] || "").replace(/\/\/[^\n]*/g, ""), bad = false;
    (it.checks || []).forEach(function (c) { var ok; try { ok = new RegExp(c.re, "m").test(src); } catch (e) { ok = true; } if (c.not) ok = !ok; if (!ok) bad = true; });
    if ((src.match(/{/g) || []).length !== (src.match(/}/g) || []).length) bad = true;
    return bad;
  }
  /* ---------- Paket 3: BlueJ-Ecke (Lehrerversion bei der Reihenübersicht, eigenes verborgenes Moodle-Paket) ---------- */
  function bluejOk() { return !!window.BLUEJ; }
  function route() {
    NR13 = null; // Version 13: Nummernzuordnung gilt nur auf der Seite der Lerneinheit (renderSheet setzt sie neu)
    if (S.p.u === 3) S.p.u = 2; // Paket 5: „Mehr üben“ steht immer bei den Bonusaufgaben, Umfang hat zwei Stufen
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    var q = "";
    if (h.indexOf("?") >= 0) { q = h.slice(h.indexOf("?") + 1); h = h.slice(0, h.indexOf("?")); }
    hideSegPop();
    if (CFG.mode === "scorm" && CFG.sheet === "bluej") { renderBluej(); headerHeight(); return; }
    if (CFG.mode === "scorm" && CFG.sheet) {
      if (h === "sql" && scormLab()) return renderSqlLab();
      var anchor = h.indexOf(CFG.sheet + "-") === 0 ? h : null;
      return renderSheet(CFG.sheet, anchor);
    }
    var m = h.match(/^(1[23]\.[12]-[A-Z]\d*b?)(?:-(.+))?$/);
    if (m && C.blaetter[m[1]]) return renderSheet(m[1], m[2] ? h : null);
    if (h === "test" && CFG.lehrkraft) renderTestGen(new URLSearchParams(q));
    else if (h === "klausur" && window.KLAUSUR) window.KLAUSUR.render(new URLSearchParams(q));
    else if (h === "wheresoft") renderWheresoft();
    else if (h === "bilder" && CFG.lehrkraft) renderImages();
    else if (h === "einstellungen") renderSettings();
    else if (h === "glossar") renderGlossary();
    else if (h === "wiederholen") renderWiederholen(new URLSearchParams(q));
    else if (h === "downloads") renderDownloads();
    else if (h === "sql") renderSqlLab();
    else if (h === "bluej" && bluejOk()) renderBluej();
    else if (h === "plan") { renderMap(); bluejTile(); openPlan(null); }
    else { renderMap(); bluejTile(); }
    headerHeight();
  }
  function bluejTile() {
    if (!bluejOk() || !(teacher() || CFG.mode === "github")) return;
    var tiles = document.querySelector(".tiles");
    if (tiles && !tiles.querySelector('[href="#bluej"]')) {
      var a = document.createElement("a"); a.className = "tile"; a.href = "#bluej";
      a.innerHTML = "<b>☕ BlueJ-Ecke</b><span>Alle Code-Aufgaben aus 12.1 zum Nachbauen in BlueJ: Anleitungen, Testfälle, Musterlösungen</span>";
      tiles.appendChild(a);
    }
    var pk = document.getElementById("uml-12.1-R1"), note = pk && pk.parentNode.querySelector(".note");
    if (note && !note.querySelector(".bjlink")) note.insertAdjacentHTML("beforeend", ' <a class="bjlink" href="#bluej">☕ BlueJ-Ecke: alle Aufgaben aus 12.1 in BlueJ →</a>');
  }
  function bjSteps(list) { return "<ol>" + list.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ol>"; }
  function bjClasses(cls) { return cls.map(function (c) { return codeBlock(c.code.replace(/\s+$/, ""), null, c.name + ".java"); }).join(""); }
  function renderBluej() {
    var B = window.BLUEJ, solo = CFG.mode === "scorm" && CFG.sheet === "bluej", lsg = CFG.loesungen !== false;
    document.title = "BlueJ-Ecke";
    var h = topbar(solo ? [["BlueJ-Ecke", "#bluej"]] : [["Start", "#karte"], ["BlueJ-Ecke", "#bluej"]]) + '<main class="bluej-ecke"><div class="page-head"><h1>☕ BlueJ-Ecke</h1></div>';
    h += '<section class="block bj-intro"><p>ByteBach übersetzt, prüft und startet alle Programme aus 12.1 selbst. <b>BlueJ brauchen Sie dafür nicht.</b> Wer die Aufgaben zusätzlich in BlueJ lösen möchte, findet hier alles dafür: wie Code aus ByteBach nach BlueJ kommt, die wichtigsten Handgriffe in BlueJ, für jede Lerneinheit die Code-Aufgaben mit Testfällen' + (lsg ? " und den fertigen Code zum Vergleichen" : "") + ".</p></section>";
    h += '<details class="bj-sec" open><summary>Von ByteBach nach BlueJ</summary><div class="bj-body">' + bjSteps(B.vonByteBach);
    h += '<div class="tbl"><table class="bj-tab"><tr><th>In ByteBach</th><th>In BlueJ</th></tr>' + B.vergleich.map(function (r) { return "<tr><td>" + fmt(r[0]) + "</td><td>" + fmt(r[1]) + "</td></tr>"; }).join("") + "</table></div></div></details>";
    h += '<details class="bj-sec"><summary>BlueJ-Grundlagen</summary><div class="bj-body">' + B.grundlagen.map(function (g) { return "<h3>" + esc(g.titel) + "</h3>" + bjSteps(g.schritte); }).join("") + "</div></details>";
    B.reihen.forEach(function (r) {
      h += '<details class="bj-sec bj-reihe" id="bluej-' + esc(r.kurz) + '"><summary>' + esc(r.titel) + (r.projekt ? ' <small>Projekt <code>' + esc(r.projekt) + "</code></small>" : "") + '</summary><div class="bj-body">';
      if (r.tipps.length) h += '<div class="box bluej"><span class="bt">BlueJ-Tipps für diese Reihe</span><ul>' + r.tipps.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul></div>";
      r.einheiten.forEach(function (e) {
        h += '<div class="bj-einheit"><h3>' + esc(e.id.split("-")[1]) + " · " + esc(e.titel) + "</h3>";
        if (e.start.length) h += '<details class="more"><summary>Ausgangsstand: Diese Klassen gehören schon ins Projekt (' + e.start.length + ")</summary>" + bjClasses(e.start) + "</details>";
        e.aufgaben.forEach(function (a) {
          h += '<div class="bj-auf"><p class="bj-at"><b>Aufgabe ' + esc(a.nr) + ": " + esc(a.titel) + "</b>" + (a.tier ? ' <span class="tier-note">' + esc(a.tier === "basis" ? "Basis" : a.tier === "standard" ? "Standard" : "Experte") + "</span>" : "") + "</p>";
          if (a.x) h += "<p>" + fmt(a.x) + "</p>";
          if (a.tests.length) {
            h += '<p class="bj-sub">So testen Sie in BlueJ:</p><ol class="bj-tests">' + a.tests.map(function (ts) {
              var li = "<li>" + fmt(ts.t);
              if (ts.code) li += '<div class="bj-how">In der Direkteingabe (Ansicht → Direkteingabe) oder in main einer Testklasse:</div>' + codeBlock(ts.code);
              else if (ts.klick) li += '<div class="bj-how">main starten, dann im Fenster: ' + fmt(ts.klick) + "</div>";
              else if (ts.main) li += '<div class="bj-how">Rechtsklick auf <code>' + esc(ts.main) + "</code> → <code>void main(String[] args)</code>" + (ts.input.length ? ". Eingaben im Terminal: " + ts.input.map(function (x) { return "<code>" + esc(x) + "</code>"; }).join(", ") : "") + "</div>";
              else li += '<div class="bj-how">Übersetzen: Unten steht „Klasse übersetzt – keine Syntaxfehler“.</div>';
              return li + "</li>";
            }).join("") + "</ol>";
          }
          if (a.out) h += '<p class="bj-sub">So soll das Terminal aussehen:</p><div class="terminal"><pre>' + esc(a.out) + "</pre></div>";
          h += "</div>";
        });
        if (lsg && e.ende.length) h += '<details class="more"><summary>Musterlösung: alle Klassen am Ende der Lerneinheit (' + e.ende.length + ")</summary>" + bjClasses(e.ende) + "</details>";
        h += "</div>";
      });
      h += "</div></details>";
    });
    h += '<details class="bj-sec"><summary>Fehlermeldungen aus BlueJ übersetzen</summary><div class="bj-body"><p>BlueJ meldet Fehler auf Englisch, unten im Editor oder im Terminal. Kopieren Sie die Meldung in das Feld. Fehler sind normal, auch Profis lesen jeden Tag Fehlermeldungen.</p>' +
      '<textarea class="fehlerin" rows="3" placeholder="z. B. cannot find symbol – variable betrg" spellcheck="false"></textarea><div class="fehlerout"></div></div></details>';
    app.innerHTML = h + "</main>";
    if (solo && window.SCORM && SCORM.active()) SCORM.set("cmi.core.lesson_status", "completed");
  }
  /* ==== v12 END ==== */
  /* ==== v13 BEGIN ==== */
  /* Version 13 (21.12.2026): Umsetzung der Usability-Prüfung vom 20.12.2026 (17 Befunde, alle freigegeben)
     sowie weiche Aufklapp-Animation und funktionierende Begriffe in „Hilfe zur Sprache“.
     Eingesetzt mit tools/splice_v13.py zwischen „v13 BEGIN“ und „v13 END“ (nicht direkt in app.js ändern). */

  function zf13() { var z = parseFloat(getComputedStyle(document.documentElement).zoom); return z > 0 && isFinite(z) ? z : 1; }
  function rm13() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function cssq13(v) { return window.CSS && CSS.escape ? CSS.escape(String(v)) : String(v).replace(/["\\]/g, "\\$&"); }
  /* Ansage für Bildschirmleser (unsichtbar) */
  function say13(msg) {
    var el = document.getElementById("sr13");
    if (!el) { el = document.createElement("div"); el.id = "sr13"; el.className = "sr13"; el.setAttribute("aria-live", "polite"); document.body.appendChild(el); }
    el.textContent = ""; setTimeout(function () { el.textContent = msg; }, 40);
  }

  /* ---------- Befund 9: Aufgaben fortlaufend nummerieren, Marken erklären ----------
     Lernende sehen ihre Aufgaben in der Reihenfolge der Seite als 1, 2, 3 … (vorher Lücken wie 1, 2, 4, 7).
     Die ID der Aufgabe (A1, A2 …) bleibt intern gleich; Abgabe in Moodle und Lehrkraft-Ansichten nutzen die feste Nummer.
     Verweise im Text („wie in Aufgabe 4“) übersetzt fmt() mit derselben Zuordnung. */
  var NR13 = null;
  var ART13 = { K: "Kern: Diese Lerneinheit gehört zum Pflichtstoff der Reihe.", V: "Vertiefung: Hier üben und erweitern Sie, was Sie schon können.", S: "Selbstlernblatt: Sie arbeiten selbstständig.", A: "Abnahme: Sie zeigen, dass das Produkt der Reihe fertig ist." };
  var STATUS13 = { offen: "offen: Damit habe ich noch nicht angefangen.", ueben: "üben: Das muss ich noch üben.", sitzt: "sitzt: Das kann ich sicher." };
  function nr13(id, sh) {
    var A = sh.aufgaben || [], map = {}, n = 0;
    A.forEach(function (t) { if (t.nr0 == null) t.nr0 = t.nr; t.nr = t.nr0; delete t.nrS; });
    NR13 = null;
    if (!A.length) return;
    var plan = taskPlan(sh), order = plan.warm.slice();
    TIERS12.forEach(function (tr) { plan.pflicht.forEach(function (t) { if ((t.tier || "basis") === tr[0]) order.push(t); }); });
    order = order.concat(plan.later, plan.bonus, A);
    order.forEach(function (t) { var k = String(t.nr0); if (t.plain || t.nr0 == null || map.hasOwnProperty(k)) return; map[k] = String(++n); });
    var same = Object.keys(map).every(function (k) { return map[k] === k; });
    if (same) return;
    if (teacher()) { A.forEach(function (t) { if (map[String(t.nr0)] !== String(t.nr0)) t.nrS = map[String(t.nr0)]; }); return; }
    A.forEach(function (t) { var k = String(t.nr0); if (map[k]) t.nr = map[k]; });
    NR13 = map;
  }
  function nrText13(s) {
    return s.replace(/\b(Aufgaben?)((?:\s+\d+(?:\s*(?:,|und|oder|bis|–)\s*(?=\d))?)+)/g, function (m, w, nums) {
      return w + nums.replace(/\d+/g, function (d) { return NR13[d] || d; });
    });
  }
  // Lehrkraft-Modus: Hinweis, wie die Aufgabe bei den Lernenden heißt (bei den aktuellen Einstellungen)
  function nrTeacher13(id) {
    var sh = D[id]; if (!sh) return;
    (sh.aufgaben || []).forEach(function (t) {
      if (!t.nrS) return;
      var h = document.querySelector('#' + cssq13(taskDomId(id, t.id)) + " > .task-head");
      if (!h || h.querySelector(".nr13t")) return;
      var s = document.createElement("span"); s.className = "meta nr13t"; s.textContent = "Lernende: Aufgabe " + t.nrS;
      s.title = "Lernende sehen ihre Aufgaben fortlaufend nummeriert. Mit den aktuellen Einstellungen (Niveau, Umfang, Dauer) heißt diese Aufgabe bei ihnen Aufgabe " + t.nrS + ".";
      var h4 = h.querySelector("h4"); if (h4 && h4.nextSibling) h.insertBefore(s, h4.nextSibling); else h.appendChild(s);
    });
  }

  /* ---------- Befund 3: Blöcke für Aufgaben, deren Vorgabe die ganze Klasse ist (z. B. 12.1-E22 Aufgabe 3 und 5) ----------
     Bisher entstanden die Blöcke nur aus der Musterlösung (einzelne Methoden). Die Vorgabe im Code-Fenster ist aber die ganze
     Klasse – sie ließ sich nicht als Blöcke darstellen, und die Blockansicht meldete „von Hand geändert“, obwohl niemand etwas
     geändert hatte. Jetzt entstehen die Blöcke aus Vorgabe + Lösung (Methoden an ihrer Stelle). Lässt sich die ganze Klasse
     nicht als Blöcke bauen (z. B. Fenster mit Swing in E22), gibt es für diese Aufgabe nur die Code-Ansicht – ohne Fehlwarnung. */
  function cwPrefillStarter(id, t, it, k, a) {
    var st = String(it.starter || ""), sol = jbSolution(t, it);
    if (!sol || !jlIsFull(st.trim()) || !jlIsMethods(sol.trim())) return null;
    var host = (/\bclass\s+(\w+)/.exec(st) || [])[1], msrc = JLAB.replaceInPlace ? JLAB.replaceInPlace(st, sol) : JLAB.mergeInto(st, sol), model = null;
    try { model = JB_OK ? JBLK.derive(msrc, { seed: id + "|" + k + "|voll" }) : null; } catch (e) { model = null; }
    var bstart = st; if (model) JLAB.methodNames(sol).forEach(function (nm) { bstart = JLAB.removeMethod(bstart, nm); });
    return { host: host, code: a || st, fresh: st, bstart: bstart, model: model, msrc: msrc };
  }

  /* ---------- Befund 10: „Code prüfen“ direkt neben „Ausführen“ im Code-Fenster ---------- */
  function cw13Btn(id, t, host) {
    var bar = host.querySelector(".jl-bar"), task = host.closest(".task");
    if (!bar || !task || bar.querySelector(".cw13-check")) return;
    var src = task.querySelector('.actions [data-act="selfdone"][data-t="' + cssq13(t.id) + '"]');
    if (!src || !/Code prüfen/.test(src.textContent)) return;
    /* Version 14: ein einziger Knopf „Ausführen und prüfen“ direkt unter dem Code; der zweite Prüfknopf unter den Tipps entfällt */
    var b = document.createElement("button"); b.type = "button"; b.className = "btn small primary cw13-check"; b.textContent = "▶ Ausführen und prüfen";
    b.title = "ByteBach führt Ihren Code aus und prüft ihn. Ausgabe und Ergebnis stehen direkt darunter.";
    bar.classList.add("cw14"); task.classList.add("cw14-task");
    b.addEventListener("click", function () {
      var s2 = task.querySelector('.actions [data-act="selfdone"][data-t="' + cssq13(t.id) + '"]'); if (!s2) return;
      b.disabled = true; b.textContent = "⏳ Wird ausgeführt und geprüft …";
      setTimeout(function () {
        var rb = bar.querySelector('[data-jl="run"]'); if (rb && !rb.disabled) rb.click();
        s2.click();
        b.disabled = false; b.textContent = "▶ Ausführen und prüfen";
        var res = task.querySelector(".cr14"); if (!res) return;
        res.classList.remove("cr14-neu"); void res.offsetWidth; res.classList.add("cr14-neu");
        var r = res.getBoundingClientRect(); if (r.top > innerHeight - 120 || r.bottom < 0) res.scrollIntoView({ block: "nearest", behavior: rm13() ? "auto" : "smooth" });
      }, 40);
    });
    var run = bar.querySelector('[data-jl="run"]');
    if (run) bar.insertBefore(b, run); else bar.insertBefore(b, bar.firstChild);
    // Aufgabentexte nennen den neuen Knopf
    Array.prototype.forEach.call(task.querySelectorAll(":scope > p, .item.probe .tier-note, .item > .q"), function (p) {
      var h = p.innerHTML, n = h.replace(/🔍 Code prüfen/g, "▶ Ausführen und prüfen").replace(/<b>▶ Ausführen<\/b>/g, "<b>▶ Ausführen und prüfen</b>");
      if (n !== h) p.innerHTML = n;
    });
  }
  /* Version 14: SQL-Aufgaben nach demselben Muster – ein Knopf „Ausführen und prüfen“ direkt unter der Abfrage */
  function sql14() {
    document.querySelectorAll(".task:not(.sql14-done)").forEach(function (task) {
      task.classList.add("sql14-done");
      var items = task.querySelectorAll(".item"), sqls = task.querySelectorAll(".sql-actions"), chk = task.querySelector('.actions [data-act="check"]');
      if (!sqls.length || !chk || task.querySelectorAll("textarea:not(.sql-in), input:not([type=hidden]), .dd-zone, .ch").length) return;
      task.classList.add("sql14");
      sqls.forEach(function (bar) {
        var run = bar.querySelector('[data-act="sqlrun"]'); if (!run) return;
        var b = document.createElement("button"); b.type = "button"; b.className = "btn small primary sql14-btn"; b.textContent = "▶ Ausführen und prüfen";
        b.title = "Die Abfrage ausführen und mit der Musterlösung vergleichen";
        b.addEventListener("click", function () {
          b.disabled = true; b.textContent = "⏳ Wird ausgeführt und geprüft …";
          setTimeout(function () {
            run.click(); var c2 = task.querySelector('.actions [data-act="check"]'); if (c2) c2.click();
            b.disabled = false; b.textContent = "▶ Ausführen und prüfen";
            var cs = task.querySelector(".console-slot .console"); if (cs) { cs.classList.remove("cr14-neu"); void cs.offsetWidth; cs.classList.add("cr14-neu"); }
          }, 40);
        });
        bar.insertBefore(b, run); run.classList.add("sql14-run");
        var note = bar.querySelector(".tier-note"); if (note) note.textContent = "Strg + Enter führt aus und prüft.";
      });
      Array.prototype.forEach.call(task.querySelectorAll(":scope > p"), function (p) { var h = p.innerHTML, n = h.replace(/✓ Prüfen/g, "▶ Ausführen und prüfen"); if (n !== h) p.innerHTML = n; });
    });
  }
  if (typeof MutationObserver !== "undefined") { var sql14T = null; new MutationObserver(function () { clearTimeout(sql14T); sql14T = setTimeout(sql14, 60); }).observe(app, { childList: true, subtree: true }); }
  /* Version 14: Ergebnis nach „Ausführen und prüfen“: zuerst die Ausgabe, dann was noch fehlt, dann der nächste Schritt; das Protokoll eingeklappt */
  function cr14(id, t, te) {
    var slot = te.querySelector(".console-slot"), con = slot && slot.querySelector(".console"); if (!con) return;
    var txt = con.textContent, ok = /Sieht gut aus|Die Tests laufen\./.test(txt);
    (t.items || []).filter(function (x) { return x.type === "probe"; }).forEach(function (p) { var li = te.querySelector('.item.probe[data-item="' + p.id + '"] .probe-list'); if (li) li.innerHTML = probeListHtml(id, t, p); });
    var fails = con.innerHTML.split("\n").filter(function (l) { return /class="(bad|fbk|warn)"/.test(l) && !/Noch nicht vollständig/.test(l); });
    var outs = (probeOuts14[id + "|" + t.id] || []).filter(function (o) { return o.got && o.got.trim(); }), outH = "";
    if (outs.length) {
      outH = outs.slice(0, 3).map(function (o) {
        return (o.t.code ? '<div class="cr14-call">ByteBach hat aufgerufen: <code>' + esc(o.t.code.replace(/\s*\n\s*/g, " ")) + "</code></div>" : "") + '<pre class="cr14-pre">' + esc(o.got.trim()) + "</pre>";
      }).join("");
    } else {
      var jo = te.querySelector(".jl-out"), lines = jo ? jo.textContent.split("\n").filter(function (l) { return l.trim() && !/^▶ |^✓ Programm beendet|^⏹/.test(l); }) : [];
      if (lines.length) outH = '<pre class="cr14-pre">' + esc(lines.slice(-12).join("\n")) + "</pre>";
    }
    var next = "", nx = te.nextElementSibling; while (nx && !nx.classList.contains("task")) nx = nx.nextElementSibling;
    if (ok) next = nx ? 'Weiter geht es mit <a href="#' + nx.id + '" data-act="jump" data-to="' + nx.id + '">' + esc((nx.querySelector(".task-head h4") || nx).textContent.split(" – ")[0]) + "</a>." : "Diese Aufgabe ist geschafft.";
    else next = ES("Verbessern Sie die Stellen oben. Klicken Sie dann wieder auf ▶ Ausführen und prüfen. Die 💡 Tipps helfen weiter.", "Verbessern Sie die genannten Stellen und klicken Sie erneut auf ▶ Ausführen und prüfen. Bei Bedarf helfen die 💡 Tipps.");
    var h = '<div class="cr14 ' + (ok ? "ok" : "bad") + ' cr14-neu" role="status"><div class="cr14-h">' + (ok ? "✓ Alles richtig" : "✗ Noch nicht ganz") + "</div>";
    h += '<div class="cr14-out"><b>Das zeigt Ihr Programm</b>' + (outH || '<p class="tier-note">' + ES("Ihr Programm gibt nichts aus.", "Ihr Programm erzeugt keine Ausgabe.") + "</p>") + "</div>";
    if (!ok && fails.length) h += '<div class="cr14-fix"><b>Das fehlt noch</b><div class="console">' + fails.slice(0, 6).join("\n") + "</div></div>";
    h += '<p class="cr14-next">' + next + "</p>";
    h += '<details class="cr14-prot"><summary>Prüfprotokoll ansehen</summary></details></div>';
    slot.insertAdjacentHTML("afterbegin", h);
    slot.querySelector(".cr14-prot").appendChild(con);
  }


  /* ---------- Befund 7: Ziehaufgaben mit der Tastatur ----------
     Ablagefelder sind jetzt mit Tab erreichbar. Baustein mit Enter wählen, mit Tab zur Stelle, Enter legt ihn ab. */
  function dd13(id) {
    document.querySelectorAll(".dd-zone:not([data-kb13])").forEach(function (z) {
      z.setAttribute("data-kb13", "1"); z.setAttribute("tabindex", "0"); z.setAttribute("role", "group");
      var pool = z.classList.contains("dd-pool");
      z.setAttribute("aria-label", pool ? "Auswahl der Bausteine: Enter legt den gewählten Baustein zurück" : (z.dataset.ph ? "Ablage „" + z.dataset.ph + "“" : "Ablagefeld") + ": Enter legt den gewählten Baustein hier ab");
    });
    document.querySelectorAll(".dd-poolwrap .dd-cap:not([data-kb13])").forEach(function (c) {
      c.setAttribute("data-kb13", "1");
      c.insertAdjacentHTML("beforeend", '<span class="dd13-kb">Mit der Tastatur: Baustein mit Enter wählen, mit Tab zur Stelle gehen, Enter drücken.</span>');
    });
  }
  app.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var el = e.target; if (!el || !el.classList) return;
    if (el.classList.contains("dd-card")) { // Auswahl ansagen (das Anklicken selbst erledigt der ältere Tastatur-Handler)
      setTimeout(function () { if (ddSel) say13("Baustein gewählt. Gehen Sie mit Tab zur passenden Stelle und drücken Sie Enter."); }, 0);
      return;
    }
    if (!el.classList.contains("dd-zone") || el !== e.target) return;
    e.preventDefault();
    var k = el.dataset.dd, z = el.dataset.z, had = !!ddSel;
    el.click();
    if (!had) { say13("Wählen Sie zuerst einen Baustein mit Enter."); return; }
    setTimeout(function () {
      dd13(currentSheet()); // die Aufgabe wurde eben neu gezeichnet
      var nz = document.querySelector('.dd-zone[data-dd="' + cssq13(k) + '"][data-z="' + cssq13(z) + '"]'); if (nz) nz.focus();
      say13("Baustein abgelegt.");
    }, 0);
  });

  /* ---------- Befund 8: Dialoge (z. B. Überblick): Fokus hinein, darin halten, danach zurück ---------- */
  var modalRet13 = null;
  function modal(html) {
    var open = document.querySelector(".lightbox, .modal-back, .plan-back");
    var ret = open ? modalRet13 : document.activeElement;
    closeOverlays(true);
    modalRet13 = ret && ret !== document.body && ret !== document.documentElement ? ret : null;
    var m = document.createElement("div"); m.className = "modal-back";
    m.innerHTML = '<div class="modal" role="dialog" aria-modal="true" tabindex="-1">' + html + "</div>";
    m.addEventListener("click", function (e) { if (e.target === m) closeOverlays(); });
    document.body.appendChild(m);
    var dlg = m.firstChild, hd = dlg.querySelector("h1, h2, h3");
    if (hd) { if (!hd.id) hd.id = "dlg13-" + Date.now(); dlg.setAttribute("aria-labelledby", hd.id); }
    setTimeout(function () { if (document.body.contains(dlg) && !dlg.contains(document.activeElement)) { try { dlg.focus({ preventScroll: true }); } catch (e) { dlg.focus(); } } }, 0);
    return m;
  }
  function closeOverlays(keep) {
    var had = document.querySelector(".lightbox, .modal-back, .plan-back");
    document.querySelectorAll(".lightbox, .modal-back, .plan-back").forEach(function (x) { x.remove(); });
    document.body.classList.remove("noscroll");
    if (had && keep !== true) {
      var r = modalRet13; modalRet13 = null;
      if (r && document.body.contains(r) && r.focus) { try { r.focus({ preventScroll: true }); } catch (e) { r.focus(); } }
    }
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var all = document.querySelectorAll(".modal-back > .modal"), m = all[all.length - 1]; if (!m) return;
    var f = [].slice.call(m.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(function (x) { return x.offsetWidth > 0 || x.offsetHeight > 0 || x === document.activeElement; });
    if (!f.length) { e.preventDefault(); m.focus(); return; }
    var first = f[0], last = f[f.length - 1], a = document.activeElement;
    if (!m.contains(a)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); return; }
    if (e.shiftKey && (a === first || a === m)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- Befund 12 und 4: Kopfzeile der Schülerversion ----------
     Überblick, Einstellungen und Anleitung stehen in einer Zeile mit der Reihenleiste; die vier Regler liegen hinter
     „⚙️ Einstellungen“. Beim Scrollen bleibt nur diese Zeile stehen (die oberste Zeile mit Logo und Titel scrollt weg). */
  var SET13 = { open: false };
  function set13Sum() { return NIV[S.p.n] + " · " + SPR[S.p.s] + " · " + UMF[S.p.u] + " · " + (D45() ? "45" : "90") + " Min."; }
  function set13Btn() {
    return '<button class="set13-btn" data-act="set13" aria-expanded="' + SET13.open + '" aria-controls="set13-pop" title="Niveau, Sprache, Umfang und Dauer einstellen">' +
      '<span class="set13-i" aria-hidden="true">⚙️</span><span class="set13-t"><b>Einstellungen</b><small>' + esc(set13Sum()) + "</small></span></button>";
  }
  var SET13_ROWS = [
    ["n", "Niveau", [1, 2, 3], NIV, ["Basis: Pflichtaufgaben zu den Grundlagen", "Standard: Pflichtaufgaben zum Ziel der Stunde", "Experte: Pflichtaufgaben für alle, die mehr wollen"]],
    ["s", "Sprache", [1, 2], SPR, ["vereinfacht: kurze Sätze, einfache Wörter, Fachbegriffe erklärt, Hilfen zur Sprache", "standard: Fachsprache, so wie sie im Beruf nötig ist"]],
    ["u", "Umfang", [1, 2], UMF, ["kompakt: weniger Pflichtaufgaben, in der Information nur das Wichtigste", "normal: der ganze Umfang"]],
    ["d", "Dauer", [45, 90], { 45: "45 Min.", 90: "90 Min." }, ["45 Min.: eine Einzelstunde", "90 Min.: eine Doppelstunde"]]];
  function set13Pop() {
    var h = '<div class="set13-pop" id="set13-pop" role="dialog" aria-label="Einstellungen: So arbeiten Sie heute"><div class="set13-h"><b>So arbeiten Sie heute</b><button class="iconbtn set13-x" data-act="set13zu" aria-label="Einstellungen schließen" title="Schließen">✕</button></div>';
    SET13_ROWS.forEach(function (r) {
      var cur = r[2].indexOf(S.p[r[0]]);
      h += '<div class="set13-row"><span class="set13-l" id="set13-l-' + r[0] + '">' + r[1] + '</span><span class="seg" role="group" aria-labelledby="set13-l-' + r[0] + '">' + r[2].map(function (v, i) {
        return '<button data-act="pref" data-k="' + r[0] + '" data-v="' + v + '" aria-pressed="' + (S.p[r[0]] === v) + '" title="' + esc(r[4][i]) + '">' + esc(r[3][v]) + "</button>";
      }).join("") + '</span><span class="set13-d">' + esc(cur >= 0 ? r[4][cur].replace(/^[^:]+:\s*/, "") : "") + "</span></div>";
    });
    return h + '<p class="tier-note set13-n">Links steht immer das Einfachere. Ihre Lehrkraft sagt Ihnen, was heute gilt.</p></div>';
  }
  function set13Open() {
    var row = document.querySelector(".solo-reihe"); if (!row) return;
    SET13.open = true;
    if (!row.querySelector(".set13-pop")) row.insertAdjacentHTML("beforeend", set13Pop());
    var b = row.querySelector(".set13-btn"); if (b) b.setAttribute("aria-expanded", "true");
    var f = row.querySelector('.set13-pop [aria-pressed="true"]'); if (f) f.focus();
  }
  function set13Close(focusBtn) {
    SET13.open = false;
    var p = document.querySelector(".set13-pop"); if (p) p.remove();
    var b = document.querySelector(".set13-btn"); if (b) { b.setAttribute("aria-expanded", "false"); if (focusBtn) b.focus(); }
  }
  ACT.set13 = function () { if (SET13.open) set13Close(false); else set13Open(); };
  ACT.set13zu = function () { set13Close(true); };
  document.addEventListener("click", function (e) {
    if (!SET13.open) return;
    var t = e.target, pb = t.closest && t.closest('.set13-pop [data-act="pref"]');
    if (pb) { // die Seite wurde neu aufgebaut: Fokus auf denselben Knopf im neuen Fenster
      var k = pb.dataset.k, v = pb.dataset.v;
      setTimeout(function () { var nb = document.querySelector('.set13-pop [data-k="' + k + '"][data-v="' + v + '"]'); if (nb) nb.focus(); say13("Eingestellt: " + set13Sum()); }, 0);
      return;
    }
    if (t.closest && (t.closest(".set13-pop") || t.closest(".set13-btn"))) return;
    set13Close(false);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && SET13.open) set13Close(true); });

  function soloRow(id) {
    var ro = reiheOf(id); if (!ro) return "";
    var r = ro.r, ls = DK.haupt[r.id] || {}, regular = r.blaetter.filter(function (b) { return sheetMeta(b).ds !== "Reserve"; }), k = regular.indexOf(id) + 1;
    var h = '<div class="hb-row3 solo-reihe"><div class="hb-prog" style="--c:var(--' + r.farbe + ')">';
    h += '<span class="hb-ls solo-ls" title="' + esc(rLong(r) + ": " + (ls.titel || r.titel)) + '"><span class="hb-r">' + rName(r) + '</span><span class="hb-lt">' + esc(ls.titel || r.titel) + "</span></span>";
    h += '<div class="hb-track" role="group" aria-label="Lerneinheiten dieser Reihe">' + r.blaetter.map(function (b) {
      var cur = b === id, res = sheetMeta(b).ds === "Reserve", fertig = erledigtSolo(b);
      return '<button class="hb-seg' + (cur ? " now cur" : fertig ? " past" : "") + (res ? " reserve13" : "") + '" data-act="soloseg" data-id="' + b + '" title="' + esc(b.split("-")[1] + " " + sheetMeta(b).titel) + (res ? " (Reserve: nur, wenn Zeit bleibt)" : "") + (cur ? " – hier sind Sie" : fertig ? " – erledigt" : "") + '"' + (cur ? ' aria-current="page"' : "") + "><span>" + esc(b.split("-")[1]) + "</span></button>";
    }).join("") + '<span class="hb-fin" title="Ziel der Reihe: ' + esc(ls.produkt || "") + '">🏁</span></div>';
    h += '<span class="hb-txt">' + (k ? "Lerneinheit " + k + " von " + regular.length : sheetMeta(id).ds === "Reserve" ? "Reserve" : "") + "</span>";
    return h + "</div>" + (SET13.open ? set13Pop() : "") + "</div>";
  }
  var _topbarV12 = topbar;
  topbar = function (crumbs, id) {
    if (!soloMode() || !id) return _topbarV12(crumbs, id);
    /* Version 14: Niveau, Sprache, Umfang und Dauer stehen wieder offen in der Kopfzeile (ein Klick genügt) */
    var hc = S.ui.hc, h; S.ui.hc = 0;
    try { h = _topbarV12(crumbs, id); } finally { S.ui.hc = hc; }
    h = h.replace('<header class="topbar no-print', '<header class="topbar no-print solo13');
    if (CFG.tour) h = h.replace('<img class="schullogo', '<button class="iconbtn solo-hilfe" data-act="tour" title="Kurze Anleitung zu ByteBach">❓ <span class="hide-sm">Anleitung</span></button><img class="schullogo');
    return h.replace(/<button class="iconbtn hb-collapse"[^>]*>[^<]*<\/button>/, "");
  };
  // Höhe der Kopfzeile: --hb-r1 (oberste Zeile, scrollt in der Schülerversion weg), --header-h (was beim Scrollen stehen bleibt)
  function headerHeight() {
    var tb = document.getElementById("topbar"); if (!tb) return;
    var r1 = tb.querySelector(".hb-row1"), de = document.documentElement;
    de.style.setProperty("--hb-r1", (r1 ? r1.offsetHeight : 0) + "px");
    var cs = getComputedStyle(tb), top = parseFloat(cs.top) || 0;
    de.style.setProperty("--header-h", (cs.position === "sticky" || cs.position === "fixed" ? Math.max(0, tb.offsetHeight + Math.min(0, top)) : 0) + "px");
    if (window.ResizeObserver && !tb.__ro13) { tb.__ro13 = new ResizeObserver(function () { if (document.body.contains(tb)) headerHeight(); }); tb.__ro13.observe(tb); }
  }

  /* ---------- Befund 13: Anleitung zeigt den Knopf „Einstellungen“ statt nur den Regler „Niveau“ ---------- */
  TOUR.forEach(function (st) {
    if (/ueberblick/.test(st.sel || "")) st.sel = ".hb-row2 .navgrp";
    if (st.t === "So arbeiten Sie heute") {
      st.sel = ".hb-row2 .controls";
      st.x = "Oben in der Leiste stellen Sie jederzeit mit einem Klick ein, wie Sie arbeiten: <b>Niveau</b> (Basis, Standard oder Experte), <b>Sprache</b> („vereinfacht“ erklärt alles in kurzen Sätzen), <b>Umfang</b> (kompakt heißt weniger Pflichtaufgaben) und <b>Dauer</b>. Links steht immer das Einfachere. Ihre Lehrkraft sagt Ihnen, was heute gilt.";
    }
  });

  /* ---------- Befund 17: Klick auf eine andere Lerneinheit der Reihe ----------
     Statt einer kurzen Einblendung ein kleines Fenster: wo die Lerneinheit in Moodle liegt, und auf Wunsch Fenster schließen. */
  ACT.soloseg = function (el) {
    var b = el.dataset.id, ro = reiheOf(b), m = sheetMeta(b);
    if (b === CFG.sheet) { toast("Hier sind Sie gerade: " + b.split("-")[1] + " " + m.titel); return; }
    var pop = false; try { pop = !!window.opener && !window.opener.closed; } catch (e) { pop = false; }
    var h = '<div class="so13"><h3>' + esc(b.split("-")[1] + " " + m.titel) + (m.ds === "Reserve" ? ' <span class="res13">Reserve</span>' : "") + "</h3>" +
      "<p>Diese Lerneinheit öffnen Sie in Moodle im Abschnitt <b>„" + esc(ro ? moodleAbschnitt(ro) : "") + "“</b>, sobald Ihre Lehrkraft sie freigibt.</p>" +
      (m.ds === "Reserve" ? '<p class="tier-note">Diese Lerneinheit ist eine Reserve. Sie kommt nur dran, wenn im Schuljahr Zeit bleibt.</p>' : "") +
      '<p class="tier-note">Ihre Antworten in dieser Lerneinheit sind gespeichert.</p><div class="actions">' +
      (pop ? '<button class="btn primary" data-act="close13">Fenster schließen und zurück zu Moodle</button>' : "") +
      '<button class="btn' + (pop ? "" : " primary") + '" data-act="closemodal">Hier bleiben</button></div></div>';
    modal(h);
  };
  ACT.close13 = function () {
    try { saveNow(); } catch (e) { /* weiter */ }
    try { if (window.SCORM && SCORM.active()) SCORM.flush(); } catch (e) { /* weiter */ }
    window.close(); // Moodle hat das Fenster geöffnet, daher darf es sich selbst schließen; Moodle beendet die Sitzung beim Schließen
    setTimeout(function () { if (!window.closed) { closeOverlays(); toast("Das Fenster ließ sich nicht selbst schließen. Bitte oben rechts mit ✕ schließen."); } }, 500);
  };

  /* ---------- Befund 5: Prozentwert als Bewertung an Moodle ----------
     Moodle trägt den Prozentwert der Punkte (0 bis 100) in die Bewertungen ein (für Lernende verborgen). So sieht die
     Lehrkraft dort, wer die Belohnungsschwelle erreicht hat, ohne Prüfcodes nachzurechnen. */
  var score13Last = null;
  function score13() {
    if (!window.SCORM || !SCORM.active() || !CFG.sheet || !D[CFG.sheet] || !ptOn()) return;
    var pct; try { pct = ptStand(CFG.sheet).pct; } catch (e) { return; }
    if (typeof pct !== "number" || pct === score13Last) return;
    if (score13Last === null) {
      // Wer das Paket nur öffnet, bekommt noch keine 0 im Bewertungsbuch (dort steht dann „–“).
      var alt = SCORM.get("cmi.core.score.raw");
      if (pct === 0 && (alt === "" || alt == null)) return;
      if (alt !== "" && alt != null && +alt === pct) { score13Last = pct; return; }
      SCORM.set("cmi.core.score.min", "0"); SCORM.set("cmi.core.score.max", "100");
    }
    if (SCORM.set("cmi.core.score.raw", String(pct))) score13Last = pct;
  }

  /* ---------- Neu B: Fachbegriffe (Glossar) ----------
     Auf Bildschirmen ab 1650 Pixel Breite ist die Seite vergrößert (html { zoom }). Die Erklärung landete dort weit unter dem
     Begriff, also praktisch unsichtbar – es „passierte nichts“. Jetzt sitzt sie direkt am Begriff (bei Platzmangel darüber).
     Überfahren zeigt die Erklärung, ein Klick (oder Enter) hält sie offen; Esc, ✕ oder ein Klick daneben schließt sie. */
  var popEl13 = null, popPin13 = false, popQuiet13 = null; // popQuiet13: gerade geschlossen – Fokus darauf öffnet nicht gleich wieder
  function showPop(el, pin) {
    if (!pin && el === popQuiet13) return;
    popQuiet13 = null;
    if (pop && popEl13 === el) { if (pin && !popPin13) { popPin13 = true; pop.classList.add("pinned"); } return; }
    popClose13();
    var term = el.dataset.term, txt = C.glossar[term]; if (!txt) return;
    pop = document.createElement("div"); pop.className = "term-pop" + (pin ? " pinned" : ""); pop.id = "term-pop"; pop.setAttribute("role", "tooltip");
    pop.innerHTML = "<b>" + esc(term) + ":</b> " + esc(txt) + '<button class="tp13-x" data-act="popzu" aria-label="Erklärung schließen" title="Schließen">✕</button>';
    document.body.appendChild(pop); popAt = Date.now(); popEl13 = el; popPin13 = !!pin;
    el.setAttribute("aria-describedby", "term-pop");
    var z = zf13(), r = el.getBoundingClientRect(), pw = pop.offsetWidth * z, ph = pop.offsetHeight * z, vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var left = Math.max(8, Math.min(r.left, vw - pw - 8)), top = r.bottom + 6;
    if (top + ph > vh - 8 && r.top - ph - 6 >= 8) top = r.top - ph - 6;
    pop.style.left = ((left + window.scrollX) / z) + "px"; pop.style.top = ((top + window.scrollY) / z) + "px";
  }
  function popClose13() {
    if (popEl13) popEl13.removeAttribute("aria-describedby");
    if (pop) pop.remove();
    pop = null; popEl13 = null; popPin13 = false;
  }
  function hidePop() { if (popPin13) return; popClose13(); }
  function popZu13() { var el = popEl13; popClose13(); popQuiet13 = el; if (el && document.activeElement !== el && el.focus) el.focus(); }
  ACT.popzu = popZu13;
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(".term");
    if (t) { showPop(t, true); return; }
    if (popPin13 && !(e.target.closest && e.target.closest(".term-pop"))) popClose13();
  }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && pop) { popZu13(); return; }
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("term")) { e.preventDefault(); showPop(e.target, true); }
  });
  document.addEventListener("focusout", function (e) {
    if (e.target === popQuiet13) popQuiet13 = null;
    if (popEl13 && e.target === popEl13 && !popPin13) popClose13();
  });
  document.addEventListener("mouseout", function (e) {
    if (popQuiet13 && e.target === popQuiet13 && !popQuiet13.contains(e.relatedTarget)) popQuiet13 = null;
  });

  /* ---------- Neu A: weiche Aufklapp-Animation ----------
     Auf- und Zuklappen (alle <details>) gleitet in gut einer Viertelsekunde statt zu springen. Wer in den Systemeinstellungen
     „Bewegung reduzieren“ gewählt hat, bekommt wie bisher sofortiges Auf- und Zuklappen. */
  function anim13(d, want) {
    var from = d.offsetHeight;
    if (d.__a13) { d.__a13.onfinish = null; d.__a13.cancel(); d.__a13 = null; }
    var wasOpen = d.open;
    d.open = false; var closedH = d.offsetHeight;
    d.open = true; var openH = d.offsetHeight;
    if (!wasOpen && !want) { d.open = false; return; }
    if (!closedH || !openH || openH === closedH) { d.open = want; return; }
    var to = want ? openH : closedH;
    if (!d.__a13run) from = want ? closedH : openH;
    d.__a13want = want; d.__a13run = true;
    d.style.overflow = "hidden";
    var a = d.animate([{ height: from + "px" }, { height: to + "px" }], { duration: Math.round(Math.min(360, 170 + Math.abs(to - from) * 0.12)), easing: "cubic-bezier(.25,.8,.25,1)" });
    d.__a13 = a;
    a.onfinish = function () { d.__a13 = null; d.__a13run = false; d.__a13want = null; d.style.overflow = ""; if (!want) d.open = false; };
  }
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (e.button && e.button !== 0)) return;
    var s = e.target.closest && e.target.closest("summary"); if (!s) return;
    var d = s.parentElement; if (!d || d.tagName !== "DETAILS" || d.querySelector(":scope > summary") !== s) return;
    var ia = e.target.closest("a, button, input, select, textarea, label, [data-act], .term"); if (ia && s.contains(ia)) return;
    if (rm13() || printing || !d.animate || d.classList.contains("anim13-aus")) return;
    e.preventDefault();
    var want = d.__a13run ? !d.__a13want : !d.open;
    anim13(d, want);
    keepPlace14(s);
    if (want) fadeIn14(d);
  });
  /* Version 14: Die angeklickte Überschrift bleibt beim Auf- und Zuklappen an ihrer Stelle im Fenster.
     Verschiebt sich die Seite (z. B. weil sich die Kopfzeile ändert oder Inhalt darüber neu gezeichnet wird), wird nachgeführt. */
  function keepPlace14(s) {
    var t0 = s.getBoundingClientRect().top, t1 = performance.now();
    (function f() {
      if (!document.contains(s)) return;
      var dy = s.getBoundingClientRect().top - t0;
      if (Math.abs(dy) > 0.5) window.scrollBy(0, dy);
      if (performance.now() - t1 < 520) requestAnimationFrame(f);
    })();
  }
  /* Der neue Inhalt blendet sanft ein, statt plötzlich dazustehen */
  function fadeIn14(d) {
    Array.prototype.forEach.call(d.children, function (c) {
      if (c.tagName === "SUMMARY" || !c.animate) return;
      c.animate([{ opacity: 0, transform: "translateY(-4px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" });
    });
  }

  /* ---------- nach jedem Aufbau der Lerneinheit ---------- */
  /* Zugänglichkeit (aus der Prüfung mit axe): Eingabefelder ohne Beschriftung bekommen die Frage als Namen,
     Ausgabefelder mit Bildlaufleiste sind mit der Tastatur erreichbar */
  function a11y13() {
    document.querySelectorAll("main textarea:not([aria-label]):not([aria-labelledby]), main input:not([type=hidden]):not([aria-label]):not([aria-labelledby])").forEach(function (el) {
      if (el.labels && el.labels.length) return;
      var nm = "";
      if (el.classList.contains("jl-ta")) nm = "Java-Code";
      else {
        var it = el.closest(".item"), q = it && it.querySelector(".q");
        nm = (q ? q.textContent : "") || el.getAttribute("placeholder") || "";
        if (!nm) { var t = el.closest(".task"), h4 = t && t.querySelector(".task-head h4"); nm = h4 ? h4.textContent : "Antwort"; }
      }
      el.setAttribute("aria-label", nm.replace(/\s+/g, " ").trim().slice(0, 140));
    });
    document.querySelectorAll(".terminal > pre:not([tabindex]), main .tbl:not([tabindex])").forEach(function (p) {
      if (p.scrollHeight > p.clientHeight + 2 || p.scrollWidth > p.clientWidth + 2) { p.setAttribute("tabindex", "0"); if (p.classList.contains("tbl")) { p.setAttribute("role", "region"); p.setAttribute("aria-label", "Tabelle, mit den Pfeiltasten verschiebbar"); } }
    });
  }
  function v13After(id) {
    if (window.JLAB) JLAB.einfach = S.p.s === 1 && !teacher(); // Befund 11: Fehlermeldungen zuerst auf Deutsch
    dd13(id);
    a11y13();
    setTimeout(a11y13, 400); // Code-Fenster entstehen kurz nach dem Aufbau
    if (teacher()) nrTeacher13(id);
    headerHeight();
  }
  // Einzelne Aufgaben werden nach jeder Eingabe neu gezeichnet (rerenderTask). Damit Tastaturbedienung, Beschriftungen und
  // die Lehrkraft-Nummern danach nicht fehlen, laufen dd13/a11y13/nrTeacher13 nach jeder Änderung im Inhalt kurz noch einmal.
  if (typeof MutationObserver !== "undefined") {
    var mo13 = null;
    new MutationObserver(function () {
      clearTimeout(mo13);
      mo13 = setTimeout(function () { var id = currentSheet(); if (!id) return; dd13(id); a11y13(); if (teacher()) nrTeacher13(id); }, 80);
    }).observe(app, { childList: true, subtree: true });
  }
  /* ==== v13 END ==== */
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
  route();
})();
