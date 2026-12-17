/* Reihe 7, Lerneinheit E12: Zahlen je Gruppe – GROUP BY und HAVING */
module.exports = function (H, D) {
  const { L, T, mc, opn, p, ul, box, table, code, sec, mq, LK, ablaufK, gruppen, puzzle } = H;
  const why = (m, o) => Object.assign(m, { why: o });
  const sql = (id, lbl, q, solution, o) => Object.assign({ id: id, type: "sql", lbl: lbl, q: q, solution: solution }, o || {});
  const sheet = {
    situation: "Herr Kaya will die Zahlen aufgeschlüsselt.",
    ziel: L("Am Ende der Lerneinheit können Sie Zahlen für jede Gruppe ausrechnen, zum Beispiel die Tickets je Kategorie. Sie können auch Gruppen auswählen.",
      "Am Ende der Lerneinheit können Sie Kennzahlen mit GROUP BY je Gruppe ermitteln, Gruppen mit HAVING filtern und WHERE von HAVING unterscheiden."),
    ichkann: ["Ich kann mit [[GROUP BY]] eine Kennzahl je Gruppe berechnen.", "Ich kann Gruppen mit [[HAVING]] filtern.", "Ich kann erklären, wann WHERE und wann HAVING passt."],
    begriffe: ["GROUP BY", "HAVING", "Aggregatfunktion"],
    einstieg: [
      mc("a", "a", "Die Geschäftsführung fragt: „In welcher Kategorie gibt es die meisten Tickets?“ Reicht SELECT COUNT(*) FROM ticket; als Antwort?", ["Nein, das ist nur eine Zahl für alle Tickets zusammen.", "Ja, das ist die Antwort.", "Ja, wenn man ORDER BY ergänzt."], 0),
      opn("b", "b", L("Wie würden Sie die Tickets je Kategorie mit der ausgedruckten Tabelle zählen?", "Beschreiben Sie, wie Sie die Tickets je Kategorie von Hand auszählen würden."))],
    einstiegLsg: [ul(["a) Nein. COUNT(*) liefert 16 – eine Zahl für alle. Gebraucht wird eine Zahl je Kategorie.", "b) Die Tickets nach Kategorie auf Stapel sortieren und dann jeden Stapel zählen. Genau das macht GROUP BY: Es bildet Stapel (Gruppen) und rechnet für jeden Stapel."])],
    info: [
      sec("Eine Zahl je Gruppe: GROUP BY", [
        code("SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie;", "Tickets je Kategorie"),
        table(["**kategorie**", "**anzahl**"], [["Kasse", "5"], ["Software", "6"], ["Drucker", "3"], ["Netzwerk", "2"]]),
        box("merke", L("GROUP BY bildet Stapel mit gleichem Wert. Die Funktion rechnet für jeden Stapel.", "GROUP BY fasst Zeilen mit gleichem Wert zu Gruppen zusammen; die Aggregatfunktion wird je Gruppe berechnet.")),
        box("achtung", L("Was nach SELECT ohne Funktion steht, muss auch nach GROUP BY stehen.", "Jede Spalte im SELECT, die nicht in einer Aggregatfunktion steht, gehört auch ins GROUP BY."))]),
      sec("Gruppen sortieren", [
        code("SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie\nORDER BY anzahl DESC;", "Die größte Gruppe zuerst"),
        box("tipp", L("Nach ORDER BY darf der Name aus AS stehen.", "ORDER BY darf den Alias aus AS oder die Funktion selbst verwenden: ORDER BY COUNT(*) DESC."))]),
      sec("Gruppen filtern: HAVING", [
        code("SELECT kundennr, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kundennr\nHAVING COUNT(*) >= 3;", "Kunden mit mindestens drei Tickets"),
        table(["", "**WHERE**", "**HAVING**"], [["filtert …", "einzelne Zeilen", "ganze Gruppen"], ["wann?", "vor dem Gruppieren", "nach dem Gruppieren"], ["Beispiel", "WHERE status = 'offen'", "HAVING COUNT(*) >= 3"]]),
        box("merke", L("Aggregatfunktionen gehören nie ins WHERE, sondern ins HAVING.", "Bedingungen mit Aggregatfunktionen stehen im HAVING, nie im WHERE.")),
        p(L("Die Reihenfolge ist immer: SELECT – FROM – WHERE – GROUP BY – HAVING – ORDER BY.", "Die Klauseln stehen immer in dieser Reihenfolge: SELECT – FROM – WHERE – GROUP BY – HAVING – ORDER BY."))]),
      D.datenblatt(sec, p, L)],
    aufgaben: [
      T("A1", 1, "basis", "WHERE oder HAVING?", 4, { vh: [1], x: L("Filtert die Bedingung Zeilen oder Gruppen? Sortieren Sie.", "Ordnen Sie zu: Gehört die Bedingung ins WHERE (Zeilen) oder ins HAVING (Gruppen)?"), items: [
        gruppen("a", "a", "Ziehen Sie jede Karte in die passende Gruppe.", [
          ["WHERE (einzelne Zeilen)", ["nur offene Tickets", "nur Tickets der Kategorie Kasse", "nur Tickets ab dem 15. November"]],
          ["HAVING (ganze Gruppen)", ["nur Kunden mit mindestens 3 Tickets", "nur Kategorien mit mehr als 100 Minuten", "nur Mitarbeiter mit mehr als 4 Tickets"]]],
          { "nur offene Tickets": "Das sieht man an jeder einzelnen Zeile.", "nur Tickets der Kategorie Kasse": "Eine Bedingung für jede Zeile.", "nur Tickets ab dem 15. November": "Das Datum steht in jeder Zeile.",
            "nur Kunden mit mindestens 3 Tickets": "Die Anzahl gibt es erst nach dem Gruppieren.", "nur Kategorien mit mehr als 100 Minuten": "Die Summe je Kategorie entsteht erst in der Gruppe.", "nur Mitarbeiter mit mehr als 4 Tickets": "Gezählt wird erst in der Gruppe." }, { code: false })],
        tips: ["Kann man die Bedingung an einer einzelnen Zeile prüfen? Dann WHERE.", "Steckt eine Anzahl, Summe oder ein Durchschnitt drin, ist es ___.", "Drei Karten nennen eine Spalte einer Zeile, drei Karten eine Zahl über mehrere Zeilen."],
        solution: [ul(["WHERE: offene Tickets; Kategorie Kasse; ab dem 15. November", "HAVING: mindestens 3 Tickets; mehr als 100 Minuten; mehr als 4 Tickets"])] }),
      T("A2", 2, "basis", "Tickets je Kategorie", 5, { vh: [3], x: L("Setzen Sie die Abfrage zusammen: Anzahl der Tickets je Kategorie.", "Setzen Sie die Abfrage für die Anzahl der Tickets je Kategorie zusammen. Ein Baustein ist falsch."), items: [
        puzzle("a", "a", "Ziehen Sie die Bausteine in die Abfrage.", ["SELECT kategorie, COUNT(*) AS anzahl", "FROM ticket", "GROUP BY kategorie;"],
          [{ x: "GROUP BY ticketnr;", why: "Jedes Ticket wäre eine eigene Gruppe – dann stünde überall 1." }], { label: "Ihre Abfrage", extra: { sql: true } })],
        tips: ["Die Reihenfolge ist SELECT – FROM – GROUP BY.", "Gruppiert wird nach der Spalte, die auch im SELECT steht: GROUP BY ___.", "SELECT kategorie, COUNT(*) AS anzahl FROM ticket GROUP BY kategorie;"],
        solution: [code("SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie;"), p("Ergebnis: Kasse 5, Software 6, Drucker 3, Netzwerk 2.")] }),
      T("A3", 3, "standard", "Minuten je Kategorie", 5, { vh: [3], x: L("Wie viele Minuten hat jede Kategorie gekostet? Zeigen Sie die Kategorie und die Summe.", "Ermitteln Sie die gesamte Bearbeitungszeit je Kategorie (Kategorie und Summe der Minuten)."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT kategorie, SUM(dauer_min)\nFROM ticket\nGROUP BY kategorie;", { fb: [["COUNT", "Gefragt sind die Minuten: SUM(dauer_min) statt COUNT."]] })],
        tips: ["Wie in Aufgabe 2 – nur SUM statt COUNT.", [p("Das Gerüst:"), code("SELECT kategorie, ___(dauer_min)\nFROM ticket\nGROUP BY ___;")], "SELECT kategorie, SUM(dauer_min) FROM ticket GROUP BY kategorie;"],
        solution: [code("SELECT kategorie, SUM(dauer_min)\nFROM ticket\nGROUP BY kategorie;"), p("Ergebnis: Kasse 200, Software 270, Drucker 60, Netzwerk 110.")] }),
      T("A4", 4, "standard", "Wer hat wie viele Tickets?", 6, { vh: [3, 4], x: L("Zählen Sie die Tickets je Mitarbeiternummer. Die meisten zuerst.", "Ermitteln Sie die Anzahl der Tickets je Mitarbeiternummer, absteigend nach Anzahl sortiert. Nennen Sie die Spalte anzahl."), items: [
        sql("a", "a", "Ihre Abfrage:", "SELECT mitarbeiternr, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY mitarbeiternr\nORDER BY anzahl DESC;"),
        why(mc("b", "b", "In Ihrem Ergebnis steht eine Zeile ohne Mitarbeiternummer. Was bedeutet sie?", ["Zwei Tickets haben noch keinen Bearbeiter (NULL) und bilden eine eigene Gruppe.", "Ein Fehler in der Abfrage.", "Ein Mitarbeiter ohne Namen."], 0),
          { 1: "Die Abfrage ist richtig. Auch NULL bildet beim Gruppieren eine Gruppe.", 2: "In der Gruppe stecken Tickets, keine Mitarbeiter." })],
        tips: ["GROUP BY mitarbeiternr, dann ORDER BY für die Reihenfolge.", "… GROUP BY mitarbeiternr ORDER BY anzahl ___; – absteigend heißt DESC.", "SELECT mitarbeiternr, COUNT(*) AS anzahl FROM ticket GROUP BY mitarbeiternr ORDER BY anzahl DESC;"],
        solution: [code("SELECT mitarbeiternr, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY mitarbeiternr\nORDER BY anzahl DESC;"), p("Ergebnis: 11 und 12 je 5, 13 hat 4, ohne Bearbeiter 2. b) Die Tickets 1014 und 1015 sind noch niemandem zugeordnet.")] }),
      T("A5", 5, "standard", "Nur die offenen Tickets", 5, { vh: [3], x: L("Wie viele offene Tickets gibt es je Kategorie?", "Ermitteln Sie die Anzahl der offenen Tickets je Kategorie."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT kategorie, COUNT(*)\nFROM ticket\nWHERE status = 'offen'\nGROUP BY kategorie;", { fb: [["HAVING", "„Nur offene Tickets“ betrifft einzelne Zeilen – das gehört ins WHERE, vor GROUP BY."]] })],
        tips: ["Erst die offenen Zeilen auswählen (WHERE), dann gruppieren.", "WHERE steht vor GROUP BY: … FROM ticket WHERE status = '___' GROUP BY ___;", "SELECT kategorie, COUNT(*) FROM ticket WHERE status = 'offen' GROUP BY kategorie;"],
        solution: [code("SELECT kategorie, COUNT(*)\nFROM ticket\nWHERE status = 'offen'\nGROUP BY kategorie;"), p("Ergebnis: Kasse 2, Software 1, Netzwerk 1.")] }),
      T("A6", 6, "standard", "Die Stammkunden", 6, { vh: [3], x: L("Welche Kundennummern haben mindestens drei Tickets? Zeigen Sie Nummer und Anzahl.", "Ermitteln Sie die Kunden (Kundennummer und Anzahl), die im November mindestens drei Tickets hatten."), items: [
        sql("a", "a", "Ihre Abfrage:", "SELECT kundennr, COUNT(*)\nFROM ticket\nGROUP BY kundennr\nHAVING COUNT(*) >= 3;", { fb: [["WHERE\\s+COUNT", "Die Bedingung auf die Anzahl je Kunde gehört ins HAVING, nicht ins WHERE."], [">\\s*3", "„Mindestens drei“ heißt >= 3."]] }),
        why(mc("b", "b", "Warum funktioniert WHERE COUNT(*) >= 3 hier nicht?", ["WHERE prüft einzelne Zeilen – die Anzahl gibt es erst nach dem Gruppieren.", "WHERE kennt kein >=.", "COUNT darf nur im SELECT stehen."], 0),
          { 1: ">= ist im WHERE erlaubt, z. B. WHERE dauer_min >= 30.", 2: "COUNT darf auch im HAVING und im ORDER BY stehen." })],
        tips: ["Die Bedingung betrifft die Anzahl je Kunde – also eine Gruppe.", "… GROUP BY kundennr ___ COUNT(*) >= 3;", "SELECT kundennr, COUNT(*) FROM ticket GROUP BY kundennr HAVING COUNT(*) >= 3;"],
        solution: [code("SELECT kundennr, COUNT(*)\nFROM ticket\nGROUP BY kundennr\nHAVING COUNT(*) >= 3;"), p("Ergebnis: 501 (4), 502 (3), 504 (3). b) WHERE filtert Zeilen vor dem Gruppieren; die Anzahl entsteht erst danach – darum HAVING.")] }),
      T("A7", 7, "experte", "Wo dauert es lange?", 7, { vh: [3, 4], afb: "III", x: L("Welche Kategorien haben bei den erledigten Tickets im Schnitt mehr als 40 Minuten gebraucht? Nur die Namen, alphabetisch.", "Ermitteln Sie die Kategorien, deren erledigte Tickets im Durchschnitt länger als 40 Minuten gedauert haben. Zeigen Sie nur die Kategorie, alphabetisch sortiert."), items: [
        sql("a", "a", "Ihre Abfrage:", "SELECT kategorie\nFROM ticket\nWHERE status = 'erledigt'\nGROUP BY kategorie\nHAVING AVG(dauer_min) > 40\nORDER BY kategorie;", { fb: [["WHERE[^;]*AVG", "Der Durchschnitt entsteht erst je Gruppe – AVG gehört ins HAVING."]] }),
        opn("b", "b", "Erklären Sie, in welcher Reihenfolge die Datenbank WHERE, GROUP BY, HAVING und ORDER BY abarbeitet.")],
        tips: ["Sie brauchen alle vier: WHERE (erledigt), GROUP BY, HAVING (Durchschnitt), ORDER BY.", "… WHERE status = 'erledigt' GROUP BY kategorie HAVING ___(dauer_min) > 40 ORDER BY kategorie;", "Die Funktion im HAVING muss nicht im SELECT stehen."],
        solution: [code("SELECT kategorie\nFROM ticket\nWHERE status = 'erledigt'\nGROUP BY kategorie\nHAVING AVG(dauer_min) > 40\nORDER BY kategorie;"), p("Ergebnis: Kasse, Netzwerk, Software. b) Erst wählt WHERE die erledigten Zeilen aus, dann bildet GROUP BY die Gruppen, HAVING behält nur Gruppen mit Durchschnitt über 40, zuletzt sortiert ORDER BY.")] })],
    quiz: [
      mq("Was macht GROUP BY kategorie?", ["bildet je Kategorie eine Gruppe", "sortiert nach Kategorie", "löscht doppelte Kategorien", "zählt die Kategorien"], 0, "Gruppen."),
      mq("Wohin gehört COUNT(*) >= 3?", ["ins HAVING", "ins WHERE", "ins FROM", "ins GROUP BY"], 0, "Bedingung auf Gruppen."),
      mq("Welche Reihenfolge stimmt?", ["WHERE – GROUP BY – HAVING – ORDER BY", "GROUP BY – WHERE – HAVING", "HAVING – WHERE – GROUP BY", "ORDER BY – GROUP BY – WHERE"], 0, "Erst Zeilen, dann Gruppen."),
      mq("SELECT kategorie, COUNT(*) FROM ticket; – was fehlt?", ["GROUP BY kategorie", "HAVING", "ORDER BY", "WHERE"], 0, "Ohne GROUP BY nur eine Zeile."),
      mq("Was bedeutet eine Gruppe mit NULL?", ["Zeilen ohne Wert in dieser Spalte", "ein Fehler", "eine leere Tabelle", "die Summe 0"], 0, "Auch NULL bildet eine Gruppe.")],
    reflexion: { q: "Erklären Sie den Unterschied zwischen WHERE und HAVING an einem Beispiel aus dem Monatsbericht.", a: "WHERE filtert einzelne Zeilen vor dem Gruppieren (z. B. nur offene Tickets), HAVING filtert Gruppen danach (z. B. nur Kunden mit mindestens drei Tickets)." }
  };
  const lk = LK("Die Lernenden schlüsseln Kennzahlen des Service-Monatsberichts mit GROUP BY nach Kategorie, Kunde und Mitarbeiter auf, filtern Gruppen mit HAVING und grenzen WHERE von HAVING ab.",
    ablaufK(false, "Problem-Werkstatt: „In welcher Kategorie gibt es die meisten Tickets?“ – eine Zahl reicht nicht mehr.", "GROUP BY, Spalten im SELECT und im GROUP BY, Sortieren von Gruppen, HAVING, WHERE vs. HAVING, Reihenfolge der Klauseln.", "Basis: Aufgaben 1 und 2. Standard: 3 bis 6. Experte: 7.", "Präsentation (Aufgabe 6 am Beamer), Fehler der Stunde (COUNT im WHERE), Kernsatz, Blitzcheck."),
    "Spalte im SELECT fehlt im GROUP BY. Aggregatfunktion im WHERE. HAVING vor GROUP BY. Gruppieren nach dem Primärschlüssel (jede Gruppe = 1 Zeile). NULL-Gruppe für einen Fehler gehalten.",
    { vorbereitung: "Beamer, Rechner mit Browser (SQL-Labor mit der Servicedatenbank). Keine Installation nötig." });
  return { id: "12.2-E12", sheet: sheet, lk: lk };
};
