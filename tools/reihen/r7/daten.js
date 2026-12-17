/* Reihe 7 (12.2): Der Service-Monatsbericht – gemeinsame Daten (alle Daten erfunden).
   Auftraggeber: Herr Kaya (Leitung Kundenservice). Fachliche Begleitung: Herr Okafor (Datenbankentwicklung).
   Die Startdatenbank steht in src/data/sql_start.js unter window.SQL_DBS["12.2-R7"].
   Kennzahlen zum Nachrechnen: 16 Tickets, 640 Minuten, Schnitt 40, Minimum 10, Maximum 95; 12 erledigt (500 Min.), 4 offen (140 Min.).
   Je Kategorie: Kasse 5/200, Software 6/270, Drucker 3/60, Netzwerk 2/110. Je Mitarbeiter: 11 → 5/210, 12 → 5/165, 13 → 4/240, 14 → 0; ohne Bearbeiter: 1014, 1015.
   Je Kunde: 501 → 4/110, 502 → 3/75, 503 → 2/140, 504 → 3/100, 505 → 2/160, 506 → 2/55, 507 → keine Tickets. */
module.exports = function (H) {
  const { table } = H;
  const D = {};
  D.REL = [
    { n: "kunde", a: ["kundennr", "firma", "ort"], pk: ["kundennr"] },
    { n: "mitarbeiter", a: ["mitarbeiternr", "vorname", "nachname", "team"], pk: ["mitarbeiternr"] },
    { n: "ticket", a: ["ticketnr", "eingang", "kategorie", "status", "dauer_min", "kundennr", "mitarbeiternr"], pk: ["ticketnr"], fk: ["kundennr", "mitarbeiternr"] }];
  D.rel = (names, title) => ({ t: "rel", title: title, tabs: D.REL.filter(t => !names || names.indexOf(t.n) >= 0) });
  D.KUNDE = [["501", "Bäckerei Hoffmann GmbH", "Köln"], ["502", "Autohaus Berger KG", "Bonn"], ["503", "Elektro Schmitz e.K.", "Köln"], ["504", "Getränkehandel Brück OHG", "Düsseldorf"],
    ["505", "Buchhandlung Weber GmbH", "Bonn"], ["506", "Modehaus Krämer KG", "Köln"], ["507", "Optik Brenner e.K.", "Düsseldorf"]];
  D.MA = [["11", "Selin", "Arslan", "Hardware"], ["12", "Paul", "Richter", "Software"], ["13", "Nora", "Wolf", "Software"], ["14", "Ben", "Krause", "Hardware"]];
  D.TICKET = [["1001", "2026-11-02", "Kasse", "erledigt", "45", "501", "11"], ["1002", "2026-11-03", "Software", "erledigt", "30", "502", "12"], ["1003", "2026-11-05", "Drucker", "erledigt", "20", "501", "11"],
    ["1004", "2026-11-06", "Software", "erledigt", "90", "503", "13"], ["1005", "2026-11-10", "Kasse", "erledigt", "60", "504", "11"], ["1006", "2026-11-11", "Software", "erledigt", "15", "502", "12"],
    ["1007", "2026-11-13", "Netzwerk", "erledigt", "95", "505", "13"], ["1008", "2026-11-17", "Kasse", "erledigt", "35", "501", "11"], ["1009", "2026-11-18", "Software", "erledigt", "40", "506", "12"],
    ["1010", "2026-11-20", "Drucker", "erledigt", "25", "504", "13"], ["1011", "2026-11-24", "Kasse", "offen", "50", "503", "11"], ["1012", "2026-11-25", "Software", "offen", "65", "505", "12"],
    ["1013", "2026-11-26", "Software", "erledigt", "30", "502", "13"], ["1014", "2026-11-27", "Netzwerk", "offen", "15", "506", "NULL"], ["1015", "2026-11-30", "Kasse", "offen", "10", "501", "NULL"],
    ["1016", "2026-11-30", "Drucker", "erledigt", "15", "504", "12"]];
  D.T_KUNDE = table(["**kundennr**", "**firma**", "**ort**"], D.KUNDE);
  D.T_MA = table(["**mitarbeiternr**", "**vorname**", "**nachname**", "**team**"], D.MA);
  D.T_TICKET = table(["**ticketnr**", "**eingang**", "**kategorie**", "**status**", "**dauer_min**", "**kundennr**", "**mitarbeiternr**"], D.TICKET);
  /* Das Datenblatt: Modell und Daten – jede Lerneinheit bringt es selbst mit (keine Voraussetzung aus Reihe 6) */
  D.datenblatt = (sec, p, L) => sec("Das Datenblatt: die Servicedatenbank", [
    p(L("Herr Kaya leitet den Kundenservice. Jede Anfrage eines Kunden wird ein **Ticket**. So sieht die Servicedatenbank aus:", "Herr Kaya leitet den Kundenservice der wheresoft GmbH. Jede Kundenanfrage wird als **Ticket** erfasst. Herr Okafor hat dafür die folgende Datenbank angelegt:")),
    D.rel(null, "Relationenmodell der Servicedatenbank"),
    p(L("Jedes Ticket gehört zu einem Kunden. Meist bearbeitet es ein Mitarbeiter. dauer_min ist die Bearbeitungszeit in Minuten. Zwei neue Tickets haben noch keinen Bearbeiter (NULL).", "Jedes Ticket gehört zu genau einem Kunden (Fremdschlüssel kundennr) und wird von höchstens einem Mitarbeiter bearbeitet (Fremdschlüssel mitarbeiternr). dauer_min enthält die bisherige Bearbeitungszeit in Minuten. Zwei neue Tickets sind noch niemandem zugeordnet – dort steht NULL.")),
    D.T_TICKET, D.T_KUNDE, D.T_MA,
    p(L("Probieren Sie alles im **SQL-Labor** aus (🗄️ oben). Dort ist genau diese Datenbank geladen.", "Alle Abfragen können Sie im **SQL-Labor** (🗄️ oben) an genau dieser Datenbank ausprobieren. „Zurücksetzen“ stellt den Startzustand wieder her."))]);
  return D;
};
