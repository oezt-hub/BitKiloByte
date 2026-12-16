/* 12.2 Reihe 6: Datenbank bauen und pflegen – Lernsituationen passend zu den Blättern */
module.exports = function () {
  const haupt = {
    titel: "Datenbank bauen und pflegen", auftraggeber: "Datenbankentwicklung (Herr Okafor)", produkt: "Datenbank wheresoft: angelegt, gefüllt, abfragbar und mit Testfällen geprüft",
    kurz: ["Der Plan steht. Jetzt bauen Sie die Datenbank wirklich und testen sie.", "Ziel der Reihe: Die Datenbank wheresoft ist mit SQL angelegt, gefüllt, gepflegt und beantwortet die Fragen der Fachabteilungen – nachgewiesen mit Testfällen.", "Ziel der Reihe ist die Implementierung des Entwurfs mit SQL (DDL, DML, DQL) und der Nachweis der Funktionsfähigkeit durch Testfälle."],
    lage: [
      "Herr Okafor hat Ihren Entwurf abgenommen. Jetzt bauen Sie die Datenbank. Dafür gibt es eine eigene Sprache: **SQL**. Sie arbeiten im SQL-Labor im Browser.\n\nZuerst legen Sie die Tabellen an. Dann tragen Sie Kunden, Artikel und Rechnungen ein. Kunden ziehen um, Rechnungen werden storniert. Und die Abteilungen haben Fragen: „Welche Kunden sitzen in Köln?“ „Welche Rechnungen sind offen?“\n\nVor der Übergabe will Herr Okafor Testfälle sehen. Zu jedem Testfall gibt es einen SQL-Befehl. Nur wenn alle Tests klappen, geht die Datenbank in Betrieb.",
      "Herr Okafor hat den Entwurf abgenommen – jetzt wird die Datenbank wirklich gebaut. Dafür verwenden Sie die Datenbanksprache **SQL**, die Sie direkt im SQL-Labor im Browser ausführen.\n\nZuerst legen Sie Datenbank und Tabellen mit allen Schlüsseln an. Dann pflegen Sie die Daten: neue Kunden und Rechnungen erfassen, Umzüge eintragen, Stornos löschen. Gleichzeitig kommen die ersten Fragen aus den Abteilungen: Welche Kunden sitzen in Köln? Welche Rechnungen sind noch offen? Welche Artikel kosten unter 200 Euro – sortiert nach Preis?\n\nBevor die Datenbank in Betrieb geht, verlangt Herr Okafor **Testfälle**: Für jede Anforderung formulieren Sie eine SQL-Anweisung, deren Ergebnis zeigt, dass die Datenbank korrekt arbeitet.",
      "Der abgenommene Entwurf ist mit SQL zu implementieren (CREATE), mit Daten zu befüllen und zu pflegen (INSERT, UPDATE, DELETE) sowie für Fachabfragen zu nutzen (SELECT mit Projektion, Selektion, Sortierung und Mustersuche). Die Übergabe setzt einen Nachweis durch SQL-Testfälle voraus."],
    material: [
      { typ: "mail", von: "David Okafor, Datenbankentwicklung", an: "Sie", betreff: "Jetzt wird gebaut", text: [
        "Hallo,\n\nIhr Entwurf ist gut. Jetzt bauen wir:\n\n1. Datenbank und vier Tabellen mit allen Schlüsseln anlegen.\n2. Daten eintragen, ändern und löschen.\n3. Fragen der Abteilungen mit SELECT beantworten.\n4. Ergebnisse sortieren und nach Mustern suchen.\n5. Für jede Anforderung einen Testfall in SQL schreiben.\n\nDavid Okafor",
        "Hallo,\n\nIhr Entwurf ist abgenommen. Die nächsten Schritte:\n\n1. Datenbank wheresoft und die vier Tabellen mit Primär- und Fremdschlüsseln anlegen.\n2. Daten erfassen, ändern und löschen – die Schlüssel müssen dabei Fehler verhindern.\n3. Die Fragen der Fachabteilungen mit SELECT beantworten.\n4. Ergebnisse sortieren, Doppelte ausblenden und nach Mustern suchen.\n5. Für jede Anforderung einen Testfall in SQL formulieren – erst dann geht die Datenbank in Betrieb.\n\nViele Grüße\nDavid Okafor"] }],
    problem: ["Wie baut man die Datenbank und stellt ihr Fragen?", "Wie legt man die Datenbank mit SQL an, pflegt ihre Daten und beantwortet Fragen der Abteilungen?", "Wie wird ein Datenmodell mit SQL implementiert, gepflegt und abgefragt?"],
    auftrag: ["Sie bauen die Datenbank, füllen sie, fragen sie ab und testen sie.", "Implementieren Sie die Datenbank mit SQL, pflegen Sie die Daten, beantworten Sie Fachfragen mit Abfragen und weisen Sie die Funktionsfähigkeit mit Testfällen nach.", "Implementieren, befüllen und testen Sie die Datenbank mit DDL-, DML- und DQL-Anweisungen."],
    fertig: [
      { id: "12.2-E07", t: "Datenbank und Tabellen sind mit allen Schlüsseln angelegt." },
      { id: "12.2-E08", t: "Daten werden eingefügt, geändert und gelöscht – die Schlüssel schützen." },
      { id: "12.2-E09", t: "Abfragen beantworten die Fragen der Abteilungen." },
      { id: "12.2-E10", t: "Ergebnisse sind sortiert und gezielt gesucht." },
      { id: "12.2-A6", t: "Herr Okafor hat die Datenbank mit Testfällen abgenommen." }]
  };
  const blatt = {};
  blatt["12.2-E07"] = {
    tls: ["Jetzt wird gebaut. Sie öffnen das SQL-Labor. Herr Okafor sagt: „Erst die Datenbank, dann die Tabellen. Und vergessen Sie die Schlüssel nicht.“",
      "Jetzt wird gebaut: Sie öffnen das SQL-Labor im Browser. „Zuerst legen wir die Datenbank selbst an, dann die Tabellen – genau nach dem Relationenmodell“, sagt Herr Okafor. „Und denken Sie an die Schlüssel. Sie sind später unsere Versicherung gegen falsche Daten.“",
      "Das Relationenmodell wird mit DDL-Anweisungen (CREATE DATABASE, CREATE TABLE) einschließlich Primär- und Fremdschlüsseln implementiert."],
    erkunden: ["Schauen Sie auf das Relationenmodell. Welche Tabelle muss zuerst angelegt werden? Warum?", "In welcher Reihenfolge müssen die vier Tabellen angelegt werden? Begründen Sie mit den Fremdschlüsseln.", "Leiten Sie aus den Fremdschlüsselbeziehungen die Reihenfolge der Tabellenerstellung ab."],
    frage: ["Wie legt man die Tabellen mit SQL an?", "Wie legt man Datenbank und Tabellen mit allen Schlüsseln in SQL an?", "Wie wird das Relationenmodell mit DDL implementiert?"],
    weg: ["Wir schreiben CREATE-Befehle im SQL-Labor.", "Wir schreiben `CREATE DATABASE` und `CREATE TABLE` mit Datentypen, Primär- und Fremdschlüsseln – in der richtigen Reihenfolge."],
    kern: ["CREATE TABLE legt eine Tabelle an. Schlüssel nicht vergessen.", "Mit CREATE TABLE legt man Tabellen mit Datentypen an; PRIMARY KEY und FOREIGN KEY sichern die Beziehungen. Tabellen, auf die verwiesen wird, kommen zuerst.", "DDL-Anweisungen definieren das Schema; Integritätsbedingungen (PRIMARY KEY, FOREIGN KEY) sichern Entitäts- und referenzielle Integrität."]
  };
  blatt["12.2-E08"] = {
    tls: ["Die Tabellen sind leer. Heute füllen Sie sie. Ein neuer Kunde kommt dazu. Ein Kunde zieht um. Eine Rechnung wird storniert.",
      "Die Tabellen stehen, sind aber noch leer. Heute kommt Leben hinein: Ein neuer Kunde wird erfasst, ein anderer zieht um, eine Rechnung wird storniert. Herr Okafor warnt: „Ein UPDATE ohne WHERE – und alle Kunden wohnen plötzlich in Bonn.“",
      "Die Tabellen werden mit DML-Anweisungen (INSERT, UPDATE, DELETE) befüllt und gepflegt; dabei wirken die Integritätsbedingungen."],
    material: [{ typ: "notiz", von: "Herrn Okafor", text: ["**Heute zu tun:**\n– Neukunde: 108, Reisebüro Fernweh, 48143 Münster\n– Die Bäckerei Sonnenschein (101) ist nach 53111 Bonn gezogen\n– Rechnung 1009 wurde storniert", "**Aufträge für heute:**\n– Neukunde erfassen: 108, Reisebüro Fernweh, 48143 Münster\n– Umzug nachtragen: Bäckerei Sonnenschein (101) nach 53111 Bonn – diesmal an einer einzigen Stelle\n– Storno: Rechnung 1009 mit ihrer Position löschen"] }],
    erkunden: ["Welcher Auftrag fügt etwas hinzu? Welcher ändert, welcher löscht?", "Welcher Auftrag fügt Daten hinzu, welcher ändert, welcher löscht? Wo kann man aus Versehen zu viel ändern?", "Klassifizieren Sie die Aufträge und benennen Sie Risiken."],
    frage: ["Wie trägt man Daten ein, ändert und löscht sie?", "Wie fügt man Daten ein, ändert und löscht sie – ohne aus Versehen zu viel zu treffen?", "Wie werden Daten mit DML sicher manipuliert?"],
    weg: ["Wir benutzen INSERT, UPDATE und DELETE.", "Wir nutzen INSERT, UPDATE und DELETE – UPDATE und DELETE immer mit WHERE – und beobachten, wie die Schlüssel Fehler verhindern."],
    kern: ["INSERT fügt ein, UPDATE ändert, DELETE löscht. Immer mit WHERE.", "INSERT fügt Zeilen ein, UPDATE ändert und DELETE löscht sie; ohne WHERE betreffen UPDATE und DELETE alle Zeilen. Schlüssel lehnen doppelte oder verwaiste Einträge ab.", "DML-Anweisungen verändern den Datenbestand; WHERE begrenzt die betroffenen Tupel, Integritätsbedingungen verhindern inkonsistente Zustände."]
  };
  blatt["12.2-E09"] = {
    tls: ["Die Datenbank ist gefüllt. Jetzt kommen Fragen. Der Vertrieb fragt: „Welche Kunden sitzen in Köln?“ Die Buchhaltung fragt: „Welche Rechnungen sind offen?“ Heute schreiben Sie Abfragen.",
      "Die Datenbank ist gefüllt – und die Abteilungen haben Fragen: Der Vertrieb möchte wissen, welche Kunden in Köln sitzen. Die Buchhaltung braucht alle offenen Rechnungen. Der Einkauf sucht Artikel unter 200 Euro. Heute beantworten Sie solche Fragen mit **Abfragen**.",
      "Fachliche Informationsbedarfe werden in SELECT-Abfragen mit Projektion und Selektion übersetzt."],
    material: [{ typ: "notiz", von: "den Abteilungen", text: ["– Vertrieb: Welche Kunden sitzen in Köln?\n– Buchhaltung: Welche Rechnungen sind offen?\n– Einkauf: Welche Artikel kosten höchstens 200 Euro?", "– Vertrieb: Firma und PLZ aller Kunden in Köln\n– Buchhaltung: Nummer und Datum aller offenen Rechnungen\n– Einkauf: Bezeichnung und Preis aller Artikel bis 200 Euro"] }],
    erkunden: ["Welche Spalten braucht jede Abteilung? Welche Zeilen?", "Welche Spalten und welche Zeilen braucht jede Abteilung?", "Bestimmen Sie für jede Frage Projektion und Selektion."],
    frage: ["Wie fragt man die Datenbank?", "Wie fragt man genau die Spalten und Zeilen ab, die eine Abteilung braucht?", "Wie werden Informationsbedarfe in SELECT-Abfragen übersetzt?"],
    weg: ["Wir schreiben SELECT … FROM … WHERE.", "Wir wählen Spalten aus (Projektion: SELECT) und Zeilen (Selektion: WHERE, auch mit AND und OR)."],
    kern: ["SELECT wählt Spalten, WHERE wählt Zeilen.", "SELECT wählt Spalten aus (Projektion), WHERE wählt Zeilen aus (Selektion); AND und OR verknüpfen Bedingungen.", "Projektion und Selektion sind die Grundoperationen der Abfrage; logische Operatoren verknüpfen Selektionsbedingungen."]
  };
  blatt["12.2-E10"] = {
    tls: ["Die Abfragen klappen. Aber der Vertrieb will die Liste sortiert. Und er sucht alle Kunden, deren Name mit „B“ anfängt. Heute sortieren und suchen Sie.",
      "Die Abfragen funktionieren – doch die Abteilungen werden anspruchsvoller: Der Vertrieb möchte die Artikel nach Preis sortiert, sucht alle Kunden, deren Firmenname mit „B“ beginnt, und braucht eine Liste aller Orte ohne Doppelte. Heute sortieren Sie und suchen gezielt.",
      "Abfrageergebnisse sind zu sortieren, Duplikate zu entfernen und Datensätze über Muster, Bereiche und Wertlisten zu selektieren."],
    erkunden: ["Was soll sortiert werden? Wonach soll gesucht werden?", "Welche Wünsche betreffen die Reihenfolge, welche das Suchen nach Mustern oder Bereichen?", "Ordnen Sie die Wünsche den Abfragekonstrukten zu."],
    frage: ["Wie sortiert man und sucht nach Mustern?", "Wie sortiert man Ergebnisse und sucht nach Mustern, Bereichen oder Listen?", "Wie werden Sortierung, Duplikatentfernung und erweiterte Selektion umgesetzt?"],
    weg: ["Wir benutzen ORDER BY, DISTINCT, LIKE, BETWEEN und IN.", "Wir sortieren mit ORDER BY, blenden Doppelte mit DISTINCT aus und suchen mit LIKE, BETWEEN und IN."],
    kern: ["ORDER BY sortiert, LIKE sucht nach Mustern.", "ORDER BY sortiert (ASC/DESC), DISTINCT entfernt Doppelte, LIKE sucht nach Mustern mit % und _, BETWEEN und IN wählen Bereiche und Listen.", "Sortierung, Duplikatelimination und mustergestützte Selektion erweitern die Grundabfrage."]
  };
  blatt["12.2-A6"] = {
    tls: ["Heute ist Abnahme. Herr Okafor will Testfälle sehen. Zu jeder Anforderung schreiben Sie einen SQL-Befehl. Stimmt das Ergebnis, ist der Test bestanden.",
      "Heute ist Abnahme: Bevor die Datenbank in Betrieb geht, will Herr Okafor sehen, dass sie funktioniert. Zu jeder Anforderung formulieren Sie einen Testfall als SQL-Anweisung und prüfen das Ergebnis. Danach erklären Sie ihm Ihre Anweisungen und beantworten seine Rückfragen.",
      "Abnahme: Die Funktionsfähigkeit der Datenbank wird über SQL-Testfälle nachgewiesen und erläutert."]
  };
  return { rid: "12.2-R6", haupt: haupt, sheets: {}, blatt: blatt };
};
