/* Reihe 7: Gesamthandlung und Teilhandlungen der Stunde (Der Service-Monatsbericht, Herr Kaya). Texte als [einfach, standard]. */
module.exports = function (H, D) {
  const haupt = {
    titel: "Der Service-Monatsbericht", auftraggeber: "Kundenservice (Herr Kaya) für die Geschäftsführung", produkt: "Service-Monatsbericht November: geprüfte Abfragen mit Kennzahlen und Listen",
    kurz: ["Herr Kaya leitet den Kundenservice. Die Geschäftsführung will jeden Monat einen Bericht mit Zahlen. Sie schreiben die Abfragen dafür.", "Herr Kaya leitet den Kundenservice der wheresoft GmbH. Die Geschäftsführung erwartet jeden Monat einen Service-Monatsbericht. Ziel der Reihe: die Kennzahlen und Listen des Berichts mit SQL-Abfragen ermitteln und mit Testfällen absichern."],
    lage: [
      "Herr Kaya leitet den Kundenservice bei wheresoft. Wenn ein Kunde ein Problem hat – die Kasse hängt, der Drucker druckt nicht –, wird daraus ein **Ticket**. Jedes Ticket gehört zu einem Kunden. Meist kümmert sich ein Mitarbeiter darum.\n\nJeden Monat will die Geschäftsführung einen **Service-Monatsbericht**: Wie viele Tickets gab es? Wie lange hat die Bearbeitung gedauert? Welche Kunden melden sich oft? Wer im Team hat wie viel zu tun? Bisher zählt Herr Kaya das mit Strichlisten. Das dauert lange, und manchmal stimmt es nicht.\n\nDie Tickets stehen schon in einer Datenbank. Sie schreiben die Abfragen für den Bericht über den November. Am Ende prüft Herr Kaya Ihre Zahlen.",
      "Herr Kaya leitet den Kundenservice der wheresoft GmbH. Jede Kundenanfrage – vom hängenden Kassensystem bis zum Netzwerkproblem – wird als **Ticket** erfasst, einem Kunden zugeordnet und meist einer Mitarbeiterin oder einem Mitarbeiter zur Bearbeitung übergeben.\n\nDie Geschäftsführung erwartet jeden Monat einen **Service-Monatsbericht**: Wie viele Tickets sind eingegangen, wie lange dauerte die Bearbeitung, welche Kunden melden sich besonders häufig, wie ist das Team ausgelastet – und wer fehlt in der Statistik? Bislang ermittelt Herr Kaya diese Zahlen mit Strichlisten; das ist zeitaufwendig und fehleranfällig.\n\nDie Servicedatenbank ist bereits gefüllt. Sie formulieren die Abfragen für den Bericht über den November und weisen in der Abnahme mit Testfällen nach, dass alle Zahlen stimmen."],
    material: [
      { typ: "mail", von: "Herr Kaya, Kundenservice", an: "Sie", betreff: "Service-Monatsbericht November", text: [
        "Hallo,\n\nfür den Bericht an die Geschäftsführung brauche ich:\n\n1. Die Kennzahlen: Wie viele Tickets? Wie viele Minuten? Kürzestes und längstes Ticket?\n2. Die Zahlen je Kategorie, je Kunde und je Mitarbeiter.\n3. Listen mit Firmennamen statt Kundennummern.\n4. Auch die Kunden ohne Ticket und die Tickets ohne Bearbeiter.\n5. Testfälle, damit ich die Zahlen prüfen kann.\n\nViele Grüße\nHerr Kaya",
        "Hallo,\n\nfür den Service-Monatsbericht an die Geschäftsführung benötige ich:\n\n1. Kennzahlen des Monats: Anzahl der Tickets, gesamte und durchschnittliche Bearbeitungszeit, kürzestes und längstes Ticket.\n2. Aufschlüsselungen je Kategorie, je Kunde und je Mitarbeiter – mit der Möglichkeit, Gruppen zu filtern.\n3. Listen mit Firmennamen und Namen der Bearbeiter statt Nummern.\n4. Vollständigkeit: Auch Kunden ohne Ticket und noch nicht zugeordnete Tickets müssen sichtbar sein.\n5. Für jede Zahl einen Testfall, damit ich sie nachprüfen kann.\n\nViele Grüße\nHerr Kaya"] }],
    problem: ["Wie macht man aus vielen Tickets wenige, richtige Zahlen?", "Wie verdichtet man Daten zu Kennzahlen, schlüsselt sie auf und verbindet Tabellen so, dass der Bericht vollständig und richtig ist?"],
    auftrag: ["Sie schreiben den Bericht in vier Schritten: Kennzahlen, Zahlen je Gruppe, Listen mit Namen, Listen mit allen Kunden. Dann prüft Herr Kaya ihn.", "Erstellen Sie den Bericht in vier Schritten: Kennzahlen mit Aggregatfunktionen, Aufschlüsselungen mit GROUP BY und HAVING, Listen mit INNER JOIN, vollständige Listen mit LEFT JOIN und IS NULL. In der Abnahme weisen Sie die Richtigkeit mit Testfällen nach."],
    fertig: [
      { id: "12.2-E11", t: "Die Kennzahlen des Monats stehen." },
      { id: "12.2-E12", t: "Die Zahlen sind je Kategorie, Kunde und Mitarbeiter aufgeschlüsselt." },
      { id: "12.2-E13", t: "Die Listen zeigen Firmen und Bearbeiter mit Namen." },
      { id: "12.2-E14", t: "Auch Kunden ohne Ticket und Tickets ohne Bearbeiter sind im Bericht." },
      { id: "12.2-A7", t: "Herr Kaya hat den Monatsbericht mit Testfällen abgenommen." }]
  };
  const blatt = {};
  blatt["12.2-E11"] = {
    neu: true,
    tls: ["Herr Kaya braucht für den Bericht Zahlen: „Wie viele Tickets hatten wir? Wie lange hat das gedauert?“ Heute machen Sie aus vielen Zeilen eine Zahl.",
      "Die Geschäftsführung will keine langen Listen, sondern Kennzahlen: „Wie viele Tickets gab es im November? Wie viele Minuten hat das Team gebraucht? Was war das kürzeste und das längste Ticket?“ Heute ermitteln Sie solche Kennzahlen mit Aggregatfunktionen."],
    material: [],
    erkunden: ["Schauen Sie ins Datenblatt: Wie viele Tickets gibt es? Wie lange hat das längste gedauert?", "Ermitteln Sie zwei Kennzahlen von Hand aus dem Datenblatt. Wie lange brauchen Sie dafür?"],
    frage: ["Wie macht die Datenbank aus vielen Zeilen eine Zahl?", "Wie ermittelt man Kennzahlen wie Anzahl, Summe, Durchschnitt, Minimum und Maximum mit SQL?"],
    weg: ["Wir nutzen COUNT, SUM, AVG, MIN und MAX.", "Wir nutzen die Aggregatfunktionen COUNT, SUM, AVG, MIN und MAX, benennen Ergebnisse mit AS und wählen Zeilen vorher mit WHERE aus."],
    ideen: ["zählen", "zusammenrechnen", "den kleinsten und größten Wert suchen"],
    fehler: { x: "Diese Abfrage soll die offenen Tickets zählen:", code: "SELECT SUM(*)\nFROM ticket\nWHERE status = 'offen';", q: "Was ist falsch?", a: "SUM addiert die Werte einer Spalte. Zum Zählen von Zeilen braucht man COUNT(*)." },
    kern: ["Aggregatfunktionen machen aus vielen Zeilen einen Wert: COUNT zählt, SUM addiert, AVG bildet den Durchschnitt, MIN und MAX finden den kleinsten und größten Wert.", "Aggregatfunktionen verdichten viele Zeilen zu einem Wert: COUNT, SUM, AVG, MIN und MAX. WHERE legt vorher fest, welche Zeilen einfließen; COUNT(spalte) überspringt NULL."],
    praes: { 1: "A2", 2: "A5", 3: "A7" },
    cdt: { code: "SELECT COUNT(*), COUNT(mitarbeiternr)\nFROM ticket;", q: "Warum liefert die Abfrage 16 und 14?", a: "COUNT(*) zählt alle 16 Zeilen. COUNT(mitarbeiternr) überspringt die zwei Tickets ohne Bearbeiter (NULL)." }
  };
  blatt["12.2-E12"] = {
    neu: true,
    tls: ["Die Geschäftsführung fragt: „In welcher Kategorie gibt es die meisten Tickets? Welche Kunden melden sich oft?“ Eine Zahl reicht nicht. Heute rechnen Sie für jede Gruppe.",
      "Eine Gesamtzahl reicht der Geschäftsführung nicht: „In welcher Kategorie entstehen die meisten Tickets? Welche Kunden melden sich besonders häufig? Wie ist das Team ausgelastet?“ Heute schlüsseln Sie die Kennzahlen mit GROUP BY auf und filtern Gruppen mit HAVING."],
    material: [],
    erkunden: ["Sortieren Sie die Tickets im Datenblatt gedanklich nach Kategorie. Wie viele sind es je Kategorie?", "Zählen Sie die Tickets je Kategorie von Hand aus. Wie gehen Sie vor?"],
    frage: ["Wie bekommt man eine Zahl für jede Gruppe?", "Wie ermittelt man Kennzahlen je Gruppe und wählt nur bestimmte Gruppen aus?"],
    weg: ["Wir nutzen GROUP BY und HAVING.", "Wir gruppieren mit GROUP BY, berechnen Aggregatfunktionen je Gruppe, sortieren Gruppen und filtern sie mit HAVING."],
    ideen: ["Stapel bilden", "für jeden Stapel zählen", "nur große Stapel behalten"],
    fehler: { x: "Diese Abfrage meldet einen Fehler:", code: "SELECT kundennr, COUNT(*)\nFROM ticket\nWHERE COUNT(*) >= 3\nGROUP BY kundennr;", q: "Was ist falsch?", a: "Aggregatfunktionen gehören nicht ins WHERE. Bedingungen auf Gruppen stehen nach GROUP BY im HAVING: … GROUP BY kundennr HAVING COUNT(*) >= 3;" },
    kern: ["GROUP BY bildet Gruppen mit gleichem Wert, die Funktion rechnet für jede Gruppe. HAVING filtert Gruppen, WHERE filtert Zeilen.", "GROUP BY fasst Zeilen mit gleichem Wert zu Gruppen zusammen; Aggregatfunktionen werden je Gruppe berechnet. WHERE filtert Zeilen vor, HAVING Gruppen nach dem Gruppieren."],
    praes: { 1: "A2", 2: "A6", 3: "A7" },
    cdt: { code: "SELECT kategorie, COUNT(*) AS anzahl\nFROM ticket\nGROUP BY kategorie;", q: "Was passiert, wenn GROUP BY fehlt?", a: "Dann gibt es nur eine Gruppe: Die Abfrage liefert eine einzige Zeile mit 16 – die Aufschlüsselung je Kategorie fehlt." }
  };
  blatt["12.2-E13"] = {
    neu: true,
    tls: ["Herr Kaya liest den Entwurf: „Kunde 503, Mitarbeiter 11 – wer ist das?“ Im Bericht sollen Namen stehen. Heute verbinden Sie Tabellen.",
      "Herr Kaya liest den ersten Entwurf und runzelt die Stirn: „Kunde 503, Mitarbeiter 11 – damit kann die Geschäftsführung nichts anfangen.“ Die Namen stehen in anderen Tabellen. Heute verbinden Sie die Tabellen mit INNER JOIN, damit der Bericht Namen statt Nummern zeigt."],
    material: [],
    erkunden: ["Suchen Sie zu Ticket 1011 im Datenblatt die Firma. Welche Spalte hilft Ihnen?", "Ermitteln Sie zu Ticket 1011 Firma und Bearbeiter. Über welche Spalten finden Sie sie?"],
    frage: ["Wie bekommt man Namen aus einer anderen Tabelle dazu?", "Wie verbindet man Tabellen über Schlüssel, damit Abfragen Daten aus mehreren Tabellen zeigen?"],
    weg: ["Wir nutzen INNER JOIN … ON.", "Wir verbinden Tabellen mit INNER JOIN … ON über Fremd- und Primärschlüssel, nutzen Kurznamen und werten verbundene Daten mit WHERE und GROUP BY aus."],
    ideen: ["Nummer nachschlagen", "zwei Tabellen nebeneinanderlegen", "passende Zeilen zusammensetzen"],
    fehler: { x: "Diese Abfrage liefert falsche Firmennamen:", code: "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.ticketnr = k.kundennr;", q: "Was ist falsch?", a: "Verbunden wird über den falschen Schlüssel. Der Fremdschlüssel in ticket heißt kundennr: ON t.kundennr = k.kundennr." },
    kern: ["INNER JOIN verbindet zwei Tabellen. Nach ON steht: Fremdschlüssel = Primärschlüssel. Es erscheinen nur Zeilen mit Partner.", "INNER JOIN … ON verbindet Tabellen über die Gleichheit von Fremd- und Primärschlüssel und liefert nur Zeilen mit passendem Partner in beiden Tabellen."],
    praes: { 1: "A2", 2: "A5", 3: "A7" },
    cdt: { code: "SELECT t.ticketnr, k.firma\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr;", q: "Wofür stehen t und k?", a: "t und k sind Kurznamen (Aliase) für ticket und kunde. Sie sparen Schreibarbeit und machen gleichnamige Spalten eindeutig." }
  };
  blatt["12.2-E14"] = {
    neu: true,
    tls: ["Herr Kaya fragt: „Welche Kunden haben sich nie gemeldet? Wer im Team hat noch nichts zu tun?“ Der INNER JOIN zeigt das nicht. Heute lernen Sie den LEFT JOIN.",
      "Die Geschäftsführung will auch wissen, wer in der Statistik fehlt: „Welche Kunden haben sich im November gar nicht gemeldet? Wer im Team hat noch kein Ticket? Welche Tickets sind niemandem zugeordnet?“ Der INNER JOIN verschweigt genau diese Fälle. Heute nutzen Sie LEFT JOIN und IS NULL."],
    material: [],
    erkunden: ["Welche Kundennummer aus kunde kommt in ticket nie vor?", "Vergleichen Sie kunde und ticket im Datenblatt: Welche Kunden und welche Mitarbeiter haben keinen Partner?"],
    frage: ["Wie zeigt man auch Zeilen ohne Partner?", "Wie verbindet man Tabellen so, dass auch Datensätze ohne Partner erhalten bleiben und gefunden werden können?"],
    weg: ["Wir nutzen LEFT JOIN und IS NULL.", "Wir nutzen LEFT JOIN, prüfen fehlende Partner mit IS NULL und zählen mit COUNT(spalte) auch Gruppen mit 0."],
    ideen: ["alle Kunden behalten", "leere Stellen markieren", "nach leeren Stellen suchen"],
    fehler: { x: "Diese Abfrage soll die Kunden ohne Ticket finden, liefert aber nichts:", code: "SELECT k.firma\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nWHERE t.ticketnr = NULL;", q: "Was ist falsch?", a: "Ein Vergleich mit = NULL ist nie wahr. Richtig ist WHERE t.ticketnr IS NULL." },
    kern: ["LEFT JOIN behält alle Zeilen der linken Tabelle. Fehlt der Partner, steht NULL. Mit IS NULL findet man diese Zeilen.", "LEFT JOIN liefert alle Zeilen der linken Tabelle und füllt fehlende Partner mit NULL auf. IS NULL findet Datensätze ohne Partner; COUNT(spalte) zählt dabei korrekt 0."],
    praes: { 1: "A2", 2: "A6", 3: "A7" },
    cdt: { code: "SELECT k.firma, COUNT(t.ticketnr)\nFROM kunde k\nLEFT JOIN ticket t ON k.kundennr = t.kundennr\nGROUP BY k.firma;", q: "Was steht bei Optik Brenner – und warum?", a: "0. Optik Brenner hat kein Ticket; der LEFT JOIN füllt ticketnr mit NULL auf, und COUNT(t.ticketnr) zählt NULL nicht." }
  };
  blatt["12.2-A7"] = {
    neu: true,
    tls: ["Abnahme: Herr Kaya prüft den Bericht. Er hat die Zahlen von Hand nachgerechnet. Zu jeder Zahl zeigen Sie eine Abfrage.",
      "Abnahme: Bevor der Service-Monatsbericht an die Geschäftsführung geht, prüft Herr Kaya jede Zahl. Er hat die Werte für November von Hand nachgerechnet. Sie weisen mit Testfällen nach, dass Ihre Abfragen genau diese Werte liefern, und beantworten seine Rückfragen."],
    material: [],
    erkunden: ["Welche Punkte aus Herrn Kayas Mail kennen Sie schon?", "Ordnen Sie jeder Anforderung aus Herrn Kayas Mail eine Abfrageart zu (Aggregat, GROUP BY, INNER JOIN, LEFT JOIN)."],
    frage: ["Wie zeige ich, dass die Zahlen im Bericht stimmen?", "Wie weist man mit Testfällen nach, dass alle Kennzahlen und Listen eines Berichts korrekt und vollständig sind?"],
    weg: ["Wir schreiben zu jeder Anforderung eine Abfrage und vergleichen mit Herrn Kayas Zahlen.", "Wir formulieren zu jeder Anforderung einen Testfall, führen ihn aus und vergleichen mit dem erwarteten Ergebnis."],
    ideen: ["jede Zahl mit einer Abfrage belegen", "vorher sagen, was herauskommen soll"],
    fehler: { x: "Ein Testfall für „Tickets je Firma“:", code: "SELECT k.firma, COUNT(*)\nFROM ticket t\nINNER JOIN kunde k ON t.kundennr = k.kundennr\nGROUP BY k.firma;", q: "Warum ist der Bericht damit unvollständig?", a: "Optik Brenner ohne Ticket fehlt. Für alle Firmen: FROM kunde k LEFT JOIN ticket t … und COUNT(t.ticketnr)." },
    kern: ["Ein Testfall zeigt mit einer Abfrage, dass eine Zahl im Bericht stimmt.", "Ein Testfall verbindet Anforderung, Abfrage und erwartetes Ergebnis – erst wenn alle Testfälle bestehen, geht der Bericht an die Geschäftsführung."],
    praes: { 1: "A3", 2: "A4", 3: "A6" }
  };
  return { haupt: haupt, blatt: blatt };
};
