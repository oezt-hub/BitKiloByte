/* Reihe 6, Abnahme A6: Herr Okafor und Frau Demir nehmen die Schulungsdatenbank mit Testfällen ab */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, ol, box, table, code, sec, mq, ABLAUF_A, ablA, lkA, checkTask, REFL_A } = H;
  const sql = (id, lbl, q, solution, o) => Object.assign({ id: id, type: "sql", lbl: lbl, q: q, solution: solution }, o || {});
  const C_TR = "CREATE TABLE trainer (\n  trainernr INTEGER PRIMARY KEY,\n  name VARCHAR(40) NOT NULL,\n  firma VARCHAR(60)\n);";
  const ct = checkTask(["Eine neue Tabelle lässt sich mit Primärschlüssel und Pflichtfeld anlegen.", "Neue Datensätze lassen sich einfügen.", "Datensätze lassen sich gezielt ändern und löschen, ohne andere zu treffen.", "Abfragen zeigen genau die gewünschten Spalten und Zeilen – gefiltert, sortiert und nach Mustern gesucht.", "Rückfragen zu Schlüsseln und WHERE sind beantwortet."], 1);
  ct.x = L("Lesen Sie die Checkliste vorher. Haken Sie am Ende ab, was Ihre Testfälle zeigen.", "Lesen Sie die Checkliste vorher. Haken Sie am Ende nur ab, was durch einen erfolgreichen Testfall belegt ist.");
  delete ct.hints;
  ct.tips = ["Jeder Punkt der Checkliste gehört zu einer Aufgabe dieser Abnahme.", "Ein Testfall ist erfüllt, wenn ▶ Prüfen „Ergebnis stimmt“ oder „Die Datenbank sieht jetzt genau so aus wie erwartet“ meldet.", "Was nicht klappt, kommt in die Mängelliste – mit dem Befehl, der es beheben soll."];
  const sheet = {
    situation: "Abnahme: Herr Okafor will Testfälle sehen.",
    ziel: L("Sie zeigen mit Testfällen, dass die Schulungsdatenbank funktioniert. Sie erklären Ihre Anweisungen.", "Sie weisen mit SQL-Testfällen nach, dass die Schulungsdatenbank alle Anforderungen erfüllt, und erklären Ihre Anweisungen gegenüber Herrn Okafor und Frau Demir."),
    ablauf: ABLAUF_A,
    ichkann: ["Ich kann eine Tabelle mit Primärschlüssel und Pflichtfeld anlegen.", "Ich kann Datensätze einfügen, ändern und löschen.", "Ich kann Abfragen mit WHERE, ORDER BY und LIKE formulieren."],
    begriffe: ["SQL", "Primärschlüssel", "Fremdschlüssel", "Datensatz"],
    info: [ablA(false, "Frau Demir"),
      sec("Testfälle", [
        p(L("Ein **Testfall** ist eine Anforderung und eine SQL-Anweisung, die zeigt, dass die Anforderung erfüllt ist. Jede Aufgabe startet mit dem ursprünglichen Datenbestand.", "Ein **Testfall** verbindet eine Anforderung mit einer SQL-Anweisung und dem erwarteten Ergebnis. Jede Aufgabe startet mit dem ursprünglichen Datenbestand aus dem Datenblatt.")),
        table(["**Anforderung**", "**Testfall (SQL)**", "**erwartet**"], [["Die Kurse lassen sich nach Kosten sortieren.", "SELECT titel, kosten FROM kurs ORDER BY kosten;", "8 Zeilen, günstigster Kurs zuerst"]])]),
      D.datenblatt(sec, p, L)],
    aufgaben: [
      ct,
      T("A2", 2, "basis", "Testfall: Tabelle anlegen", 8, { vh: [3], x: L("Frau Demir will die Trainerinnen und Trainer speichern: Nummer (Primärschlüssel), Name (Pflicht, bis 40 Zeichen), Firma (bis 60 Zeichen).", "Künftig werden die Trainerinnen und Trainer gespeichert: trainernr (ganze Zahl, Primärschlüssel), name (Text bis 40 Zeichen, Pflicht), firma (Text bis 60 Zeichen)."), items: [
        sql("a", null, "Legen Sie die Tabelle trainer an.", C_TR)],
        tips: ["CREATE TABLE name ( spalte DATENTYP …, … );", [p("Das Gerüst:"), code("CREATE TABLE trainer (\n  trainernr INTEGER ___,\n  name VARCHAR(40) ___,\n  firma VARCHAR(60)\n);")], "Fast fertig: PRIMARY KEY bei trainernr, NOT NULL bei name."],
        solution: [code(C_TR)] }),
      T("A3", 3, "basis", "Testfälle: einfügen, ändern, löschen", 12, { vh: [3], x: L("Drei Testfälle für die Datenpflege.", "Weisen Sie mit drei Testfällen nach, dass sich die Daten pflegen lassen."), items: [
        sql("a", "a", "Neuer Teilnehmer: 212, Ali Şahin, Abteilung Personal.", "INSERT INTO teilnehmer (teilnehmernr, vorname, nachname, abteilung)\nVALUES (212, 'Ali', 'Şahin', 'Personal');"),
        sql("b", "b", "Der Kurs 304 zieht in den Besprechungsraum 1.05.", "UPDATE kurs\nSET raumnr = '1.05'\nWHERE kursnr = 304;"),
        sql("c", "c", "Tobias Wagner (207) storniert seine Buchung für Kurs 301.", "DELETE FROM buchung\nWHERE kursnr = 301 AND teilnehmernr = 207;")],
        tips: ["INSERT INTO … VALUES – UPDATE … SET … WHERE – DELETE FROM … WHERE.", "b) braucht WHERE kursnr = 304. c) braucht beide Nummern: kursnr = ___ AND teilnehmernr = ___.", "Texte in einfachen Anführungszeichen, auch die Raumnummer '1.05'."],
        solution: [code("INSERT INTO teilnehmer (teilnehmernr, vorname, nachname, abteilung)\nVALUES (212, 'Ali', 'Şahin', 'Personal');\n\nUPDATE kurs\nSET raumnr = '1.05'\nWHERE kursnr = 304;\n\nDELETE FROM buchung\nWHERE kursnr = 301 AND teilnehmernr = 207;")] }),
      T("A4", 4, "standard", "Testfälle: Abfragen", 12, { vh: [3], x: L("Drei Fragen von Frau Demir als Testfälle.", "Beantworten Sie Frau Demirs Fragen als Testfälle."), items: [
        sql("a", "a", "Titel und Kosten aller Kurse unter 100 Euro, der günstigste zuerst:", "SELECT titel, kosten\nFROM kurs\nWHERE kosten < 100\nORDER BY kosten;"),
        sql("b", "b", "Nachnamen aller Teilnehmer aus Support oder Entwicklung, alphabetisch:", "SELECT nachname\nFROM teilnehmer\nWHERE abteilung = 'Support' OR abteilung = 'Entwicklung'\nORDER BY nachname;"),
        sql("c", "c", "Titel aller Kurse, in deren Titel „Kasse“ vorkommt:", "SELECT titel\nFROM kurs\nWHERE titel LIKE '%Kasse%';")],
        tips: ["Reihenfolge der Teile: SELECT – FROM – WHERE – ORDER BY.", "a) WHERE kosten < 100 ORDER BY kosten. b) zwei Bedingungen mit ___. c) LIKE mit % vorn und hinten.", "b) WHERE abteilung = 'Support' OR abteilung = 'Entwicklung' ORDER BY nachname."],
        solution: [code("SELECT titel, kosten\nFROM kurs\nWHERE kosten < 100\nORDER BY kosten;\n\nSELECT nachname\nFROM teilnehmer\nWHERE abteilung = 'Support' OR abteilung = 'Entwicklung'\nORDER BY nachname;\n\nSELECT titel\nFROM kurs\nWHERE titel LIKE '%Kasse%';"), p("a) 3 Zeilen. b) Aydın, Neumann, Richter, Yıldız. c) Kassensysteme installieren.")] }),
      T("A5", 5, "standard", "Rückfragen von Herrn Okafor", 8, { vh: [5], afb: "III", x: L("Herr Okafor fragt nach. Antworten Sie mit Fachbegriffen.", "Beantworten Sie Herrn Okafors Rückfragen mit Fachbegriffen."), items: [
        opn("a", "a", "„Warum kann dieselbe Person denselben Kurs nicht zweimal buchen?“"),
        opn("b", "b", "„Was passiert, wenn jemand UPDATE kurs SET kosten = 0; ausführt – und wie verhindern Sie das?“"),
        mc("c", "c", "„Darf ich den Raum 2.14 löschen, solange noch Kurse dort stattfinden?“ – bei eingeschalteter Fremdschlüsselprüfung:", ["Nein, die Datenbank meldet einen Fehler.", "Ja, die Kurse bekommen automatisch einen anderen Raum.", "Ja, die Kurse werden mitgelöscht."], 0)],
        tips: ["Fachbegriffe: Primärschlüssel, Fremdschlüssel, WHERE, Bedingung.", "a) Der Primärschlüssel von buchung besteht aus ___ und ___. b) Ohne WHERE trifft es …", "c) kurs verweist mit raumnr auf raum – der Fremdschlüssel schützt."],
        solution: [ul(["a) Der Primärschlüssel von buchung ist (kursnr, teilnehmernr). Eine zweite gleiche Kombination verletzt die Eindeutigkeit – die Datenbank lehnt sie ab.", "b) Ohne WHERE werden alle Kurse auf 0 Euro gesetzt. Vorher mit SELECT und derselben Bedingung prüfen, welche Zeilen betroffen sind, und nie ohne WHERE ändern.", "c) Nein – der Fremdschlüssel raumnr in kurs verhindert das Löschen."])] }),
      T("A6", 6, "experte", "Änderungswunsch: Trainer zuordnen", 10, { vh: [3], afb: "III", x: L("Jeder Kurs soll eine Trainer-Nummer bekommen. Ergänzen Sie die Spalte und tragen Sie einen Trainer ein.", "Jeder Kurs soll künftig auf seine Trainerin oder seinen Trainer verweisen. Ergänzen Sie die Tabelle kurs und ordnen Sie dem Kurs 305 den Trainer 1 zu."), items: [
        sql("a", "a", "Spalte trainernr (ganze Zahl) in kurs ergänzen:", "ALTER TABLE kurs ADD COLUMN trainernr INTEGER;"),
        sql("b", "b", "Kurs 305 bekommt den Trainer 1:", "UPDATE kurs\nSET trainernr = 1\nWHERE kursnr = 305;"),
        opn("c", "c", "Warum ist trainernr in kurs ein Fremdschlüssel – und auf welcher Seite der Beziehung steht er?")],
        tips: ["Eine Spalte nachträglich ergänzen: ALTER TABLE … ADD COLUMN …", "a) ALTER TABLE kurs ADD COLUMN ___ INTEGER; b) UPDATE kurs SET trainernr = ___ WHERE kursnr = ___;", "c) Ein Trainer leitet viele Kurse, ein Kurs hat einen Trainer: 1:n. Der Fremdschlüssel geht zu den Vielen."],
        solution: [code("ALTER TABLE kurs ADD COLUMN trainernr INTEGER;\n\nUPDATE kurs\nSET trainernr = 1\nWHERE kursnr = 305;"), p("c) trainernr verweist auf den Primärschlüssel der Tabelle trainer. Trainer – Kurs ist 1:n; der Fremdschlüssel steht auf der n-Seite, also in kurs.")] })],
    quiz: [
      mq("Was ist ein Testfall?", ["eine Anforderung mit einer Anweisung und dem erwarteten Ergebnis", "ein Fehler in der Datenbank", "eine Tabelle", "ein Primärschlüssel"], 0, "Anforderung – Anweisung – Ergebnis."),
      mq("Welcher Befehl ergänzt eine Spalte?", ["ALTER TABLE … ADD COLUMN", "INSERT COLUMN", "UPDATE TABLE", "CREATE COLUMN"], 0, "ALTER TABLE."),
      mq("Wann ändert UPDATE alle Zeilen?", ["wenn WHERE fehlt", "immer", "nie", "nur bei Zahlen"], 0, "Ohne WHERE.")],
    reflexion: REFL_A
  };
  const lk = lkA("Die Lernenden weisen mit SQL-Testfällen nach, dass die Schulungsdatenbank angelegt, gepflegt und abgefragt werden kann, und erklären Schlüssel und WHERE-Bedingungen im Rahmen der Abnahme.",
    "DELETE bei buchung mit nur einer Schlüsselspalte. ORDER BY vor WHERE. OR-Bedingung verkürzt. Texte ohne Anführungszeichen (Raumnummer '1.05').",
    "Beamer, Rechner mit Browser (SQL-Labor mit der Schulungsdatenbank). Keine Installation nötig.");
  return { id: "12.2-A6", sheet: sheet, lk: lk };
};
