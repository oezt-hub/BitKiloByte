/* Reihe 7, Lerneinheit E13: Namen statt Nummern – Tabellen verbinden mit INNER JOIN */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, box, table, code, sec, mq, LK, ablaufK, puzzle } = H;
  const why = (m, o) => Object.assign(m, { why: o });
  const sql = (id, lbl, q, solution, o) => Object.assign({ id: id, type: "sql", lbl: lbl, q: q, solution: solution }, o || {});
  /* Schritt-Animation (Pilot 21.12.): INNER JOIN Zeile für Zeile */
  const ANIM13 = { t: "anim", kind: "sql", title: "Was macht INNER JOIN … ON?",
    sql: "SELECT ticket.ticketnr, kunde.firma\nFROM ticket\nINNER JOIN kunde ON ticket.kundennr = kunde.kundennr;",
    tables: [{ name: "ticket", cols: ["ticketnr", "kategorie", "kundennr"], rows: [[1001, "Kasse", 501], [1002, "Software", 502], [1003, "Drucker", 501], [1004, "Software", 503]] },
      { name: "kunde", cols: ["kundennr", "firma"], rows: [[501, "Bäckerei Hoffmann GmbH"], [502, "Autohaus Berger KG"], [503, "Elektro Schmitz e.K."], [504, "Getränkehandel Brück OHG"]] }],
    result: { cols: ["ticketnr", "firma"], rows: [[1001, "Bäckerei Hoffmann GmbH"], [1002, "Autohaus Berger KG"], [1003, "Bäckerei Hoffmann GmbH"], [1004, "Elektro Schmitz e.K."]] },
    steps: [
      { k: { ticket: "kundennr", kunde: "kundennr" }, x: L("Links die Tickets, rechts die Kunden. Im Ticket steht nur die Kundennummer.", "Die Tabelle ticket kennt nur die Kundennummer. Den Firmennamen hat die Tabelle kunde. Beide haben die Spalte kundennr.") },
      { k: { ticket: "kundennr", kunde: "kundennr" }, hl: { ticket: [0], kunde: [0] }, on: true, res: 1, x: L("Ticket 1001 hat Kunde 501. In kunde steht 501: Bäckerei Hoffmann. Das passt. Daraus wird eine Zeile im Ergebnis.", "ON vergleicht `ticket.kundennr = kunde.kundennr`. Für Ticket 1001 passt Kunde 501 – beide Zeilen werden zu einer Ergebniszeile.") },
      { k: { ticket: "kundennr", kunde: "kundennr" }, hl: { ticket: [1], kunde: [1] }, on: true, res: 2, x: L("Ticket 1002 hat Kunde 502: Autohaus Berger.", "Ticket 1002 findet seinen Partner: Kunde 502.") },
      { k: { ticket: "kundennr", kunde: "kundennr" }, hl: { ticket: [2], kunde: [0] }, on: true, res: 3, x: L("Ticket 1003 hat wieder Kunde 501. Ein Kunde kann viele Tickets haben.", "Ticket 1003 gehört wieder zu Kunde 501 – ein Kunde kann in mehreren Ergebniszeilen stehen.") },
      { k: { ticket: "kundennr", kunde: "kundennr" }, hl: { ticket: [3], kunde: [2] }, on: true, res: 4, x: L("Ticket 1004 hat Kunde 503: Elektro Schmitz.", "Ticket 1004 findet Kunde 503.") },
      { k: { ticket: "kundennr", kunde: "kundennr" }, dim: { kunde: [3] }, res: 4, x: L("Kunde 504 hat hier kein Ticket. Er kommt im Ergebnis nicht vor.", "Kunde 504 hat in diesem Auszug kein Ticket. INNER JOIN zeigt nur Zeilen mit Partner – 504 fehlt im Ergebnis.") }] };
  const sheet = {
    situation: "Im Bericht sollen Firmennamen statt Nummern stehen.",
    ziel: L("Am Ende der Lerneinheit können Sie zwei Tabellen verbinden. So stehen im Bericht Namen statt Nummern.",
      "Am Ende der Lerneinheit können Sie Tabellen mit INNER JOIN über Fremd- und Primärschlüssel verbinden, Tabellen-Kurznamen verwenden und verbundene Daten filtern und gruppieren."),
    ichkann: ["Ich kann zwei Tabellen mit [[INNER JOIN]] … ON verbinden.", "Ich kann in der ON-Bedingung Fremdschlüssel und Primärschlüssel gleichsetzen.", "Ich kann verbundene Daten mit WHERE filtern und mit GROUP BY auswerten."],
    begriffe: ["INNER JOIN", "Fremdschlüssel", "Primärschlüssel"],
    einstieg: [
      mc("a", "a", "In der Tabelle ticket steht bei Ticket 1011 die Kundennummer 503. Wo steht, welche Firma das ist?", ["in der Tabelle kunde", "in der Tabelle mitarbeiter", "nirgends"], 0),
      opn("b", "b", L("Wie finden Sie von Hand zu jedem offenen Ticket den Firmennamen?", "Beschreiben Sie, wie Sie von Hand zu jedem offenen Ticket den Firmennamen ermitteln würden."))],
    einstiegLsg: [ul(["a) In der Tabelle kunde – kundennr ist dort der Primärschlüssel.", "b) Bei jedem Ticket die Kundennummer ablesen und in der Kundentabelle die Zeile mit derselben Nummer suchen. Genau das macht der JOIN: Er sucht zu jeder Zeile den Partner mit derselben Nummer."])],
    info: [
      sec("Das Problem: Nummern statt Namen", [
        p(L("In ticket steht nur die Kundennummer. Der Name steht in kunde.", "Die Tabelle ticket enthält nur den Fremdschlüssel kundennr, der Firmenname steht in kunde.")),
        D.rel(["kunde", "ticket"], "ticket verweist mit kundennr auf kunde")]),
      sec("Tabellen verbinden: INNER JOIN … ON", [
        ANIM13,
        code("SELECT ticket.ticketnr, kunde.firma\nFROM ticket\nINNER JOIN kunde ON ticket.kundennr = kunde.kundennr;", "Jedes Ticket mit Firmennamen"),
        p(L("Nach INNER JOIN steht die zweite Tabelle. Nach ON steht, welche Spalten zusammenpassen.", "INNER JOIN nennt die zweite Tabelle, ON die Verbindung: Fremdschlüssel = Primärschlüssel.")),
        box("merke", L("INNER JOIN zeigt nur Zeilen, die einen Partner haben.", "INNER JOIN liefert nur Zeilen, zu denen es in beiden Tabellen einen passenden Datensatz gibt."))]),
      sec("Kurznamen für Tabellen", [
        code("SELECT t.ticketnr, k.firma, t.status\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr;", "t steht für ticket, k für kunde"),
        box("achtung", L("kundennr gibt es in beiden Tabellen. Schreiben Sie t.kundennr oder k.kundennr.", "Spalten, die es in beiden Tabellen gibt (hier kundennr), müssen mit Tabellen- oder Kurznamen angegeben werden – sonst meldet SQL „ambiguous column name“."))]),
      sec("Verbinden, filtern, gruppieren", [
        code("SELECT k.firma, COUNT(*) AS anzahl\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.status = 'offen'\nGROUP BY k.firma;", "Offene Tickets je Firma"),
        p(L("Danach geht alles wie gewohnt: WHERE, GROUP BY, ORDER BY.", "Danach geht alles wie gewohnt: WHERE, GROUP BY, HAVING, ORDER BY.")),
        box("tipp", L("Drei Tabellen? Einfach noch ein INNER JOIN … ON dahinter.", "Für drei Tabellen hängt man einen zweiten INNER JOIN … ON an, z. B. INNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr."))]),
      D.datenblatt(sec, p, L)],
    aufgaben: [
      T("A1", 1, "basis", "Welche ON-Bedingung stimmt?", 4, { vh: [1], x: L("Wählen Sie die richtige Verbindung.", "Wählen Sie jeweils die ON-Bedingung, die die Tabellen richtig verbindet."), items: [
        why(mc("a", "a", "ticket und kunde:", ["ticket.kundennr = kunde.kundennr", "ticket.ticketnr = kunde.kundennr", "ticket.kundennr = kunde.firma"], 0),
          { 1: "Die Ticketnummer verweist nicht auf einen Kunden.", 2: "Eine Nummer kann nicht gleich einem Firmennamen sein." }),
        why(mc("b", "b", "ticket und mitarbeiter:", ["ticket.mitarbeiternr = mitarbeiter.mitarbeiternr", "ticket.kundennr = mitarbeiter.mitarbeiternr", "ticket.ticketnr = mitarbeiter.mitarbeiternr"], 0),
          { 1: "Kundennummer und Mitarbeiternummer haben nichts miteinander zu tun.", 2: "Die Ticketnummer ist der Primärschlüssel von ticket, kein Verweis." })],
        tips: ["Verbunden wird immer über den Fremdschlüssel (↑ im Relationenmodell).", "Fremdschlüssel in ticket = ___schlüssel in der anderen Tabelle.", "a) über kundennr, b) über mitarbeiternr."],
        solution: [ul(["a) ticket.kundennr = kunde.kundennr", "b) ticket.mitarbeiternr = mitarbeiter.mitarbeiternr"])] }),
      T("A2", 2, "basis", "Tickets mit Firmennamen", 5, { vh: [3], x: L("Setzen Sie die Abfrage zusammen: jedes Ticket mit dem Namen der Firma.", "Setzen Sie die Abfrage zusammen, die zu jedem Ticket die Firma anzeigt. Ein Baustein ist falsch."), items: [
        puzzle("a", "a", "Ziehen Sie die Bausteine in die Abfrage.", ["SELECT ticket.ticketnr, kunde.firma", "FROM ticket", "INNER JOIN kunde", "ON ticket.kundennr = kunde.kundennr;"],
          [{ x: "ON ticket.ticketnr = kunde.kundennr;", why: "Die Ticketnummer verweist nicht auf den Kunden. Verbunden wird über kundennr." }], { label: "Ihre Abfrage", extra: { sql: true } })],
        tips: ["Reihenfolge: SELECT – FROM – INNER JOIN – ON.", "Nach ON: Fremdschlüssel ticket.___ = Primärschlüssel kunde.___.", "Der falsche Baustein verbindet über ticketnr."],
        solution: [code("SELECT ticket.ticketnr, kunde.firma\nFROM ticket\nINNER JOIN kunde\nON ticket.kundennr = kunde.kundennr;"), p("Ergebnis: 16 Zeilen – jedes Ticket mit seiner Firma.")] }),
      T("A3", 3, "standard", "Offene Tickets mit Firma", 6, { vh: [3], x: L("Zeigen Sie Ticketnummer und Firma aller offenen Tickets.", "Herr Kaya braucht für den Bericht die offenen Tickets mit Ticketnummer und Firmennamen."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.status = 'offen';", { fb: [["ticketnr\\s*=\\s*\\w+\\.kundennr|kundennr\\s*=\\s*\\w+\\.ticketnr", "Verbunden wird über den Fremdschlüssel kundennr, nicht über die Ticketnummer."]] })],
        tips: ["Erst verbinden (INNER JOIN … ON), dann filtern (WHERE).", [p("Das Gerüst:"), code("SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.___ = k.___\nWHERE t.status = '___';")], "… ON t.kundennr = k.kundennr WHERE t.status = 'offen';"],
        solution: [code("SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nWHERE t.status = 'offen';"), p("Ergebnis: 1011 Elektro Schmitz, 1012 Buchhandlung Weber, 1014 Modehaus Krämer, 1015 Bäckerei Hoffmann.")] }),
      T("A4", 4, "standard", "Die Tickets von Nora Wolf", 6, { vh: [3], x: L("Zeigen Sie Nummer, Eingang und Kategorie aller Tickets von Nora Wolf.", "Ermitteln Sie Ticketnummer, Eingangsdatum und Kategorie aller Tickets, die Nora Wolf bearbeitet. Filtern Sie über den Nachnamen."), items: [
        sql("a", null, "Ihre Abfrage:", "SELECT t.ticketnr, t.eingang, t.kategorie\nFROM ticket t\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nWHERE m.nachname = 'Wolf';", { fb: [["kundennr", "Nora Wolf ist Mitarbeiterin – verbunden wird über mitarbeiternr mit der Tabelle mitarbeiter."]] })],
        tips: ["Der Name steht in mitarbeiter, die Tickets in ticket. Verbinden Sie beide.", "INNER JOIN mitarbeiter m ON t.___ = m.___ WHERE m.nachname = 'Wolf';", "SELECT t.ticketnr, t.eingang, t.kategorie FROM ticket t INNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr WHERE …"],
        solution: [code("SELECT t.ticketnr, t.eingang, t.kategorie\nFROM ticket t\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nWHERE m.nachname = 'Wolf';"), p("Ergebnis: 4 Tickets (1004, 1007, 1010, 1013).")] }),
      T("A5", 5, "standard", "Tickets je Firma", 7, { vh: [3, 4], x: L("Zählen Sie die Tickets je Firma. Zeigen Sie Firma und Anzahl.", "Ermitteln Sie für den Bericht die Anzahl der Tickets je Firma (Firmenname und Anzahl)."), items: [
        sql("a", "a", "Ihre Abfrage:", "SELECT k.firma, COUNT(*) AS anzahl\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nGROUP BY k.firma;"),
        why(mc("b", "b", "Es gibt 7 Kunden, aber Ihr Ergebnis hat nur 6 Zeilen. Woran liegt das?", ["Optik Brenner e.K. hat kein Ticket – INNER JOIN zeigt nur Zeilen mit Partner.", "Die Abfrage ist falsch.", "Zwei Firmen haben denselben Namen."], 0),
          { 1: "Die Abfrage ist richtig. Es liegt an INNER JOIN.", 2: "Alle sieben Firmennamen sind verschieden." })],
        tips: ["Erst verbinden, dann nach Firma gruppieren und zählen.", "… INNER JOIN kunde k ON t.kundennr = k.kundennr GROUP BY ___;", "b) Suchen Sie im Datenblatt die Kundennummer, die in ticket nie vorkommt."],
        solution: [code("SELECT k.firma, COUNT(*) AS anzahl\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nGROUP BY k.firma;"), p("Ergebnis: 6 Firmen, Bäckerei Hoffmann hat mit 4 die meisten. b) Optik Brenner (507) hat kein Ticket und fällt beim INNER JOIN heraus. Wie man sie trotzdem zeigt, lernen Sie in der nächsten Lerneinheit.")] }),
      T("A6", 6, "standard", "Ergebnis vorhersagen", 5, { vh: [4], x: L("Was liefert jede Abfrage? Schauen Sie ins Datenblatt.", "Sagen Sie mithilfe des Datenblatts voraus, was jede Abfrage liefert."), items: [
        fld("a", "a", "Wie viele Zeilen? SELECT * FROM ticket t INNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr;", { num: 14, ph: "Anzahl", fb: [["^16$", "Zwei Tickets haben keinen Bearbeiter (NULL). Sie finden keinen Partner und fallen heraus."]] }),
        fld("b", "b", "Wie viele Zeilen? SELECT t.ticketnr FROM ticket t INNER JOIN kunde k ON t.kundennr = k.kundennr WHERE k.ort = 'Köln';", { num: 8, ph: "Anzahl" }),
        why(mc("c", "c", "SELECT kundennr FROM ticket t INNER JOIN kunde k ON t.kundennr = k.kundennr; meldet „ambiguous column name: kundennr“. Warum?", ["kundennr gibt es in beiden Tabellen – man muss t.kundennr oder k.kundennr schreiben.", "Die Spalte kundennr gibt es nicht.", "INNER JOIN braucht ein WHERE."], 0),
          { 1: "kundennr gibt es sogar zweimal – das ist das Problem.", 2: "WHERE ist beim JOIN freiwillig." })],
        tips: ["a) Welche Tickets haben bei mitarbeiternr NULL? b) Welche Kunden sitzen in Köln?", "b) Köln: 501, 503, 506. Zählen Sie deren Tickets: 4 + 2 + ___.", "c) „ambiguous“ heißt mehrdeutig."],
        solution: [ul(["a) 14 – die Tickets 1014 und 1015 haben keinen Bearbeiter.", "b) 8 (501: 4, 503: 2, 506: 2)", "c) kundennr steht in beiden Tabellen. Mit t.kundennr ist klar, welche gemeint ist."])] }),
      T("A7", 7, "experte", "Drei Tabellen für den Bericht", 7, { vh: [3, 4], afb: "III", x: L("Zeigen Sie für die offenen Tickets: Ticketnummer, Firma und Nachname des Bearbeiters.", "Erstellen Sie für die offenen Tickets eine Liste mit Ticketnummer, Firmenname und Nachname der Bearbeiterin bzw. des Bearbeiters."), items: [
        sql("a", "a", "Ihre Abfrage:", "SELECT t.ticketnr, k.firma, m.nachname\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nWHERE t.status = 'offen';"),
        opn("b", "b", "Es gibt vier offene Tickets, Ihre Liste zeigt aber nur zwei. Erklären Sie, warum.")],
        tips: ["Zwei JOINs hintereinander: erst kunde, dann mitarbeiter.", "… INNER JOIN kunde k ON t.kundennr = k.kundennr INNER JOIN mitarbeiter m ON t.___ = m.___ WHERE …", "b) Schauen Sie bei den offenen Tickets in die Spalte mitarbeiternr."],
        solution: [code("SELECT t.ticketnr, k.firma, m.nachname\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nINNER JOIN mitarbeiter m ON t.mitarbeiternr = m.mitarbeiternr\nWHERE t.status = 'offen';"), p("Ergebnis: 1011 Elektro Schmitz – Arslan, 1012 Buchhandlung Weber – Richter. b) Die Tickets 1014 und 1015 haben noch keinen Bearbeiter (NULL). INNER JOIN findet keinen Partner in mitarbeiter und lässt sie weg.")] })],
    quiz: [
      mq("Wozu dient INNER JOIN?", ["Tabellen über Schlüssel verbinden", "Zeilen löschen", "Gruppen bilden", "sortieren"], 0, "Verbinden."),
      mq("Was steht nach ON?", ["die Verbindung: Fremdschlüssel = Primärschlüssel", "die Spalten für die Ausgabe", "die Sortierung", "der Tabellenname"], 0, "ON t.kundennr = k.kundennr."),
      mq("Was bedeutet FROM ticket t?", ["t ist ein Kurzname für ticket", "t ist eine Spalte", "t ist eine neue Tabelle", "nur Tickets mit t"], 0, "Alias."),
      mq("Welche Zeilen zeigt INNER JOIN?", ["nur Zeilen mit Partner in beiden Tabellen", "alle Zeilen beider Tabellen", "nur Zeilen ohne Partner", "nur die erste Zeile"], 0, "Ohne Partner fällt die Zeile weg."),
      mq("Was hilft bei „ambiguous column name“?", ["Tabellennamen vor die Spalte schreiben", "die Spalte löschen", "ORDER BY ergänzen", "INNER weglassen"], 0, "t.kundennr.")],
    reflexion: { q: "Erklären Sie mit eigenen Worten, wie INNER JOIN zu jedem Ticket die passende Firma findet – und warum dabei Zeilen verloren gehen können.", a: "Der JOIN vergleicht den Fremdschlüssel kundennr in ticket mit dem Primärschlüssel in kunde und setzt passende Zeilen zusammen. Zeilen ohne Partner (z. B. Tickets ohne Bearbeiter) lässt INNER JOIN weg." }
  };
  const lk = LK("Die Lernenden verbinden die Tabellen der Servicedatenbank mit INNER JOIN über Fremd- und Primärschlüssel, verwenden Tabellen-Kurznamen und werten verbundene Daten mit WHERE und GROUP BY aus.",
    ablaufK(false, "Problem-Werkstatt: „Kundennummer 503 – wer ist das?“ – Der Bericht soll Namen statt Nummern zeigen.", "INNER JOIN … ON, Fremdschlüssel = Primärschlüssel, Kurznamen (Alias), mehrdeutige Spalten, JOIN mit WHERE und GROUP BY, drei Tabellen.", "Basis: Aufgaben 1 und 2. Standard: 3 bis 6. Experte: 7.", "Präsentation (Aufgabe 5 am Beamer), Fehler der Stunde (JOIN über die falsche Spalte), Kernsatz, Blitzcheck."),
    "ON über die falsche Spalte (ticketnr = kundennr). Mehrdeutige Spalte ohne Tabellennamen. WHERE vor dem JOIN. Fehlende Zeilen beim INNER JOIN für einen Fehler gehalten.",
    { vorbereitung: "Beamer, Rechner mit Browser (SQL-Labor mit der Servicedatenbank). Keine Installation nötig." });
  return { id: "12.2-E13", sheet: sheet, lk: lk };
};
