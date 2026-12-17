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
    var h = '<div class="controls no-print">' + planButton(id) +
      seg("n", NIV, "Niveau", null, ["Pflichtaufgaben auf Basis-Niveau", "Pflichtaufgaben auf Standard-Niveau", "Pflichtaufgaben auf Experten-Niveau"]) +
      seg("s", SPR, "Sprache", null, ["Kurze Sätze, einfache Wörter, Hilfen zur Sprache", "Normale Sprache", "Fachsprache wie in Klausur und Abitur"]) +
      seg("u", UMF, "Umfang", null, ["Nur das Wichtigste, Rest zum Aufklappen", "Normaler Umfang", "Mit allen Zusatzaufgaben und „Mehr üben“"]) +
      seg("d", DUR, "Dauer", [90, 45], ["Doppelstunde", "Einzelstunde"]);
    if (teacher()) h += clockHtml(id);
    return h + "</div>";
  }

  /* ---------- Rollen in der Partnerarbeit (Schülerkasten und Regiekarte gleich) ---------- */
  function isCodeSheet(id) { return /^12\.1-(M(0[3-9]|1\d|2\d)|A)|^12\.2-(M(0[7-9]|1\d)|A[67])/.test(id); }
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
