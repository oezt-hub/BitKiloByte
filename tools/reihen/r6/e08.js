/* Reihe 6, Lerneinheit E08: Daten pflegen – INSERT, UPDATE, DELETE in der Schulungsdatenbank */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, ol, box, table, code, sec, mq, LK, ablaufK, zuordnen, puzzle } = H;
  const why = (m, o) => Object.assign(m, { why: o });
  const sql = (id, lbl, q, solution, o) => Object.assign({ id: id, type: "sql", lbl: lbl, q: q, solution: solution }, o || {});
  const INS = "INSERT INTO teilnehmer (teilnehmernr, vorname, nachname, abteilung)\nVALUES (211, 'Jana', 'Krause', 'Personal');";
  const sheet = {
    situation: "Neue Anmeldungen, ein Raumwechsel, eine Absage – die Daten ändern sich jeden Tag.",
    ziel: L("Am Ende der Lerneinheit können Sie Daten eintragen, ändern und löschen.",
      "Am Ende der Lerneinheit können Sie Datensätze mit INSERT einfügen, mit UPDATE ändern und mit DELETE löschen – gezielt mit WHERE und unter Beachtung der Fremdschlüssel."),
    ichkann: ["Ich kann einen neuen [[Datensatz]] mit INSERT INTO einfügen.", "Ich kann Werte mit UPDATE … SET … WHERE gezielt ändern.", "Ich kann Datensätze mit DELETE gezielt löschen und erkläre, warum WHERE so wichtig ist."],
    begriffe: ["Datensatz", "Primärschlüssel", "Fremdschlüssel", "SQL"],
    einstieg: [
      mc("a", "a", "Frau Demir möchte eine neue Kollegin eintragen. Welche Tabelle ist betroffen?", ["teilnehmer", "kurs", "raum"], 0),
      opn("b", "b", L("Paul Richter sagt den Kurs 307 ab. Was soll in der Datenbank passieren – und was auf keinen Fall?", "Paul Richter storniert seine Buchung für Kurs 307. Was muss gelöscht werden – und was darf auf keinen Fall verschwinden?"))],
    einstiegLsg: [ul(["a) teilnehmer", "b) Nur seine eine Buchung (Kurs 307, Teilnehmer 204) wird gelöscht. Paul Richter selbst, der Kurs und die anderen Buchungen bleiben."])],
    info: [
      sec("Neue Datensätze: INSERT", [
        code(INS, "Neue Teilnehmerin"),
        ul([L("Nach dem Tabellennamen stehen die Spalten in Klammern.", "In Klammern nach dem Tabellennamen stehen die Spalten, die gefüllt werden."), L("Nach VALUES kommen die Werte in derselben Reihenfolge.", "Nach VALUES folgen die Werte in derselben Reihenfolge."), L("Text und Datum stehen in einfachen Anführungszeichen: 'Jana', '2027-01-12'. Zahlen nicht.", "Texte und Datumswerte stehen in einfachen Anführungszeichen, Zahlen ohne.")])]),
      sec("Werte ändern: UPDATE", [
        code("UPDATE kurs\nSET raumnr = '3.01'\nWHERE kursnr = 303;", "Kurs 303 zieht in den Seminarraum"),
        p(L("SET sagt, was neu ist. WHERE sagt, **welche** Zeilen geändert werden.", "SET legt die neuen Werte fest, WHERE bestimmt, **welche** Zeilen geändert werden.")),
        code("UPDATE kurs\nSET kosten = kosten * 1.1\nWHERE kategorie = 'Software';", "Alle Software-Kurse werden 10 % teurer")]),
      sec("Datensätze löschen: DELETE", [
        code("DELETE FROM buchung\nWHERE kursnr = 307 AND teilnehmernr = 204;", "Paul Richter storniert Kurs 307"),
        p(L("Bei buchung braucht man beide Nummern. Sonst trifft es mehr als eine Buchung.", "Weil der Primärschlüssel von buchung aus zwei Spalten besteht, braucht die Bedingung beide.")),
        box("achtung", L("**Ohne WHERE** ändert UPDATE alle Zeilen und DELETE löscht alle Zeilen. Prüfen Sie WHERE immer zweimal.", "**Ohne WHERE** wirken UPDATE und DELETE auf **alle** Zeilen der Tabelle. Prüfen Sie die Bedingung vor dem Ausführen.")) ]),
      sec("Die Schlüssel schützen die Daten", [
        table(["**Versuch**", "**Was passiert**", "**warum**"], [
          ["INSERT INTO teilnehmer VALUES (201, …)", L("Fehler", "Fehler: UNIQUE constraint failed"), L("201 gibt es schon. Ein Primärschlüssel ist eindeutig.", "Der Primärschlüssel 201 existiert bereits.")],
          ["DELETE FROM kurs WHERE kursnr = 303", L("Fehler, wenn die Prüfung an ist", "Fehler bei eingeschalteter Fremdschlüsselprüfung"), L("Es gibt noch Buchungen für Kurs 303.", "buchung verweist noch auf Kurs 303.")]]),
        box("tipp", L("Im SQL-Labor ist die Fremdschlüssel-Prüfung erst an, wenn Sie PRAGMA foreign_keys = ON; schreiben – wie bei SQLite.", "Wie bei SQLite ist die Fremdschlüsselprüfung im SQL-Labor zunächst aus. Mit `PRAGMA foreign_keys = ON;` schalten Sie sie ein."))]),
      D.datenblatt(sec, p, L)],
    aufgaben: [
      T("A1", 1, "basis", "Welcher Befehl passt?", 4, { vh: [1], x: L("Was muss in der Datenbank passieren? Ziehen Sie den passenden Befehl dazu.", "Ordnen Sie jedem Vorgang den passenden SQL-Befehl zu."), items: [
        zuordnen("a", "a", "Ziehen Sie den Befehl neben den Vorgang.", [
          ["Eine neue Kollegin meldet sich an.", "INSERT", "Neu dazu → INSERT."],
          ["Der Kurs 306 kostet jetzt 160 Euro.", "UPDATE", "Ein Wert ändert sich → UPDATE."],
          ["Kevin Neumann storniert seine Buchung.", "DELETE", "Ein Datensatz verschwindet → DELETE."]],
          [{ x: "SELECT", why: "SELECT fragt Daten nur ab. Es ändert nichts." }])],
        tips: ["Fragen Sie: Kommt etwas dazu, ändert sich etwas oder fällt etwas weg?", "Dazu → INSERT, ändern → ___, weg → DELETE.", "Ein Befehl bleibt übrig – er ändert keine Daten."],
        solution: [ul(["Anmeldung → INSERT", "neuer Preis → UPDATE", "Stornierung → DELETE", "übrig: SELECT (fragt nur ab)"])] }),
      T("A2", 2, "basis", "Eine neue Teilnehmerin eintragen", 5, { vh: [3], x: L("Jana Krause (Personal) bekommt die Nummer 211. Setzen Sie die Anweisung zusammen.", "Setzen Sie die INSERT-Anweisung für Jana Krause (Nummer 211, Abteilung Personal) zusammen. Ein Baustein passt nicht."), items: [
        puzzle("a", "a", "Ziehen Sie die Bausteine in die Anweisung.", ["INSERT INTO teilnehmer", "  (teilnehmernr, vorname, nachname, abteilung)", "VALUES", "  (211, 'Jana', 'Krause', 'Personal');"],
          [{ x: "  (211, Jana, Krause, Personal);", why: "Texte brauchen einfache Anführungszeichen: 'Jana'." }], { label: "Ihre Anweisung", extra: { sql: true } })],
        tips: ["Erst der Befehl mit Tabelle, dann die Spalten, dann VALUES und die Werte.", "Bei den Werten: Texte in einfachen Anführungszeichen, Zahlen ___.", "Der falsche Baustein hat Texte ohne Anführungszeichen."],
        solution: [code(INS)] }),
      T("A3", 3, "standard", "Anmeldungen eintragen", 7, { vh: [3], x: L("Tragen Sie die neue Teilnehmerin und ihre Buchung ein.", "Tragen Sie die neue Teilnehmerin ein und buchen Sie sie für den Kurs „Präsentieren mit Wirkung“ (306) mit dem heutigen Datum 2026-12-17."), items: [
        sql("a", "a", "Jana Krause, Nummer 211, Abteilung Personal:", INS),
        sql("b", "b", "Ihre Buchung für Kurs 306 am 2026-12-17:", "INSERT INTO buchung (kursnr, teilnehmernr, gebucht_am)\nVALUES (306, 211, '2026-12-17');")],
        tips: ["Zwei Anweisungen: zuerst die Person in teilnehmer, dann die Buchung in buchung.", [p("Das Gerüst für b):"), code("INSERT INTO buchung (kursnr, teilnehmernr, gebucht_am)\nVALUES (___, ___, '___');")], "Fast fertig: VALUES (306, 211, '2026-12-17') – das Datum in Anführungszeichen."],
        solution: [code(INS + "\n\nINSERT INTO buchung (kursnr, teilnehmernr, gebucht_am)\nVALUES (306, 211, '2026-12-17');")] }),
      T("A4", 4, "standard", "Kurse ändern", 7, { vh: [3], x: L("Zwei Änderungen von Frau Demir. Schreiben Sie je eine UPDATE-Anweisung.", "Setzen Sie Frau Demirs Änderungen mit UPDATE um. Achten Sie auf eine genaue Bedingung."), items: [
        sql("a", "a", "Der Kurs 306 zieht in den Schulungsraum 2.14 um.", "UPDATE kurs\nSET raumnr = '2.14'\nWHERE kursnr = 306;"),
        sql("b", "b", "Alle Kurse der Kategorie Software werden 10 % teurer.", "UPDATE kurs\nSET kosten = kosten * 1.1\nWHERE kategorie = 'Software';")],
        tips: ["Jede UPDATE-Anweisung hat drei Teile: welche Tabelle, was neu ist (SET), welche Zeilen (WHERE).", [p("Das Gerüst:"), code("UPDATE kurs\nSET raumnr = '___'\nWHERE kursnr = ___;\n\nUPDATE kurs\nSET kosten = ___\nWHERE kategorie = '___';")], "Für b): kosten = kosten * 1.1 rechnet 10 % dazu. Die Bedingung ist kategorie = 'Software'."],
        solution: [code("UPDATE kurs\nSET raumnr = '2.14'\nWHERE kursnr = 306;\n\nUPDATE kurs\nSET kosten = kosten * 1.1\nWHERE kategorie = 'Software';")] }),
      T("A5", 5, "standard", "Eine Buchung stornieren", 5, { vh: [3], x: L("Kevin Neumann (209) storniert seine Buchung für Kurs 305.", "Kevin Neumann (209) storniert seine Buchung für den Kurs 305. Löschen Sie genau diese Buchung."), items: [
        sql("a", "a", "Ihre Anweisung:", "DELETE FROM buchung\nWHERE kursnr = 305 AND teilnehmernr = 209;"),
        why(mc("b", "b", "Was wäre passiert, wenn Sie nur WHERE kursnr = 305 geschrieben hätten?", ["Alle drei Buchungen für Kurs 305 wären gelöscht.", "Nur Kevin Neumanns Buchung wäre gelöscht.", "Der Kurs 305 wäre gelöscht."], 0),
          { 1: "Die Bedingung kursnr = 305 trifft auf jede Buchung dieses Kurses zu.", 2: "DELETE FROM buchung löscht nur in der Tabelle buchung, nicht in kurs." })],
        tips: ["Welche Tabelle? Und welche zwei Angaben machen genau eine Buchung eindeutig?", "DELETE FROM buchung WHERE kursnr = ___ AND teilnehmernr = ___;", "Mit AND müssen beide Bedingungen zutreffen – so trifft es nur eine Zeile."],
        solution: [code("DELETE FROM buchung\nWHERE kursnr = 305 AND teilnehmernr = 209;"), p("b) Alle drei Buchungen für Kurs 305 (Teilnehmer 205, 206, 209) wären gelöscht.")] }),
      T("A6", 6, "standard", "Vorher überlegen: wie viele Zeilen?", 4, { vh: [4], x: L("Wie viele Zeilen ändert jede Anweisung? Schauen Sie ins Datenblatt.", "Bestimmen Sie mithilfe des Datenblatts, wie viele Zeilen jede Anweisung ändert oder löscht."), items: [
        fld("a", "a", "UPDATE kurs SET tage = tage + 1 WHERE kategorie = 'Sicherheit';", { num: 2, ph: "Anzahl", fb: [["^1$", "Zählen Sie alle Kurse mit der Kategorie Sicherheit."]] }),
        fld("b", "b", "DELETE FROM buchung WHERE kursnr = 302;", { num: 4, ph: "Anzahl", fb: [["^1$", "Kurs 302 hat mehrere Buchungen."]] }),
        fld("c", "c", "UPDATE teilnehmer SET abteilung = 'Vertrieb';", { num: 10, ph: "Anzahl", fb: [["^[0-3]$", "Ohne WHERE gilt die Änderung für jede Zeile der Tabelle."]] })],
        tips: ["Zählen Sie im Datenblatt die Zeilen, auf die die Bedingung zutrifft.", "a) Kategorie Sicherheit: Kurs 304 und ___. b) Buchungen mit kursnr 302 zählen.", "c) hat kein WHERE – also sind alle Teilnehmer betroffen."],
        solution: [ul(["a) 2 (Kurse 304 und 308)", "b) 4 (Teilnehmer 202, 204, 201, 208)", "c) 10 – ohne WHERE werden alle Teilnehmer in den Vertrieb versetzt."])] }),
      T("A7", 7, "experte", "Einen Kurs streichen", 8, { vh: [3, 4], afb: "III", x: L("Der Kurs 303 fällt aus. Löschen Sie ihn. Die Fremdschlüssel-Prüfung ist an.", "Der Kurs 303 fällt ersatzlos aus. Löschen Sie ihn so, dass auch bei eingeschalteter Fremdschlüsselprüfung kein Fehler entsteht."), items: [
        sql("a", "a", "Ihre Anweisungen (beginnen Sie mit PRAGMA foreign_keys = ON;):", "PRAGMA foreign_keys = ON;\nDELETE FROM buchung WHERE kursnr = 303;\nDELETE FROM kurs WHERE kursnr = 303;", { starter: "PRAGMA foreign_keys = ON;\n" }),
        opn("b", "b", "Erklären Sie, warum die Reihenfolge der beiden DELETE-Anweisungen wichtig ist.")],
        tips: ["Wer verweist auf den Kurs 303? Diese Datensätze müssen zuerst weg.", "Zuerst DELETE FROM ___ WHERE kursnr = 303; danach DELETE FROM kurs …", "Zwei Buchungen verweisen auf Kurs 303. Löschen Sie zuerst sie, dann den Kurs."],
        solution: [code("PRAGMA foreign_keys = ON;\nDELETE FROM buchung WHERE kursnr = 303;\nDELETE FROM kurs WHERE kursnr = 303;"), p("b) Solange Buchungen auf Kurs 303 verweisen, verhindert der Fremdschlüssel das Löschen des Kurses. Erst die abhängigen Buchungen, dann der Kurs.")] })],
    quiz: [
      mq("Welcher Befehl fügt einen neuen Datensatz ein?", ["INSERT INTO", "UPDATE", "ADD ROW", "SELECT"], 0, "INSERT INTO … VALUES."),
      mq("Was passiert bei UPDATE kurs SET kosten = 0; ohne WHERE?", ["Alle Kurse kosten 0.", "Nichts.", "Nur der erste Kurs.", "Es gibt einen Fehler."], 0, "Ohne WHERE trifft es alle Zeilen."),
      mq("Wie schreibt man Text in SQL?", ["in einfachen Anführungszeichen", "ohne Zeichen", "in eckigen Klammern", "kursiv"], 0, "'Jana'."),
      mq("Warum scheitert INSERT INTO teilnehmer VALUES (201, …)?", ["201 gibt es schon als Primärschlüssel.", "201 ist zu groß.", "Es fehlt WHERE.", "Teilnehmer darf man nicht ändern."], 0, "Primärschlüssel sind eindeutig."),
      mq("Was muss man vor dem Löschen eines Kurses löschen?", ["seine Buchungen", "den Raum", "alle Teilnehmer", "nichts"], 0, "Fremdschlüssel.")],
    reflexion: { q: "Welche Regel nehmen Sie aus heute mit, bevor Sie in einer echten Datenbank UPDATE oder DELETE ausführen?", a: "Erst die Bedingung prüfen – am besten vorher mit SELECT und derselben WHERE-Bedingung schauen, welche Zeilen betroffen sind." }
  };
  const lk = LK("Die Lernenden pflegen die Schulungsdatenbank mit INSERT, UPDATE und DELETE, formulieren gezielte WHERE-Bedingungen und erklären den Schutz durch Primär- und Fremdschlüssel.",
    ablaufK(false, "Problem-Werkstatt: Absage von Paul Richter – was darf gelöscht werden, was nicht?", "INSERT INTO … VALUES, UPDATE … SET … WHERE, DELETE FROM … WHERE, Gefahr ohne WHERE, Schutz durch Schlüssel, PRAGMA foreign_keys.", "Basis: Aufgaben 1 und 2. Standard: 3 bis 6 (einfügen, ändern, stornieren, Zeilen vorhersagen). Experte: 7.", "Präsentation (Aufgabe 5 am Beamer), Fehler der Stunde (DELETE ohne zweite Bedingung), Kernsatz, Blitzcheck."),
    "Texte ohne Anführungszeichen. UPDATE oder DELETE ohne WHERE. Bei buchung nur eine der beiden Schlüsselspalten in der Bedingung. Löschen des Kurses vor den Buchungen.",
    { vorbereitung: "Beamer, Rechner mit Browser (SQL-Labor). Keine Installation nötig." });
  return { id: "12.2-E08", sheet: sheet, lk: lk };
};
