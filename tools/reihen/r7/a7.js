/* Reihe 7, Abnahme A7: Herr Kaya nimmt den Service-Monatsbericht für die Geschäftsführung ab */
module.exports = function (H, D) {
  const { L, T, mc, opn, p, ul, table, code, sec, mq, ABLAUF_A, ablA, lkA, checkTask, REFL_A } = H;
  const sql = (id, lbl, q, solution, o) => Object.assign({ id: id, type: "sql", lbl: lbl, q: q, solution: solution }, o || {});
  const ct = checkTask(["Die Kennzahlen des Monats stimmen: Anzahl, Summe, Minimum und Maximum.", "Die Zahlen sind nach Kategorie und Ort aufgeschlüsselt; Gruppen lassen sich filtern.", "Die Listen zeigen Firmennamen statt Nummern.", "Auch Kunden ohne Ticket sind im Bericht.", "Rückfragen zu WHERE, HAVING, JOIN und NULL sind beantwortet."], 1);
  ct.x = L("Lesen Sie die Checkliste vorher. Haken Sie am Ende ab, was Ihre Testfälle zeigen.", "Lesen Sie die Checkliste vorher. Haken Sie am Ende nur ab, was durch einen erfolgreichen Testfall belegt ist.");
  delete ct.hints;
  ct.tips = ["Jeder Punkt der Checkliste gehört zu einer Aufgabe dieser Abnahme.", "Ein Testfall ist erfüllt, wenn ▶ Prüfen „Ergebnis stimmt“ meldet.", "Was nicht klappt, kommt in die Mängelliste – mit der Abfrage, die es beheben soll."];
  const sheet = {
    situation: "Abnahme: Herr Kaya prüft den Service-Monatsbericht.",
    ziel: L("Sie zeigen mit Testfällen, dass die Abfragen für den Monatsbericht stimmen. Sie erklären Ihre Abfragen.", "Sie weisen mit SQL-Testfällen nach, dass alle Kennzahlen und Listen des Service-Monatsberichts stimmen, und erläutern Ihre Abfragen gegenüber Herrn Kaya."),
    ablauf: ABLAUF_A,
    ichkann: ["Ich kann Kennzahlen mit Aggregatfunktionen ermitteln.", "Ich kann mit GROUP BY und HAVING auswerten.", "Ich kann Tabellen mit INNER JOIN und LEFT JOIN verbinden."],
    begriffe: ["Aggregatfunktion", "GROUP BY", "INNER JOIN", "LEFT JOIN"],
    info: [ablA(false, "Herr Kaya"),
      sec("Testfälle für den Bericht", [
        p(L("Ein **Testfall** ist eine Frage aus dem Bericht und eine Abfrage, die sie beantwortet. Herr Kaya kennt die richtigen Zahlen und vergleicht.", "Ein **Testfall** verbindet eine Anforderung des Berichts mit einer Abfrage und dem erwarteten Ergebnis. Herr Kaya hat die Zahlen für November von Hand nachgerechnet und vergleicht sie mit Ihren Ergebnissen.")),
        table(["**Anforderung**", "**Testfall (SQL)**", "**erwartet**"], [["Die Zahl der offenen Tickets steht im Bericht.", "SELECT COUNT(*) FROM ticket WHERE status = 'offen';", "4"]])]),
      D.datenblatt(sec, p, L)],
    aufgaben: [
      ct,
      T("A2", 2, "basis", "Testfälle: Kennzahlen", 8, { vh: [3], x: L("Zwei Kennzahlen für den Kopf des Berichts.", "Weisen Sie die Kennzahlen im Kopf des Berichts mit zwei Testfällen nach."), items: [
        sql("a", "a", "Anzahl aller Tickets und Summe aller Minuten (zwei Spalten):", "SELECT COUNT(*), SUM(dauer_min)\nFROM ticket;"),
        sql("b", "b", "Kürzeste und längste Bearbeitungszeit der Kasse-Tickets:", "SELECT MIN(dauer_min), MAX(dauer_min)\nFROM ticket\nWHERE kategorie = 'Kasse';")],
        tips: ["Aggregatfunktionen: COUNT, SUM, MIN, MAX – mehrere durch Komma getrennt.", "a) SELECT COUNT(*), ___(dauer_min) FROM ticket; b) … WHERE kategorie = '___';", "b) SELECT MIN(dauer_min), MAX(dauer_min) FROM ticket WHERE kategorie = 'Kasse';"],
        solution: [code("SELECT COUNT(*), SUM(dauer_min)\nFROM ticket;\n\nSELECT MIN(dauer_min), MAX(dauer_min)\nFROM ticket\nWHERE kategorie = 'Kasse';"), p("a) 16 Tickets, 640 Minuten. b) 10 und 60 Minuten.")] }),
      T("A3", 3, "basis", "Testfälle: aufgeschlüsselt", 10, { vh: [3], x: L("Zwei Tabellen für den Bericht.", "Weisen Sie die beiden Übersichtstabellen des Berichts nach."), items: [
        sql("a", "a", "Je Kategorie: Anzahl der Tickets und Summe der Minuten, die meisten Minuten zuerst. Nennen Sie die Summe minuten.", "SELECT kategorie, COUNT(*), SUM(dauer_min) AS minuten\nFROM ticket\nGROUP BY kategorie\nORDER BY minuten DESC;"),
        sql("b", "b", "Orte (aus kunde) mit mehr als 4 Tickets – Ort und Anzahl:", "SELECT k.ort, COUNT(*)\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nGROUP BY k.ort\nHAVING COUNT(*) > 4;", { fb: [["WHERE\\s+COUNT", "Die Bedingung auf die Anzahl gehört ins HAVING."]] })],
        tips: ["a) GROUP BY kategorie, dann ORDER BY. b) Der Ort steht in kunde – erst verbinden, dann gruppieren, dann HAVING.", "a) … GROUP BY kategorie ORDER BY minuten ___; b) … GROUP BY k.ort HAVING COUNT(*) ___ 4;", "b) SELECT k.ort, COUNT(*) FROM ticket t INNER JOIN kunde k ON t.kundennr = k.kundennr GROUP BY k.ort HAVING COUNT(*) > 4;"],
        solution: [code("SELECT kategorie, COUNT(*), SUM(dauer_min) AS minuten\nFROM ticket\nGROUP BY kategorie\nORDER BY minuten DESC;\n\nSELECT k.ort, COUNT(*)\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nGROUP BY k.ort\nHAVING COUNT(*) > 4;"), p("a) Software 270, Kasse 200, Netzwerk 110, Drucker 60. b) Köln 8, Bonn 5.")] }),
      T("A4", 4, "standard", "Testfälle: Listen", 10, { vh: [3], x: L("Zwei Listen mit Namen statt Nummern.", "Weisen Sie die beiden Listen des Berichts nach."), items: [
        sql("a", "a", "Offene Tickets mit Ticketnummer, Firma und Eingang – das älteste zuerst:", "SELECT t.ticketnr, k.firma, t.eingang\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.status = 'offen'\nORDER BY t.eingang;"),
        sql("b", "b", "Firmen, die im November kein Ticket hatten:", "SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr IS NULL;", { fb: [["=\\s*NULL", "IS NULL statt = NULL."], ["INNER\\s+JOIN", "INNER JOIN zeigt keine Firmen ohne Ticket – nehmen Sie LEFT JOIN von kunde auf ticket."]] })],
        tips: ["a) INNER JOIN mit kunde, WHERE, ORDER BY. b) LEFT JOIN von kunde auf ticket und IS NULL.", "a) … WHERE t.status = 'offen' ORDER BY t.___; b) … WHERE t.ticketnr ___;", "b) SELECT k.firma FROM kunde k LEFT JOIN ticket t ON k.kundennr = t.kundennr WHERE t.ticketnr IS NULL;"],
        solution: [code("SELECT t.ticketnr, k.firma, t.eingang\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.status = 'offen'\nORDER BY t.eingang;\n\nSELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr IS NULL;"), p("a) 1011, 1012, 1014, 1015. b) Optik Brenner e.K.")] }),
      T("A5", 5, "standard", "Rückfragen von Herrn Kaya", 8, { vh: [5], afb: "III", x: L("Herr Kaya fragt nach. Antworten Sie mit Fachbegriffen.", "Beantworten Sie Herrn Kayas Rückfragen mit Fachbegriffen."), items: [
        opn("a", "a", "„In Ihrer Liste ‚Tickets je Firma‘ fehlt Optik Brenner. Wie kommt das – und wie beheben Sie es?“"),
        opn("b", "b", "„Warum steht die Bedingung ‚mehr als 4 Tickets‘ im HAVING und nicht im WHERE?“"),
        mc("c", "c", "„COUNT(*) liefert 16, COUNT(mitarbeiternr) aber 14. Was stimmt?“", ["Beides stimmt: Zwei Tickets haben keinen Bearbeiter (NULL), COUNT(spalte) überspringt sie.", "COUNT(mitarbeiternr) ist falsch.", "Zwei Tickets wurden gelöscht."], 0)],
        tips: ["Fachbegriffe: INNER JOIN, LEFT JOIN, NULL, WHERE, HAVING, Gruppe.", "a) INNER JOIN zeigt nur Zeilen mit ___. b) WHERE prüft Zeilen, HAVING prüft ___.", "c) Schauen Sie bei mitarbeiternr ins Datenblatt."],
        solution: [ul(["a) Mit INNER JOIN erscheinen nur Firmen, die ein Ticket haben. Optik Brenner hat keines. Mit LEFT JOIN von kunde auf ticket und COUNT(t.ticketnr) erscheint die Firma mit 0.", "b) Die Anzahl entsteht erst nach dem Gruppieren. WHERE filtert vorher einzelne Zeilen und kennt die Anzahl noch nicht – Bedingungen auf Gruppen stehen im HAVING.", "c) Beides stimmt: Die Tickets 1014 und 1015 haben bei mitarbeiternr NULL. COUNT(*) zählt alle Zeilen, COUNT(mitarbeiternr) nur die mit Wert."])] }),
      T("A6", 6, "experte", "Änderungswunsch: Auswertung je Team", 10, { vh: [3], afb: "III", x: L("Die Geschäftsführung will die Zahlen je Team: Anzahl der Tickets und Summe der Minuten.", "Die Geschäftsführung wünscht zusätzlich eine Auswertung je Team: Anzahl der Tickets und Summe der Bearbeitungszeit."), items: [
        sql("a", "a", "Team, Anzahl der Tickets und Summe der Minuten:", "SELECT m.team, COUNT(*), SUM(t.dauer_min)\nFROM ticket t\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nGROUP BY m.team;"),
        opn("b", "b", "Zwei Tickets fehlen in dieser Auswertung. Welche – und wie würden Sie sie im Bericht trotzdem ausweisen?")],
        tips: ["Das Team steht in mitarbeiter. Verbinden, dann nach Team gruppieren.", "… INNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr GROUP BY m.___;", "b) Welche Tickets haben keinen Bearbeiter? Denken Sie an IS NULL."],
        solution: [code("SELECT m.team, COUNT(*), SUM(t.dauer_min)\nFROM ticket t\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nGROUP BY m.team;"), p("Ergebnis: Hardware 5 Tickets/210 Minuten, Software 9 Tickets/405 Minuten. b) Es fehlen 1014 und 1015 ohne Bearbeiter. Man weist sie als eigene Zeile „nicht zugeordnet“ aus, z. B. mit SELECT COUNT(*), SUM(dauer_min) FROM ticket WHERE mitarbeiternr IS NULL; (2 Tickets, 25 Minuten).")] })],
    quiz: [
      mq("Was ist ein Testfall?", ["eine Anforderung mit Abfrage und erwartetem Ergebnis", "ein Fehler im Bericht", "eine Tabelle", "ein Schlüssel"], 0, "Anforderung – Abfrage – Ergebnis."),
      mq("Welche Klausel filtert Gruppen?", ["HAVING", "WHERE", "ORDER BY", "ON"], 0, "Nach GROUP BY."),
      mq("Welcher JOIN zeigt auch Kunden ohne Ticket?", ["LEFT JOIN von kunde auf ticket", "INNER JOIN", "kein JOIN", "LEFT JOIN von ticket auf kunde"], 0, "kunde steht links.")],
    reflexion: REFL_A
  };
  const lk = lkA("Die Lernenden weisen mit SQL-Testfällen nach, dass Kennzahlen, Aufschlüsselungen und Listen des Service-Monatsberichts stimmen, und erläutern WHERE/HAVING, INNER/LEFT JOIN und NULL im Rahmen der Abnahme.",
    "Aggregatfunktion im WHERE. ORDER BY auf die falsche Spalte. INNER JOIN, wo LEFT JOIN nötig ist. = NULL statt IS NULL. COUNT(*) beim Zählen mit 0.",
    "Beamer, Rechner mit Browser (SQL-Labor mit der Servicedatenbank). Keine Installation nötig.");
  return { id: "12.2-A7", sheet: sheet, lk: lk };
};
