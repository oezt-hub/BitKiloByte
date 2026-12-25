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
