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
