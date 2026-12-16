  /* ==========================================================
     Aufbereitung der übernommenen Blätter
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
  /* Fachbegriffe im Fließtext anklickbar machen (je Begriff einmal pro Blatt) */
  var linked = {};
  function linkTerms(t) {
    if (typeof t !== "string" || !t) return t;
    return t.split(/(`[^`]*`)/).map(function (seg, i) {
      if (i % 2) return seg;
      GLOSS_TERMS.forEach(function (term) {
        if (linked[term]) return;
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
    q.push({ k: "1.1", x: "Situation der wheresoft GmbH als Teil-Lernsituation, Bezug zur Haupt-Lernsituation der Reihe", wo: ["S"] });
    if (sh.ziel) q.push({ k: "1.2", x: "Ziel am Anfang, daraus abgeleitete Ich-kann-Sätze zur Selbsteinschätzung", wo: ["S", "E"] });
    q.push({ k: "1.3", x: "Zeitleiste der Doppelstunde, Phasen der vollständigen Handlung, Reihenplan", wo: ["S"] });
    if (A.length) q.push({ k: "1.4", x: "Aufgaben mit Operator, Niveau (Basis, Standard, Experte) und Nummer", wo: ["A"] });
    var bugs = has("bugs"); if (bugs.length) q.push({ k: "2.3", x: "Fehlersuche als eigene Aufgabe, freundliche Rückmeldung beim Prüfen", wo: bugs });
    q.push({ k: "2.4", x: "Regler „Umfang“: kompakte Information, Bonusaufgaben für Schnelle", wo: ["I", "A"] });
    if (A.some(function (t) { return t.tier === "basis"; }) && A.some(function (t) { return t.tier !== "basis"; })) q.push({ k: "2.5", x: "Regler „Niveau“: Pfad über Basis-, Standard- und Experte-Aufgaben", wo: ["A"] });
    if (A.some(function (t) { return /Partner|zu zweit|Gruppe/.test(t.x || ""); })) q.push({ k: "2.6", x: "Partnerarbeit in den Aufgaben", wo: A.filter(function (t) { return /Partner|zu zweit|Gruppe/.test(t.x || ""); }).map(function (t) { return t.id; }).slice(0, 3) });
    var act = uniq(has("trace").concat(has("bugs"), has("sql"), has("code"), has("gaps")));
    if (act.length) q.push({ k: "3.3", x: "Kognitiv aktivierende Formate: Wertetabellen, Fehlersuche, Lückencode, eigene Programme und Abfragen", wo: act.slice(0, 4) });
    q.push({ k: "3.5", x: "Lösungen zum Vergleich, Glossar per Klick, Wortspeicher und Satzanfänge in der Sprachstufe „einfach“", wo: ["A", "I"] });
    q.push({ k: "3.6", x: "Vorher-nachher-Selbsteinschätzung, Reflexionsfrage und Exit-Ticket", wo: ["R"] });
    if ((sh.einstieg || []).length) q.push({ k: "3.7", x: "Wiederholungseinstieg knüpft an die letzte Stunde an", wo: ["E"] });
    q.push({ k: "3.8", x: "Durchgängiger Kontext wheresoft GmbH", wo: ["S"] });
    q.push({ k: "4.3", x: "Regler „Sprache“: Satzanfänge und Wortspeicher (einfach), Operatoren und Fachbegriffe (fachlich)", wo: ["A"] });
    var sql = has("sql");
    if (sql.length) q.push({ k: "5.4", x: "Echte SQL-Datenbank im Browser: Abfragen ausführen und sofort prüfen", wo: sql.slice(0, 3) });
    else { var fb = uniq(has("field").concat(has("gaps"), has("trace"))); if (fb.length) q.push({ k: "5.4", x: "Sofort-Rückmeldung beim Prüfen der Antworten", wo: fb.slice(0, 3) }); }
    q.push({ k: "6.9", x: "Merke-Kästen, Sicherung „Das Wichtigste“ mit Blitzcheck, Druckfassung mit Lösungen", wo: ["I", "K"] });
    return q;
  }
  function blitz(id, sh) {
    var meta = sheetMeta(id); if (meta.art === "–") return [];
    var out = [], r = rng(hash(id + "blitz"));
    if (MS && window.SQL_START && /^12\.2-(M(0[89]|1\d)|S2)/.test(id)) {
      var sqls = [];
      (sh.aufgaben || []).forEach(function (t) { (t.items || []).forEach(function (it) { if (it.type === "sql" && it.solution) sqls.push(it.solution); }); });
      shuffle(sqls, r).some(function (sol) {
        try {
          var res = MS.DB.fromScript(window.SQL_START).exec(sol), last = res[res.length - 1];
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
    var lk = LK[id];
    if (sh.auto) {
      if (!sh.ichkann && sh.ziel && sheetMeta(id).art !== "–") sh.ichkann = ichKann(sh.ziel);
      if (!sh.begriffe) sh.begriffe = findTerms(sheetText(sh)).slice(0, 10);
      if (!sh.ablauf && lk && lk.ablauf && lk.ablauf.length) sh.ablauf = ablaufKeys(lk.ablauf);
      if (!sh.quiz) sh.quiz = blitz(id, sh);
      if (lk && (!lk.qa || !lk.qa.length)) lk.qa = autoQa(id, sh);
      if (sh.reflexion && !sh.reflexion.a) sh.reflexion.a = "";
    }
    var F = (window.FIGS || {})[id];
    if (F && !sh._figs) {
      sh._figs = true; sh.fig = sh.fig || {};
      F.forEach(function (f) {
        sh.fig[f.key] = f.svg;
        var sec = (sh.info || [])[Math.min(f.after || 0, (sh.info || []).length - 1)];
        if (!sec) return;
        var blk = { t: "fig", key: f.key, cap: f.cap };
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
    { re: /\b(Prüfen|Überprüfen|Kontrollieren|Testen) Sie\b/, op: "prüfen", afb: "II–III", def: "Eine Aussage oder ein Ergebnis an Kriterien messen und das Ergebnis begründen.", leicht: "Schauen Sie genau nach: Stimmt es oder nicht? Warum?", satz: ["Die Aussage stimmt (nicht), weil …", "Ich habe getestet: …"] },
    { re: /\b(Finden|Markieren|Berichtigen|Korrigieren) Sie\b|\bFehler\b/, op: "Fehler finden", afb: "II", def: "Fehler lokalisieren, die Fehlerart benennen und richtigstellen.", leicht: "Suchen Sie die falsche Stelle und schreiben Sie sie richtig.", satz: ["In Zeile … fehlt …", "Richtig ist: …"] },
    { re: /\b(Schreiben|Programmieren|Implementieren|Entwickeln|Ergänzen|Vervollständigen|Erweitern|Ändern) Sie\b/, op: "implementieren", afb: "II–III", def: "Eine Lösung selbstständig als Code (Java oder SQL) umsetzen und testen.", leicht: "Schreiben Sie den Code Schritt für Schritt. Testen Sie nach jedem Schritt.", satz: [] },
    { re: /\b(Formulieren) Sie\b|\bAbfrage\b/, op: "formulieren (SQL)", afb: "II", def: "Eine SQL-Anweisung schreiben, die genau die verlangte Information liefert.", leicht: "Welche Spalten? Welche Tabelle? Welche Bedingung? Dann SELECT … FROM … WHERE …", satz: [] },
    { re: /\b(Zeichnen|Modellieren|Skizzieren) Sie\b|\bstellen Sie\b[^.]*\bdar\b|\bStellen Sie\b[^.]*\bdar\b/, op: "darstellen / modellieren", afb: "II", def: "Einen Sachverhalt in einer festgelegten Form, zum Beispiel als UML- oder ER-Diagramm, wiedergeben.", leicht: "Zeichnen Sie. Benutzen Sie die Formen aus dem Merke-Kasten.", satz: [] },
    { re: /\b(Berechnen|Ermitteln|Bestimmen) Sie\b/, op: "berechnen / ermitteln", afb: "I–II", def: "Ein Ergebnis von einem Ansatz aus gewinnen und den Weg nachvollziehbar darstellen.", leicht: "Schreiben Sie den Rechenweg auf, nicht nur das Ergebnis.", satz: ["Ich rechne: …", "Das Ergebnis ist …"] },
    { re: /\b(Ordnen) Sie\b[^.]*\bzu\b/, op: "zuordnen", afb: "I–II", def: "Elemente nach einem Kriterium einander zuordnen.", leicht: "Was gehört zusammen? Verbinden Sie.", satz: ["… gehört zu …"] },
    { re: /\b(Überführen|Übersetzen|Leiten) Sie\b/, op: "überführen", afb: "II", def: "Eine Darstellung nach festen Regeln in eine andere umwandeln.", leicht: "Gehen Sie Regel für Regel vor.", satz: [] },
    { re: /\b(Führen) Sie\b[^.]*\baus\b|\bAusführen\b/, op: "ausführen", afb: "I", def: "Eine Anweisung am Rechner ausführen und das Ergebnis festhalten.", leicht: "Tippen Sie die Anweisung ein, starten Sie sie und schreiben Sie das Ergebnis auf.", satz: [] },
    { re: /\b(Unterscheiden|Analysieren|Untersuchen) Sie\b/, op: "analysieren", afb: "II", def: "Wichtige Bestandteile unter einer Fragestellung herausarbeiten.", leicht: "Schauen Sie sich die Teile einzeln an.", satz: ["Mir fällt auf, dass …"] }
  ];
  function taskText(t) { return [pick(t.title), pick(t.x)].concat((t.items || []).map(function (it) { return pick(it.q) || ""; })).join(" "); }
  function opsOf(t) { var tx = taskText(t); return OPS.filter(function (o) { return o.re.test(tx); }).slice(0, 2); }
  function langAid(t) {
    if (S.p.s === 2 || t.plain) return "";
    var ops = opsOf(t), terms = findTerms(stripCode(taskText(t))).slice(0, 6);
    if (!ops.length && !terms.length) return "";
    if (S.p.s === 1) {
      var h = '<div class="aid einfach no-print-sol"><span class="aid-t">Hilfe zur Sprache</span>';
      ops.forEach(function (o) { h += "<div>👉 " + esc(o.leicht) + (o.satz.length ? ' <span class="satz">Satzanfänge: ' + o.satz.map(function (s) { return "„" + esc(s) + "“"; }).join(" ") + "</span>" : "") + "</div>"; });
      if (terms.length) h += '<div class="wchips">Wörter: ' + terms.map(function (x) { return '<span class="term chip" tabindex="0" data-term="' + esc(x) + '">' + esc(x) + "</span>"; }).join(" ") + "</div>";
      return h + "</div>";
    }
    var f = '<div class="aid fachlich"><span class="aid-t">Fachsprache</span>';
    ops.forEach(function (o) { f += "<div><b>Operator „" + esc(o.op) + "“</b> (AFB " + o.afb + "): " + esc(o.def) + "</div>"; });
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
  function baseScript(id) { return id === "12.2-M07" ? "" : (window.SQL_START || ""); }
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
  var LABKEY = "bytebach-sql-labor", LAB = null;
  function labHist() { try { return JSON.parse(localStorage.getItem(LABKEY)) || []; } catch (e) { return []; } }
  function labDb() {
    if (!LAB) { LAB = MS.DB.fromScript(window.SQL_START || ""); labHist().forEach(function (s) { try { LAB.exec(s); } catch (e) { /* */ } }); }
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
  function schemaHtml(db) {
    return db.order.map(function (k) {
      var t = db.tables[k], fkCols = {};
      t.fks.forEach(function (f) { f.cols.forEach(function (c) { fkCols[c] = f.table; }); });
      return '<div class="schema-t"><button class="schema-n" data-act="labtable" data-t="' + esc(t.name) + '">' + esc(t.name) + ' <small>' + t.rows.length + " Zeilen</small></button><ul>" +
        t.cols.map(function (c, i) { return "<li" + (t.pk.indexOf(i) >= 0 ? ' class="pk"' : "") + ">" + (t.pk.indexOf(i) >= 0 ? "🔑 " : fkCols[i] ? "↗ " : "") + esc(c.name) + ' <span class="ty">' + esc(c.type) + "</span>" + (fkCols[i] ? ' <span class="ty">→ ' + esc(fkCols[i]) + "</span>" : "") + "</li>"; }).join("") + "</ul></div>";
    }).join("");
  }
  function renderSqlLab() {
    document.title = "SQL-Labor – " + NAME;
    if (!MS) { app.innerHTML = topbar([["Karte", "#karte"], ["SQL-Labor", "#sql"]]) + "<main><p>Das SQL-Modul ist nicht geladen.</p></main>"; return; }
    var db = labDb(), last = (S.lab && S.lab.code) || "SELECT * FROM kunde;";
    var h = topbar([["Karte", "#karte"], ["SQL-Labor", "#sql"]]) + "<main>";
    h += '<div class="page-head"><h1>SQL-Labor: die Datenbank wheresoft</h1>' + pid("SQL") + "</div>";
    h += '<p class="lead">Eine echte SQL-Datenbank direkt im Browser. Sie verhält sich wie SQLite und enthält genau die Daten vom Datenblatt. Probieren Sie alles aus: Mit „Zurücksetzen“ ist der Startzustand sofort wieder da.</p>';
    h += '<div class="lab"><div class="lab-main"><div class="code sqlbox"><div class="ttl">SQL-Anweisung <span class="tier-note">Strg + Enter führt aus</span></div><textarea class="ans code-in sql-in" id="labin" spellcheck="false" rows="7">' + esc(last) + "</textarea></div>";
    h += '<div class="actions"><button class="btn primary" data-act="labrun">▶ Ausführen</button><button class="btn" data-act="labreset">↺ Datenbank zurücksetzen</button>';
    h += '<select class="ans" id="labbsp" style="width:auto;max-width:100%"><option value="">Beispiel laden …</option>' + LAB_BSP.map(function (b, i) { return '<option value="' + i + '">' + esc(b[0]) + "</option>"; }).join("") + "</select></div>";
    h += '<div id="labout" class="sqlout"></div>';
    h += '<p class="tier-note">Fremdschlüsselprüfung: ' + (db.fk ? "eingeschaltet" : "ausgeschaltet (Standard bei SQLite, einschalten mit <code>PRAGMA foreign_keys = ON;</code>)") + ". Änderungen bleiben auf diesem Gerät gespeichert, bis Sie zurücksetzen.</p></div>";
    h += '<aside class="lab-side"><h3 style="margin-top:0">Tabellen</h3>' + schemaHtml(db) + "</aside></div>";
    h += '<section class="block"><div class="block-head"><h2>Relationenmodell</h2><span class="spacer"></span>' + pid("SQL-MODELL") + "</div>" + figHtml("SQL", "schema", window.FIGS_COMMON && FIGS_COMMON.schema, "Relationenmodell der Datenbank wheresoft: Primärschlüssel unterstrichen, Pfeile zeigen vom Fremdschlüssel zum Primärschlüssel.") + "</section>";
    app.innerHTML = h + "</main>";
    var ta = document.getElementById("labin");
    ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ACT.labrun(); } });
    ta.addEventListener("input", function () { S.lab = { code: ta.value }; save(); });
    document.getElementById("labbsp").addEventListener("change", function (e) { var b = LAB_BSP[+e.target.value]; if (!b) return; ta.value = b[1]; S.lab = { code: b[1] }; save(); ACT.labrun(); e.target.value = ""; });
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
  ACT.labtable = function (el) { var ta = document.getElementById("labin"); ta.value = "SELECT * FROM " + el.dataset.t + ";"; S.lab = { code: ta.value }; save(); ACT.labrun(); };
  ACT.runsql = function (el) {
    var box = el.closest(".code"), code = box.querySelector("pre").innerText, id = currentSheet(), out = box.nextElementSibling;
    if (!out || !out.classList.contains("sqlout")) { out = document.createElement("div"); out.className = "sqlout"; box.after(out); }
    out.innerHTML = runSqlHtml(freshDb(baseScript(id || "")), code) + '<div class="tier-note">Ausgeführt auf einer frischen Datenbank' + (id === "12.2-M07" ? " (leer)" : " mit den Startdaten") + '. <a href="#sql">Im SQL-Labor weiterprobieren</a></div>';
  };
  ACT.sqlrun = function (el) {
    var id = currentSheet(), k = el.dataset.k, tid = k.split(".")[0], t = findTask(id, tid);
    var it = (t.items || []).filter(function (x) { return x.id === k.split(".")[1]; })[0], item = el.closest(".item");
    var src = item.querySelector("textarea").value;
    item.querySelector(".sqlout").innerHTML = runSqlHtml(dbFor(id, t, it), src);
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
  function stepOf(id) { // Position eines Blatts in seiner Reihe
    var ro = reiheOf(id); if (!ro) return null;
    var ds = reiheDS(ro.r), k = 0;
    ds.planned.forEach(function (x, i) { if (x.id === id) k = i + 1; });
    return { ro: ro, k: k, n: ds.planned.length, ds: ds };
  }
  function vhStrip(active, small) {
    if (!P) return "";
    var act = active || [], W = 620, y = 62, h = '<svg class="vh-strip' + (small ? " small" : "") + '" viewBox="0 0 ' + W + ' 124" role="img" aria-label="Phasen der vollständigen Handlung">';
    h += '<line x1="62" y1="' + y + '" x2="' + (W - 62) + '" y2="' + y + '" stroke="#b9c6dc" stroke-width="6" stroke-linecap="round"/>';
    P.phasen.forEach(function (p, i) {
      var x = 62 + i * ((W - 124) / 4), on = act.indexOf(p.nr) >= 0, r = on ? 27 : 21, up = i % 2 === 0;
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
    h += '<div class="ls-top"><span class="ls-kicker">' + (st.ro.r.nr ? "Reihe " + st.ro.r.nr : "Begleiter") + " · Haupt-Lernsituation</span><b>" + esc(ls.titel) + '</b><span class="ls-goal">🏁 ' + esc(ls.produkt) + "</span></div>";
    h += '<div class="ls-dots">' + st.ds.planned.map(function (x, i) { return '<i class="' + (x.id === id ? "on" : i + 1 < st.k ? "past" : "") + '" title="' + esc(x.id + " " + sheetMeta(x.id).titel) + '"></i>'; }).join("") + '<i class="goal">🏁</i></div>';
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
    drawPlan();
  }
  function drawPlan() {
    var box = document.getElementById("planbox"); if (!box) return;
    var rr = reiheById(planState.r), r = rr.r, ls = P.lernsituationen[r.id] || {}, ds = reiheDS(r), here = hereSheets(), hsw = hereSW();
    var h = '<div class="plan-head"><div><span class="ls-kicker">🧭 Reihenplan · Schuljahr ' + esc(P.schuljahr) + '</span><h2>' + esc(rr.h.id) + " · " + (r.nr ? "Reihe " + r.nr + ": " : "") + esc(r.titel) + "</h2></div>" + pid("PLAN-" + r.id) + '<button class="btn small" data-act="closemodal">✕ Schließen</button></div>';
    h += '<div class="plan-tabs" role="tablist">' + C.halbjahre.map(function (hj) {
      return '<span class="pt-h">' + hj.id + "</span>" + hj.reihen.map(function (x) { return '<button role="tab" data-act="planreihe" data-r="' + x.id + '" aria-selected="' + (x.id === r.id) + '" class="pt ' + x.farbe + '">' + (x.nr ? "R" + x.nr : "Begleiter") + "</button>"; }).join("");
    }).join("") + '<button class="pt jahr" data-act="planjahr" aria-selected="' + (planState.view === "jahr") + '">📅 alle 40 Wochen</button></div>';
    // Wo sind wir?
    var hs = here.ids.length ? here.ids.map(function (i) { return '<a href="#' + i + '" data-act="planopen" data-id="' + i + '">' + esc(i.split("-")[1] + " " + sheetMeta(i).titel) + "</a>"; }).join(" und ") : "keine Doppelstunde geplant";
    h += '<div class="plan-here"><div><b>📍 Hier sind wir:</b> Schulwoche ' + hsw + " von 40 · " + esc(weekLabel(hsw, true)) + (S.plan && S.plan.here ? ' <span class="tier-note">(von Hand gesetzt)</span>' : "") + "<br>" + (here.exact ? "Diese Woche: " : "Nächste geplante Doppelstunde (SW " + here.sw + "): ") + hs + "</div>" + yearStrip(r) + "</div>";
    if (planState.view === "jahr") { box.innerHTML = h + yearTable() + planFooter(); return; }
    // Haupt-Lernsituation
    h += '<div class="plan-ls ' + r.farbe + '"><div class="ls-kicker">Haupt-Lernsituation</div><h3>' + esc(ls.titel || r.titel) + "</h3><p>" + esc(ls.text || "") + '</p><div class="ls-ziel"><span>🏁 Ziel der Reihe (Handlungsprodukt): <b>' + esc(ls.produkt || "") + "</b></span><p>" + esc(ls.ziel || "") + "</p></div></div>";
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
    if (cur) setTimeout(function () { cur.scrollIntoView({ block: "center" }); }, 40);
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
      var sh = D[id];
      h += '<div class="seq-detail"><div class="sd-grid"><div>';
      h += "<h4>" + esc(id) + " · " + esc(meta.titel) + "</h4>";
      h += '<div class="chips"><span class="chip">' + ({ K: "Kern", V: "Vertiefung", S: "Selbstlernblatt" }[meta.art] || "Begleitblatt") + "</span>" + (k ? '<span class="chip">Schritt ' + k + " von " + n + "</span>" : "") + '<span class="chip">Lernstand: ' + STATUS[st] + "</span></div>";
      if (sh && sh.situation) h += '<p><b>Teil-Lernsituation:</b> ' + fmt(sh.situation) + "</p>";
      if (sh && sh.ziel) h += '<p><b>Ziel:</b> ' + fmt(sh.ziel) + "</p>";
      if (sc.b) h += "<p><b>Beitrag zum Handlungsprodukt:</b> " + esc(sc.b) + "</p>";
      h += "<p><b>Vollständige Handlung:</b> " + vhChips(sc.vh) + "</p>";
      if (fw && P.wochenNotiz) w.forEach(function (x) { if (P.wochenNotiz[x]) h += '<p class="tier-note">SW ' + x + ": " + esc(P.wochenNotiz[x]) + "</p>"; });
      h += "</div><div><b>Kompetenzen laut Bildungsplan</b>" + kompHtml(sc.k) + "</div></div>";
      h += '<div class="actions"><a class="btn primary" href="#' + id + '" data-act="planopen" data-id="' + id + '">Blatt öffnen</a>';
      if (teacher()) {
        if (fw) {
          h += '<button class="btn small" data-act="pmove" data-id="' + id + '" data-d="-1">◀ 1 Woche früher</button><button class="btn small" data-act="pmove" data-id="' + id + '" data-d="1">1 Woche später ▶</button>';
          h += '<button class="btn small" data-act="pshift" data-id="' + id + '" title="Dieses und alle späteren Blätter eine Woche nach hinten">⏩ ab hier alles +1 Woche</button>';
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
    var hsw = hereSW(), h = '<div class="tbl year-table"><table><thead><tr><th>SW</th><th>Woche</th><th>Blatt</th><th>Hinweis</th></tr></thead><tbody>';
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
    h += '<p class="tier-note" style="margin:0">Der Plan folgt dem Vorschlag „Stand November 2026“ aus den Lösungen. ' + (teacher() ? "Verschieben Sie Blätter in den Zeilen (Lehrkraft-Modus). Änderungen bleiben auf diesem Gerät; sichern Sie sie als Datei." : "Im Lehrkraft-Modus lässt sich der Plan anpassen.") + "</p>";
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
