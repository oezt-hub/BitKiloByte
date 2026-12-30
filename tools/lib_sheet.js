/* Gemeinsame Bausteine für die Blatt-Generatoren (tools/make_r1.js, tools/reihen/*.js).
   Texte in drei Sprachfassungen: L(einfach, standard, fachlich) – fehlt eine Fassung, gilt die Standardfassung. */
const fs = require("fs"), path = require("path");
const OUT = path.join(__dirname, "..", "src", "data");

function L(e, s, f) { return { e: e || s, s: s, f: f || s }; }
const AFB = { basis: "I", standard: "II", experte: "III" };
const T = (id, nr, tier, title, min, o) => Object.assign({ id: id, nr: String(nr), tier: tier, title: title, min: min, afb: AFB[tier] }, o);
const mc = (id, lbl, q, opts, a) => ({ id: id, type: "mc", lbl: lbl, q: q, opts: opts, a: [a] });
const fld = (id, lbl, q, o) => Object.assign({ id: id, type: "field", lbl: lbl, q: q }, o);
const opn = (id, lbl, q, o) => Object.assign({ id: id, type: "open", lbl: lbl, q: q }, o);
const chk = (id, q, list) => ({ id: id, type: "check", q: q, list: list });
const codeIt = (q, checks, o) => Object.assign({ id: "c", type: "code", q: q, starter: "", checks: checks }, o);
const ck = (re, ok, bad) => ({ re: re, ok: ok, bad: bad });
const p = x => ({ t: "p", x: x });
const ul = items => ({ t: "ul", items: items });
const ol = items => ({ t: "ol", items: items });
const box = (kind, x, o) => Object.assign({ t: "box", kind: kind, x: x }, o);
const table = (head, rows) => ({ t: "table", head: head, rows: rows });
const code = (c, title, out) => Object.assign({ t: "code", code: c }, title ? { title: title } : {}, out ? { out: out } : {});
const out = x => ({ t: "out", x: x });
const uml = (name, attrs, meths, o) => Object.assign({ t: "uml", name: name, attrs: attrs || [], meths: meths || [] }, o);
const umlN = (classes, rel, cap) => Object.assign({ t: "uml", classes: classes, rel: rel || [] }, cap ? { cap: cap } : {});
const sec = (title, blocks) => ({ title: title, blocks: blocks });
const mq = (q, opts, a, expl) => ({ type: "mc", q: q, opts: opts, a: [a], expl: expl });

function LK(ziel, ablauf, stolper, o) {
  return Object.assign({ ziel: ziel, ablauf: ablauf, kopien: "Keine; bei Bedarf Druckfassung über „Drucken“.", vorbereitung: "LFD. Programmiert wird im Code-Fenster von ByteBach (BlueJ-Anleitungen: BlueJ-Ecke).", stolpersteine: stolper, qa: [] }, o || {});
}
/* Standard-Ablauf einer Doppelstunde (passt zur Zeitleiste der Plattform) */
function ablaufK(start, einstieg, info, erarb, ausw) {
  return start ? [
    { l: "Einstieg", m: 15, so: "Einzelarbeit, Partnerarbeit, Plenum", x: einstieg },
    { l: "Anknüpfen und Information", m: 20, so: "Plenum", x: info },
    { l: "Erarbeitung", m: 35, so: "Partnerarbeit mit Rollen", x: erarb },
    { l: "Auswertung, Sicherung, Reflexion", m: 20, so: "Plenum", x: ausw }] : [
    { l: "Einstieg", m: 8, so: "Partnerarbeit", x: einstieg },
    { l: "Code des Tages, Anknüpfen", m: 10, so: "Partnerarbeit", x: "Code des Tages erklären, Vorwissen aktivieren, Selbsteinschätzung." },
    { l: "Information", m: 17, so: "Plenum", x: info },
    { l: "Erarbeitung", m: 35, so: "Partnerarbeit mit Rollen", x: erarb },
    { l: "Auswertung, Sicherung, Reflexion", m: 20, so: "Plenum", x: ausw }];
}

/* Abnahme-Blätter */
const ABLAUF_A = [{ k: "E", l: "Code des Tages", m: 5 }, { k: "I", l: "Ablauf der Abnahme", m: 10 }, { k: "A", l: "Abnahme im Rollenspiel", m: 55 }, { k: "V", l: "Übergabe im Plenum", m: 12 }, { k: "R", l: "Mängelliste und Reflexion", m: 8 }];
function lkA(ziel, stolper, vorbereitung) {
  return { ziel: ziel,
    ablauf: [
      { l: "Code des Tages", m: 5, so: "Partnerarbeit", x: "Ein früheres Thema wiederholen und erklären." },
      { l: "Ablauf der Abnahme", m: 10, so: "Plenum", x: "Checkliste „Fertig ist es, wenn …“ zeigen. Ablauf an die Tafel: testen – Mängel notieren – übergeben – Rückfragen beantworten – nachbessern. Klarstellen: Die Abnahme ist keine Klassenarbeit und gibt keine Note." },
      { l: "Abnahme im Rollenspiel", m: 55, so: "Partnerarbeit: Entwickler/in und Auftraggeber/in", x: "Aufgaben 1 bis 5. Nach jedem Abschnitt Rollen tauschen. Die Lehrkraft spielt bei zwei oder drei Paaren kurz den Auftraggeber und stellt eine Rückfrage aus Aufgabe 5." },
      { l: "Übergabe im Plenum", m: 12, so: "Plenum", x: "Ein Paar übergibt sein Produkt am LFD an den „Auftraggeber“ (Lehrkraft). Die anderen prüfen mit der Checkliste. Fehler der Stunde besprechen." },
      { l: "Mängelliste und Reflexion", m: 8, so: "Einzelarbeit", x: "Jede und jeder notiert, was bis zur nächsten Reihe nachgearbeitet wird. Exit-Ticket." }],
    kopien: "Keine. Wer mag, druckt die Checkliste über „Drucken“.",
    vorbereitung: vorbereitung || "LFD. Der Code des Produkts steht in ByteBach schon bereit (die Lernenden können auch ihren eigenen Stand nutzen).",
    stolpersteine: stolper, qa: [] };
}
function ablA(java, wer) {
  return sec("So läuft die Abnahme", [
    p(L("Die Abnahme ist der Abschluss der Reihe. Sie prüfen das Produkt mit der Checkliste. Es gibt keine Note. Sie sehen, was schon klappt und was Sie noch verbessern.",
      "Die Abnahme ist der Abschluss der Reihe. Sie **kontrollieren** das Produkt mit der Checkliste und **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt, was schon sitzt und was Sie nacharbeiten.",
      "Die Abnahme schließt die Reihe ab: Sie **kontrollieren** das Handlungsprodukt anhand der vereinbarten Anforderungen und **bewerten** Ihren Arbeitsprozess. Sie ist keine Leistungsüberprüfung, sondern zeigt Stärken und Nacharbeitsbedarf.")),
    ol(java ? [
      "**Testen:** Gehen Sie die Checkliste „Fertig ist es, wenn …“ durch. Notieren Sie, was fehlt.",
      "**Testlauf:** Sagen Sie vorher, was das Programm ausgibt, und rechnen Sie nach, ob es stimmt.",
      "**Übergeben:** Erklären Sie den Code so, dass eine Kollegin ihn später pflegen kann, und schreiben Sie eine kurze Anleitung für " + (wer || "den Auftraggeber") + ".",
      "**Rückfragen beantworten:** Der Auftraggeber fragt nach, warum Sie etwas so gelöst haben.",
      "**Nachbessern:** Notieren Sie Mängel und beheben Sie sie oder setzen Sie einen Änderungswunsch um."] : [
      "**Testen:** Gehen Sie die Checkliste „Fertig ist es, wenn …“ durch.",
      "**Ausführen und prüfen:** Jeder Testfall ist eine SQL-Anweisung. ▶ Prüfen zeigt, ob das Ergebnis stimmt.",
      "**Übergeben:** Erklären Sie Ihre Anweisungen dem Auftraggeber in ganzen Sätzen.",
      "**Rückfragen beantworten:** Der Auftraggeber fragt nach, warum Sie etwas so gelöst haben.",
      "**Nachbessern:** Notieren Sie Mängel und beheben Sie sie."]),
    box("tipp", "So läuft eine Abnahme auch im Betrieb: Der Auftraggeber prüft das Produkt gegen die vereinbarten Anforderungen und bestätigt die Übergabe im **Abnahmeprotokoll**. Offene Mängel werden mit einem Termin nachgebessert."),
    box("merke", "**Rollenspiel:** Eine Person ist Entwickler/in und stellt das Produkt vor. Die andere spielt den Auftraggeber, prüft mit der Checkliste und fragt nach. Nach jedem Abschnitt tauschen Sie die Rollen.")]);
}
function checkTask(list, nr) {
  return T("A" + nr, nr, "basis", "Testen mit der Checkliste", 8, { vh: [4],
    x: L("Prüfen Sie das Produkt Punkt für Punkt. Haken Sie nur ab, was Sie selbst ausprobiert haben.", "Prüfen Sie das Produkt Punkt für Punkt. Haken Sie nur ab, was Sie selbst getestet haben.", "Prüfen Sie das Produkt systematisch gegen jede Anforderung. Haken Sie nur ab, was durch einen eigenen Test belegt ist."),
    items: [chk("a", "Fertig ist es, wenn …", list), opn("b", null, "Mängelliste: Was fehlt oder funktioniert noch nicht?", { ph: "– …", core: false })],
    hints: ["Testen heißt: ausprobieren und das Ergebnis mit der Erwartung vergleichen, nicht nur hinschauen.", "Führen Sie das Testprogramm mit ▶ Ausführen aus. Unter dem Code sehen Sie dann alle Objekte mit ihren Attributwerten."],
    solution: [p("Individuell. Jeder Punkt der Checkliste sollte durch einen Test belegt sein.")] });
}
const REFL_A = { q: "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?", a: "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten." };

/* Bild eines Blattes aus der bisherigen Fassung übernehmen */
function bildOf(id) {
  for (const f of [path.join(OUT, id + ".js"), path.join(OUT, "auto", id + ".js")]) {
    if (!fs.existsSync(f)) continue;
    const w = {}; try { new Function("window", fs.readFileSync(f, "utf8"))(w); } catch (e) { continue; }
    const c = (w.CONTENT || {})[id]; if (c && c.bild) return c.bild;
  }
  return null;
}
function writeSheet(id, c, lk, quelle) {
  // 21.12.2026: Schritt-Animation aus tools/anims.js einsetzen (als letzten Block des angegebenen Abschnitts, damit die Pfade der vereinfachten Texte gleich bleiben)
  const BI = require("./bildanims.js")[id]; // 30.12.2026: Bild-Animation, ersetzt die Schritt-Animation oder steht zusätzlich
  const AN = BI && BI.ersetzt ? null : require("./anims.js")[id];
  if (AN && Array.isArray(c.info) && c.info[AN.sec] && !JSON.stringify(c.info).includes('"t":"anim"')) c.info[AN.sec].blocks.push(AN.block);
  if (BI && c.info && c.info[BI.sec]) c.info[BI.sec].blocks.push(BI.block);
  const MI = require("./malanims.js")[id]; if (MI && c.info && c.info[MI.sec]) c.info[MI.sec].blocks.push(MI.block); // 30.12.2026: gemaltes Bild in Bewegung
  const FA = require("./fehleranims.js")[id]; if (FA) c.fehlerAnim = FA; // Version 14: Fehler der Stunde in Bewegung
  const MEHR = require("./mehr.js")[id] || [];
  MEHR.forEach(([si, bi, lab]) => { const b = c.info && c.info[si] && c.info[si].blocks[bi]; if (b) { b.more = true; if (lab) b.moreLabel = lab; } });
  c.eigen = true; const alt = bildOf(id), b = c.bild ? Object.assign({}, alt || {}, c.bild) : alt; if (b) c.bild = b;
  fs.writeFileSync(path.join(OUT, id + ".js"), "/* " + id + " (erzeugt mit " + (quelle || "tools/make_reihen.js") + ") */\nwindow.CONTENT = window.CONTENT || {};\nwindow.CONTENT[\"" + id + "\"] = " + JSON.stringify(c, null, 1) + ";\n");
  fs.writeFileSync(path.join(OUT, id + ".lk.js"), "/* " + id + " – Hinweise für die Lehrkraft */\nwindow.LEHRKRAFT = window.LEHRKRAFT || {};\nwindow.LEHRKRAFT[\"" + id + "\"] = " + JSON.stringify(lk, null, 1) + ";\n");
}


/* ---------- Version 10 (16.12.2026): Ziehen und Ablegen, Markieren, Tipp-Leiter ---------- */
const dd = (id, lbl, q, lay, zones, cards, o) => Object.assign({ id: id, type: "dd", lbl: lbl, q: q, lay: lay, zones: zones, cards: cards }, o || {});
/* Code-Puzzle: Zeilen in richtiger Reihenfolge, dazu Ablenker {x, why}. o: label, head, foot, alt (weitere richtige Reihenfolgen) */
function puzzle(id, lbl, q, lines, distr, o) {
  o = o || {};
  const cards = lines.map((x, i) => ({ id: "p" + i, x: x })).concat((distr || []).map((d, i) => ({ id: "d" + i, x: d.x, why: d.why })));
  return dd(id, lbl, q, "order", [{ id: "z", label: o.label || "Ihr Programm", head: o.head, foot: o.foot, want: lines, ord: true, alt: o.alt, ordWhy: o.ordWhy, ph: o.ph || "Bausteine hierher ziehen" }], cards, o.extra);
}
/* Lücken per Ziehen: Code mit ⟦⟧, je Lücke die Lösung; Ablenker als Text oder {x, why} */
function dgaps(id, lbl, q, codeTxt, gaps, distr, o) {
  let i = -1; const c2 = codeTxt.replace(/⟦⟧/g, () => "⟦g" + (++i) + "⟧");
  const zones = gaps.map((g, j) => ({ id: "g" + j, want: [g], one: true }));
  const cards = gaps.map((g, j) => ({ id: "c" + j, x: g })).concat((distr || []).map((d, j) => typeof d === "string" ? { id: "d" + j, x: d } : { id: "d" + j, x: d.x, why: d.why }));
  return dd(id, lbl, q, "gaps", zones, cards, Object.assign({ code: c2 }, o || {}));
}
/* Zuordnen: Paare [links, rechts, Meldung bei falscher Zuordnung]; Ablenker {x, why} */
function zuordnen(id, lbl, q, pairs, distr, o) {
  const zones = pairs.map((pp, j) => ({ id: "z" + j, label: pp[0], want: [pp[1]], one: true }));
  const cards = pairs.map((pp, j) => ({ id: "c" + j, x: pp[1], code: false, why: pp[2] })).concat((distr || []).map((d, j) => ({ id: "d" + j, x: d.x, code: false, why: d.why })));
  return dd(id, lbl, q, "pairs", zones, cards, o);
}
/* Sortieren in Gruppen: [[Gruppe, [Karten …]], …]; why: {Karte: Meldung} */
function gruppen(id, lbl, q, groups, why, o) {
  const zones = groups.map((g, j) => ({ id: "g" + j, label: g[0], want: g[1] }));
  const cards = []; groups.forEach((g, j) => g[1].forEach((x, k) => cards.push({ id: "c" + j + "_" + k, x: x, why: (why || {})[x] })));
  return dd(id, lbl, q, "groups", zones, cards, o);
}
/* Ineinander schachteln: frame = Baum aus {cls, label, head, foot, kids} mit Blättern {zone} oder {code}; zones {id, label, want, ord}; cards {id, x, why, fb: {zone: Meldung}} */
function schachteln(id, lbl, q, frame, zones, cards, o) { return dd(id, lbl, q, "nest", zones, cards, Object.assign({ frame: frame }, o || {})); }
/* Markieren im Code: richtige Stellen zwischen ⟪ und ⟫; fb: {Wort: Meldung, wenn es falsch markiert wird} */
const markieren = (id, lbl, q, codeTxt, fb, o) => Object.assign({ id: id, type: "mark", lbl: lbl, q: q, code: codeTxt, fb: fb || {} }, o || {});
/* Code-Aufgabe mit fehlerspezifischen Hinweisen: fb = [[Muster, Meldung], …] */
const codeFb = (q, starter, checks, fb, o) => Object.assign({ id: "c", type: "code", q: q, starter: starter, checks: checks, fb: fb }, o || {});

module.exports = { dd, puzzle, dgaps, zuordnen, gruppen, schachteln, markieren, codeFb, L, T, mc, fld, opn, chk, codeIt, ck, p, ul, ol, box, table, code, out, uml, umlN, sec, mq, LK, ablaufK, ABLAUF_A, lkA, ablA, checkTask, REFL_A, writeSheet, bildOf, OUT };
