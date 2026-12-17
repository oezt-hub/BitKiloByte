/* Reihe 7, Lerneinheit E11: Die Kennzahlen des Monats – Aggregatfunktionen COUNT, SUM, AVG, MIN, MAX */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, box, table, code, sec, mq, LK, ablaufK, zuordnen, puzzle } = H;
  const why = (m, o) => Object.assign(m, { why: o });
  const sql = (id, lbl, q, solution, o) => Object.assign({ id: id, type: "sql", lbl: lbl, q: q, solution: solution }, o || {});
  const sheet = {
    situation: "Herr Kaya braucht Zahlen für den Monatsbericht.",
    ziel: L("Am Ende der Lerneinheit können Sie aus vielen Zeilen eine Zahl machen: zählen, addieren, den Durchschnitt, das Minimum und das Maximum bilden.",
      "Am Ende der Lerneinheit können Sie Kennzahlen mit den Aggregatfunktionen COUNT, SUM, AVG, MIN und MAX ermitteln, Ergebnisspalten mit AS benennen und Aggregatfunktionen mit WHERE kombinieren."),
    ichkann: ["Ich kann mit COUNT Zeilen zählen.", "Ich kann mit SUM, AVG, MIN und MAX Werte zusammenfassen ([[Aggregatfunktion]]).", "Ich kann Ergebnisspalten mit AS benennen und nur bestimmte Zeilen auswerten (WHERE)."],
    begriffe: ["Aggregatfunktion", "SQL", "NULL"],
    einstieg: [
      mc("a", "a", "Herr Kaya fragt: „Wie viele Tickets hatten wir im November?“ Was erwartet er als Antwort?", ["eine einzige Zahl", "eine Liste aller Tickets", "die ganze Tabelle ticket"], 0),
      opn("b", "b", L("Wie würden Sie die Gesamtzeit aller Tickets ohne Datenbank ausrechnen? Beschreiben Sie Ihr Vorgehen.", "Beschreiben Sie, wie Sie die gesamte Bearbeitungszeit aller Tickets mit der ausgedruckten Tabelle ermitteln würden. Was ist daran mühsam?"))],
    einstiegLsg: [ul(["a) Eine Zahl: 16. Die Geschäftsführung will Kennzahlen, keine langen Listen.", "b) Alle Werte der Spalte dauer_min abschreiben und addieren. Das dauert und man verrechnet sich leicht. Eine Datenbank macht das mit einer Zeile: SUM(dauer_min)."])],
    info: [
      sec("Zählen mit COUNT", [
        code("SELECT COUNT(*)\nFROM ticket;", "Wie viele Tickets gibt es?", "16"),
        code("SELECT COUNT(*)\nFROM ticket\nWHERE status = 'offen';", "Wie viele Tickets sind noch offen?", "4"),
        box("merke", L("Eine **Aggregatfunktion** macht aus vielen Zeilen einen einzigen Wert.", "Eine **Aggregatfunktion** fasst die Werte vieler Zeilen zu einem einzigen Wert zusammen. WHERE legt vorher fest, welche Zeilen mitzählen."))]),
      sec("SUM, AVG, MIN und MAX", [
        table(["**Funktion**", "**berechnet**", "**Beispiel**", "**Ergebnis**"], [["COUNT(*)", "Anzahl der Zeilen", "COUNT(*)", "16"], ["SUM(spalte)", "Summe", "SUM(dauer_min)", "640"], ["AVG(spalte)", "Durchschnitt", "AVG(dauer_min)", "40"], ["MIN(spalte)", "kleinster Wert", "MIN(dauer_min)", "10"], ["MAX(spalte)", "größter Wert", "MAX(dauer_min)", "95"]]),
        code("SELECT SUM(dauer_min), AVG(dauer_min), MIN(dauer_min), MAX(dauer_min)\nFROM ticket;", "Vier Kennzahlen in einer Abfrage"),
        box("achtung", L("Nach der Funktion steht die Spalte in Klammern: SUM(dauer_min).", "Die Spalte steht in Klammern direkt hinter dem Funktionsnamen: SUM(dauer_min). SUM und AVG rechnen nur mit Zahlen."))]),
      sec("Ergebnisspalten benennen: AS", [
        code("SELECT COUNT(*) AS offene_tickets\nFROM ticket\nWHERE status = 'offen';", "Die Spalte heißt jetzt offene_tickets"),
        box("tipp", L("Mit AS bekommt die Spalte einen Namen. Das liest sich im Bericht besser.", "AS vergibt einen Namen (Alias) für die Ergebnisspalte. Der Bericht wird dadurch lesbarer."))]),
      sec("COUNT und NULL", [
        p(L("COUNT(*) zählt alle Zeilen. COUNT(spalte) zählt nur Zeilen, in denen ein Wert steht.", "COUNT(*) zählt alle Zeilen. COUNT(spalte) zählt nur die Zeilen, in denen die Spalte einen Wert hat – NULL wird übersprungen.")),
        code("SELECT COUNT(*), COUNT(mitarbeiternr)\nFROM ticket;", "16 Tickets, aber nur 14 mit Bearbeiter", "16 | 14"),
        box("tipp", L("COUNT(DISTINCT kundennr) zählt jede Kundennummer nur einmal.", "COUNT(DISTINCT spalte) zählt jeden verschiedenen Wert nur einmal – etwa, wie viele verschiedene Kunden sich gemeldet haben."))]),
      D.datenblatt(sec, p, L)],
    aufgaben: [
      T("A1", 1, "basis", "Welche Funktion passt?", 4, { vh: [1], x: L("Herr Kaya hat fünf Fragen. Welche Funktion beantwortet welche Frage?", "Ordnen Sie jeder Frage von Herrn Kaya die passende Aggregatfunktion zu."), items: [
        zuordnen("a", "a", "Ziehen Sie die Funktion zur Frage.", [
          ["Wie viele Tickets gab es?", "COUNT", "Zählen heißt COUNT."],
          ["Wie viele Minuten waren es zusammen?", "SUM", "„Zusammen“ heißt addieren: SUM."],
          ["Wie lange dauert ein Ticket im Schnitt?", "AVG", "Durchschnitt (average): AVG."],
          ["Wie lange dauerte das kürzeste Ticket?", "MIN", "Der kleinste Wert: MIN."],
          ["Wie lange dauerte das längste Ticket?", "MAX", "Der größte Wert: MAX."]],
          [{ x: "ORDER BY", why: "ORDER BY sortiert nur. Es fasst nichts zu einer Zahl zusammen." }])],
        tips: ["Die Namen kommen aus dem Englischen: count = zählen, sum = Summe, average = Durchschnitt.", "„Wie viele …?“ ist ___, „zusammen“ ist ___.", "Kürzestes = kleinster Wert (MIN), längstes = größter Wert (MAX). ORDER BY bleibt übrig."],
        solution: [ul(["Wie viele Tickets? → COUNT", "Minuten zusammen? → SUM", "im Schnitt? → AVG", "kürzestes? → MIN", "längstes? → MAX", "ORDER BY passt zu keiner Frage."])] }),
      T("A2", 2, "basis", "Wie viele Tickets sind offen?", 5, { vh: [3], x: L("Setzen Sie die Abfrage zusammen: Anzahl der offenen Tickets.", "Setzen Sie die Abfrage für die Anzahl der offenen Tickets zusammen. Ein Baustein ist falsch."), items: [
        puzzle("a", "a", "Ziehen Sie die Bausteine in die Abfrage.", ["SELECT COUNT(*)", "FROM ticket", "WHERE status = 'offen';"],
          [{ x: "SELECT SUM(*)", why: "SUM addiert die Werte einer Spalte. Zählen geht mit COUNT." }], { label: "Ihre Abfrage", extra: { sql: true } })],
        tips: ["Die Reihenfolge ist SELECT – FROM – WHERE.", "Zählen heißt ___(*).", "SELECT COUNT(*) FROM ticket WHERE status = 'offen'; – SUM(*) bleibt übrig."],
        solution: [code("SELECT COUNT(*)\nFROM ticket\nWHERE status = 'offen';"), p("Ergebnis: 4")] }),
      T("A3", 3, "standard", "Die Gesamtzeit", 5, { vh: [3], x: L("Wie viele Minuten hat das Team im November für alle Tickets gebraucht? Nennen Sie die Spalte minuten_gesamt.", "Ermitteln Sie die gesamte Bearbeitungszeit aller Tickets im November. Die Ergebnisspalte soll minuten_gesamt heißen."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT SUM(dauer_min) AS minuten_gesamt\nFROM ticket;", { fb: [["COUNT", "Gefragt ist die Summe der Minuten, nicht die Anzahl: SUM(dauer_min)."]] })],
        tips: ["Gesamtzeit heißt: alle Werte der Spalte dauer_min addieren.", [p("Das Gerüst:"), code("SELECT ___(dauer_min) AS ___\nFROM ticket;")], "SELECT SUM(dauer_min) AS minuten_gesamt FROM …"],
        solution: [code("SELECT SUM(dauer_min) AS minuten_gesamt\nFROM ticket;"), p("Ergebnis: 640 Minuten.")] }),
      T("A4", 4, "standard", "Kürzestes, längstes, Durchschnitt", 7, { vh: [3], x: L("Zwei Kennzahlen für den Bericht.", "Ermitteln Sie zwei weitere Kennzahlen für den Monatsbericht."), items: [
        sql("a", "a", "Die kürzeste und die längste Bearbeitungszeit aller Tickets (zwei Spalten):", "SELECT MIN(dauer_min), MAX(dauer_min)\nFROM ticket;"),
        sql("b", "b", "Die durchschnittliche Bearbeitungszeit der Software-Tickets:", "SELECT AVG(dauer_min)\nFROM ticket\nWHERE kategorie = 'Software';")],
        tips: ["a) Zwei Funktionen in einer Abfrage, durch Komma getrennt. b) Erst mit WHERE die Software-Tickets auswählen.", "a) SELECT ___(dauer_min), ___(dauer_min) FROM ticket; b) SELECT AVG(dauer_min) FROM ticket WHERE ___;", "b) WHERE kategorie = 'Software' – Text in einfachen Anführungszeichen."],
        solution: [code("SELECT MIN(dauer_min), MAX(dauer_min)\nFROM ticket;\n\nSELECT AVG(dauer_min)\nFROM ticket\nWHERE kategorie = 'Software';"), p("a) 10 und 95 Minuten. b) 45 Minuten.")] }),
      T("A5", 5, "standard", "Die erledigten Tickets", 6, { vh: [3], x: L("Wie viele Tickets sind erledigt, und wie viele Minuten haben sie gedauert? Nennen Sie die Spalten anzahl und minuten.", "Ermitteln Sie für die erledigten Tickets die Anzahl und die Summe der Bearbeitungszeit. Benennen Sie die Spalten anzahl und minuten."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT COUNT(*) AS anzahl, SUM(dauer_min) AS minuten\nFROM ticket\nWHERE status = 'erledigt';", { fb: [["^(?![\\s\\S]*WHERE)", "Es fehlt die Bedingung für die erledigten Tickets: WHERE status = 'erledigt'."]] })],
        tips: ["Zwei Funktionen nach SELECT, dann WHERE für die erledigten Tickets.", [p("Das Gerüst:"), code("SELECT COUNT(*) AS ___, SUM(___) AS ___\nFROM ticket\nWHERE status = '___';")], "SELECT COUNT(*) AS anzahl, SUM(dauer_min) AS minuten FROM ticket WHERE status = 'erledigt';"],
        solution: [code("SELECT COUNT(*) AS anzahl, SUM(dauer_min) AS minuten\nFROM ticket\nWHERE status = 'erledigt';"), p("Ergebnis: 12 Tickets mit 500 Minuten.")] }),
      T("A6", 6, "standard", "Ergebnis vorhersagen", 5, { vh: [4], x: L("Was liefert jede Abfrage? Schauen Sie ins Datenblatt.", "Sagen Sie mithilfe des Datenblatts voraus, was jede Abfrage liefert."), items: [
        fld("a", "a", "SELECT COUNT(*) FROM ticket WHERE kundennr = 501;", { num: 4, ph: "Zahl" }),
        fld("b", "b", "SELECT MAX(dauer_min) FROM ticket WHERE kategorie = 'Kasse';", { num: 60, ph: "Zahl", fb: [["^95$", "95 ist das Maximum aller Tickets. Gefragt sind nur die Kasse-Tickets."]] }),
        why(mc("c", "c", "SELECT COUNT(mitarbeiternr) FROM ticket; liefert …", ["14 – Tickets ohne Bearbeiter (NULL) zählen nicht mit.", "16 – alle Tickets.", "4 – die Zahl der Mitarbeiter."], 0),
          { 1: "COUNT(*) würde 16 liefern. COUNT(spalte) überspringt NULL.", 2: "Gezählt werden Zeilen der Tabelle ticket, nicht Mitarbeiter." })],
        tips: ["Zählen bzw. suchen Sie im Datenblatt nur die passenden Zeilen.", "b) Kasse-Tickets: 45, 60, 35, 50, 10. Der größte Wert ist ___.", "c) Zwei Tickets haben bei mitarbeiternr NULL. COUNT(spalte) zählt sie nicht."],
        solution: [ul(["a) 4 (Tickets 1001, 1003, 1008, 1015)", "b) 60", "c) 14 – COUNT(mitarbeiternr) überspringt die beiden Tickets ohne Bearbeiter."])] }),
      T("A7", 7, "experte", "Wie viele Kunden haben sich gemeldet?", 6, { vh: [3, 4], afb: "III", x: L("Herr Kaya will wissen, wie viele verschiedene Kunden im November ein Ticket hatten.", "Herr Kaya möchte wissen, wie viele verschiedene Kunden sich im November gemeldet haben."), items: [
        sql("a", "a", "Ihre Abfrage:", "SELECT COUNT(DISTINCT kundennr)\nFROM ticket;", { fb: [["^(?![\\s\\S]*DISTINCT)", "Ohne DISTINCT zählen Kunden mit mehreren Tickets mehrfach."]] }),
        opn("b", "b", "Warum beantwortet SELECT COUNT(kundennr) FROM ticket; die Frage nicht?")],
        tips: ["Manche Kunden haben mehrere Tickets. Jeder Kunde soll nur einmal zählen.", "COUNT(___ kundennr) – das Wort zählt jeden Wert nur einmal.", "SELECT COUNT(DISTINCT kundennr) FROM ticket;"],
        solution: [code("SELECT COUNT(DISTINCT kundennr)\nFROM ticket;"), p("Ergebnis: 6. b) COUNT(kundennr) zählt alle 16 Tickets – Kunden mit mehreren Tickets würden mehrfach gezählt. DISTINCT zählt jede Kundennummer nur einmal.")] })],
    quiz: [
      mq("Was liefert SELECT COUNT(*) FROM ticket;?", ["die Anzahl der Tickets", "alle Tickets", "die Summe der Minuten", "das erste Ticket"], 0, "Eine Zahl."),
      mq("Welche Funktion berechnet den Durchschnitt?", ["AVG", "SUM", "MAX", "COUNT"], 0, "average."),
      mq("Was macht AS in SELECT SUM(dauer_min) AS minuten?", ["benennt die Ergebnisspalte", "sortiert", "filtert", "löscht"], 0, "Alias."),
      mq("Was zählt COUNT(mitarbeiternr)?", ["nur Zeilen mit einem Wert in mitarbeiternr", "alle Zeilen", "die Mitarbeiter", "nur NULL-Werte"], 0, "NULL wird übersprungen."),
      mq("Wo steht die Bedingung „nur offene Tickets“?", ["im WHERE", "im SELECT", "im FROM", "in der Klammer von COUNT"], 0, "WHERE status = 'offen'.")],
    reflexion: { q: "Erklären Sie mit eigenen Worten, was eine Aggregatfunktion macht, und nennen Sie ein Beispiel aus dem Monatsbericht.", a: "Eine Aggregatfunktion fasst viele Zeilen zu einem Wert zusammen, z. B. COUNT(*) für die Zahl der Tickets oder SUM(dauer_min) für die Gesamtzeit." }
  };
  const lk = LK("Die Lernenden ermitteln Kennzahlen für den Service-Monatsbericht mit COUNT, SUM, AVG, MIN und MAX, benennen Ergebnisspalten mit AS und unterscheiden COUNT(*) von COUNT(spalte).",
    ablaufK(false, "Problem-Werkstatt: „Wie viele Tickets hatten wir?“ – Herr Kaya will Zahlen statt Listen.", "COUNT(*), SUM, AVG, MIN, MAX, Alias mit AS, Aggregatfunktion mit WHERE, COUNT(spalte) und NULL, COUNT(DISTINCT).", "Basis: Aufgaben 1 und 2. Standard: 3 bis 6. Experte: 7.", "Präsentation (Aufgabe 5 am Beamer), Fehler der Stunde (SUM statt COUNT zum Zählen), Kernsatz, Blitzcheck."),
    "SUM zum Zählen. Spalte ohne Klammern (SUM dauer_min). Aggregatfunktion im WHERE. COUNT(spalte) und NULL verwechselt. Kunden mehrfach gezählt.",
    { vorbereitung: "Beamer, Rechner mit Browser (SQL-Labor mit der Servicedatenbank). Keine Installation nötig." });
  return { id: "12.2-E11", sheet: sheet, lk: lk };
};
