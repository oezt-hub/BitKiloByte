  /* ==========================================================
     Version 5: Text auf Klick, Material im Einstieg, Exit-Ticket als Word-Datei,
     Lehrkraft-Menü, Ansicht-Knopf, Kurzanleitung
     ========================================================== */
  function memOpen(id, key, def) { var m = SB(id).mem || {}; return m[key] == null ? def : !!m[key]; }
  var printing = false, printOpened = [];
  document.addEventListener("toggle", function (e) {
    var d = e.target; if (printing || !d.matches || !d.matches("details[data-mem]")) return;
    var id = currentSheet(); if (!id) return; var b = SB(id); b.mem = b.mem || {}; b.mem[d.dataset.mem] = d.open ? 1 : 0; save();
  }, true);
  window.addEventListener("beforeprint", function () { printing = true; printOpened = []; document.querySelectorAll("details[data-mem]:not([open])").forEach(function (d) { d.open = true; printOpened.push(d); }); });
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

  /* ---------- Einstieg: Haupt-Lernsituation auf Klick, Teil-Lernsituation mit Material ---------- */
  function lsFold(id, rid, ls, st, first) {
    var r = reiheById(rid).r, ms = milestones(rid), i = -1;
    ms.forEach(function (m, j) { if (m.id === id) i = j; });
    var prev = ms.slice(0, Math.max(0, i)).filter(function (m) { return m.st !== "res"; }).pop(), next = ms.slice(i + 1).filter(function (m) { return m.st !== "res"; })[0];
    var open = memOpen(id, "H", first);
    var h = '<details class="ls-fold" data-mem="H" id="' + id + '-S-H" style="--c:var(--' + r.farbe + ')"' + (open ? " open" : "") + "><summary>";
    h += '<span class="ls-kicker">' + rLong(r) + " · Haupt-Lernsituation" + (first ? " · Start der Reihe" : "") + "</span><b>" + esc(ls.titel || r.titel) + "</b>" +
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
    h += '<div class="situation"><div>' + (sh.situation ? '<div id="' + id + '-S-T"><span class="tls">Teil-Lernsituation</span>' + paras(sh.situation) + "</div>" : "");
    if (d.material) h += materialHtml(id, d.material);
    if (d.erkunden) h += '<div class="item erkunden"><div class="q">🔎 <b>Schauen Sie genau hin:</b> ' + fmt(tri(d.erkunden)) + '</div><textarea class="ans" data-k="S.erk" placeholder="Ihre Beobachtung" style="min-height:46px">' + esc(val(id, "S.erk")) + "</textarea></div>";
    if (d.frage) {
      h += '<div class="problem" id="' + id + '-S-P"><div class="pb-q"><span class="pb-k">Problem</span>' + fmt(tri(d.frage)) + " " + pid(id + "-S-P") + "</div>";
      h += '<p class="pb-how">' + (D45() ? "1 Minute allein nachdenken · Ideen im Plenum sammeln" : "1 Minute allein nachdenken · 2 Minuten mit Ihrer Partnerin oder Ihrem Partner austauschen · Ideen im Plenum sammeln") + "</p>";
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
    if (S.p.s === 1 && sh.begriffe && sh.begriffe.length) {
      h += '<details class="sec wortfold" data-mem="W"' + (memOpen(id, "W", true) ? " open" : "") + '><summary><h3 class="sub">Wortspeicher für heute</h3></summary><div class="box wort"><dl class="wortspeicher">' + sh.begriffe.map(function (b) {
        return "<dt>" + esc(b) + "</dt><dd>" + esc(C.glossar[b] || "") + "</dd>"; }).join("") + "</dl></div></details>";
    }
    var cond = S.p.u === 1 && sh.auto || (D45() && S.p.u < 3), n = (sh.info || []).length;
    if (n > 1) h += '<div class="fold-bar"><span class="tier-note">Klick auf eine Überschrift öffnet oder schließt den Abschnitt.</span><button class="btn small" data-act="foldall" data-v="1">alle öffnen</button><button class="btn small" data-act="foldall" data-v="0">alle schließen</button></div>';
    (sh.info || []).forEach(function (sec, i) {
      var sid = id + "-I" + (i + 1), open = memOpen(id, "I" + (i + 1), i === 0);
      h += '<details class="sec" data-mem="I' + (i + 1) + '"' + (open ? " open" : "") + '><summary><h3 class="sub" id="' + sid + '">' + (i + 1) + ". " + fmt(sec.title) + "</h3>" + pid(sid) + "</summary>";
      var key = (sec.blocks || []).filter(function (b) { return (b.t === "box" && /merke|achtung/.test(b.kind)) || b.t === "fig" || b.t === "pic" || (D45() && b.t === "code"); });
      if (cond && key.length && key.length < (sec.blocks || []).length) {
        h += renderBlocks(id, key) + '<details class="more"><summary>Ganzen Abschnitt lesen</summary>' + renderBlocks(id, sec.blocks.filter(function (b) { return key.indexOf(b) < 0; })) + "</details>";
      } else h += renderBlocks(id, sec.blocks);
      h += "</details>";
    });
    return h + "</section>";
  }

  /* ---------- Exit-Ticket als Word-Datei (für die Abgabe in Moodle) ---------- */
  function plainTxt2(x) { return String(pick(x) || "").replace(/\*\*/g, "").replace(/`/g, "").replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2").replace(/\[\[([^\]]+)\]\]/g, "$1"); }
  function xesc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function wP(text, o) {
    o = o || {}; var rpr = "<w:rPr>" + (o.b ? "<w:b/>" : "") + (o.i ? "<w:i/>" : "") + (o.col ? '<w:color w:val="' + o.col + '"/>' : "") + '<w:sz w:val="' + (o.sz || 22) + '"/></w:rPr>';
    var runs = String(text == null ? "" : text).split("\n").map(function (l, i) { return "<w:r>" + rpr + (i ? "<w:br/>" : "") + '<w:t xml:space="preserve">' + xesc(l) + "</w:t></w:r>"; }).join("");
    return '<w:p><w:pPr><w:spacing w:before="' + (o.before || 0) + '" w:after="' + (o.after == null ? 100 : o.after) + '"/>' + (o.shade ? '<w:shd w:val="clear" w:color="auto" w:fill="' + o.shade + '"/>' : "") + "</w:pPr>" + runs + "</w:p>";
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
    body += wTable([2600, 7038], [["Name", name || "(bitte eintragen)"], ["Kurs", S.k || ""], ["Datum", dat], ["Doppelstunde", id + " · " + meta.titel], ["Lernstand", STATUS[b.st] || ""], ["Blitzcheck", b.q ? b.q.s + " von " + b.q.m + " richtig" : "nicht bearbeitet"]]);
    if (d.frage) body += wP("Problem der Stunde", { b: true, before: 120 }) + wP(plainTxt2(tri(d.frage))) + wP("Meine Antwort", { b: true }) + wP(val(id, "K.antwort") || "–", { shade: "F3F4F6" });
    if ((sh.ichkann || []).length) body += wP("Selbsteinschätzung", { b: true, before: 160 }) + wTable([5838, 1900, 1900], [["Ich kann …", "zu Beginn", "am Ende"]].concat(sh.ichkann.map(function (t, i) { return [plainTxt2(t), lab[(b.pre || [])[i] || 0], lab[(b.post || [])[i] || 0]]; })), "E5E7EB");
    var kr = [["ziel", "Ich habe das Ziel der Stunde erreicht."], ["hilfe", "Ich habe Hilfen genutzt, bevor ich aufgegeben habe."], ["team", "Wir haben die Rollen gewechselt und uns gegenseitig geholfen."]];
    if (kr.some(function (c) { return b.a["R.k." + c[0]]; })) body += wP("Wie habe ich gearbeitet?", { b: true, before: 160 }) + wTable([7038, 2600], [["Aussage", "Einschätzung"]].concat(kr.map(function (c) { return [c[1], ["–", "stimmt nicht", "teils", "stimmt"][b.a["R.k." + c[0]] || 0]]; })), "E5E7EB");
    if (sh.reflexion && sh.reflexion.q) body += wP("Reflexionsfrage: " + plainTxt2(sh.reflexion.q), { b: true, before: 160 }) + wP(val(id, "R.f") || "–", { shade: "F3F4F6" });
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
    download(blob, "Exit-Ticket_" + (S.k || "WG12") + "_" + id + "_" + nm + ".docx");
    toast("Exit-Ticket gespeichert. Laden Sie die Datei in Moodle hoch.");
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
      ["📝", "Überprüfung zu einem Blatt", 'href="#test' + (id ? "?b=" + id : "") + '"'],
      ["🖼️", "Bildaufträge", 'href="#bilder"'],
      ["❓", "Kurzanleitung", 'data-act="guide"'],
      ["⚙️", "Einstellungen (Lehrkraft-Modus aus)", 'href="#einstellungen"']];
    if (id) items.splice(1, 0, ["🎬", "Regiekarte dieser Stunde", 'href="#' + id + '-L" data-to="' + id + '-L"']);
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
  ACT.guide = function () {
    S.ui.guide = 1; save(); popOpen = null;
    var steps = [
      ["Klasse wählen", "Oben zwischen <b>WG12a</b> und <b>WG12b</b> umschalten. Plan, „Hier sind wir“ und Fortschritt gelten je Klasse."],
      ["Stand setzen", "Im <b>🧭 Reihenplan</b> oder oben auf jedem Blatt „📍 Hier sind wir“ anklicken. Reihenfolge mit ▲▼ ändern, ins freie Feld eintragen, was Sie möchten (z. B. einen Termin)."],
      ["Stunde zeigen", "Blatt am Beamer öffnen, <b>▶ Stunde starten</b>: Die Kopfzeile zeigt Phase und Restzeit. Die Regiekarte (Lehrkraft-Menü) sagt, was in jeder Phase zu tun ist."],
      ["Lernende stellen ihre Ansicht ein", "Unter <b>👁 Ansicht</b>: Niveau, Sprache, Umfang, Dauer. Haupt-Lernsituation und Informationsabschnitte öffnen und schließen sich per Klick."],
      ["Ergebnisse einsammeln", "Am Ende jeder Stunde speichern die Lernenden ihr <b>Exit-Ticket als Word-Datei</b> und laden es in Moodle hoch. Klausuren erstellen Sie im Lehrkraft-Menü unter „Klausur erstellen“."]];
    modal('<h3>So arbeiten Sie mit ByteBach</h3><ol class="guide">' + steps.map(function (s) { return "<li><b>" + s[0] + "</b><br>" + s[1] + "</li>"; }).join("") + '</ol><div class="actions"><button class="btn primary" data-act="closemodal">Los geht’s</button></div>');
  };
