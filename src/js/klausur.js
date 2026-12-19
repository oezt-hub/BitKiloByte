/* ==========================================================
   Klausurgenerator: Themen nach Blättern ankreuzen → Klausur (135 Min., 100 Punkte)
   und Musterlösung als Word-Dateien im Aufbau der Vorlage (quellen/Klausur_Vorlage.docx).
   ========================================================== */
(function () {
  "use strict";
  var ZIEL = { I: 0.30, II: 0.45, III: 0.25 }, MIN_PRO_PKT = 1.35, PUNKTE = 100, DAUER = 135;
  var BLOECKE = [
    { id: "J1", titel: "Klassen, Objekte und Datentypen", s: ["12.1-E01", "12.1-E02", "12.1-E05"] },
    { id: "J2", titel: "Java-Programme: Ausgabe und Eingabe", s: ["12.1-E03", "12.1-E04"] },
    { id: "J3", titel: "Methoden und Datenkapselung", s: ["12.1-E07", "12.1-E08", "12.1-E09"] },
    { id: "J4", titel: "Kontrollstrukturen", s: ["12.1-E10", "12.1-E11", "12.1-E12", "12.1-E12b"] },
    { id: "J5", titel: "Lagerverwaltung: Assoziation, Arrays und ArrayList", s: ["12.1-E13", "12.1-E21", "12.1-E15", "12.1-E16", "12.1-E14"] },
    { id: "J6", titel: "Vererbung", s: ["12.1-E17", "12.1-E18"] },
    { id: "J7", titel: "Robuste Programme und Oberflächen", s: ["12.1-E19", "12.1-E20", "12.1-E22"] },
    { id: "D1", titel: "Datenbankentwurf", s: ["12.2-E01", "12.2-E02", "12.2-E03", "12.2-E04", "12.2-E05"] },
    { id: "D2", titel: "SQL: anlegen, pflegen, abfragen", s: ["12.2-E07", "12.2-E08", "12.2-E09", "12.2-E10"] },
    { id: "D3", titel: "SQL: Kennzahlen und Verknüpfungen", s: ["12.2-E11", "12.2-E12", "12.2-E13", "12.2-E14"] }];
  function blockOf(sid) { for (var i = 0; i < BLOECKE.length; i++) if (BLOECKE[i].s.indexOf(sid) >= 0) return BLOECKE[i]; return null; }
  var st = { sel: {}, nr: 1, datum: "", seed: 0, k: null };
  try { var sv = JSON.parse(localStorage.getItem("bb-klausur") || "null"); if (sv) { st.sel = sv.sel || {}; st.nr = sv.nr || 1; st.datum = sv.datum || ""; } } catch (e) { /* */ }
  function keep() { try { localStorage.setItem("bb-klausur", JSON.stringify({ sel: st.sel, nr: st.nr, datum: st.datum })); } catch (e) { /* */ } }

  /* ---------- Zusammenstellen ---------- */
  function order() { var B = window.BB, out = []; B.C.halbjahre.forEach(function (h) { h.reihen.forEach(function (r) { r.blaetter.forEach(function (b) { out.push(b); }); }); }); return out; }
  function zusammenstellen(sel, seed) {
    var K = window.KPOOL, R = K.rng(seed), ord = order(), maxI = Math.max.apply(null, sel.map(function (s) { return ord.indexOf(s); }));
    var arten = K.arten.filter(function (a) { return sel.indexOf(a.sheets[0]) >= 0 && a.sheets.every(function (s) { return ord.indexOf(s) <= maxI; }); });
    // Szenario je Themenblock (Teil), ohne Wiederholung
    var javaSz = shuffle(R, K.java), dbSz = shuffle(R, K.db), szen = {}, ji = 0, di = 0;
    BLOECKE.forEach(function (b) { szen[b.id] = b.id.charAt(0) === "J" ? javaSz[ji++ % javaSz.length] : dbSz[di++ % dbSz.length]; });
    var used = Object.keys(szen).map(function (k) { return szen[k]; });
    function eigenSz(a, b) { var pool = a.kind === "db" ? dbSz : javaSz, frei = pool.filter(function (z) { return used.indexOf(z) < 0; }); return frei.length ? pick(R, frei) : pick(R, pool.filter(function (z) { return z !== szen[b.id]; })); }
    // Vielfalt: Jede Zusammenstellung nutzt eine zufällige Auswahl der Aufgabenarten (jedes Blatt behält mindestens zwei)
    var proBlatt = {}, proAfb = {}; arten.forEach(function (a) { var s = a.sheets[0]; proBlatt[s] = (proBlatt[s] || 0) + 1; proAfb[s + a.afb] = (proAfb[s + a.afb] || 0) + 1; });
    if (arten.length >= 10) arten = shuffle(R, arten).filter(function (a) {
      var s = a.sheets[0];
      if (proBlatt[s] > 2 && proAfb[s + a.afb] > 1 && R() < 0.3) { proBlatt[s]--; proAfb[s + a.afb]--; return false; }
      return true;
    });
    var kand = [];
    arten.forEach(function (a) {
      var b = blockOf(a.sheets[0]);
      [0, 1].forEach(function (k) {
        var eig = a.eigen || k === 1, sz = eig ? eigenSz(a, b) : szen[b.id], t = a.gen(R, sz);
        if (eig) t.vor = [{ t: "b", x: sz.firma }].concat(t.vor || []);
        t.art = a; t.block = b; t.zweit = k === 1; kand.push(t);
      });
    });
    function score(S) {
      var sum = 0, af = { I: 0, II: 0, III: 0 }, cov = {};
      S.forEach(function (t) { sum += t.pkt; af[t.art.afb] += t.pkt; t.art.sheets.forEach(function (s) { cov[s] = 1; }); });
      var sc = Math.abs(sum - PUNKTE) * 3;
      if (sum) Object.keys(ZIEL).forEach(function (k) { sc += Math.abs(af[k] / sum - ZIEL[k]) * 170; });
      sel.forEach(function (s) { if (!cov[s] && kand.some(function (t) { return t.art.sheets[0] === s; })) sc += 12; });
      if (S.length > 12) sc += (S.length - 12) * 10; if (S.length < 7) sc += (7 - S.length) * 6;
      var arts = {}, keys = {}; S.forEach(function (t) { arts[t.art.art] = (arts[t.art.art] || 0) + 1; keys[t.art.key] = (keys[t.art.key] || 0) + 1; });
      Object.keys(arts).forEach(function (k) { if (arts[k] > 3) sc += (arts[k] - 3) * 4; });
      Object.keys(keys).forEach(function (k) { if (keys[k] > 1) sc += (keys[k] - 1) * 25; });
      return sc;
    }
    function suche() {
      var S = [];
      shuffle(R, sel).forEach(function (s) {
        if (S.some(function (t) { return t.art.sheets[0] === s; })) return;
        var c = shuffle(R, kand.filter(function (t) { return t.art.sheets[0] === s && S.indexOf(t) < 0; }));
        if (c.length) { c.sort(function (a, b) { return score(S.concat([a])) - score(S.concat([b])); }); S.push(c[0]); }
      });
      for (var it = 0; it < 900; it++) {
        var cur = score(S), move = R(), T = S.slice(), rest = kand.filter(function (t) { return S.indexOf(t) < 0; });
        if (move < 0.34 && rest.length) T.push(pick(R, rest));
        else if (move < 0.6 && T.length > 1) T.splice(Math.floor(R() * T.length), 1);
        else if (rest.length && T.length) T[Math.floor(R() * T.length)] = pick(R, rest);
        if (score(T) < cur) S = T;
      }
      return S;
    }
    var S = null;
    for (var lauf = 0; lauf < 3; lauf++) { var T2 = suche(); if (!S || score(T2) < score(S)) S = T2; }
    return { tasks: ordne(S), alle: kand, sel: sel, szen: szen };
  }
  function ordne(S) {
    var ord = order(), afbN = { I: 1, II: 2, III: 3 };
    return S.slice().sort(function (a, b) {
      return BLOECKE.indexOf(a.block) - BLOECKE.indexOf(b.block) || afbN[a.art.afb] - afbN[b.art.afb] || ord.indexOf(a.art.sheets[0]) - ord.indexOf(b.art.sheets[0]);
    });
  }
  function skalieren(tasks) { // genau 100 Punkte, ganzzahlig je Aufgabe, Teilpunkte in halben Punkten
    var sum = tasks.reduce(function (s, t) { return s + t.pkt; }, 0), f = PUNKTE / sum;
    var raw = tasks.map(function (t) { return t.pkt * f; }), base = raw.map(Math.floor), rest = PUNKTE - base.reduce(function (s, x) { return s + x; }, 0);
    raw.map(function (x, i) { return [x - base[i], i]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, rest).forEach(function (x) { base[x[1]]++; });
    tasks.forEach(function (t, i) {
      t.p = base[i]; var g = t.ew.reduce(function (s, x) { return s + x[1]; }, 0);
      t.ewS = t.ew.map(function (x) { return [x[0], Math.round(x[1] * t.p / g * 2) / 2]; });
      var d = t.p - t.ewS.reduce(function (s, x) { return s + x[1]; }, 0), big = 0;
      t.ewS.forEach(function (x, j) { if (x[1] > t.ewS[big][1]) big = j; }); t.ewS[big][1] = Math.round((t.ewS[big][1] + d) * 2) / 2;
    });
    var teil = 0, last = null, n = 0;
    tasks.forEach(function (t) { if (t.block !== last) { teil++; n = 0; last = t.block; } n++; t.teil = teil; t.nr = teil + "." + n; });
    return tasks;
  }
  function shuffle(R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function pick(R, a) { return a[Math.floor(R() * a.length)]; }
  function verteilung(tasks) { var af = { I: 0, II: 0, III: 0 }; tasks.forEach(function (t) { af[t.art.afb] += t.p; }); return af; }

  /* ---------- Word (docx) ---------- */
  function x(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var RCODE = '<w:rFonts w:ascii="Courier New" w:hAnsi="Courier New" w:cs="Courier New"/>';
  function runs(text, base) {
    base = base || "";
    return String(text).split(/(`[^`]+`|\*\*[^*]+\*\*|<u>[^<]+<\/u>)/).filter(function (p) { return p !== ""; }).map(function (p) {
      var rpr = base, t = p;
      if (/^`.*`$/.test(p)) { t = p.slice(1, -1); rpr = RCODE + base; }
      else if (/^\*\*.*\*\*$/.test(p)) { t = p.slice(2, -2); rpr = "<w:b/><w:bCs/>" + base; }
      else if (/^<u>/.test(p)) { t = p.replace(/<\/?u>/g, ""); rpr = '<w:u w:val="single"/>' + base; }
      return "<w:r>" + (rpr ? "<w:rPr>" + rpr + "</w:rPr>" : "") + '<w:t xml:space="preserve">' + x(t) + "</w:t></w:r>";
    }).join("");
  }
  function P(text, o) {
    o = o || {}; var ppr = (o.keep ? "<w:keepNext/>" : "") + (o.tabs ? '<w:tabs><w:tab w:val="right" w:pos="10460"/></w:tabs>' : "") + '<w:spacing w:after="' + (o.after == null ? 0 : o.after) + '"' + (o.before ? ' w:before="' + o.before + '"' : "") + "/>" + (o.jc ? '<w:jc w:val="' + o.jc + '"/>' : '<w:jc w:val="left"/>');
    return "<w:p><w:pPr>" + (o.style ? '<w:pStyle w:val="' + o.style + '"/>' : "") + ppr + "</w:pPr>" + runs(text, o.b ? "<w:b/><w:bCs/>" : (o.rpr || "")) + (o.tail || "") + "</w:p>";
  }
  function leer() { return '<w:p><w:pPr><w:spacing w:after="0"/></w:pPr></w:p>'; }
  function codeP(line) { return '<w:p><w:pPr><w:keepNext/><w:spacing w:after="0"/><w:jc w:val="left"/><w:rPr>' + RCODE + '<w:sz w:val="18"/><w:szCs w:val="18"/></w:rPr></w:pPr><w:r><w:rPr>' + RCODE + '<w:sz w:val="18"/><w:szCs w:val="18"/></w:rPr><w:t xml:space="preserve">' + x(line) + "</w:t></w:r></w:p>"; }
  function liP(text, num) { return '<w:p><w:pPr><w:pStyle w:val="Listenabsatz"/>' + (num ? "" : '<w:numPr><w:ilvl w:val="1"/><w:numId w:val="3"/></w:numPr>') + '<w:spacing w:after="0"/><w:ind w:left="284" w:hanging="284"/><w:jc w:val="left"/></w:pPr>' + runs((num ? num + " " : "") + text) + "</w:p>"; }
  function tbl(grid, rowsXml, center) { return '<w:tbl><w:tblPr><w:tblStyle w:val="Tabellenraster"/><w:tblW w:w="0" w:type="auto"/>' + (center ? '<w:jc w:val="center"/>' : "") + '<w:tblLook w:val="04A0" w:firstRow="1" w:lastRow="0" w:firstColumn="1" w:lastColumn="0" w:noHBand="0" w:noVBand="1"/></w:tblPr><w:tblGrid>' + grid.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join("") + "</w:tblGrid>" + rowsXml + "</w:tbl>"; }
  function tc(w, inner, fill) { return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' + (fill ? '<w:shd w:val="clear" w:color="auto" w:fill="' + fill + '"/>' : "") + "</w:tcPr>" + (inner || '<w:p><w:pPr><w:spacing w:before="120"/></w:pPr></w:p>') + "</w:tc>"; }
  function tr(cells, center) { return "<w:tr><w:trPr><w:cantSplit/>" + (center ? '<w:jc w:val="center"/>' : "") + "</w:trPr>" + cells + "</w:tr>"; }
  function cellText(c) {
    var s = String(c == null ? "" : c); if (s === "") return null;
    return s.split("\n").map(function (l) { return /^`[^`]*`$/.test(l) ? '<w:p><w:pPr><w:jc w:val="left"/></w:pPr><w:r><w:rPr>' + RCODE + '<w:sz w:val="18"/><w:szCs w:val="18"/></w:rPr><w:t xml:space="preserve">' + x(l.slice(1, -1)) + "</w:t></w:r></w:p>" : '<w:p><w:pPr><w:jc w:val="left"/></w:pPr>' + runs(l) + "</w:p>"; }).join("");
  }
  function grid(b) { var n = b.head.length; return b.w && b.w.length === n ? b.w : Array.apply(null, Array(n)).map(function () { return Math.floor(10456 / n); }); }
  function blockXml(b) {
    switch (b.t) {
      case "p": return P(b.x);
      case "b": return P(b.x, { b: true });
      case "ul": return b.items.map(function (i) { return liP(i); }).join("");
      case "ol": return b.items.map(function (i, k) { return liP(i, (k + 1) + ")"); }).join("");
      case "code": return b.x.split("\n").map(codeP).join("") + leer();
      case "uml":
        var W = 5200, m = function (l) { return '<w:p><w:pPr><w:jc w:val="left"/></w:pPr><w:r><w:rPr>' + RCODE + '<w:sz w:val="18"/><w:szCs w:val="18"/></w:rPr><w:t xml:space="preserve">' + x(l) + "</w:t></w:r></w:p>"; };
        return tbl([W], tr(tc(W, '<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:rPr><w:b/><w:bCs/><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr><w:t>' + x(b.name) + "</w:t></w:r></w:p>", "F2F2F2"), true) +
          tr(tc(W, b.attrs.map(m).join("") || null), true) + tr(tc(W, (b.meths || []).map(m).join("") || null), true), true) + leer();
      case "nsd":
        var nsP = function (t, o) { o = o || {}; return '<w:p><w:pPr><w:spacing w:before="40" w:after="40"/>' + (o.c ? '<w:jc w:val="center"/>' : "") + '</w:pPr><w:r><w:rPr>' + (o.b ? "<w:b/>" : "") + '<w:sz w:val="19"/></w:rPr><w:t xml:space="preserve">' + x(t) + "</w:t></w:r></w:p>"; };
        var nsT = function (list, w) {
          if (!list.length) list = ["∅"];
          return tbl([w], list.map(function (e) {
            if (typeof e === "string") return tr(tc(w, nsP(e)));
            if (e.if) { var h = Math.floor(w / 2); return tr(tc(w, nsP(e.if + " ?", { c: true, b: true }) + tbl([h, w - h], tr(tc(h, nsP("ja", { c: true }) + nsT(e.then || [], h - 120)) + tc(w - h, nsP("nein", { c: true }) + nsT(e["else"] || [], w - h - 120))), false) + leer(), "EEF3FF")); }
            if (e.while || e.for) return tr(tc(w, nsP(e.while ? "solange " + e.while : e.for, { b: true }) + tbl([360, w - 360], tr(tc(360, null) + tc(w - 360, nsT(e.body, w - 480))), false) + leer(), "FFF7E0"));
            if (e.do) return tr(tc(w, tbl([360, w - 360], tr(tc(360, null) + tc(w - 360, nsT(e.do, w - 480))), false) + nsP("solange " + e.until, { b: true }), "FFF7E0"));
            if (e.switch) { var n = e.cases.length, cw = Math.floor(w / n); return tr(tc(w, nsP(e.switch, { c: true, b: true }) + tbl(e.cases.map(function () { return cw; }), tr(e.cases.map(function (c) { return tc(cw, nsP(c[0], { c: true }) + nsT(c[1], cw - 120)); }).join("")), false) + leer(), "EEF3FF")); }
            return "";
          }).join(""), false);
        };
        return (b.title ? P(b.title, { b: true }) : "") + nsT(b.body, 8000) + leer();
      case "tab":
        var g = grid(b);
        return (b.titel ? P(b.titel, { b: true, keep: true }) : "") + tbl(g, tr(b.head.map(function (h, i) { return tc(g[i], '<w:p><w:pPr><w:jc w:val="left"/></w:pPr>' + runs(h, "<w:b/><w:bCs/>") + "</w:p>", "D9E2F3"); }).join("")) +
          b.rows.map(function (r) { return tr(r.map(function (c, i) { return tc(g[i], cellText(c)); }).join("")); }).join("")) + leer();
      default: return "";
    }
  }
  function box(n, inner) { return tbl([10456], "<w:tr><w:trPr><w:cantSplit/></w:trPr>" + tc(10456, inner || Array.apply(null, Array(Math.max(4, n))).map(function () { return '<w:p><w:pPr><w:rPr><w:b/><w:bCs/></w:rPr></w:pPr></w:p>'; }).join("")) + "</w:tr>"); }
  function ewTable(t) {
    var g = [7656, 1400, 1400];
    return tbl(g, tr([["Erwartungshorizont", "max. Pkt.", "err. Pkt."]][0].map(function (h, i) { return tc(g[i], '<w:p><w:pPr><w:jc w:val="left"/></w:pPr>' + runs(h, "<w:b/><w:bCs/>") + "</w:p>", "D9E2F3"); }).join("")) +
      t.ewS.map(function (e) { return tr(tc(g[0], cellText(e[0])) + tc(g[1], cellText(String(e[1]).replace(".", ","))) + tc(g[2], null)); }).join("") +
      tr(tc(g[0], P("Summe Aufgabe " + t.nr, { b: true })) + tc(g[1], P(String(t.p), { b: true })) + tc(g[2], null)));
  }
  function aufgabeXml(t, loesung) {
    var h = P(t.nr + " " + t.a, { b: true, keep: true, tabs: true, tail: '<w:r><w:rPr><w:b/><w:bCs/></w:rPr><w:tab/><w:t xml:space="preserve">[      / ' + t.p + " Punkte]</w:t></w:r>" });
    var fill = (t.nach || []).filter(function (b) { return b.t === "tab"; }).length > 0;
    (t.nach || []).forEach(function (b) { if (!(loesung && b.t === "tab")) h += blockXml(b); });
    if (loesung) {
      var inner = (t.lsg || []).map(blockXml).join("");
      h += fill ? inner : box(0, inner || null);
      h += leer() + ewTable(t);
    } else if (!fill) h += box(t.box || 8);
    return h + leer();
  }
  function istGleich(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function teilXml(teil, tasks, loesung) {
    var t0 = tasks[0], h = "";
    h += P(teil + ". Teil: " + t0.block.titel, { style: "berschrift1" });
    h += leer();
    var kontext = t0.kontext;
    if (kontext) kontext.forEach(function (b) { h += blockXml(b); });
    var gezeigt = [];
    tasks.forEach(function (t) {
      (t.vor || []).forEach(function (b) {
        if ((b.t === "uml" || b.t === "tab") && gezeigt.some(function (g) { return istGleich(g, b); })) { h += P("(" + (b.t === "uml" ? "Klassendiagramm " + b.name : b.titel || "Tabelle") + " siehe oben)"); return; }
        if (b.t === "uml" || b.t === "tab") gezeigt.push(b);
        h += blockXml(b);
      });
      h += aufgabeXml(t, loesung);
    });
    return h;
  }
  function kontexte(K) {
    var teile = {};
    K.tasks.forEach(function (t) { (teile[t.teil] = teile[t.teil] || []).push(t); });
    Object.keys(teile).forEach(function (n) {
      var ts = teile[n], b = ts[0].block, sz = K.szen[b.id], db = b.id.charAt(0) === "D";
      var sqlNeeded = ts.some(function (t) { return t.art.kind === "db" && /select|ergebnis|and-or|aggregat|groupby|where-having|join|left|dml/.test(t.art.key); });
      ts[0].kontext = [{ t: "b", x: sz.firma }, { t: "p", x: db ? sz.kurz + (sqlNeeded ? " Für die folgenden Aufgaben gilt dieser Datenbankauszug:" : "") : sz.kurz + " Das Entwicklungsteam entwickelt dafür eine eigene Software." }];
      if (db && sqlNeeded) { var KP = window.KPOOL; ts[0].kontext.push({ t: "p", x: "Relationenmodell: " + KP.rm(sz).join("; ") }, KP.dbTab(sz.P), KP.dbTab(sz.I), KP.dbTab(sz.K)); }
    });
    return teile;
  }
  function themen(K) { var B = window.BB; return K.sel.map(function (s) { return B.sheetMeta(s).titel; }).join(", "); }
  function documentXml(K, loesung) {
    var V = window.KLAUSUR_VORLAGE, teile = kontexte(K);
    var titel = (loesung ? "Musterlösung zu Klausur Nr. " : "Klausur Nr. ") + st.nr + ": Wirtschaftsinformatik";
    var zeilen = K.tasks.map(function (t) { return V.zeile.replace("{{NR}}", x(t.nr)).replace("{{PKT}}", String(t.p)); }).join("");
    var body = V.titel.replace("{{TITEL}}", x(titel)) + V.kopf.replace("{{THEMEN}}", x(themen(K))).replace("{{ZEILEN}}", zeilen).replace("{{SUMME}}", String(PUNKTE));
    Object.keys(teile).forEach(function (n) { body += teilXml(n, teile[n], loesung); });
    if (loesung) body += anhang(K);
    return V.start + body + V.ende;
  }
  function anhang(K) {
    var B = window.BB, af = verteilung(K.tasks), h = '<w:p><w:r><w:br w:type="page"/></w:r></w:p>' + P("Verteilung der Anforderungsbereiche", { style: "berschrift1" }) + leer();
    var g = [1400, 6256, 1400, 1400];
    h += tbl(g, tr(["Aufgabe", "Aufgabenart und Blätter", "AFB", "Punkte"].map(function (c, i) { return tc(g[i], P(c, { b: true }), "D9E2F3"); }).join("")) +
      K.tasks.map(function (t) { return tr(tc(g[0], cellText(t.nr)) + tc(g[1], cellText(t.titel + " (" + t.art.art + "; " + t.art.sheets.join(", ") + ")")) + tc(g[2], cellText(t.art.afb)) + tc(g[3], cellText(String(t.p)))); }).join("") +
      ["I", "II", "III"].map(function (a) { return tr(tc(g[0], P("AFB " + a, { b: true })) + tc(g[1], cellText({ I: "Reproduktion", II: "Reorganisation und Transfer", III: "Reflexion und Problemlösung" }[a] + " (Ziel " + Math.round(ZIEL[a] * 100) + " %)")) + tc(g[2], cellText(Math.round(af[a]) + " %")) + tc(g[3], cellText(String(af[a])))); }).join("")) + leer();
    h += P("Notenschlüssel (" + PUNKTE + " Punkte, Prozentgrenzen wie im Abitur)", { style: "berschrift1" }) + leer();
    var ns = B.C.notenschluessel || [], g2 = [2600, 2600, 2600, 2656];
    h += tbl(g2, tr(["Notenpunkte", "Note", "ab Prozent", "ab Punkten"].map(function (c, i) { return tc(g2[i], P(c, { b: true }), "D9E2F3"); }).join("")) +
      ns.map(function (n) { return tr(tc(g2[0], cellText(String(n[0]))) + tc(g2[1], cellText(String(n[2]))) + tc(g2[2], cellText(n[1] + " %")) + tc(g2[3], cellText(String(Math.ceil(n[1] * PUNKTE / 100 * 2) / 2).replace(".", ",")))); }).join(""));
    return h;
  }
  /* ZIP (ohne Kompression) */
  var CRC = (function () { var c, t = []; for (var n = 0; n < 256; n++) { c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u) { var c = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) {
    var enc = new TextEncoder(), parts = [], central = [], off = 0;
    function u16(v) { return [v & 255, (v >>> 8) & 255]; } function u32(v) { return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]; }
    files.forEach(function (f) {
      var name = enc.encode(f.name), data = typeof f.data === "string" ? enc.encode(f.data) : f.data, crc = crc32(data);
      var head = [].concat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0));
      parts.push(new Uint8Array(head), name, data);
      central.push([].concat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(off)), name);
      off += head.length + name.length + data.length;
    });
    var cdStart = off, cdLen = 0;
    central.forEach(function (c, i) { if (i % 2 === 0) { parts.push(new Uint8Array(c)); cdLen += c.length; } else { parts.push(c); cdLen += c.length; } });
    parts.push(new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length), u32(cdLen), u32(cdStart), u16(0))));
    return new Blob(parts, { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }
  function b64(s) { var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  function docx(K, loesung) {
    var V = window.KLAUSUR_VORLAGE, now = new Date().toISOString().replace(/\.\d+Z$/, "Z"), files = [];
    var titel = (loesung ? "Musterlösung zu Klausur Nr. " : "Klausur Nr. ") + st.nr + ": Wirtschaftsinformatik";
    files.push({ name: "[Content_Types].xml", data: V.files["[Content_Types].xml"] }, { name: "_rels/.rels", data: V.files["_rels/.rels"] });
    files.push({ name: "word/document.xml", data: documentXml(K, loesung) });
    Object.keys(V.files).forEach(function (n) {
      if (n === "[Content_Types].xml" || n === "_rels/.rels") return;
      var d = V.files[n];
      if (n === "word/header1.xml") d = d.replace("{{NR}}", String(st.nr));
      if (n === "docProps/core.xml") d = d.split("{{DATUM}}").join(now).replace("{{TITEL}}", x(titel));
      files.push({ name: n, data: d });
    });
    Object.keys(V.bin).forEach(function (n) { files.push({ name: n, data: b64(V.bin[n]) }); });
    return zip(files);
  }
  window.KLAUSUR_DOCX = { docx: docx, documentXml: documentXml, zip: zip };

  /* ---------- Vorschau (HTML) ---------- */
  function htmlBlock(b) {
    var B = window.BB, f = function (s) { return B.fmt(String(s).replace(/<u>([^<]+)<\/u>/g, "$1")); };
    switch (b.t) {
      case "p": return "<p>" + f(b.x) + "</p>";
      case "b": return "<p><b>" + B.esc(b.x) + "</b></p>";
      case "ul": return "<ul>" + b.items.map(function (i) { return "<li>" + f(i) + "</li>"; }).join("") + "</ul>";
      case "ol": return "<ol>" + b.items.map(function (i) { return "<li>" + f(i) + "</li>"; }).join("") + "</ol>";
      case "code": return '<div class="code"><pre>' + B.esc(b.x) + "</pre></div>";
      case "seq": if (B.seqSvg) return '<div class="kl-umlfig">' + B.seqSvg(b) + "</div>"; return "";
      case "nsd": if (B.nsdSvg) return '<div class="kl-umlfig">' + B.nsdSvg(b) + "</div>"; return "";
      case "uml": if (B.umlSvg) return '<div class="kl-umlfig">' + B.umlSvg(b) + "</div>"; return '<table class="kl-uml"><tr><th>' + B.esc(b.name) + "</th></tr><tr><td><pre>" + B.esc(b.attrs.join("\n")) + "</pre></td></tr><tr><td><pre>" + B.esc((b.meths || []).join("\n")) + "</pre></td></tr></table>";
      case "tab": return (b.titel ? "<p><b>" + B.esc(b.titel) + "</b></p>" : "") + '<div class="tbl"><table><thead><tr>' + b.head.map(function (h) { return "<th>" + f(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + b.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + f(c || " ") + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      default: return "";
    }
  }
  function vorschau(K, loesung) {
    var B = window.BB, teile = kontexte(K), h = "";
    Object.keys(teile).forEach(function (n) {
      var ts = teile[n]; h += "<h3>" + n + ". Teil: " + B.esc(ts[0].block.titel) + "</h3>" + (ts[0].kontext || []).map(htmlBlock).join("");
      ts.forEach(function (t) {
        h += (t.vor || []).map(htmlBlock).join("") + '<p class="kl-a"><b>' + B.esc(t.nr) + " " + B.fmt(t.a) + '</b><span class="kl-p">[ / ' + t.p + " Punkte]</span></p>" + (t.nach || []).map(htmlBlock).join("");
        if (loesung) h += '<div class="kl-lsg">' + (t.lsg || []).map(htmlBlock).join("") + '<table class="kl-ew">' + t.ewS.map(function (e) { return "<tr><td>" + B.fmt(e[0]) + "</td><td>" + String(e[1]).replace(".", ",") + "</td></tr>"; }).join("") + "</table></div>";
        else if (!(t.nach || []).some(function (b) { return b.t === "tab"; })) h += '<div class="kl-box" style="height:' + Math.min(260, (t.box || 8) * 12) + 'px"></div>';
      });
    });
    return h;
  }

  /* ---------- Seite ---------- */
  var letzte = null;
  function render(q) {
    var B = window.BB, app = B.app, esc = B.esc;
    document.title = "Klausur generieren – ByteBach";
    if (q && q.get("b")) { st.sel = {}; q.get("b").split(",").forEach(function (s) { st.sel[s] = 1; }); }
    var h = B.topbar([["Karte", "#karte"], ["Klausur generieren", "#klausur"]]) + '<main><div class="page-head"><h1>Klausur generieren</h1>' + B.pid("KLAUSUR") + "</div>";
    if (!B.teacher()) { app.innerHTML = h + '<section class="block"><p>Der Klausurgenerator steht im Lehrkraft-Modus zur Verfügung (⚙️ Einstellungen).</p></section></main>'; B.headerHeight(); return; }
    h += '<p class="lead">Kreuzen Sie die Blätter an, die die Klausur abdecken soll. Der Generator stellt daraus eine Klausur über ' + DAUER + " Minuten und " + PUNKTE + " Punkte zusammen: alle drei Anforderungsbereiche (Ziel: AFB I 30 %, II 45 %, III 25 %), verschiedene Aufgabenarten, lösbar mit Stift und Papier. Sie erhalten die Klausur und die Musterlösung mit Erwartungshorizont und Notenschlüssel als Word-Dateien im Aufbau Ihrer Vorlage.</p>";
    h += '<section class="block"><div class="block-head"><h2>1. Angaben</h2></div><div class="kl-form"><label>Klausur Nr. <input type="number" min="1" max="9" id="klNr" value="' + st.nr + '"></label><label>Kurs <b>' + esc(B.kurs()) + '</b></label><label>Prüfungszeit <b>' + DAUER + ' Minuten</b></label><label>Punkte <b>' + PUNKTE + "</b></label></div></section>";
    h += '<section class="block"><div class="block-head"><h2>2. Themen nach Blättern</h2><span class="spacer"></span><button class="btn small" data-act="klbisher">Bis heute behandelt (' + esc(B.kurs()) + ')</button><button class="btn small" data-act="klleer">Auswahl leeren</button></div>';
    var K = window.KPOOL;
    B.C.halbjahre.forEach(function (hj) {
      hj.reihen.forEach(function (r) {
        var ids = r.blaetter.filter(function (id) { return K.arten.some(function (a) { return a.sheets[0] === id; }); });
        if (!ids.length) return;
        h += '<div class="kl-reihe"><div class="kl-rh"><b>' + esc(hj.id) + " · " + (r.optional ? "Wenn Zeit bleibt: " : "Reihe " + r.nr + ": ") + esc(r.titel) + '</b><button class="btn small" data-act="klreihe" data-r="' + r.id + '">alle</button></div>';
        ids.forEach(function (id) {
          var sh = B.prepare(id) || {}, meta = B.sheetMeta(id), n = K.arten.filter(function (a) { return a.sheets[0] === id; }), sc = (B.P && B.P.schritte[id]) || {}, w = B.weeksOf(id);
          var themenL = (sh.info || []).map(function (s) { return String(typeof s.title === "object" ? s.title.s : s.title).replace(/[*`]/g, ""); });
          h += '<label class="kl-sheet"><input type="checkbox" data-kl="' + id + '"' + (st.sel[id] ? " checked" : "") + '><span class="kl-id">' + esc(id.split("-")[1]) + '</span><span class="kl-t"><b>' + esc(meta.titel) + "</b>" +
            '<small>' + (sc.a ? "Teilproblem: „" + esc(sc.a) + "“ · " : "") + (w.length ? "Plan: " + esc(w.map(function (x) { return B.weekLabel(x); }).join(", ")) : "nicht eingeplant") + " · " + n.length + " Aufgabenarten</small>" +
            '<details><summary>Was war das noch?</summary>' + (sh.ziel ? "<p><b>Ziel:</b> " + B.fmt(sh.ziel) + "</p>" : "") + (themenL.length ? "<p><b>Themen:</b> " + esc(themenL.join(" · ")) + "</p>" : "") +
            "<p><b>Aufgabenarten im Pool:</b> " + n.map(function (a) { return esc(a.art + " (AFB " + a.afb + ")"); }).join(", ") + "</p></details></span></label>";
        });
        h += "</div>";
      });
    });
    h += '<div class="actions"><button class="btn primary" data-act="klgen">📄 Klausur generieren</button>' + (letzte ? '<button class="btn" data-act="klneu">🎲 Neu würfeln</button>' : "") + "</div></section>";
    h += '<section class="block" id="klErg">' + (letzte ? ergebnis(letzte) : '<p class="tier-note">Noch keine Klausur erzeugt.</p>') + "</section>";
    h += formate();
    app.innerHTML = h + "</main>";
    B.headerHeight();
    document.getElementById("klNr").addEventListener("change", function (e) { st.nr = Math.max(1, parseInt(e.target.value, 10) || 1); keep(); });
    app.querySelectorAll("[data-kl]").forEach(function (c) { c.addEventListener("change", function () { if (c.checked) st.sel[c.dataset.kl] = 1; else delete st.sel[c.dataset.kl]; keep(); }); });
  }
  function ergebnis(K) {
    var B = window.BB, esc = B.esc, af = verteilung(K.tasks), sum = K.tasks.reduce(function (s, t) { return s + t.p; }, 0), min = Math.round(sum * MIN_PRO_PKT);
    var cov = {}; K.tasks.forEach(function (t) { t.art.sheets.forEach(function (s) { cov[s] = 1; }); });
    var offen = K.sel.filter(function (s) { return !cov[s]; });
    var h = '<div class="block-head"><h2>3. Ergebnis</h2></div>';
    h += '<div class="kl-sum"><span><b>' + K.tasks.length + "</b> Aufgaben</span><span><b>" + sum + "</b> Punkte</span><span>ca. <b>" + min + "</b> Min. Bearbeitungszeit (" + MIN_PRO_PKT.toString().replace(".", ",") + " Min./Punkt)</span><span><b>" + Object.keys(kontexte(K)).length + "</b> Teile</span></div>";
    var abw = ["I", "II", "III"].some(function (a) { return Math.abs(af[a] - ZIEL[a] * 100) > 8; });
    if (K.sel.length < 3 || abw) h += '<div class="box achtung"><span class="bt">Hinweis</span><p>' + (K.sel.length < 3 ? "Für eine Klausur über 135 Minuten sollten mindestens drei Blätter gewählt sein. " : "") + (abw ? "Die Verteilung auf die Anforderungsbereiche weicht vom Ziel ab, weil der Pool zu den gewählten Blättern nicht genug passende Aufgaben hat. Würfeln Sie neu oder wählen Sie weitere Blätter." : "") + "</p></div>";
    h += '<div class="kl-afb">' + ["I", "II", "III"].map(function (a) { return '<i class="a' + a.length + '" style="flex:' + af[a] + '">AFB ' + a + ": " + af[a] + " %</i>"; }).join("") + '</div><p class="tier-note">Ziel: AFB I 30 % · AFB II 45 % · AFB III 25 %' + (offen.length ? " · Nicht abgedeckt (zu viele Themen für 100 Punkte): " + offen.map(function (s) { return s.split("-")[1]; }).join(", ") : " · Alle gewählten Blätter sind abgedeckt.") + "</p>";
    h += '<div class="tbl"><table><thead><tr><th>Nr.</th><th>Aufgabe</th><th>Aufgabenart</th><th>Blatt</th><th>AFB</th><th>Punkte</th><th>Min.</th><th></th></tr></thead><tbody>' +
      K.tasks.map(function (t, i) { return "<tr><td><b>" + t.nr + "</b></td><td>" + esc(t.titel) + "</td><td>" + esc(t.art.art) + '</td><td class="mono">' + t.art.sheets.map(function (s) { return s.split("-")[1]; }).join(", ") + "</td><td>" + t.art.afb + "</td><td>" + t.p + "</td><td>" + Math.round(t.p * MIN_PRO_PKT) + '</td><td><button class="btn small" data-act="kltausch" data-i="' + i + '" title="Andere Aufgabe zum selben Blatt">↻</button></td></tr>'; }).join("") + "</tbody></table></div>";
    h += '<div class="actions"><button class="btn primary" data-act="kldocx" data-l="0">⬇ Klausur (Word)</button><button class="btn primary" data-act="kldocx" data-l="1">⬇ Musterlösung (Word)</button></div>';
    h += '<details class="more"><summary>Vorschau der Klausur</summary><div class="kl-prev">' + vorschau(K, false) + '</div></details><details class="more"><summary>Vorschau der Musterlösung</summary><div class="kl-prev">' + vorschau(K, true) + "</div></details>";
    return h;
  }
  function formate() {
    return '<section class="block"><div class="block-head"><h2>Welche Aufgabenformate eignen sich für Stift und Papier?</h2></div><div class="kl-fmt"><div><h3 class="sub" style="margin-top:0">Geeignet (im Pool)</h3><ul>' +
      "<li><b>Reproduzieren (AFB I):</b> Begriffe erläutern mit Beispiel aus dem Fall, Bereiche eines Diagramms beschreiben, Datentypen zuordnen und begründen, Bedingungen auswerten, Lückencode zum Scanner.</li>" +
      "<li><b>Analysieren (AFB II):</b> Konsolenausgabe bestimmen, Wertetabellen zu Schleifen, Ablauf von Methodenaufrufen, Inhalt einer Liste verfolgen, Ergebnis einer SQL-Abfrage auf einem abgedruckten Datenbankauszug bestimmen.</li>" +
      "<li><b>Modellieren und Implementieren (AFB II):</b> UML-Klassendiagramm aus einem Text, Klassen, Konstruktoren, Getter und Setter, Methoden mit Parametern, Mehrfachauswahl und Schleifen handschriftlich, Objektkarte, Struktogramm, Sequenzdiagramm, ER-Modell, Relationenmodell, CREATE TABLE, SQL-Abfragen.</li>" +
      "<li><b>Beurteilen und Problemlösen (AFB III):</b> Fehler finden, erklären und korrigieren, Testfälle mit Grenzwerten planen, Normalform bestimmen und begründen, Primärschlüssel beurteilen, Generalisierung entwerfen, Datensätze ohne Partner finden, WHERE und HAVING abgrenzen.</li></ul></div>" +
      '<div><h3 class="sub" style="margin-top:0">Nicht geeignet (nicht im Pool)</h3><ul><li>Alles, was einen Rechner braucht: Programme in BlueJ starten, debuggen, Abfragen im SQL-Labor testen.</li><li>Lange Programme (über etwa 25 Zeilen): Sie messen vor allem Schreibtempo.</li><li>Ergebnisse über große Datenmengen bestimmen: Fleißarbeit ohne Erkenntnisgewinn; die Auszüge haben höchstens neun Zeilen.</li><li>Oberflächen gestalten (Fenster bauen): Auf Papier bleibt nur Code lesen und den Ereignisablauf erklären.</li><li>Auswendiglernen seltener Bibliotheksmethoden: Verlangt werden nur Scanner, ArrayList (add, get, size, remove), equals und parseDouble.</li><li>Reines Ankreuzen: wenig Aussagekraft für AFB II und III.</li></ul></div></div>' +
      '<p class="tier-note">' + window.KPOOL.arten.length + " Aufgabenarten, " + window.KPOOL.java.length + " Java-Szenarien und " + window.KPOOL.db.length + " Datenbank-Szenarien mit wechselnden Werten. Jede Klausur wird neu zusammengestellt; Ergebnisse von SQL-Abfragen berechnet der Generator mit der eingebauten Datenbank.</p></section>";
  }
  function bisher() {
    var B = window.BB, out = {}, hsw = heuteSW();
    order().forEach(function (id) { var w = B.weeksOf(id); if (w.length && Math.min.apply(null, w) <= hsw && window.KPOOL.arten.some(function (a) { return a.sheets[0] === id; })) out[id] = 1; });
    return out;
  }
  function heuteSW() { var B = window.BB, d = new Date(), P = B.P; if (!P) return 40; if (B.hereSW) return B.hereSW();
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), day = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - day + 3); var yy = t.getUTCFullYear(), f = new Date(Date.UTC(yy, 0, 4)), kw = 1 + Math.round(((t - f) / 864e5 - 3 + ((f.getUTCDay() + 6) % 7)) / 7);
    for (var i = 0; i < P.wochen.length; i++) { var w = P.wochen[i]; if (w.j * 100 + w.kw >= yy * 100 + kw) return w.sw; } return 40; }
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-act]"); if (!el) return;
    var a = el.dataset.act; if (a.indexOf("kl") !== 0) return;
    var B = window.BB;
    if (a === "klreihe") { B.C.halbjahre.forEach(function (h) { h.reihen.forEach(function (r) { if (r.id === el.dataset.r) r.blaetter.forEach(function (id) { if (window.KPOOL.arten.some(function (x) { return x.sheets[0] === id; })) st.sel[id] = 1; }); }); }); keep(); render(); }
    if (a === "klleer") { st.sel = {}; keep(); render(); }
    if (a === "klbisher") { st.sel = bisher(); keep(); render(); }
    if (a === "klgen" || a === "klneu") {
      var sel = order().filter(function (s) { return st.sel[s]; });
      if (!sel.length) { B.toast("Bitte mindestens ein Blatt ankreuzen"); return; }
      st.seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
      var K = zusammenstellen(sel, st.seed); skalieren(K.tasks); letzte = K;
      document.getElementById("klErg").innerHTML = ergebnis(K); document.getElementById("klErg").scrollIntoView({ behavior: "smooth" });
    }
    if (a === "kltausch" && letzte) {
      var i = +el.dataset.i, t = letzte.tasks[i], R = window.KPOOL.rng((Date.now() >>> 0) ^ i);
      var alt = letzte.alle.filter(function (c) { return letzte.tasks.indexOf(c) < 0 && c.art.sheets[0] === t.art.sheets[0]; });
      if (!alt.length) alt = letzte.alle.filter(function (c) { return letzte.tasks.indexOf(c) < 0 && c.block === t.block; });
      if (!alt.length) { B.toast("Keine andere Aufgabe zu diesem Thema im Pool"); return; }
      var n = alt[Math.floor(R() * alt.length)], ts = letzte.tasks.slice(); ts[i] = n;
      letzte.tasks = skalieren(ordne(ts)); document.getElementById("klErg").innerHTML = ergebnis(letzte);
    }
    if (a === "kldocx" && letzte) {
      var l = el.dataset.l === "1";
      B.download(docx(letzte, l), (l ? "Musterloesung" : "Klausur") + "_WI_Nr" + st.nr + "_" + B.kurs() + ".docx");
    }
  });
  window.KLAUSUR = { render: render, zusammenstellen: zusammenstellen, skalieren: skalieren, docx: docx, state: st };
})();
