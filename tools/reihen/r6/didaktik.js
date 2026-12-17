/* Reihe 6: Haupt-Lernsituation und Teil-Lernsituationen (Die Schulungsdatenbank, Frau Demir). Texte als [einfach, standard]. */
module.exports = function (H, D) {
  const haupt = {
    titel: "Die Schulungsdatenbank", auftraggeber: "Personalentwicklung (Frau Demir)", produkt: "Schulungsdatenbank: angelegt, gepflegt, abfragbar und mit Testfällen geprüft",
    kurz: ["Frau Demir plant die Schulungen bei wheresoft. Der Plan für ihre Datenbank steht. Sie bauen die Datenbank mit SQL, pflegen die Daten und beantworten ihre Fragen.", "Frau Demir aus der Personalentwicklung organisiert die Schulungen der wheresoft GmbH. Der Entwurf ihrer Datenbank ist abgenommen. Ziel der Reihe: die Schulungsdatenbank mit SQL anlegen, die Daten pflegen, Fragen mit Abfragen beantworten und alles mit Testfällen nachweisen."],
    lage: [
      "Frau Demir aus der Personalentwicklung plant die Schulungen bei wheresoft: Kurse wie „Datenschutz im Büro“ oder „SQL für Einsteiger“, die Räume dafür und wer welchen Kurs bucht. Bisher führt sie eine Liste. Herr Okafor hat für sie eine Datenbank geplant: vier Tabellen – raum, teilnehmer, kurs und buchung.\n\nJetzt wird gebaut. Dafür gibt es eine eigene Sprache: **SQL**. Sie arbeiten im SQL-Labor im Browser. Zuerst legen Sie die Tabellen an. Dann kommen neue Anmeldungen, ein Kurs zieht in einen anderen Raum, jemand sagt ab. Und Frau Demir hat Fragen: „Wer aus dem Vertrieb ist dabei?“ „Welche Kurse sind im Februar?“\n\nVor dem Start will Herr Okafor **Testfälle** sehen.",
      "Frau Demir aus der Personalentwicklung organisiert die Schulungen der wheresoft GmbH – Kurse wie „Datenschutz im Büro“ oder „SQL für Einsteiger“, die Schulungsräume und die Buchungen der Mitarbeitenden. Bisher führt sie dafür eine Liste. Herr Okafor hat ihr eine relationale Datenbank mit den Tabellen raum, teilnehmer, kurs und buchung entworfen.\n\nJetzt wird die Datenbank mit **SQL** umgesetzt – direkt im SQL-Labor im Browser. Zuerst entstehen die Tabellen mit allen Schlüsseln. Danach ist der Alltag zu bewältigen: neue Anmeldungen, Raumwechsel, Stornierungen. Gleichzeitig hat Frau Demir Fragen an ihre Daten: Wer aus dem Vertrieb nimmt teil? Welche Kurse finden im Februar statt? Welcher Kurs hat noch keinen Raum?\n\nBevor die Datenbank in Betrieb geht, verlangt Herr Okafor **Testfälle**, die jede Anforderung mit einer SQL-Anweisung nachweisen."],
    material: [
      { typ: "mail", von: "Frau Demir, Personalentwicklung", an: "Sie", betreff: "Unsere Schulungsdatenbank", text: [
        "Hallo,\n\ndas brauche ich:\n\n1. Die vier Tabellen sind mit allen Schlüsseln angelegt.\n2. Ich kann Anmeldungen eintragen, Kurse ändern und Absagen löschen.\n3. Ich bekomme Antworten auf meine Fragen, zum Beispiel: Wer aus dem Vertrieb ist dabei?\n4. Der Schulungsplan ist nach Datum sortiert, und ich finde Kurse auch mit einem Teil des Titels.\n5. Herr Okafor bekommt Testfälle für alles.\n\nViele Grüße\nFrau Demir",
        "Hallo,\n\nfür die Schulungsdatenbank brauche ich Folgendes:\n\n1. Die Tabellen raum, teilnehmer, kurs und buchung sind mit Primär- und Fremdschlüsseln angelegt.\n2. Anmeldungen, Raumwechsel und Stornierungen lassen sich eintragen – ohne versehentlich andere Daten zu treffen.\n3. Meine Fragen lassen sich mit Abfragen beantworten, z. B. welche Mitarbeitenden aus dem Vertrieb teilnehmen.\n4. Der Schulungsplan ist nach Beginn sortiert; Kurse finde ich auch über einen Teil des Titels oder einen Zeitraum.\n5. Für jede Anforderung gibt es einen Testfall in SQL.\n\nViele Grüße\nFrau Demir"] }],
    problem: ["Wie baut man die Datenbank und stellt ihr Fragen?", "Wie setzt man den Entwurf mit SQL um, pflegt die Daten sicher und beantwortet Fragen der Fachabteilung mit Abfragen?"],
    auftrag: ["Sie bauen die Schulungsdatenbank in vier Schritten: Tabellen anlegen, Daten pflegen, abfragen, sortieren und suchen. Dann prüft Herr Okafor sie mit Testfällen.", "Setzen Sie die Schulungsdatenbank in vier Schritten um: CREATE TABLE mit Schlüsseln, Datenpflege mit INSERT/UPDATE/DELETE, Abfragen mit SELECT und WHERE, Sortieren und Suchen mit ORDER BY, LIKE und BETWEEN. In der Abnahme weisen Sie die Funktionsfähigkeit mit Testfällen nach."],
    fertig: [
      { id: "12.2-E07", t: "Die vier Tabellen sind mit allen Schlüsseln angelegt." },
      { id: "12.2-E08", t: "Anmeldungen, Änderungen und Absagen lassen sich eintragen." },
      { id: "12.2-E09", t: "Abfragen beantworten Frau Demirs Fragen." },
      { id: "12.2-E10", t: "Der Schulungsplan ist sortiert; Kurse lassen sich gezielt suchen." },
      { id: "12.2-A6", t: "Herr Okafor hat die Datenbank mit Testfällen abgenommen." }]
  };
  const blatt = {};
  blatt["12.2-E07"] = {
    neu: true,
    tls: ["Herr Okafor zeigt das Relationenmodell der Schulungsdatenbank: „Der Plan steht. Aber die Datenbank ist noch leer.“ Heute legen Sie die Tabellen mit SQL an.",
      "Herr Okafor legt das abgenommene Relationenmodell der Schulungsdatenbank auf den Tisch: „Der Plan steht – aber die Datenbank ist noch leer. Und sie soll falsche Daten später selbst abweisen.“ Heute setzen Sie das Modell mit SQL um: Tabellen, Datentypen, Primär- und Fremdschlüssel."],
    material: [],
    erkunden: ["Schauen Sie aufs Relationenmodell. Welche Tabelle hat keinen Fremdschlüssel?", "Welche Tabellen haben Fremdschlüssel, und was folgt daraus für die Reihenfolge?"],
    frage: ["Wie legt man die Tabellen mit SQL an?", "Wie setzt man ein Relationenmodell mit CREATE TABLE samt Schlüsseln um?"],
    weg: ["Wir schreiben CREATE TABLE im SQL-Labor.", "Wir schreiben CREATE TABLE mit Datentypen, PRIMARY KEY, NOT NULL und FOREIGN KEY – in der richtigen Reihenfolge."],
    ideen: ["erst die Tabellen ohne Fremdschlüssel", "für jede Spalte einen Typ festlegen", "Schlüssel gleich mit anlegen"],
    fehler: { x: "Das SQL-Labor meldet einen Fehler:", code: "CREATE TABLE raum (\n  raumnr VARCHAR(5) PRIMARY KEY\n  bezeichnung VARCHAR(40) NOT NULL,\n  plaetze INTEGER\n);", q: "Was fehlt?", a: "Nach PRIMARY KEY in Zeile 2 fehlt das Komma. Spalten werden durch Kommas getrennt." },
    kern: ["Mit CREATE TABLE legt man eine Tabelle an: Spalten, Datentypen und Schlüssel.", "CREATE TABLE legt Struktur, Datentypen und Integritätsbedingungen fest: PRIMARY KEY, NOT NULL und FOREIGN KEY … REFERENCES."],
    praes: { 1: "A2", 2: "A4", 3: "A7" },
    cdt: { code: "kurs (kursnr, titel, kategorie, beginn, tage, kosten, ↑raumnr)", q: "Was bedeuten Unterstreichung und Pfeil?", a: "kursnr ist der Primärschlüssel (unterstrichen), raumnr ein Fremdschlüssel auf die Tabelle raum (↑)." }
  };
  blatt["12.2-E08"] = {
    neu: true,
    tls: ["Die Tabellen stehen. Jetzt kommt der Alltag: Jana Krause meldet sich an, ein Kurs zieht um, Paul Richter sagt ab. Heute pflegen Sie die Daten.",
      "Die Tabellen stehen und sind gefüllt – jetzt kommt der Alltag: Jana Krause meldet sich neu an, ein Kurs zieht in einen größeren Raum, Paul Richter storniert. Heute pflegen Sie die Daten mit INSERT, UPDATE und DELETE – und zwar so, dass nichts Falsches mitgeändert wird."],
    material: [{ typ: "notiz", von: "Frau Demir", text: ["**Heute zu erledigen:**\n– Jana Krause (Personal) anmelden\n– Kurs 306 in Raum 2.14\n– Software-Kurse 10 % teurer\n– Absage Kevin Neumann, Kurs 305", "**Änderungen für heute:**\n– Neue Teilnehmerin Jana Krause (Personal), Buchung für Kurs 306\n– Kurs 306 zieht in den Schulungsraum 2.14\n– Alle Software-Kurse werden um 10 % teurer\n– Kevin Neumann storniert Kurs 305"] }],
    erkunden: ["Was kommt dazu, was ändert sich, was fällt weg?", "Ordnen Sie Frau Demirs Notiz: Was wird eingefügt, was geändert, was gelöscht?"],
    frage: ["Wie ändert man Daten, ohne etwas kaputtzumachen?", "Wie pflegt man Datensätze gezielt, ohne versehentlich andere zu treffen?"],
    weg: ["Wir nutzen INSERT, UPDATE und DELETE – immer mit WHERE.", "Wir nutzen INSERT INTO, UPDATE … SET … WHERE und DELETE FROM … WHERE und prüfen die Bedingung vorher."],
    ideen: ["neue Zeile anhängen", "nur bestimmte Zeilen ändern", "vorher schauen, welche Zeilen betroffen sind"],
    fehler: { x: "So wollte ein Teammitglied Paul Richters Absage eintragen:", code: "DELETE FROM buchung\nWHERE kursnr = 307;", q: "Was geht schief?", a: "Es werden alle Buchungen für Kurs 307 gelöscht – auch die von Murat Aydın. Richtig: WHERE kursnr = 307 AND teilnehmernr = 204." },
    kern: ["INSERT fügt ein, UPDATE ändert, DELETE löscht. WHERE bestimmt, welche Zeilen betroffen sind.", "INSERT INTO fügt Datensätze ein, UPDATE … SET ändert und DELETE FROM löscht – jeweils begrenzt durch die WHERE-Bedingung. Primär- und Fremdschlüssel verhindern fehlerhafte Daten."],
    praes: { 1: "A2", 2: "A5", 3: "A7" },
    cdt: { code: "CREATE TABLE raum (\n  raumnr VARCHAR(5) PRIMARY KEY,\n  bezeichnung VARCHAR(40) NOT NULL,\n  plaetze INTEGER\n);", q: "Was passiert, wenn man einen Raum ohne Bezeichnung einfügen will?", a: "Die Datenbank lehnt ihn ab: bezeichnung ist NOT NULL, also ein Pflichtfeld." }
  };
  blatt["12.2-E09"] = {
    neu: true,
    tls: ["Frau Demir hat Fragen: „Wer aus dem Vertrieb ist dabei? Welche Kurse dauern lange?“ Heute stellen Sie der Datenbank Fragen mit SELECT.",
      "Die Daten sind gepflegt – jetzt kommen Frau Demirs Fragen: „Wer aus dem Vertrieb ist als Teilnehmer erfasst? Welche Kurse dauern mindestens zwei Tage? Welche Kommunikationskurse sind günstig?“ Heute beantworten Sie solche Fragen mit SELECT: Spalten auswählen und Zeilen filtern."],
    material: [],
    erkunden: ["Welche Tabelle, welche Spalten und welche Zeilen brauchen Sie für Frau Demirs erste Frage?", "Zerlegen Sie Frau Demirs Fragen: Welche Tabelle, welche Spalten, welche Bedingung?"],
    frage: ["Wie stellt man der Datenbank eine Frage?", "Wie formuliert man eine Abfrage, die genau die gewünschten Spalten und Zeilen liefert?"],
    weg: ["Wir schreiben SELECT … FROM … WHERE.", "Wir formulieren Abfragen mit SELECT (Projektion), FROM und WHERE (Selektion) und verknüpfen Bedingungen mit AND und OR."],
    ideen: ["nur die nötigen Spalten zeigen", "nur passende Zeilen zeigen", "zwei Bedingungen verbinden"],
    fehler: { x: "Diese Abfrage liefert zu viel:", code: "SELECT titel\nFROM kurs\nWHERE kategorie = 'Recht' OR 'Sicherheit';", q: "Was ist falsch?", a: "Nach OR steht keine vollständige Bedingung. Richtig: WHERE kategorie = 'Recht' OR kategorie = 'Sicherheit'." },
    kern: ["SELECT wählt Spalten, WHERE wählt Zeilen.", "Eine Abfrage wählt mit SELECT Spalten aus (Projektion) und mit WHERE Zeilen (Selektion); AND verlangt beide Bedingungen, OR mindestens eine."],
    praes: { 1: "A2", 2: "A5", 3: "A7" },
    cdt: { code: "UPDATE kurs\nSET kosten = kosten * 1.1\nWHERE kategorie = 'Software';", q: "Wie viele Zeilen ändert die Anweisung, und was steht danach bei Kurs 305?", a: "2 Zeilen (301 und 305). Kurs 305 kostet danach 264,00 Euro." }
  };
  blatt["12.2-E10"] = {
    neu: true,
    tls: ["Frau Demir will den Schulungsplan nach Datum sortiert. Und sie sucht einen Kurs mit „für“ im Titel. Heute sortieren und suchen Sie gezielt.",
      "Frau Demir möchte den Schulungsplan nach Beginn sortiert aushängen. Außerdem sucht sie einen Kurs, von dem sie nur noch weiß, dass „für“ im Titel steht – und sie will wissen, für welche Kurse noch kein Raum feststeht. Heute sortieren Sie Ergebnisse und suchen nach Mustern, Bereichen und leeren Feldern."],
    material: [],
    erkunden: ["Welche Frage braucht eine Sortierung, welche eine Suche?", "Welche von Frau Demirs Fragen lässt sich mit = nicht beantworten? Warum?"],
    frage: ["Wie sortiert man und sucht nach Teilen eines Wortes?", "Wie sortiert man Ergebnisse und sucht nach Mustern, Bereichen und fehlenden Werten?"],
    weg: ["Wir nutzen ORDER BY, LIKE, BETWEEN und IS NULL.", "Wir nutzen ORDER BY, LIKE mit % und _, BETWEEN, DISTINCT und IS NULL."],
    ideen: ["nach Datum ordnen", "nur einen Teil des Titels suchen", "einen Zeitraum angeben"],
    fehler: { x: "Diese Abfrage findet nichts:", code: "SELECT titel\nFROM kurs\nWHERE raumnr = NULL;", q: "Warum?", a: "Ein Vergleich mit = NULL ist nie wahr. Leere Felder fragt man mit IS NULL ab: WHERE raumnr IS NULL." },
    kern: ["ORDER BY sortiert, LIKE sucht Muster, BETWEEN sucht Bereiche, IS NULL findet leere Felder.", "ORDER BY sortiert (ASC/DESC), LIKE sucht mit % und _ nach Mustern, BETWEEN wählt Bereiche einschließlich der Grenzen, DISTINCT blendet Doppelte aus, IS NULL findet fehlende Werte."],
    praes: { 1: "A2", 2: "A4", 3: "A7" },
    cdt: { code: "SELECT vorname, nachname\nFROM teilnehmer\nWHERE abteilung = 'Vertrieb' OR abteilung = 'Support';", q: "Wie viele Zeilen liefert die Abfrage?", a: "4 Zeilen: Sabine Krüger, Lena Vogt (Vertrieb), Murat Aydın, Paul Richter (Support)." }
  };
  blatt["12.2-A6"] = {
    neu: true,
    tls: ["Abnahme: Herr Okafor will Testfälle sehen. Zu jeder Anforderung schreiben Sie einen SQL-Befehl und zeigen, dass er klappt.",
      "Abnahme: Bevor die Schulungsdatenbank in Betrieb geht, verlangt Herr Okafor Testfälle. Für jede Anforderung von Frau Demir formulieren Sie eine SQL-Anweisung, führen sie aus und erklären, warum das Ergebnis die Anforderung belegt."],
    material: [],
    erkunden: ["Welche Anforderungen aus Frau Demirs Mail kennen Sie?", "Ordnen Sie jeder Anforderung aus Frau Demirs Mail einen SQL-Befehl zu."],
    frage: ["Wie zeige ich, dass die Datenbank funktioniert?", "Wie weist man mit Testfällen nach, dass eine Datenbank alle Anforderungen erfüllt?"],
    weg: ["Wir schreiben zu jeder Anforderung einen Testfall.", "Wir formulieren zu jeder Anforderung einen Testfall, führen ihn aus und vergleichen mit dem erwarteten Ergebnis."],
    ideen: ["jede Anforderung einmal ausprobieren", "vorher sagen, was herauskommen soll"],
    fehler: { x: "Ein Testfall für „Absage eintragen“:", code: "DELETE FROM buchung\nWHERE teilnehmernr = 207;", q: "Warum ist der Testfall zu ungenau?", a: "Er löscht alle Buchungen von Tobias Wagner, nicht nur die für einen Kurs. Es fehlt kursnr in der Bedingung." },
    kern: ["Ein Testfall zeigt mit einem SQL-Befehl, dass eine Anforderung erfüllt ist.", "Ein Testfall verbindet Anforderung, SQL-Anweisung und erwartetes Ergebnis – erst wenn alle Testfälle bestehen, wird die Datenbank übergeben."],
    praes: { 1: "A3", 2: "A4", 3: "A6" }
  };
  return { haupt: haupt, blatt: blatt };
};
