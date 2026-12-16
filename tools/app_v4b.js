  /* ---------- Version 4: Code des Tages, Phasen der vollständigen Handlung je Aufgabe, Mehr üben ---------- */
  function cdtBox(id) {
    var c = dk(id).cdt; if (!c) return "";
    var java = id.indexOf("12.1") === 0;
    var h = '<div class="cdt" id="' + id + '-E-C"><div class="cdt-head"><span class="cdt-k">🔁 Code des Tages</span><span class="tier-note">5 Minuten · ein früheres Thema, so wie in der mündlichen Prüfung</span>' + pid(id + "-E-C") + "</div>";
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
      h += '<h3 class="sub"' + (cdt ? "" : ' style="margin-top:0"') + ">Vorwissen für heute " + pid(id + "-E-W") + '</h3><p style="margin-top:0">Was brauchen Sie, um das Problem zu lösen? Beantworten Sie die Fragen allein und vergleichen Sie dann mit Ihrer Sitznachbarin oder Ihrem Sitznachbarn.</p>';
      if (sh.einstiegIntro) h += renderBlocks(id, sh.einstiegIntro);
      h += renderTask(id, { id: "E", plain: true, items: ein, hints: [], solution: sh.einstiegLsg || null });
    }
    if (sh.ichkann && sh.ichkann.length) {
      h += '<h3 class="sub">Wo stehen Sie? ' + pid(id + "-E-SE") + '</h3><p style="margin-top:0">Schätzen Sie sich ehrlich ein. Daraus ergibt sich Ihre Empfehlung für die Erarbeitung, und am Ende schauen Sie noch einmal drauf.</p>';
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
  function vhBadge(id, t) {
    if (!t || t.plain || !P) return "";
    var n = taskPhase(id, t);
    return '<span class="vh-chip vh-task" style="background:' + VHC[n - 1] + ";color:" + (n >= 4 ? "#fff" : "#1f2a37") + '" title="Phase der vollständigen Handlung">' + n + " " + VHN[n] + "</span>";
  }

  /* Arbeitsform: Abnahme als Code-Review im Format der mündlichen Prüfung */
  function arbeitsform(id) {
    var meta = sheetMeta(id);
    if (meta.art === "A") {
      return '<div class="box pa"><span class="bt">👥 Arbeitsform: Abnahme in Paaren</span><p><b>Prüfling</b> erklärt, testet und begründet. <b>Prüfer/in</b> stellt die Fragen von der Checkliste und hakt ab, was überzeugt. Nach jedem Abschnitt tauschen Sie die Rollen.</p>' +
        '<p class="tier-note" style="margin:0">Die Abnahme ist keine Klassenarbeit und gibt keine Note. Sie zeigt, was schon sitzt und was Sie bis zur Übergabe noch nacharbeiten.</p></div>';
    }
    var code = /^12\.1-(M(0[3-9]|1\d|2\d)|A)|^12\.2-(M(0[7-9]|1\d)|A[67])/.test(id);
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
    var h = '<div class="tier-head" id="' + id + '-U"><span class="tier zusatz">Mehr üben</span><span class="tier-note">Kurze Übungen, die sich selbst prüfen (▶ Prüfen zeigt richtig oder falsch), und eine Aufgabe „Code erklären“ wie in der mündlichen Prüfung.</span><button class="btn small" data-act="uneu">🔀 Neue Übungen</button></div>';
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
