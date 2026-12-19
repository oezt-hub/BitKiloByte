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
  /* ==== v12 END ==== */
