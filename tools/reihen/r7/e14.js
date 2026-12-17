/* Reihe 7, Lerneinheit E14: Auch ohne Partner – der LEFT JOIN und IS NULL */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, box, table, code, sec, mq, LK, ablaufK, gruppen, puzzle } = H;
  const why = (m, o) => Object.assign(m, { why: o });
  const sql = (id, lbl, q, solution, o) => Object.assign({ id: id, type: "sql", lbl: lbl, q: q, solution: solution }, o || {});
  const sheet = {
    situation: "Herr Kaya will auch sehen, wer fehlt.",
    ziel: L("Am Ende der Lerneinheit können Sie Tabellen so verbinden, dass auch Zeilen ohne Partner erscheinen. So finden Sie zum Beispiel Kunden ohne Ticket.",
      "Am Ende der Lerneinheit können Sie mit LEFT JOIN alle Zeilen einer Tabelle erhalten, Datensätze ohne Partner mit IS NULL finden und mit COUNT(spalte) auch Nullwerte korrekt zählen."),
    ichkann: ["Ich kann mit [[LEFT JOIN]] alle Zeilen der linken Tabelle zeigen.", "Ich kann Datensätze ohne Partner mit IS NULL finden.", "Ich kann mit LEFT JOIN und COUNT(spalte) auch Gruppen mit 0 zählen."],
    begriffe: ["LEFT JOIN", "INNER JOIN", "NULL"],
    einstieg: [
      mc("a", "a", "Herr Kaya fragt: „Welche Kunden haben sich im November nie gemeldet?“ Kann ein INNER JOIN von kunde und ticket das zeigen?", ["Nein, INNER JOIN zeigt nur Kunden mit Ticket.", "Ja, ganz normal.", "Ja, mit ORDER BY."], 0),
      opn("b", "b", L("Wie würden Sie von Hand die Kunden ohne Ticket finden?", "Beschreiben Sie, wie Sie von Hand die Kunden ohne Ticket finden würden."))],
    einstiegLsg: [ul(["a) Nein. Ein Kunde ohne Ticket hat keinen Partner in ticket und fällt beim INNER JOIN heraus.", "b) Die Kundenliste durchgehen und bei jedem Kunden in den Tickets nachsehen. Wer nirgends vorkommt, hat kein Ticket. Der LEFT JOIN macht genau das: Er behält jeden Kunden und schreibt NULL, wo kein Ticket ist."])],
    info: [
      sec("INNER JOIN verliert Zeilen", [
        p(L("Optik Brenner hat kein Ticket. Beim INNER JOIN fehlt die Firma deshalb ganz.", "Optik Brenner e.K. (507) hat im November kein Ticket. Ein INNER JOIN von kunde und ticket enthält diese Firma daher gar nicht – für den Bericht ist sie aber gerade interessant."))]),
      sec("Alle Zeilen behalten: LEFT JOIN", [
        code("SELECT k.firma, t.ticketnr\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr;", "Alle Kunden – mit oder ohne Ticket"),
        table(["**firma**", "**ticketnr**"], [["Bäckerei Hoffmann GmbH", "1001"], ["…", "…"], ["Modehaus Krämer KG", "1014"], ["Optik Brenner e.K.", "NULL"]]),
        box("merke", L("LEFT JOIN behält alle Zeilen der linken Tabelle (nach FROM). Fehlt der Partner, steht NULL.", "LEFT JOIN liefert alle Zeilen der linken Tabelle (der Tabelle nach FROM). Gibt es keinen Partner, werden die Spalten der rechten Tabelle mit NULL aufgefüllt.")),
        box("achtung", L("Die Reihenfolge zählt: Die Tabelle, die vollständig bleiben soll, steht nach FROM.", "Die Reihenfolge der Tabellen ist entscheidend: Die Tabelle, deren Zeilen vollständig erhalten bleiben sollen, steht links – also nach FROM."))]),
      sec("Ohne Partner finden: IS NULL", [
        code("SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr IS NULL;", "Kunden ohne Ticket", "Optik Brenner e.K."),
        box("achtung", L("Schreiben Sie IS NULL, nicht = NULL. Mit = NULL findet SQL nie etwas.", "Auf NULL prüft man mit IS NULL. Ein Vergleich mit = NULL ist nie wahr und liefert deshalb kein Ergebnis."))]),
      sec("Zählen mit LEFT JOIN", [
        code("SELECT k.firma, COUNT(t.ticketnr) AS anzahl\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nGROUP BY k.firma;", "Tickets je Firma – auch mit 0"),
        box("tipp", L("Zählen Sie COUNT(t.ticketnr), nicht COUNT(*). Sonst steht bei Optik Brenner 1 statt 0.", "Zählen Sie eine Spalte der rechten Tabelle: COUNT(t.ticketnr) überspringt NULL und liefert 0. COUNT(*) würde die aufgefüllte Zeile mitzählen und 1 ergeben."))]),
      D.datenblatt(sec, p, L)],
    aufgaben: [
      T("A1", 1, "basis", "INNER oder LEFT JOIN?", 4, { vh: [1], x: L("Welcher JOIN passt zur Frage? Sortieren Sie.", "Ordnen Sie jede Frage dem passenden JOIN zu."), items: [
        gruppen("a", "a", "Ziehen Sie jede Karte in die passende Gruppe.", [
          ["INNER JOIN", ["Tickets mit Firmennamen", "die Tickets von Paul Richter", "erledigte Tickets mit Bearbeiter"]],
          ["LEFT JOIN", ["alle Kunden, auch ohne Ticket", "alle Mitarbeiter mit Ticketzahl, auch mit 0", "Kunden, die sich nie gemeldet haben"]]],
          { "Tickets mit Firmennamen": "Jedes Ticket hat einen Kunden – es geht nichts verloren.", "die Tickets von Paul Richter": "Gesucht sind nur Tickets mit Partner.", "erledigte Tickets mit Bearbeiter": "Nur Tickets, die einen Bearbeiter haben.",
            "alle Kunden, auch ohne Ticket": "„auch ohne“ heißt: Zeilen ohne Partner behalten.", "alle Mitarbeiter mit Ticketzahl, auch mit 0": "Ben Krause hat kein Ticket und soll trotzdem erscheinen.", "Kunden, die sich nie gemeldet haben": "Gesucht sind gerade die Zeilen ohne Partner." }, { code: false })],
        tips: ["Sollen Zeilen ohne Partner im Ergebnis bleiben? Dann LEFT JOIN.", "Signalwörter für LEFT JOIN: „auch ohne“, „auch mit 0“, „___“.", "Drei Fragen brauchen nur Zeilen mit Partner, drei auch die ohne."],
        solution: [ul(["INNER JOIN: Tickets mit Firmennamen; Tickets von Paul Richter; erledigte Tickets mit Bearbeiter", "LEFT JOIN: alle Kunden auch ohne Ticket; alle Mitarbeiter auch mit 0; Kunden, die sich nie gemeldet haben"])] }),
      T("A2", 2, "basis", "Kunden ohne Ticket", 5, { vh: [3], x: L("Setzen Sie die Abfrage zusammen: Firmen ohne Ticket.", "Setzen Sie die Abfrage für alle Firmen ohne Ticket zusammen. Ein Baustein ist falsch."), items: [
        puzzle("a", "a", "Ziehen Sie die Bausteine in die Abfrage.", ["SELECT k.firma", "FROM kunde k", "LEFT JOIN ticket t ON k.kundennr = t.kundennr", "WHERE t.ticketnr IS NULL;"],
          [{ x: "WHERE t.ticketnr = NULL;", why: "Mit = NULL findet SQL nie etwas. Richtig ist IS NULL." }], { label: "Ihre Abfrage", extra: { sql: true } })],
        tips: ["kunde soll vollständig bleiben – also steht kunde nach FROM.", "Kein Ticket heißt: t.ticketnr ist leer. Das prüft man mit ___.", "Der falsche Baustein vergleicht mit = NULL."],
        solution: [code("SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr IS NULL;"), p("Ergebnis: Optik Brenner e.K.")] }),
      T("A3", 3, "standard", "Alle Mitarbeiter mit ihren Tickets", 6, { vh: [3], x: L("Zeigen Sie jeden Nachnamen mit seinen Ticketnummern – auch wer noch kein Ticket hat.", "Erstellen Sie eine Liste aller Mitarbeiter (Nachname) mit ihren Ticketnummern. Auch Mitarbeiter ohne Ticket sollen erscheinen."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT m.nachname, t.ticketnr\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr;", { fb: [["INNER\\s+JOIN", "INNER JOIN lässt Ben Krause weg. Für „auch ohne Ticket“ braucht es LEFT JOIN."], ["FROM\\s+ticket", "Die Tabelle, die vollständig bleiben soll (mitarbeiter), gehört nach FROM."]] })],
        tips: ["Welche Tabelle soll vollständig bleiben? Die steht nach FROM.", [p("Das Gerüst:"), code("SELECT m.nachname, t.ticketnr\nFROM ___ m\nLEFT JOIN ___ t ON m.mitarbeiternr = t.___;")], "FROM mitarbeiter m LEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr"],
        solution: [code("SELECT m.nachname, t.ticketnr\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr;"), p("Ergebnis: 15 Zeilen – 14 Tickets mit Bearbeiter und Krause mit NULL.")] }),
      T("A4", 4, "standard", "Wer hat noch nichts zu tun?", 5, { vh: [3], x: L("Zeigen Sie Vor- und Nachname aller Mitarbeiter ohne Ticket.", "Ermitteln Sie Vor- und Nachnamen der Mitarbeiter, denen noch kein Ticket zugeordnet ist."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT m.vorname, m.nachname\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr\nWHERE t.ticketnr IS NULL;", { fb: [["=\\s*NULL", "Auf NULL prüft man mit IS NULL, nicht mit = NULL."], ["INNER\\s+JOIN", "Mit INNER JOIN fällt der Mitarbeiter ohne Ticket weg – nehmen Sie LEFT JOIN."]] })],
        tips: ["Wie Aufgabe 3 – dann nur die Zeilen ohne Ticket behalten.", "… LEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr WHERE t.ticketnr ___;", "WHERE t.ticketnr IS NULL"],
        solution: [code("SELECT m.vorname, m.nachname\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr\nWHERE t.ticketnr IS NULL;"), p("Ergebnis: Ben Krause.")] }),
      T("A5", 5, "standard", "Tickets ohne Bearbeiter", 6, { vh: [3, 4], x: L("Herr Kaya will die Tickets ohne Bearbeiter verteilen. Zeigen Sie Ticketnummer und Firma.", "Herr Kaya möchte die noch nicht zugeordneten Tickets verteilen. Zeigen Sie Ticketnummer und Firmennamen aller Tickets ohne Bearbeiter."), items: [
        sql("a", "a", "Ihre Abfrage:", "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.mitarbeiternr IS NULL;"),
        why(mc("b", "b", "Warum reicht hier ein INNER JOIN mit kunde?", ["Jedes Ticket hat einen Kunden. Fehlen darf nur der Bearbeiter – und der steht schon in ticket.", "INNER JOIN und LEFT JOIN sind gleich.", "Weil IS NULL nur mit INNER JOIN geht."], 0),
          { 1: "Sie sind nicht gleich: LEFT JOIN behält Zeilen ohne Partner.", 2: "IS NULL funktioniert mit jedem JOIN und auch ganz ohne." })],
        tips: ["Ob ein Bearbeiter fehlt, sieht man schon in ticket.mitarbeiternr.", "… INNER JOIN kunde k ON t.kundennr = k.kundennr WHERE t.mitarbeiternr ___;", "WHERE t.mitarbeiternr IS NULL"],
        solution: [code("SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.mitarbeiternr IS NULL;"), p("Ergebnis: 1014 Modehaus Krämer KG, 1015 Bäckerei Hoffmann GmbH. b) Der Kunde ist bei jedem Ticket vorhanden. Der LEFT JOIN wird nur gebraucht, wenn Zeilen ohne Partner erhalten bleiben sollen.")] }),
      T("A6", 6, "standard", "Tickets je Firma – auch mit 0", 7, { vh: [3], x: L("Zählen Sie die Tickets jeder Firma, auch wenn es 0 sind. Die meisten zuerst, bei Gleichstand alphabetisch.", "Ermitteln Sie die Anzahl der Tickets aller Firmen – auch derer ohne Ticket. Sortieren Sie absteigend nach Anzahl, bei Gleichstand alphabetisch nach Firma. Nennen Sie die Spalte anzahl."), items: [
        sql("a", "a", "Ihre Abfrage:", "SELECT k.firma, COUNT(t.ticketnr) AS anzahl\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nGROUP BY k.firma\nORDER BY anzahl DESC, k.firma;", { fb: [["COUNT\\s*\\(\\s*\\*\\s*\\)", "COUNT(*) zählt die aufgefüllte Zeile mit – bei Optik Brenner stünde 1. Zählen Sie COUNT(t.ticketnr)."], ["INNER\\s+JOIN", "Mit INNER JOIN fehlt Optik Brenner. Nehmen Sie LEFT JOIN von kunde auf ticket."]] }),
        fld("b", "b", "Welche Zahl stünde bei Optik Brenner, wenn Sie COUNT(*) statt COUNT(t.ticketnr) schreiben?", { num: 1, ph: "Zahl", fb: [["^0$", "COUNT(*) zählt die Zeile mit – auch wenn ticketnr NULL ist."]] })],
        tips: ["LEFT JOIN, GROUP BY k.firma, dann sortieren.", "COUNT(t.___) zählt nur echte Tickets. ORDER BY anzahl DESC, ___;", "b) Optik Brenner hat eine Zeile – nur mit NULL bei ticketnr."],
        solution: [code("SELECT k.firma, COUNT(t.ticketnr) AS anzahl\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nGROUP BY k.firma\nORDER BY anzahl DESC, k.firma;"), p("Ergebnis: 7 Firmen, von Bäckerei Hoffmann (4) bis Optik Brenner (0). b) 1 – COUNT(*) zählt die aufgefüllte Zeile mit.")] }),
      T("A7", 7, "experte", "Die Auslastung des Teams", 7, { vh: [3, 4], afb: "III", x: L("Zeigen Sie für jeden Mitarbeiter: Nachname, Zahl der Tickets und Summe der Minuten. Auch Ben Krause soll erscheinen.", "Erstellen Sie die Auslastungsübersicht: Nachname, Anzahl der Tickets und Summe der Bearbeitungszeit je Mitarbeiter – einschließlich der Mitarbeiter ohne Ticket."), items: [
        sql("a", "a", "Ihre Abfrage:", "SELECT m.nachname, COUNT(t.ticketnr) AS tickets, SUM(t.dauer_min) AS minuten\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr\nGROUP BY m.nachname;", { fb: [["COUNT\\s*\\(\\s*\\*\\s*\\)", "COUNT(*) liefert bei Ben Krause 1 statt 0. Zählen Sie COUNT(t.ticketnr)."], ["INNER\\s+JOIN", "Mit INNER JOIN fehlt Ben Krause. Nehmen Sie LEFT JOIN."]] }),
        opn("b", "b", "Bei Ben Krause steht bei tickets 0, bei minuten aber NULL. Erklären Sie den Unterschied.")],
        tips: ["LEFT JOIN von mitarbeiter auf ticket, dann gruppieren.", "SELECT m.nachname, COUNT(t.___) AS tickets, SUM(t.___) AS minuten … GROUP BY m.nachname;", "b) Was zählt COUNT, wenn nichts da ist – und was addiert SUM?"],
        solution: [code("SELECT m.nachname, COUNT(t.ticketnr) AS tickets, SUM(t.dauer_min) AS minuten\nFROM mitarbeiter m\nLEFT JOIN ticket t ON m.mitarbeiternr = t.mitarbeiternr\nGROUP BY m.nachname;"), p("Ergebnis: Arslan 5/210, Richter 5/165, Wolf 4/240, Krause 0/NULL. b) COUNT zählt, wie viele Werte da sind – keiner, also 0. SUM addiert vorhandene Werte – gibt es keinen, ist das Ergebnis „kein Wert“, also NULL.")] })],
    quiz: [
      mq("Welche Zeilen behält LEFT JOIN auf jeden Fall?", ["alle Zeilen der Tabelle nach FROM", "alle Zeilen der Tabelle nach JOIN", "nur Zeilen mit Partner", "nur Zeilen ohne Partner"], 0, "Die linke Tabelle."),
      mq("Was steht, wenn kein Partner gefunden wird?", ["NULL", "0", "ein Leerzeichen", "die Zeile fehlt"], 0, "NULL."),
      mq("Wie findet man Zeilen ohne Partner?", ["WHERE t.ticketnr IS NULL", "WHERE t.ticketnr = NULL", "WHERE t.ticketnr = 0", "HAVING NULL"], 0, "IS NULL."),
      mq("Was liefert COUNT(t.ticketnr) für einen Kunden ohne Ticket?", ["0", "1", "NULL", "einen Fehler"], 0, "NULL wird nicht gezählt."),
      mq("Wann reicht INNER JOIN?", ["wenn nur Zeilen mit Partner gebraucht werden", "nie", "immer", "nur mit GROUP BY"], 0, "Sonst LEFT JOIN.")],
    reflexion: { q: "Erklären Sie den Unterschied zwischen INNER JOIN und LEFT JOIN an einem Beispiel aus dem Monatsbericht.", a: "INNER JOIN zeigt nur Zeilen mit Partner, z. B. Tickets mit Firma. LEFT JOIN behält alle Zeilen der linken Tabelle, z. B. alle Kunden – auch Optik Brenner ohne Ticket, dort steht NULL." }
  };
  const lk = LK("Die Lernenden ergänzen den Service-Monatsbericht um Datensätze ohne Partner: Sie verwenden LEFT JOIN, finden fehlende Partner mit IS NULL und zählen mit COUNT(spalte) auch Gruppen mit 0.",
    ablaufK(false, "Problem-Werkstatt: „Welche Kunden haben sich nie gemeldet?“ – der INNER JOIN zeigt sie nicht.", "INNER JOIN verliert Zeilen, LEFT JOIN, NULL bei fehlendem Partner, Reihenfolge der Tabellen, IS NULL statt = NULL, COUNT(spalte) vs. COUNT(*), SUM ohne Werte.", "Basis: Aufgaben 1 und 2. Standard: 3 bis 6. Experte: 7.", "Präsentation (Aufgabe 6 am Beamer), Fehler der Stunde (= NULL statt IS NULL), Kernsatz, Blitzcheck."),
    "= NULL statt IS NULL. Tabellen im LEFT JOIN vertauscht. COUNT(*) statt COUNT(t.ticketnr) beim Zählen mit 0. LEFT JOIN, wo INNER JOIN reicht.",
    { vorbereitung: "Beamer, Rechner mit Browser (SQL-Labor mit der Servicedatenbank). Keine Installation nötig." });
  return { id: "12.2-E14", sheet: sheet, lk: lk };
};
