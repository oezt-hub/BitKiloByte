/* Reihe 6, Lerneinheit E07: Die Schulungsdatenbank anlegen – CREATE TABLE mit Primär- und Fremdschlüsseln */
module.exports = function (H, D) {
  const { L, T, mc, fld, opn, p, ul, ol, box, table, code, sec, mq, LK, ablaufK, zuordnen, puzzle } = H;
  const why = (m, o) => Object.assign(m, { why: o });
  const sql = (id, lbl, q, solution, o) => Object.assign({ id: id, type: "sql", lbl: lbl, q: q, solution: solution }, o || {});
  const C_RAUM = "CREATE TABLE raum (\n  raumnr VARCHAR(5) PRIMARY KEY,\n  bezeichnung VARCHAR(40) NOT NULL,\n  plaetze INTEGER\n);";
  const C_TN = "CREATE TABLE teilnehmer (\n  teilnehmernr INTEGER PRIMARY KEY,\n  vorname VARCHAR(30) NOT NULL,\n  nachname VARCHAR(30) NOT NULL,\n  abteilung VARCHAR(30)\n);";
  const C_KURS = "CREATE TABLE kurs (\n  kursnr INTEGER PRIMARY KEY,\n  titel VARCHAR(60) NOT NULL,\n  kategorie VARCHAR(20),\n  beginn DATE,\n  tage INTEGER,\n  kosten DECIMAL(8,2),\n  raumnr VARCHAR(5),\n  FOREIGN KEY (raumnr) REFERENCES raum(raumnr)\n);";
  const C_BUCH = "CREATE TABLE buchung (\n  kursnr INTEGER,\n  teilnehmernr INTEGER,\n  gebucht_am DATE,\n  PRIMARY KEY (kursnr, teilnehmernr),\n  FOREIGN KEY (kursnr) REFERENCES kurs(kursnr),\n  FOREIGN KEY (teilnehmernr) REFERENCES teilnehmer(teilnehmernr)\n);";
  const sheet = {
    situation: "Der Plan steht. Jetzt wird die Schulungsdatenbank gebaut.",
    ziel: L("Am Ende der Lerneinheit können Sie Tabellen mit SQL anlegen. Sie setzen Primär- und Fremdschlüssel.",
      "Am Ende der Lerneinheit können Sie ein Relationenmodell mit CREATE TABLE in SQL umsetzen – mit passenden Datentypen, Primär- und Fremdschlüsseln in der richtigen Reihenfolge."),
    ichkann: ["Ich kann zu jeder Spalte einen passenden [[Datentyp]] wählen.", "Ich kann eine Tabelle mit CREATE TABLE und [[Primärschlüssel]] anlegen.", "Ich kann [[Fremdschlüssel]] mit FOREIGN KEY … REFERENCES festlegen."],
    begriffe: ["SQL", "Datentyp", "Primärschlüssel", "Fremdschlüssel"],
    einstieg: [
      mc("a", "a", "Was ist ein Relationenmodell?", ["ein Plan der Tabellen mit Schlüsseln", "eine fertige Datenbank mit Daten", "ein Java-Programm"], 0),
      opn("b", "b", L("Die Tabelle kurs verweist auf raum. Welche der beiden Tabellen sollte man zuerst anlegen? Warum?", "kurs verweist mit einem Fremdschlüssel auf raum. Welche Tabelle muss zuerst existieren? Begründen Sie."))],
    einstiegLsg: [ul(["a) ein Plan der Tabellen mit ihren Spalten, Primär- und Fremdschlüsseln", "b) raum zuerst – ein Fremdschlüssel kann nur auf eine Tabelle zeigen, die es schon gibt."])],
    info: [
      sec("SQL – die Sprache der Datenbanken", [
        p(L("Mit **SQL** spricht man mit einer Datenbank. Es gibt drei Arten von Befehlen:", "**SQL** (Structured Query Language) ist die Standardsprache relationaler Datenbanken. Ihre Befehle gehören zu drei Gruppen:")),
        table(["**Gruppe**", "**Befehle**", "**wofür**", "**Lerneinheit**"], [
          ["Tabellen anlegen (DDL)", "CREATE", L("Tabellen bauen", "Struktur festlegen"), "heute"],
          ["Daten pflegen (DML)", "INSERT, UPDATE, DELETE", L("Daten eintragen, ändern, löschen", "Datensätze einfügen, ändern, löschen"), "E08"],
          ["Daten abfragen (DQL)", "SELECT", L("Fragen stellen", "Daten auswählen und auswerten"), "E09, E10"]]),
        box("tipp", L("SQL-Befehle enden mit einem Semikolon ;. Groß- oder Kleinschreibung ist bei Befehlen egal. Wir schreiben Befehle groß, damit man sie gut sieht.", "Jede Anweisung endet mit einem Semikolon. Schlüsselwörter sind nicht case-sensitiv; wir schreiben sie zur besseren Lesbarkeit groß."))]),
      sec("Datentypen", [
        table(["**Datentyp**", "**für**", "**Beispiel**"], [
          ["INTEGER", L("ganze Zahlen", "ganze Zahlen"), "kursnr, plaetze, tage"],
          ["VARCHAR(n)", L("Text mit höchstens n Zeichen", "Zeichenkette mit höchstens n Zeichen"), "titel VARCHAR(60)"],
          ["DATE", L("Datum als 'JJJJ-MM-TT'", "Datum im Format 'JJJJ-MM-TT'"), "beginn, gebucht_am"],
          ["DECIMAL(p,s)", L("Kommazahl: p Stellen, davon s nach dem Komma", "Festkommazahl mit p Stellen, davon s Nachkommastellen"), "kosten DECIMAL(8,2)"]]),
        box("achtung", L("raumnr ist '2.14' – das ist Text, keine Zahl. Darum VARCHAR(5).", "Die Raumnummer '2.14' ist eine Bezeichnung, mit der nicht gerechnet wird – daher VARCHAR(5) statt einer Zahl."))]),
      sec("Eine Tabelle anlegen", [
        p(L("So legen Sie die Tabelle raum an:", "Die Tabelle raum wird so angelegt:")), code(C_RAUM, "Tabelle raum"),
        ul([L("Nach dem Namen der Spalte steht der Datentyp.", "Jede Spalte: Name, Datentyp, eventuell Zusätze."), L("**PRIMARY KEY** macht die Spalte zum Primärschlüssel.", "**PRIMARY KEY** legt den Primärschlüssel fest."), L("**NOT NULL** heißt: Das Feld darf nicht leer sein.", "**NOT NULL** verlangt einen Wert – das Feld darf nicht leer bleiben."), L("Zwischen den Spalten steht ein Komma, nach der letzten nicht.", "Spalten werden durch Kommas getrennt, nach der letzten Angabe steht keines.")])]),
      sec("Fremdschlüssel und Reihenfolge", [
        p(L("Ein Kurs findet in einem Raum statt. Das sagt der Fremdschlüssel:", "Der Fremdschlüssel raumnr verbindet kurs mit raum:")), code(C_KURS, "Tabelle kurs"),
        box("merke", L("Zuerst die Tabellen **ohne** Fremdschlüssel anlegen (raum, teilnehmer), dann kurs, zuletzt buchung.", "Tabellen ohne Fremdschlüssel zuerst anlegen (raum, teilnehmer), danach die abhängigen (kurs, dann buchung). Ein Fremdschlüssel kann nur auf eine vorhandene Tabelle verweisen.")),
        p(L("Bei buchung besteht der Primärschlüssel aus zwei Spalten. Dann schreibt man ihn extra:", "Besteht der Primärschlüssel aus mehreren Spalten, steht er als eigene Zeile: `PRIMARY KEY (kursnr, teilnehmernr)`."))]),
      D.datenblatt(sec, p, L)],
    aufgaben: [
      T("A1", 1, "basis", "Welcher Datentyp passt?", 4, { vh: [2], x: L("Ziehen Sie zu jeder Spalte den passenden Datentyp.", "Ordnen Sie jeder Spalte den passenden Datentyp zu."), items: [
        zuordnen("a", "a", "Ziehen Sie den Datentyp neben die Spalte.", [
          ["plaetze (Anzahl Plätze)", "INTEGER", "Plätze sind ganze Zahlen."],
          ["titel (Kurstitel)", "VARCHAR(60)", "Ein Titel ist Text mit begrenzter Länge."],
          ["beginn (erster Kurstag)", "DATE", "Ein Datum speichert man als DATE."],
          ["kosten (Euro je Person)", "DECIMAL(8,2)", "Geldbeträge haben zwei Nachkommastellen."]],
          [{ x: "CHAR(1)", why: "CHAR(1) speichert genau ein Zeichen – das passt zu keiner dieser Spalten." }])],
        tips: ["Fragen Sie: Ist es eine ganze Zahl, ein Text, ein Datum oder ein Geldbetrag?", "Geldbeträge brauchen Nachkommastellen: DECIMAL(___,2).", "plaetze → INTEGER, beginn → DATE. Bleiben titel und kosten."],
        solution: [ul(["plaetze → INTEGER", "titel → VARCHAR(60)", "beginn → DATE", "kosten → DECIMAL(8,2)", "übrig: CHAR(1)"])] }),
      T("A2", 2, "basis", "Die Tabelle raum zusammensetzen", 5, { vh: [3], x: L("Bringen Sie die Zeilen in die richtige Reihenfolge. Eine Zeile passt nicht.", "Setzen Sie die Anweisung für die Tabelle raum zusammen. Ein Baustein ist falsch."), items: [
        puzzle("a", "a", "Ziehen Sie die Bausteine in die Anweisung.", ["CREATE TABLE raum (", "  raumnr VARCHAR(5) PRIMARY KEY,", "  bezeichnung VARCHAR(40) NOT NULL,", "  plaetze INTEGER", ");"],
          [{ x: "  raumnr INTEGER PRIMARY KEY,", why: "Raumnummern wie '2.14' enthalten einen Punkt. Das ist Text, keine ganze Zahl." }], { label: "Ihre Anweisung", extra: { sql: true, base: "" } })],
        tips: ["Zuerst kommt der Befehl mit dem Tabellennamen, zuletzt die schließende Klammer.", "Danach die Spalten: zuerst der Primärschlüssel, dann ___ und plaetze.", "Die Zeile mit INTEGER bei raumnr ist falsch – eine Raumnummer wie '2.14' ist Text."],
        solution: [code(C_RAUM)] }),
      T("A3", 3, "standard", "Die Tabelle teilnehmer anlegen", 7, { vh: [3], x: L("Legen Sie die Tabelle teilnehmer an. Schauen Sie ins Relationenmodell.", "Legen Sie die Tabelle teilnehmer nach dem Relationenmodell an. Vor- und Nachname sind Pflichtfelder."), items: [
        sql("a", null, "Ihre Anweisung:", C_TN, { starter: "CREATE TABLE teilnehmer (\n  \n);" })],
        tips: ["Vier Spalten: teilnehmernr, vorname, nachname, abteilung. Welche ist der Primärschlüssel?", [p("Das Gerüst:"), code("CREATE TABLE teilnehmer (\n  teilnehmernr INTEGER ___,\n  vorname VARCHAR(30) ___,\n  nachname VARCHAR(30) ___,\n  abteilung VARCHAR(30)\n);")], [p("Fast fertig – es fehlt nur noch der Zusatz für die Pflichtfelder:"), code("CREATE TABLE teilnehmer (\n  teilnehmernr INTEGER PRIMARY KEY,\n  vorname VARCHAR(30) ___,\n  nachname VARCHAR(30) ___,\n  abteilung VARCHAR(30)\n);")]],
        solution: [code(C_TN)] }),
      T("A4", 4, "standard", "Die Tabelle kurs mit Fremdschlüssel", 9, { vh: [3], x: L("Legen Sie die Tabelle kurs an. Vergessen Sie den Fremdschlüssel nicht.", "Legen Sie die Tabelle kurs mit allen Spalten aus dem Relationenmodell an. Der Titel ist Pflicht, raumnr verweist auf raum."), items: [
        sql("a", null, "Ihre Anweisung:", C_KURS, { starter: "CREATE TABLE kurs (\n  \n);" })],
        tips: ["Sieben Spalten wie im Relationenmodell. Am Ende kommt eine Zeile für den Fremdschlüssel.", [p("Das Gerüst:"), code("CREATE TABLE kurs (\n  kursnr INTEGER PRIMARY KEY,\n  titel VARCHAR(60) NOT NULL,\n  kategorie VARCHAR(20),\n  beginn ___,\n  tage INTEGER,\n  kosten ___,\n  raumnr VARCHAR(5),\n  FOREIGN KEY (___) REFERENCES ___(___)\n);")], [p("Fast fertig – nur die Fremdschlüsselzeile fehlt:"), code("CREATE TABLE kurs (\n  kursnr INTEGER PRIMARY KEY,\n  titel VARCHAR(60) NOT NULL,\n  kategorie VARCHAR(20),\n  beginn DATE,\n  tage INTEGER,\n  kosten DECIMAL(8,2),\n  raumnr VARCHAR(5),\n  ___\n);")]],
        solution: [code(C_KURS)] }),
      T("A5", 5, "standard", "Fehler in der Tabelle buchung", 6, { vh: [4], x: L("Ein Kollege hat die Tabelle buchung angelegt. Klicken Sie die falschen Zeilen an.", "Prüfen Sie die Anweisung eines Kollegen für die Tabelle buchung. Markieren Sie die fehlerhaften Zeilen."), items: [
        { id: "a", type: "bugs", lines: ["CREATE TABLE buchung (", "  kursnr INTEGER PRIMARY KEY,", "  teilnehmernr INTEGER,", "  gebucht_am DATE", "  FOREIGN KEY (kursnr) REFERENCES kurs(kursnr),", "  FOREIGN KEY (teilnehmernr) REFERENCES raum(raumnr)", ");"],
          errors: { "2": "Nur kursnr als Primärschlüssel heißt: Jeder Kurs dürfte nur einmal gebucht werden. Der Primärschlüssel besteht aus kursnr und teilnehmernr: PRIMARY KEY (kursnr, teilnehmernr).", "4|5": "Nach gebucht_am DATE fehlt ein Komma.", "6": "teilnehmernr verweist auf die Tabelle teilnehmer, nicht auf raum: REFERENCES teilnehmer(teilnehmernr)." } }],
        tips: ["Prüfen Sie Primärschlüssel, Kommas und das Ziel jedes Fremdschlüssels.", "Es sind drei Fehler. Einer betrifft ein fehlendes Satzzeichen, einer den Primärschlüssel, einer ein falsches ___.", "Zeile 2: Kann jeder Kurs nur einmal gebucht werden? Zeile 4: Was fehlt am Ende? Zeile 6: Worauf verweist teilnehmernr?"],
        solution: [ul(["Zeile 2: PRIMARY KEY gehört zu beiden Spalten – eigene Zeile PRIMARY KEY (kursnr, teilnehmernr).", "Zeile 4: Komma fehlt.", "Zeile 6: REFERENCES teilnehmer(teilnehmernr)."])] }),
      T("A6", 6, "standard", "In welcher Reihenfolge anlegen?", 4, { vh: [2, 4], x: L("Die vier Tabellen müssen nacheinander angelegt werden. Welche Reihenfolge klappt?", "Bestimmen Sie eine Reihenfolge, in der die vier Tabellen angelegt werden können, und begründen Sie."), items: [
        why(mc("a", "a", "Welche Reihenfolge funktioniert?", ["raum, teilnehmer, kurs, buchung", "buchung, kurs, teilnehmer, raum", "kurs, raum, buchung, teilnehmer"], 0),
          { 1: "buchung verweist auf kurs und teilnehmer – die gibt es zu Beginn noch nicht.", 2: "kurs verweist auf raum – raum muss vorher da sein." }),
        opn("b", "b", "Warum muss buchung als letzte Tabelle angelegt werden?")],
        tips: ["Welche Tabellen haben keinen Fremdschlüssel? Die können sofort angelegt werden.", "raum und teilnehmer haben keine Fremdschlüssel. kurs braucht ___, buchung braucht kurs und teilnehmer.", "Zuerst raum und teilnehmer, dann kurs, dann …"],
        solution: [ul(["a) raum, teilnehmer, kurs, buchung (teilnehmer und raum dürfen auch getauscht sein)", "b) buchung hat zwei Fremdschlüssel – auf kurs und auf teilnehmer. Beide Tabellen müssen schon existieren."])] }),
      T("A7", 7, "experte", "Die Tabelle buchung richtig anlegen", 8, { vh: [3], afb: "III", x: L("Legen Sie die Tabelle buchung richtig an: zwei Spalten als Primärschlüssel, zwei Fremdschlüssel.", "Legen Sie die Tabelle buchung korrekt an – mit zusammengesetztem Primärschlüssel und zwei Fremdschlüsseln."), items: [
        sql("a", null, "Ihre Anweisung:", C_BUCH, { starter: "CREATE TABLE buchung (\n  \n);" }),
        opn("b", "b", "Warum reicht kursnr allein nicht als Primärschlüssel?")],
        tips: ["Drei Spalten, danach eine Zeile für den Primärschlüssel und zwei Zeilen für die Fremdschlüssel.", [p("Das Gerüst:"), code("CREATE TABLE buchung (\n  kursnr INTEGER,\n  teilnehmernr INTEGER,\n  gebucht_am DATE,\n  PRIMARY KEY (___, ___),\n  FOREIGN KEY (kursnr) REFERENCES ___(___),\n  FOREIGN KEY (teilnehmernr) REFERENCES ___(___)\n);")], "Fast fertig: PRIMARY KEY (kursnr, teilnehmernr) – und die Fremdschlüssel zeigen auf kurs(kursnr) und teilnehmer(teilnehmernr)."],
        solution: [code(C_BUCH), p("b) Ein Kurs hat viele Teilnehmer. Mit kursnr allein könnte jeder Kurs nur eine einzige Buchung haben.")] })],
    quiz: [
      mq("Welcher Datentyp passt zu einem Geldbetrag?", ["DECIMAL(8,2)", "INTEGER", "DATE", "VARCHAR(8)"], 0, "Zwei Nachkommastellen."),
      mq("Was bedeutet NOT NULL?", ["Das Feld darf nicht leer sein.", "Der Wert darf nicht 0 sein.", "Die Spalte ist der Primärschlüssel.", "Die Tabelle ist leer."], 0, "Pflichtfeld."),
      mq("Welche Tabelle legt man zuerst an?", ["eine ohne Fremdschlüssel", "die mit den meisten Spalten", "buchung", "egal"], 0, "Fremdschlüssel brauchen ihr Ziel."),
      mq("Wie schreibt man einen Primärschlüssel aus zwei Spalten?", ["PRIMARY KEY (kursnr, teilnehmernr)", "kursnr PRIMARY KEY, teilnehmernr PRIMARY KEY", "KEY kursnr + teilnehmernr", "DOUBLE KEY"], 0, "Eigene Zeile."),
      mq("Womit endet eine SQL-Anweisung?", ["mit ;", "mit .", "mit }", "mit nichts"], 0, "Semikolon.")],
    reflexion: { q: "Was hat Ihnen das Relationenmodell beim Anlegen der Tabellen geholfen?", a: "Es nennt alle Tabellen, Spalten und Schlüssel. Man muss es nur noch in SQL übersetzen – und an den Fremdschlüsseln sieht man die Reihenfolge." }
  };
  const lk = LK("Die Lernenden setzen das Relationenmodell der Schulungsdatenbank mit CREATE TABLE um, wählen Datentypen, legen Primär- und Fremdschlüssel fest und begründen die Reihenfolge.",
    ablaufK(false, "Problem-Werkstatt: Der Plan steht – aber die Datenbank ist leer. Womit fängt man an?", "SQL-Befehlsgruppen, Datentypen, CREATE TABLE mit PRIMARY KEY und NOT NULL, FOREIGN KEY … REFERENCES, Reihenfolge, zusammengesetzter Schlüssel. Datenblatt der Schulungsdatenbank.", "Basis: Aufgaben 1 und 2. Standard: 3 bis 6 (teilnehmer und kurs anlegen, Fehler finden, Reihenfolge). Experte: 7.", "Präsentation (Aufgabe 4 am Beamer im SQL-Labor), Fehler der Stunde (fehlendes Komma), Kernsatz, Blitzcheck."),
    "Fehlendes Komma vor FOREIGN KEY. raumnr als INTEGER. buchung mit Primärschlüssel nur auf kursnr. Fremdschlüssel auf eine noch nicht angelegte Tabelle.",
    { vorbereitung: "Beamer, Rechner mit Browser (SQL-Labor). Keine Installation nötig." });
  return { id: "12.2-E07", sheet: sheet, lk: lk };
};
