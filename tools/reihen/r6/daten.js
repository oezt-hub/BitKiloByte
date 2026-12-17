/* Reihe 6 (12.2): Die Schulungsdatenbank – gemeinsame Daten (alle Daten erfunden).
   Auftraggeberin: Frau Demir (Personalentwicklung). Fachliche Begleitung: Herr Okafor (Datenbankentwicklung).
   Die Startdatenbank steht in src/data/sql_start.js unter window.SQL_DBS["12.2-R6"]. */
module.exports = function (H) {
  const { table } = H;
  const D = {};
  D.REL = [
    { n: "raum", a: ["raumnr", "bezeichnung", "plaetze"], pk: ["raumnr"] },
    { n: "teilnehmer", a: ["teilnehmernr", "vorname", "nachname", "abteilung"], pk: ["teilnehmernr"] },
    { n: "kurs", a: ["kursnr", "titel", "kategorie", "beginn", "tage", "kosten", "raumnr"], pk: ["kursnr"], fk: ["raumnr"] },
    { n: "buchung", a: ["kursnr", "teilnehmernr", "gebucht_am"], pk: ["kursnr", "teilnehmernr"], fk: ["kursnr", "teilnehmernr"] }];
  D.rel = (names, title) => ({ t: "rel", title: title, tabs: D.REL.filter(t => !names || names.indexOf(t.n) >= 0) });
  D.RAUM = [["1.05", "Besprechungsraum", "8"], ["2.14", "Schulungsraum", "12"], ["3.01", "Seminarraum", "20"]];
  D.TN = [["201", "Sabine", "Krüger", "Vertrieb"], ["202", "Murat", "Aydın", "Support"], ["203", "Lena", "Vogt", "Vertrieb"], ["204", "Paul", "Richter", "Support"], ["205", "Jonas", "Becker", "Buchhaltung"],
    ["206", "Elif", "Yıldız", "Entwicklung"], ["207", "Tobias", "Wagner", "Buchhaltung"], ["208", "Nina", "Schulz", "Marketing"], ["209", "Kevin", "Neumann", "Entwicklung"], ["210", "Laura", "Fischer", "Marketing"]];
  D.KURS = [["301", "Tabellenkalkulation für Fortgeschrittene", "Software", "2027-01-12", "2", "180.00", "2.14"], ["302", "Datenschutz im Büro", "Recht", "2027-01-19", "1", "90.00", "1.05"],
    ["303", "Kundengespräche führen", "Kommunikation", "2027-01-26", "1", "120.00", "2.14"], ["304", "Erste Hilfe am Arbeitsplatz", "Sicherheit", "2027-02-02", "2", "60.00", "3.01"],
    ["305", "SQL für Einsteiger", "Software", "2027-02-09", "3", "240.00", "2.14"], ["306", "Präsentieren mit Wirkung", "Kommunikation", "2027-02-16", "1", "150.00", "3.01"],
    ["307", "Kassensysteme installieren", "Technik", "2027-03-02", "2", "200.00", "1.05"], ["308", "Brandschutzhelfer", "Sicherheit", "2027-03-09", "1", "75.00", "NULL"]];
  D.BUCHUNG = [["301", "201", "2026-11-20"], ["301", "203", "2026-11-22"], ["301", "207", "2026-12-01"], ["302", "202", "2026-11-25"], ["302", "204", "2026-11-25"], ["302", "201", "2026-12-02"], ["302", "208", "2026-12-03"],
    ["303", "203", "2026-12-01"], ["303", "210", "2026-12-04"], ["305", "206", "2026-12-05"], ["305", "209", "2026-12-05"], ["305", "205", "2026-12-08"], ["306", "208", "2026-12-09"], ["306", "210", "2026-12-09"], ["307", "202", "2026-12-10"], ["307", "204", "2026-12-10"]];
  D.T_RAUM = table(["**raumnr**", "**bezeichnung**", "**plaetze**"], D.RAUM);
  D.T_TN = table(["**teilnehmernr**", "**vorname**", "**nachname**", "**abteilung**"], D.TN);
  D.T_KURS = table(["**kursnr**", "**titel**", "**kategorie**", "**beginn**", "**tage**", "**kosten**", "**raumnr**"], D.KURS);
  D.T_BUCHUNG = table(["**kursnr**", "**teilnehmernr**", "**gebucht_am**"], D.BUCHUNG);
  /* Das Datenblatt: Modell und Daten – jede Lerneinheit bringt es selbst mit (keine Voraussetzung aus A5) */
  D.datenblatt = (sec, p, L) => sec("Das Datenblatt: die Schulungsdatenbank", [
    p(L("Frau Demir aus der Personalentwicklung plant die Schulungen. Herr Okafor hat ihre Datenbank entworfen. So sieht sie aus:", "Frau Demir aus der Personalentwicklung organisiert die Schulungen der wheresoft GmbH. Herr Okafor hat dafür die folgende Datenbank entworfen und abgenommen:")),
    D.rel(null, "Relationenmodell der Schulungsdatenbank"),
    p(L("Ein Kurs findet in einem Raum statt. In buchung steht, wer welchen Kurs gebucht hat. Datumsangaben schreibt SQL als Jahr-Monat-Tag: '2027-01-12'.", "Ein Kurs findet in genau einem Raum statt (Fremdschlüssel raumnr). Die n:m-Beziehung zwischen Teilnehmer und Kurs ist in der Tabelle buchung aufgelöst. Datumswerte stehen in SQL im Format 'JJJJ-MM-TT', z. B. '2027-01-12'.")),
    D.T_KURS, D.T_TN, D.T_RAUM, D.T_BUCHUNG,
    p(L("Probieren Sie alles im **SQL-Labor** aus (🗄️ oben). Dort ist genau diese Datenbank geladen.", "Alle Anweisungen können Sie im **SQL-Labor** (🗄️ oben) an genau dieser Datenbank ausprobieren. „Zurücksetzen“ stellt den Startzustand wieder her."))]);
  return D;
};
