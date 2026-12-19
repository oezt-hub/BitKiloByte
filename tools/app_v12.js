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
  var TI12 = { E: "Was wissen Sie schon? (optional)", I: "Das Neue für heute", V: "Ergebnisse vorstellen und auswerten", K: "Zurück zum Problem", R: "Rückblick und Exit-Ticket", X: "Karteikarten zum Üben" };
  PH_LABEL.V = "Präsentation & Auswertung";

  /* Kopf eines Abschnitts: Phase in der Phasenfarbe, Minuten nur für die Lehrkraft */
  function sectionHead(id, key, phase, title, minutes) {
    var vh = P ? (/-A\d$/.test(id) ? ({ S: [1], E: [1], I: [1], A: [4, 5], V: [4], K: [5], R: [5] })[key] : P.phasenImBlatt[key]) || [] : [];
    var ph = PH12[key] || phase, ti = TI12[key] || title;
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
    var k = st && st.k ? st.k : i + 1, n = st && st.n ? st.n : ms.length, open = memOpen(id, "H", first);
    var bar = ""; for (var j = 1; j <= n; j++) bar += '<i class="' + (j < k ? "d" : j === k ? "c" : "") + '"></i>';
    var h = '<details class="gh" data-mem="H" id="' + id + '-S-H" style="--c:var(--' + r.farbe + ')"' + (open ? " open" : "") + "><summary>";
    h += '<span class="gh-badge" aria-hidden="true">' + esc(String(rid).split("-")[1] || "") + "</span>";
    h += '<span class="gh-mid"><span class="gh-k">Gesamthandlung · ' + esc(rLong(r)) + (first ? " · Start der Reihe" : "") + "</span>" + pid(id + "-S-H") +
      '<span class="gh-t">' + esc(ls.titel || r.titel) + '</span><span class="gh-p">🏁 Am Ende übergeben Sie: ' + esc(ls.produkt || "") + "</span></span>";
    if (k > 0 && n > 0) h += '<span class="gh-steps" title="Schritt ' + k + " von " + n + ' in der Gesamthandlung"><span class="bar">' + bar + "</span><small>Schritt " + k + " von " + n + "</small></span>";
    h += '<span class="gh-btn"><span class="o">Gesamthandlung lesen ▾</span><span class="c">schließen ▴</span></span></summary>';
    h += '<div class="gh-body"><div class="gh-cols">' + paras(tri(ls.lage));
    if (ls.material) h += materialHtml(id, ls.material);
    if (ls.problem) h += '<div class="ls-problem">❓ <b>Das Hauptproblem:</b> ' + fmt(tri(ls.problem)) + "</div>";
    if (ls.auftrag) h += '<p class="gh-auftrag"><b>Ihr Auftrag:</b> ' + fmt(tri(ls.auftrag)) + "</p>";
    h += "</div>";
    h += '<div class="gh-end"><span class="gh-k">Wo stehen wir in der Gesamthandlung?</span><div class="gh-strip">';
    h += '<div class="gh-card d"><b>✓ Geschafft</b>' + (prev ? esc(prev.t) : "Noch nichts: Heute beginnt die Gesamthandlung.") + "</div>";
    h += '<div class="gh-card c"><b>➜ Heute</b>' + (i >= 0 ? esc(ms[i].t) : "Vertiefung") + "</div>";
    h += '<div class="gh-card n"><b>○ Danach</b>' + (next ? esc(next.t) : "Abnahme und Übergabe") + "</div></div>";
    h += '<div class="gh-chips"><span class="gh-chl">Alle Schritte:</span>' + ms.map(function (m, j) {
      var c = m.st === "res" ? "r" : j === i ? "c" : (i >= 0 && j < i) ? "d" : "";
      return '<span class="' + c + '" title="' + esc(m.t) + '">' + (c === "d" ? "✓ " : c === "c" ? "➜ " : c === "r" ? "＋ " : "○ ") + esc(m.id.split("-")[1]) + "</span>";
    }).join("") + "</div>";
    h += '<details class="more gh-all"><summary>Alle Schritte mit Beschreibung</summary><div class="ls-kicker">Fertig ist es, wenn …</div>' + fertigList(rid, id) + "</details>";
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
    if (!soloMode()) h += '<details class="tl-fold" data-mem="T"' + (memOpen(id, "T", false) ? " open" : "") + '><summary>So läuft die ' + (D45() ? "Einzelstunde" : "Doppelstunde") + " · Klick öffnet</summary>" + timeline(id, sh) + "</details>";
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
    if (plan.bonus.length) {
      h += '<details class="more"><summary>Bonus: ' + plan.bonus.length + " weitere Aufgabe" + (plan.bonus.length > 1 ? "n" : "") + (S.p.n === 1 ? " für alle, die schneller sind" : "") + "</summary>";
      h += plan.bonus.map(function (t) { return renderTask(id, t, true); }).join("") + "</details>";
    }
    if (plan.later.length) {
      h += '<details class="more"><summary>Für später: ' + plan.later.length + " Aufgabe" + (plan.later.length > 1 ? "n" : "") + " aus der Doppelstunden-Fassung (Hausaufgabe oder nächste Stunde)</summary>";
      h += plan.later.map(function (t) { return renderTask(id, t, true); }).join("") + "</details>";
    }
    if (S.p.u === 3) h += mehrUeben(id);
    return h + "</section>";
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
    linked = { _h: id.slice(0, 4) };
    var st = SB(id), lk = LK[id];
    var h = topbar(crumbsFor(id), id) + "<main>";
    h += printHead(id, meta.titel);
    h += '<div class="page-head"><h1>' + esc(meta.titel) + "</h1>" + pid(id) + "</div>";
    h += '<div class="chips"><span class="chip ' + (meta.art === "K" ? "k" : meta.art === "V" ? "v" : meta.art === "A" ? "a" : "s") + '">' + ({ K: "Kern", V: "Vertiefung", S: "Selbstlernblatt", A: "Abnahme" }[meta.art] || meta.art) + "</span>";
    h += '<span class="chip">' + (D45() ? "Einzelstunde" : "Doppelstunde") + (soloMode() ? "" : D45() ? " · 45 Min." : " · 90 Min.") + "</span>";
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
  function nav12Phasen() { return soloMode() || !!(S.ui && S.ui.nav === "p"); }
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
      h += '<a class="pbtn ph-' + s.k + (dn ? " done" : "") + '" href="#' + id + "-" + s.k + '" data-act="jump" data-to="' + id + "-" + s.k + '" data-p12="' + s.k + '"><span class="n" data-n="' + (i + 1) + '">' + (dn ? "✓" : i + 1) + '</span><span class="lb">' + esc(PH12[s.k]) +
        (s.k === "E" ? ' <small class="opt">(optional)</small>' : "") + '<span class="hier">● Sie sind hier</span></span></a>';
    });
    var f = kkFaellig12(id);
    if (f >= 0) h += '<a class="pbtn ph-X" href="#' + id + '-X" data-act="jump" data-to="' + id + '-X" data-p12="X"><span class="n" aria-hidden="true"></span><span class="lb">Karteikarten zum Üben<span class="kkn' + (f > 0 ? "" : " ok") + '">' + (f > 0 ? f + " fällig" : "alles wiederholt") + '</span><span class="hier">● Sie sind hier</span></span></a>';
    h += "</div>";
    if (!soloMode()) h += '<h4 style="margin-top:14px">Navigation</h4><a href="#karte"><span class="t">🗺️ Zur Karte</span></a>';
    return h;
  }
  function navSwitch12() {
    if (soloMode()) return "";
    var p = nav12Phasen();
    return '<div class="navsw" role="group" aria-label="Navigation">Navigation <span class="seg"><button data-act="navsw" data-v="p" aria-pressed="' + p + '">Phasen</button><button data-act="navsw" data-v="k" aria-pressed="' + !p + '">Klassisch</button></span></div>';
  }
  ACT.navsw = function (el) { S.ui = S.ui || {}; S.ui.nav = el.dataset.v; save(); var id = currentSheet(); if (id) { refreshToc(id); nav12Scroll(); } };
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
  }

  /* ---------- Anleitung an die neue Leiste angepasst ---------- */
  TOUR.forEach(function (st) {
    if (st.sel === ".toc") { st.t = "Ihr Weg durch die Doppelstunde"; st.x = "Links stehen die Phasen der Doppelstunde. Jede Phase hat eine eigene Farbe, und der Abschnitt auf der Seite hat dieselbe Farbe. So sehen Sie immer, wo Sie gerade sind. Ein Klick springt zur Phase. Erledigte Phasen bekommen einen Haken."; }
    if (/-A'\] \.task/.test(st.sel || "")) st.x += " Oben bei den Aufgaben zeigt ⓘ Ihre Niveau-Empfehlung.";
    if (/-R'\]/.test(st.sel || "")) { st.x = "Machen Sie den Blitzcheck und füllen Sie das Exit-Ticket aus. Klicken Sie dann auf 📨 in Moodle abgeben. Danach können Sie mit den Karteikarten üben."; }
  });

  /* ---------- Paket 3: Ein Code-Fenster je Code-Aufgabe (Reiter, Blöcke/Code, Ausführen, Objektansicht) ---------- */
  // Ergänzungsaufgaben: Die ganze Klasse steht im Editor, die Stelle zum Ergänzen ist markiert.
  function cwPrefill(id, t, it, k, ignoreAnswer) {
    var a = ignoreAnswer ? "" : val(id, k);
    if (it.starter) return null;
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
    if (add.length) {
      var cut = code.lastIndexOf("}");
      code = code.slice(0, cut).replace(/\s+$/, "") + "\n\n    // ▼ Hier ergänzen: " + add.map(function (nm) { return /^[A-Z]/.test(nm) ? "Konstruktor " + nm : nm + "()"; }).join(", ") + "\n\n}\n";
    } else code += "\n";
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
    var fs = jlFiles(id, code, jlTaskIndex(id, t), k, it.run, ctx, own);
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
      noMainHtml: "<b>✓ Übersetzt – ohne Fehler.</b> " + ES("Ausführen startet immer die Methode <code>main</code>. Hier gibt es noch keine. Ob Ihr Code richtig arbeitet, zeigt <b>🔍 Code prüfen</b> unter der Aufgabe.", "Ausführen startet immer die Methode <code>main</code>; in diesem Programm gibt es noch keine. Ob Ihre Methoden richtig arbeiten, zeigt <b>🔍 Code prüfen</b> unter der Aufgabe."),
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
       expect: Ausgabe | re: Muster | lines: Anzahl Zeilen | objs: { var: { attr: Wert } } | compile: true | compileFail: true }] } */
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
      '<p class="tier-note">' + ES("Die Tests laufen, wenn Sie auf <b>🔍 Code prüfen</b> klicken.", "Die Tests laufen beim Klick auf <b>🔍 Code prüfen</b>: ByteBach führt Ihren Code aus und vergleicht das Ergebnis.") + "</p></div>";
  }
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
    var got = out.replace(/\r/g, "").replace(/\s+$/, "");
    if (st === "error") return { ok: false, why: (run.text || "Fehler beim Ausführen").split("\n")[0].replace('Exception in thread "main" ', "") };
    if (ts.expect !== undefined && got.trim() !== String(ts.expect).trim()) return { ok: false, why: "Ausgabe: " + (got.trim() ? got.trim().split("\n").slice(-3).join(" / ") : "(keine)") };
    if (ts.re && !new RegExp(ts.re, "m").test(got)) return { ok: false, why: "Ausgabe: " + (got.trim() ? got.trim().split("\n").slice(-3).join(" / ") : "(keine)") };
    if (ts.lines !== undefined && got.trim().split("\n").filter(function (x) { return x.trim(); }).length !== ts.lines) return { ok: false, why: got.trim().split("\n").filter(function (x) { return x.trim(); }).length + " Zeilen statt " + ts.lines };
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
  function probeRun(id, t, it) {
    var codeIt = (t.items || []).filter(function (x) { return x.type === "code"; })[0]; if (!codeIt) return [];
    var k = aKey(t, codeIt), code = SB(id).a[k] || "";
    if (!code.trim()) return it.tests.map(function () { return { ok: false, why: "Noch kein Code." }; });
    // Code-Stück (nur Methoden): in die Klasse einsetzen, wie sie im Code-Fenster steht
    if (!jlIsFull(code) && jlIsMethods(code.trim())) { var pf = cwPrefill(id, t, codeIt, k, true); if (pf) code = JLAB.mergeInto(pf.fresh, code); }
    return it.tests.map(function (ts) { try { return probeOne(id, t, codeIt, k, code, ts); } catch (e) { if (window.console) console.error(e); return { ok: false, why: "Test ließ sich nicht ausführen." }; } });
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
      var k = aKey(t, p), res = probeRun(id, t, p);
      SB(id).a[k] = res.map(function (x) { return x.ok ? "1" : "0"; }).join(""); probeDet[id + "|" + k] = res.map(function (x) { return x.why || ""; });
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
    if (h === "test") renderTestGen(new URLSearchParams(q));
    else if (h === "klausur" && window.KLAUSUR) window.KLAUSUR.render(new URLSearchParams(q));
    else if (h === "wheresoft") renderWheresoft();
    else if (h === "bilder") renderImages();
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
    var h = topbar(solo ? [["BlueJ-Ecke", "#bluej"]] : [["Karte", "#karte"], ["BlueJ-Ecke", "#bluej"]]) + '<main class="bluej-ecke"><div class="page-head"><h1>☕ BlueJ-Ecke</h1></div>';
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
    if (solo) { var sm = document.querySelector(".topbar .brand small"); if (sm) sm.textContent = "BlueJ-Ecke"; if (window.SCORM && SCORM.active()) SCORM.set("cmi.core.lesson_status", "completed"); }
  }
  /* ==== v12 END ==== */
