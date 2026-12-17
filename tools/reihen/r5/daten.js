/* Reihe 5 (12.2): Die Fuhrpark-Datenbank – gemeinsame Daten und Abbildungen (alle Daten erfunden)
   Auftraggeber: Herr Schröder (Verwaltung, Fuhrpark). Fachliche Begleitung: Herr Okafor (Datenbankentwicklung). */
module.exports = function (H) {
  const { table } = H;
  const D = {};
  D.FB_HEAD = ["**fahrtnr**", "**datum**", "**fahrzeugnr**", "**kennzeichen**", "**modell**", "**persnr**", "**name**", "**abteilung**", "**km**", "**zweck**"];
  D.FB_ROWS = [
    ["501", "04.11.2026", "1", "K-WS 101", "VW ID.3", "201", "Sabine Krüger", "Vertrieb", "46", "Kundentermin Bäckerei Hoffmann"],
    ["502", "05.11.2026", "3", "K-WS 12", "Ford Transit", "202", "Murat Aydın", "Support", "112", "Kassen ausliefern"],
    ["503", "11.11.2026", "1", "K-WS 101", "VW ID.3", "203", "Lena Vogt", "Vertrieb", "38", "Messe Köln"],
    ["504", "18.11.2026", "3", "K-WS 12", "Ford Transit Custom", "202", "Murat Aydın", "Support", "95", "Kassen ausliefern"],
    ["505", "19.11.2026", "3", "K-WS12", "Ford Transit", "204", "Paul Richter", "Support", "60", "Installation Elektro Arslan"]];
  D.FAHRTENBUCH = table(D.FB_HEAD, D.FB_ROWS);
  D.AUSWERTUNG = table(["**Fahrzeug laut Liste**", "**km im November**"], [["K-WS 101 · VW ID.3", "84"], ["K-WS 12 · Ford Transit", "112"], ["K-WS 12 · Ford Transit Custom", "95"], ["K-WS12 · Ford Transit", "60"]]);
  D.T_FAHRZEUG = table(["**fahrzeugnr**", "**kennzeichen**", "**modell**"], [["1", "K-WS 101", "VW ID.3"], ["2", "K-WS 102", "Škoda Octavia"], ["3", "K-WS 12", "Ford Transit"]]);
  D.T_MITARBEITER = table(["**persnr**", "**name**", "**abteilung**"], [["201", "Sabine Krüger", "Vertrieb"], ["202", "Murat Aydın", "Support"], ["203", "Lena Vogt", "Vertrieb"], ["204", "Paul Richter", "Support"]]);
  D.T_FAHRT = table(["**fahrtnr**", "**datum**", "**km**", "**zweck**", "**persnr**", "**fahrzeugnr**"], [["501", "04.11.2026", "46", "Kundentermin Bäckerei Hoffmann", "201", "1"], ["502", "05.11.2026", "112", "Kassen ausliefern", "202", "3"], ["503", "11.11.2026", "38", "Messe Köln", "203", "1"], ["504", "18.11.2026", "95", "Kassen ausliefern", "202", "3"], ["505", "19.11.2026", "60", "Installation Elektro Arslan", "204", "3"]]);
  D.T_BERECHTIGUNG = table(["**persnr**", "**fahrzeugnr**", "**seit**"], [["201", "1", "01.03.2025"], ["201", "2", "01.03.2025"], ["202", "3", "15.06.2024"], ["203", "1", "01.09.2026"], ["204", "3", "10.10.2026"]]);
  /* ER-Modelle (Chen): x, y in Prozent; attrs mit * = Schlüsselattribut */
  const M = { id: "M", name: "Mitarbeiter", attrs: ["persnr*", "name", "abteilung"] };
  const F = { id: "F", name: "Fahrt", attrs: ["fahrtnr*", "datum", "km", "zweck"] };
  const Z = { id: "Z", name: "Fahrzeug", attrs: ["fahrzeugnr*", "kennzeichen", "modell"] };
  const K = { id: "K", name: "Tankkarte", attrs: ["kartennr*", "anbieter"] };
  D.ENT = { M: M, F: F, Z: Z, K: K };
  const at = (e, x, y, o) => Object.assign({}, e, { x: x, y: y }, o || {});
  D.ER_E02 = { t: "er", h: 330, ents: [at(M, 20, 50), at(F, 80, 50)], rels: [{ a: "M", b: "F", verb: "unternimmt", ca: "1", cb: "n" }], cap: "ER-Diagramm: Ein Mitarbeiter unternimmt viele Fahrten. Jede Fahrt unternimmt genau ein Mitarbeiter." };
  D.ER_11 = { t: "er", h: 300, ents: [at(Z, 22, 50), at(K, 78, 50)], rels: [{ a: "Z", b: "K", verb: "hat", ca: "1", cb: "1" }], cap: "1:1 – Jedes Fahrzeug hat genau eine Tankkarte. Jede Tankkarte gehört zu genau einem Fahrzeug." };
  D.ER_1N = { t: "er", h: 300, ents: [at(F, 22, 50), at(Z, 78, 50)], rels: [{ a: "F", b: "Z", verb: "nutzt", ca: "n", cb: "1" }], cap: "1:n – Jede Fahrt nutzt genau ein Fahrzeug. Mit einem Fahrzeug finden viele Fahrten statt." };
  D.ER_NM = { t: "er", h: 330, ents: [at(M, 20, 42, { unten: true }), at(Z, 80, 42, { unten: true })], rels: [{ a: "M", b: "Z", verb: "darf fahren", ca: "n", cb: "m", attrs: ["seit"] }], cap: "n:m – Ein Mitarbeiter darf mehrere Fahrzeuge fahren. Ein Fahrzeug dürfen mehrere Mitarbeiter fahren. Das Attribut seit gehört zur Beziehung." };
  D.ER_GESAMT = { t: "er", h: 430, ents: [at(M, 17, 66, { unten: true }), at(F, 50, 66), at(Z, 83, 66, { unten: true })],
    rels: [{ a: "M", b: "F", verb: "unternimmt", ca: "1", cb: "n" }, { a: "F", b: "Z", verb: "nutzt", ca: "n", cb: "1" }, { a: "M", b: "Z", verb: "darf fahren", ca: "n", cb: "m", mx: 50, my: 16, attrs: ["seit"] }],
    cap: "Das ER-Modell der Fuhrpark-Datenbank" };
  /* Relationenmodell (pk unterstrichen, fk mit ↑) */
  D.REL = [
    { n: "mitarbeiter", a: ["persnr", "name", "abteilung"], pk: ["persnr"] },
    { n: "fahrzeug", a: ["fahrzeugnr", "kennzeichen", "modell"], pk: ["fahrzeugnr"] },
    { n: "fahrt", a: ["fahrtnr", "datum", "km", "zweck", "persnr", "fahrzeugnr"], pk: ["fahrtnr"], fk: ["persnr", "fahrzeugnr"] },
    { n: "berechtigung", a: ["persnr", "fahrzeugnr", "seit"], pk: ["persnr", "fahrzeugnr"], fk: ["persnr", "fahrzeugnr"] }];
  D.rel = (names, title) => ({ t: "rel", title: title, tabs: D.REL.filter(t => !names || names.indexOf(t.n) >= 0) });
  /* Werkstattliste (Normalisierung) */
  D.WL_HEAD = ["**auftragsnr**", "**datum**", "**fahrzeugnr**", "**kennzeichen**", "**modell**", "**leistungen**"];
  D.WL_ROWS = [["7001", "12.11.2026", "3", "K-WS 12", "Ford Transit", "L1 Ölwechsel 89.00 (1×), L5 Wischerblatt tauschen 12.50 (2×)"], ["7002", "20.11.2026", "1", "K-WS 101", "VW ID.3", "L2 Inspektion 240.00 (1×)"], ["7003", "02.12.2026", "3", "K-WS 12", "Ford Transit", "L4 Reifenwechsel 60.00 (1×), L1 Ölwechsel 89.00 (1×)"]];
  D.WL1_HEAD = ["**auftragsnr**", "**datum**", "**fahrzeugnr**", "**kennzeichen**", "**modell**", "**leistungsnr**", "**bezeichnung**", "**preis**", "**menge**"];
  D.WL1_ROWS = [["7001", "12.11.2026", "3", "K-WS 12", "Ford Transit", "L1", "Ölwechsel", "89.00", "1"], ["7001", "12.11.2026", "3", "K-WS 12", "Ford Transit", "L5", "Wischerblatt tauschen", "12.50", "2"], ["7002", "20.11.2026", "1", "K-WS 101", "VW ID.3", "L2", "Inspektion", "240.00", "1"], ["7003", "02.12.2026", "3", "K-WS 12", "Ford Transit", "L4", "Reifenwechsel", "60.00", "1"], ["7003", "02.12.2026", "3", "K-WS 12", "Ford Transit", "L1", "Ölwechsel", "89.00", "1"]];
  D.REL_W = [
    { n: "fahrzeug", a: ["fahrzeugnr", "kennzeichen", "modell"], pk: ["fahrzeugnr"] },
    { n: "auftrag", a: ["auftragsnr", "datum", "fahrzeugnr"], pk: ["auftragsnr"], fk: ["fahrzeugnr"] },
    { n: "leistung", a: ["leistungsnr", "bezeichnung", "preis"], pk: ["leistungsnr"] },
    { n: "auftragsposition", a: ["auftragsnr", "leistungsnr", "menge"], pk: ["auftragsnr", "leistungsnr"], fk: ["auftragsnr", "leistungsnr"] }];
  /* Wünsche aus aufgaben-Sicht: want-Listen für Tabellen aufteilen (nf) */
  D.want = (rels) => rels.map(t => ({ name: t.n, attrs: t.a, pk: t.pk, fk: t.fk || [] }));
  return D;
};
