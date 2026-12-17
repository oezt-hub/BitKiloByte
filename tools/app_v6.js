  /* ==========================================================
     Version 6: weniger sichtbarer Text ohne Informationsverlust (einklappen),
     Vorlesen, Exit-Ticket als Text kopieren, Wiederholen-Seite, Zeitansatz der ersten Doppelstunde einer Reihe
     ========================================================== */

  /* ---------- Zeitansatz: erste Doppelstunde einer Reihe mit 15 Minuten Einstieg (Haupt-Lernsituation gemeinsam lesen) ---------- */
  function isReiheStart(id) { var st = P ? stepOf(id) : null; return !!(st && st.k === 1); }
  function ablauf(id, sh) {
    var T = { K: { 90: [8, 10, 17, 35, 10, 5, 5], 45: [4, 5, 8, 17, 5, 3, 3] }, A: { 90: [5, 5, 10, 50, 10, 5, 5], 45: [3, 4, 5, 23, 5, 3, 2] } };
    var kind = sheetKind(id), m = T[kind][S.p.d].slice(), d = dk(id);
    if (kind === "K" && isReiheStart(id)) m = S.p.d === 90 ? [15, 5, 15, 35, 10, 5, 5] : [8, 2, 6, 17, 5, 4, 3];
    var keys = ["S", "E", "I", "A", "V", "K", "R"];
    var has = { S: true, E: !!((sh.einstieg || []).length || (sh.ichkann || []).length || d.cdt), I: !!(sh.info || []).length, A: !!(sh.aufgaben || []).length,
      V: !!(d.praes || d.fehler), K: !!((sh.quiz || []).length || d.kern), R: true };
    var out = [], spare = 0;
    keys.forEach(function (k, i) { if (!m[i]) return; if (!has[k]) { spare += m[i]; return; } out.push({ k: k, l: PH_LABEL[k], m: m[i] }); });
    var a = out.filter(function (x) { return x.k === "A"; })[0] || out.filter(function (x) { return x.k === "I"; })[0];
    if (a) a.m += spare;
    return out;
  }

  /* ---------- Vorlesen (Sprachausgabe des Browsers) ---------- */
  function vlBtn(label) { return '<button class="vl-btn no-print" data-act="vorlesen" title="' + (label || "Vorlesen") + '" aria-label="' + (label || "Vorlesen") + '">🔊</button>'; }
  var VL = { el: null };
  function speakText(text, el) {
    var ss = window.speechSynthesis;
    if (!ss || !window.SpeechSynthesisUtterance) { toast("Ihr Browser kann leider nicht vorlesen."); return; }
    if (VL.el === el && (ss.speaking || ss.pending)) { ss.cancel(); return; }
    ss.cancel(); if (VL.el) VL.el.classList.remove("on");
    text = String(text || "").replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, " ").replace(/[→➜←•·|▾▸]/g, ", ").replace(/\s*\n+\s*/g, ". ").replace(/\.\s*\./g, ".").replace(/\s{2,}/g, " ").trim();
    if (!text) return;
    var parts = [], buf = "";
    text.split(/(?<=[.!?:;])\s+/).forEach(function (s) { if ((buf + " " + s).length > 220 && buf) { parts.push(buf); buf = s; } else buf = buf ? buf + " " + s : s; });
    if (buf) parts.push(buf);
    var voice = (ss.getVoices() || []).filter(function (v) { return /^de/i.test(v.lang); })[0];
    VL.el = el; if (el) el.classList.add("on");
    parts.forEach(function (p, i) {
      var u = new SpeechSynthesisUtterance(p); u.lang = "de-DE"; u.rate = 0.95; if (voice) u.voice = voice;
      if (i === parts.length - 1) u.onend = u.onerror = function () { if (el) el.classList.remove("on"); if (VL.el === el) VL.el = null; };
      ss.speak(u);
    });
  }
  function taskSpeech(id, t) {
    var out = [(t.kind || "Aufgabe") + " " + (t.nr || "") + ": " + plainTxt2(t.title) + "."];
    if (t.x) out.push(plainTxt2(tri(t.x)));
    (t.items || []).forEach(function (it) {
      if (it.q) out.push((it.lbl ? it.lbl + ") " : "") + plainTxt2(tri(it.q)));
      if (it.type === "mc" && it.opts) out.push("Antworten: " + it.opts.map(function (o) { return plainTxt2(o); }).join("; ") + ".");
      if (it.type === "check" && it.list) out.push(it.list.map(function (o) { return plainTxt2(o); }).join(". ") + ".");
    });
    return out.join("\n");
  }
  ACT.vorlesen = function (el) {
    var id = currentSheet(), task = el.closest(".task"), src = el.closest(".vl-src");
    if (task && id) { var t = findTask(id, task.dataset.task); if (t) return speakText(taskSpeech(id, t), el); }
    if (src) {
      var c = src.cloneNode(true); c.querySelectorAll("button, textarea, input, .pid, .no-print, details:not([open]) > :not(summary)").forEach(function (x) { x.remove(); });
      speakText(c.innerText || c.textContent, el);
    }
  };
  window.addEventListener("hashchange", function () { if (window.speechSynthesis) speechSynthesis.cancel(); if (VL.el) VL.el.classList.remove("on"); VL.el = null; });

  /* ---------- Haupt-Lernsituation: mit Vorlesen ---------- */
  function lsFold(id, rid, ls, st, first) {
    var r = reiheById(rid).r, ms = milestones(rid), i = -1;
    ms.forEach(function (m, j) { if (m.id === id) i = j; });
    var prev = ms.slice(0, Math.max(0, i)).filter(function (m) { return m.st !== "res"; }).pop(), next = ms.slice(i + 1).filter(function (m) { return m.st !== "res"; })[0];
    var open = memOpen(id, "H", first);
    var h = '<details class="ls-fold" data-mem="H" id="' + id + '-S-H" style="--c:var(--' + r.farbe + ')"' + (open ? " open" : "") + "><summary>";
    h += '<span class="ls-kicker">' + rLong(r) + " · Haupt-Lernsituation" + (first ? " · Start der Reihe" : "") + "</span><b>" + esc(ls.titel || r.titel) + "</b>" +
      '<span class="fold-hint">' + (st.k ? "Schritt " + st.k + " von " + st.n + " · " : "") + "🏁 " + esc(ls.produkt || "") + (first ? "" : " · Klick öffnet") + "</span></summary>";
    h += '<div class="ls-fold-b">';
    if (!first) h += '<div class="ls-stand">' + (prev ? '<span class="done">✓ <b>Geschafft:</b> ' + esc(prev.t) + "</span>" : "") + (i >= 0 ? '<span class="cur">➜ <b>Heute:</b> ' + esc(ms[i].t) + "</span>" : "") + (next ? '<span class="open">○ <b>Danach:</b> ' + esc(next.t) + "</span>" : '<span class="open">🏁 <b>Danach:</b> Abnahme und Übergabe</span>') + "</div>";
    h += '<div class="ls-start-grid"><div class="vl-src">' + vlBtn("Haupt-Lernsituation vorlesen") + paras(tri(ls.lage));
    if (ls.material) h += materialHtml(id, ls.material);
    if (ls.problem) h += '<div class="ls-problem">❓ <b>Das Hauptproblem:</b> ' + fmt(tri(ls.problem)) + "</div>";
    if (ls.auftrag) h += "<p><b>Ihr Auftrag:</b> " + fmt(tri(ls.auftrag)) + "</p>";
    h += '<div class="ls-produkt">🏁 Am Ende der Reihe übergeben Sie: <b>' + esc(ls.produkt || "") + "</b></div></div>";
    h += '<div><div class="ls-kicker">Fertig ist es, wenn …</div>' + fertigList(rid, id) + "</div></div>";
    return h + "</div></details>";
  }

  /* ---------- Einstieg: Teil-Lernsituation mit Vorlesen, Lösungsidee zum Aufklappen ---------- */
  function sectionStart(id, sh) {
    var d = dk(id), st = P ? stepOf(id) : null, rid = st && st.ro.r.id, ls = rid ? lsOf(rid) : null;
    var h = '<section class="block" id="' + id + '-S">' + sectionHead(id, "S", "Einstieg", d.frage ? "Situation und Problem" : "Überblick", mins(id, sh, "S"));
    var first = !!(st && (st.k === 1 || (!st.k && reiheDS(st.ro.r).planned.length === 0)));
    if (ls && ls.titel) h += lsFold(id, rid, ls, st, first);
    h += '<div class="situation"><div><div class="vl-src">' + (sh.situation ? '<div id="' + id + '-S-T"><span class="tls">Teil-Lernsituation</span>' + vlBtn("Teil-Lernsituation vorlesen") + paras(sh.situation) + "</div>" : "");
    if (d.material) h += materialHtml(id, d.material);
    h += "</div>";
    if (d.erkunden) h += '<div class="item erkunden"><div class="q">🔎 <b>Schauen Sie genau hin:</b> ' + fmt(tri(d.erkunden)) + '</div><textarea class="ans" data-k="S.erk" placeholder="Ihre Beobachtung" style="min-height:46px">' + esc(val(id, "S.erk")) + "</textarea></div>";
    if (d.frage) {
      h += '<div class="problem" id="' + id + '-S-P"><div class="pb-q"><span class="pb-k">Problem</span>' + fmt(tri(d.frage)) + " " + pid(id + "-S-P") + "</div>";
      h += '<p class="pb-how">' + (D45() ? "1 Minute allein nachdenken · Ideen im Plenum sammeln" : "1 Minute allein nachdenken · 2 Minuten mit Ihrer Partnerin oder Ihrem Partner austauschen · Ideen im Plenum sammeln") + "</p>";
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
    var code = /^12\.1-(M(0[3-9]|1\d|2\d)|A)|^12\.2-(M(0[7-9]|1\d)|A[67])/.test(id);
    var body = code ? "<p><b>Fahrer/in</b> tippt und schreibt. <b>Lotse/Lotsin</b> liest mit, denkt voraus und prüft jede Zeile. Nach jeder Aufgabe tauschen Sie die Rollen.</p>"
      : "<p><b>Erklärer/in</b> erklärt den eigenen Lösungsweg. <b>Prüfer/in</b> vergleicht mit der Information und fragt nach. Nach jeder Aufgabe tauschen Sie die Rollen.</p>";
    body += '<p class="tier-note" style="margin:0">Wenn Sie nicht weiterkommen: 1. Tipp in der Aufgabe · 2. Partner/in · 3. Nachbarteam · 4. Lehrkraft. Fehlermeldungen gehören dazu: Lesen Sie die Zeilennummer und prüfen Sie zuerst Groß- und Kleinschreibung, Semikolon und Klammern.</p>';
    return fold("Partnerarbeit mit Rollen", code ? "Fahrer/in tippt · Lotse/Lotsin prüft · nach jeder Aufgabe tauschen" : "Erklärer/in erklärt · Prüfer/in fragt nach · nach jeder Aufgabe tauschen", body);
  }

  /* ---------- Exit-Ticket: für die eigenen Unterlagen, als Word-Datei oder als Text ---------- */
  function exitText(id) {
    var sh = prepare(id), d = dk(id), b = SB(id), meta = sheetMeta(id), lab = ["–", "noch nicht", "ein bisschen", "ziemlich", "sicher"];
    var name = (S.nm || "").trim() || (window.SCORM && SCORM.active() && SCORM.studentName()) || "";
    var heute = new Date(), dat = ("0" + heute.getDate()).slice(-2) + "." + ("0" + (heute.getMonth() + 1)).slice(-2) + "." + heute.getFullYear();
    var L = ["EXIT-TICKET – " + id + " " + meta.titel, (name ? "Name: " + name + " · " : "") + "Kurs: " + (S.k || "") + " · Datum: " + dat,
      "Lernstand: " + (STATUS[b.st] || "–") + " · Blitzcheck: " + (b.q ? b.q.s + " von " + b.q.m + " richtig" : "nicht bearbeitet"), ""];
    if (d.frage) L.push("PROBLEM DER STUNDE: " + plainTxt2(tri(d.frage)), "Meine Antwort: " + (val(id, "K.antwort") || "–"), "");
    if ((sh.ichkann || []).length) { L.push("SELBSTEINSCHÄTZUNG (zu Beginn → am Ende)"); sh.ichkann.forEach(function (t, i) { L.push("– " + plainTxt2(t) + ": " + lab[(b.pre || [])[i] || 0] + " → " + lab[(b.post || [])[i] || 0]); }); L.push(""); }
    var kr = [["ziel", "Ich habe das Ziel der Stunde erreicht."], ["hilfe", "Ich habe Hilfen genutzt, bevor ich aufgegeben habe."], ["team", "Wir haben die Rollen gewechselt und uns gegenseitig geholfen."]];
    if (kr.some(function (c) { return b.a["R.k." + c[0]]; })) { L.push("WIE HABE ICH GEARBEITET?"); kr.forEach(function (c) { L.push("– " + c[1] + " " + ["–", "stimmt nicht", "teils", "stimmt"][b.a["R.k." + c[0]] || 0]); }); L.push(""); }
    if (sh.reflexion && sh.reflexion.q) L.push("REFLEXION: " + plainTxt2(tri(sh.reflexion.q)), val(id, "R.f") || "–", "");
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
    if (rid) h += '<p class="tier-note" style="margin:10px 0 0">🔁 Später wiederholen: <a href="#wiederholen?r=' + esc(rid) + '">Merkkästen, Kernsätze und Code des Tages dieser Reihe</a></p>';
    return h + "</div>";
  }

  /* ---------- Wiederholen: das Wichtigste nach Themen, ohne Lernsituation ---------- */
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
      '<div class="actions"><a class="btn small" href="#' + id + '">Zum Blatt</a><button class="btn small" data-act="wdhueben" data-id="' + id + '">🔀 Mehr üben</button></div></details>';
  }
  function renderWiederholen(q) {
    document.title = "Wiederholen";
    var nurOffen = q && q.get("f") === "offen", rSel = q && q.get("r");
    var h = topbar([["Karte", "#karte"], ["Wiederholen", "#wiederholen"]]) + '<main><div class="page-head"><h1>🔁 Wiederholen</h1>' + pid("WIEDERHOLEN") + "</div>";
    h += '<p class="lead">Das Wichtigste aus allen Doppelstunden, nach Themen geordnet – ohne Lernsituation: Kernsatz, Merkkästen, Fachbegriffe und der Code des Tages zum Erklären. Gut zur Vorbereitung auf Klausuren und auf das Abitur.</p>';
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
      if (hh) h += '<h2 class="wdh-hj">' + esc(hj.id) + " · " + esc(hj.titel) + "</h2>" + hh;
    });
    if (!n) h += '<section class="block"><p>' + (nurOffen ? "Alles sitzt – stark! Wählen Sie „Alle Themen“, um trotzdem zu wiederholen." : "Noch keine Inhalte.") + "</p></section>";
    app.innerHTML = h + "</main>";
  }
  ACT.foldall = function (el) { var sec = el.closest("section") || document.querySelector("main"); if (!sec) return; sec.querySelectorAll("details.sec").forEach(function (d) { d.open = el.dataset.v === "1"; }); };
  ACT.wdhueben = function (el) { S.p.u = 3; save(); location.hash = el.dataset.id + "-U"; };
