/* 12.2 Reihe 7: Kennzahlen für die Geschäftsführung – Lernsituationen passend zu den Blättern */
module.exports = function () {
  const haupt = {
    titel: "Kennzahlen für die Geschäftsführung", auftraggeber: "Geschäftsführung (Frau Lindner)", produkt: "Monatsbericht: geprüfte Abfragen mit Kennzahlen",
    kurz: ["Die Chefin will jeden Monat Zahlen. Sie schreiben Abfragen für den Monatsbericht.", "Ziel der Reihe: ein Monatsbericht für Frau Lindner – Kennzahlen, Umsätze je Kunde und Listen, die Tabellen verbinden.", "Ziel der Reihe ist ein Monatsbericht aus aggregierenden, gruppierenden und verbindenden Abfragen."],
    lage: [
      "Frau Lindner ist die Geschäftsführerin von wheresoft. Jeden Monat will sie wissen, wie es der Firma geht. Bisher hat ihr jemand die Zahlen mit dem Taschenrechner zusammengesucht. Das dauert einen ganzen Tag. Und manchmal sind die Zahlen falsch.\n\nJetzt gibt es die Datenbank. Frau Lindner fragt: „Wie viele Kunden haben wir? Wie viel Umsatz macht jeder Kunde? Welche Rechnungen sind offen – mit dem Namen des Kunden? Und wer hat noch nie bei uns gekauft?“\n\nSie schreiben für jede Frage eine Abfrage. Zusammen ergeben sie den **Monatsbericht**. Am Ende prüft Frau Lindner, ob die Zahlen stimmen.",
      "Frau Lindner, die Geschäftsführerin der wheresoft GmbH, möchte jeden Monat wissen, wie es dem Unternehmen geht. Bisher hat eine Kollegin die Zahlen aus der alten Liste mit dem Taschenrechner zusammengesucht – das dauerte einen ganzen Tag und war fehleranfällig.\n\nMit der neuen Datenbank soll das schneller und zuverlässiger gehen. Frau Lindner hat ihre Fragen notiert: Wie viele Kunden und Rechnungen haben wir? Was kostet unser teuerster Artikel? Welchen Umsatz macht jeder Kunde? Welche Rechnungen sind offen – mit dem Firmennamen statt nur der Kundennummer? Und welche Kunden haben noch nie etwas gekauft?\n\nFür jede Frage schreiben Sie eine Abfrage. Zusammen bilden sie den **Monatsbericht**, den Frau Lindner zum Abschluss der Reihe prüft.",
      "Die Geschäftsführung benötigt monatlich verdichtete Kennzahlen, die bislang manuell und fehleranfällig ermittelt werden. Gefordert sind Abfragen mit Aggregatfunktionen, Gruppierungen sowie Inner und Left Joins, die zu einem Monatsbericht zusammengeführt und abgenommen werden."],
    material: [
      { typ: "notiz", von: "Frau Lindner", text: ["**Meine Fragen für den Monatsbericht:**\n1. Wie viele Kunden, wie viele Rechnungen?\n2. Teuerster und günstigster Artikel?\n3. Wie viele Rechnungen je Kunde?\n4. Offene Rechnungen – mit Firmenname!\n5. Welche Kunden haben noch nie gekauft?", "**Fragen für den Monatsbericht:**\n1. Anzahl der Kunden und Rechnungen\n2. Teuerster und günstigster Artikel, Durchschnittspreis\n3. Anzahl der Rechnungen je Kunde\n4. Offene Rechnungen mit Firmenname und Ort\n5. Kunden ohne Rechnung (für eine Werbeaktion)"] }],
    problem: ["Wie bekommt man Zahlen statt langer Listen?", "Wie verdichtet man Daten zu Kennzahlen und verbindet Tabellen für den Monatsbericht?", "Wie werden Daten aggregiert, gruppiert und über mehrere Relationen verknüpft?"],
    auftrag: ["Sie schreiben Abfragen für jede Frage von Frau Lindner.", "Entwickeln Sie für jede Frage von Frau Lindner eine Abfrage – mit Aggregatfunktionen, GROUP BY, INNER JOIN und LEFT JOIN – und übergeben Sie den geprüften Monatsbericht.", "Implementieren Sie die Berichtsabfragen (Aggregation, Gruppierung, Joins) und weisen Sie ihre Korrektheit nach."],
    fertig: [
      { id: "12.2-E11", t: "Kennzahlen wie Anzahl, Summe und Durchschnitt stehen." },
      { id: "12.2-E12", t: "Kennzahlen je Kunde und je Kategorie stehen." },
      { id: "12.2-E13", t: "Offene Rechnungen werden mit Firmenname angezeigt." },
      { id: "12.2-E14", t: "Kunden ohne Rechnung werden gefunden." },
      { id: "12.2-A7", t: "Frau Lindner hat den Monatsbericht abgenommen." }]
  };
  const blatt = {};
  blatt["12.2-E11"] = {
    tls: ["Frau Lindner will keine langen Listen. Sie will Zahlen. „Wie viele Kunden haben wir? Was kostet unser teuerster Artikel?“ Heute rechnet die Datenbank für Sie.",
      "Frau Lindner legt ihre Notiz auf den Tisch: „Ich brauche keine Listen, ich brauche Zahlen.“ Wie viele Kunden hat wheresoft? Was kostet der teuerste Artikel, was der günstigste? Wie viele Rechnungen sind offen? Heute lassen Sie die Datenbank selbst zählen und rechnen.",
      "Für den Monatsbericht sind Kennzahlen über Aggregatfunktionen zu ermitteln."],
    erkunden: ["Welche Fragen von Frau Lindner kann man mit einer einzigen Zahl beantworten?", "Welche Fragen lassen sich mit einer einzelnen Zahl beantworten? Muss man dafür zählen, addieren oder vergleichen?", "Ordnen Sie den Fragen geeignete Aggregatfunktionen zu."],
    frage: ["Wie rechnet die Datenbank Zahlen aus?", "Wie bekommt man aus vielen Zeilen eine einzige Kennzahl?", "Wie werden Daten zu Kennzahlen aggregiert?"],
    weg: ["Wir benutzen COUNT, SUM, AVG, MIN und MAX.", "Wir nutzen die Aggregatfunktionen COUNT, SUM, AVG, MIN und MAX – auch zusammen mit WHERE."],
    kern: ["COUNT zählt, SUM addiert, AVG bildet den Durchschnitt.", "Aggregatfunktionen verdichten viele Zeilen zu einem Wert: COUNT zählt, SUM summiert, AVG mittelt, MIN und MAX finden Extremwerte. WHERE wählt vorher die Zeilen aus.", "Aggregatfunktionen fassen eine Tupelmenge zu einem Skalar zusammen; die Selektion erfolgt vor der Aggregation."]
  };
  blatt["12.2-E12"] = {
    tls: ["Frau Lindner will mehr wissen. „Wie viele Rechnungen hat jeder Kunde?“ Eine Zahl für alle reicht nicht. Sie braucht eine Zahl je Kunde. Heute bilden Sie Gruppen.",
      "Die Kennzahlen gefallen Frau Lindner – aber eine Zahl für alle reicht ihr nicht: „Wie viele Rechnungen hat **jeder** Kunde? Wie viele Artikel haben wir je Kategorie?“ Heute bilden Sie Gruppen und berechnen die Kennzahlen je Gruppe.",
      "Kennzahlen sind je Kunde bzw. je Kategorie zu ermitteln; dafür werden Gruppierungen und Gruppenfilter benötigt."],
    erkunden: ["Bilden Sie von Hand Stapel: Welche Rechnungen gehören zu Kunde 101?", "Sortieren Sie die Rechnungen gedanklich in Stapel je Kunde. Wie viele liegen auf jedem Stapel?", "Partitionieren Sie die Rechnungen nach Kunde und zählen Sie je Partition."],
    frage: ["Wie bekommt man eine Zahl je Kunde?", "Wie berechnet man Kennzahlen getrennt für jeden Kunden oder jede Kategorie?", "Wie werden Aggregationen je Gruppe berechnet und gefiltert?"],
    weg: ["Wir benutzen GROUP BY und HAVING.", "Wir bilden Gruppen mit GROUP BY, rechnen je Gruppe und filtern Gruppen mit HAVING."],
    kern: ["GROUP BY bildet Gruppen. HAVING filtert Gruppen.", "GROUP BY bildet Stapel gleicher Werte; jede Aggregatfunktion rechnet je Stapel. WHERE filtert Zeilen vor dem Gruppieren, HAVING filtert Gruppen danach.", "Gruppierung partitioniert die Tupel; HAVING selektiert auf aggregierter Ebene, WHERE auf Tupelebene."]
  };
  blatt["12.2-E13"] = {
    tls: ["Frau Lindner schaut auf die offenen Rechnungen. Da steht nur „Kunde 104“. „Wer ist das denn?“, fragt sie. Der Name steht in einer anderen Tabelle. Heute verbinden Sie zwei Tabellen.",
      "Frau Lindner schaut auf die Liste der offenen Rechnungen und stutzt: Dort steht nur „Kunde 104“. „Wer ist das? Ich will den Firmennamen sehen!“ Der Name steht aber in der Tabelle kunde, die Rechnung in der Tabelle rechnung. Heute verbinden Sie Tabellen – und berechnen sogar Rechnungsbeträge aus drei Tabellen.",
      "Für den Bericht sind Daten aus mehreren Relationen über ihre Schlüsselbeziehungen zu verknüpfen (INNER JOIN)."],
    erkunden: ["In welcher Tabelle steht der Name zu Kunde 104? Über welche Spalte findet man ihn?", "In welchen Tabellen stehen Rechnungsnummer und Firmenname? Über welche Spalte gehören sie zusammen?", "Identifizieren Sie die Verbindungsbedingung zwischen rechnung und kunde."],
    frage: ["Wie verbindet man zwei Tabellen?", "Wie zeigt man Daten aus zwei oder drei Tabellen in einem Ergebnis?", "Wie werden Relationen über Schlüsselbeziehungen verknüpft?"],
    weg: ["Wir benutzen INNER JOIN mit ON.", "Wir verbinden Tabellen mit INNER JOIN … ON über Fremdschlüssel und Primärschlüssel – auch drei Tabellen."],
    kern: ["INNER JOIN verbindet Tabellen über den Schlüssel.", "INNER JOIN verbindet Zeilen zweier Tabellen, deren Schlüssel übereinstimmen (ON fremdschlüssel = primärschlüssel); Zeilen ohne Partner fallen heraus.", "Der Inner Join liefert die Tupelpaare, die die Verbundbedingung erfüllen; nicht passende Tupel entfallen."]
  };
  blatt["12.2-E14"] = {
    tls: ["Der Vertrieb plant eine Werbeaktion. Sie ist für Kunden, die noch nie gekauft haben. Aber der INNER JOIN zeigt diese Kunden gar nicht. Heute finden Sie sie.",
      "Der Vertrieb plant eine Werbeaktion für Kunden, die noch nie etwas gekauft haben – und Frau Lindner will wissen, welche Artikel Ladenhüter sind. Doch der INNER JOIN zeigt nur Kunden mit Rechnung; genau die Gesuchten fehlen. Heute lernen Sie eine Verbindung kennen, die niemanden verliert.",
      "Gesucht sind Datensätze ohne Verbundpartner (Kunden ohne Rechnung, Artikel ohne Verkauf); dies erfordert einen Outer Join."],
    erkunden: ["Welche Kunden fehlen im Ergebnis des INNER JOIN? Warum?", "Welche Kunden tauchen im INNER JOIN nicht auf, und warum?", "Analysieren Sie, welche Tupel der Inner Join verwirft."],
    frage: ["Wie findet man Kunden ohne Rechnung?", "Wie zeigt man auch die Kunden, die keine Rechnung haben?", "Wie werden Tupel ohne Verbundpartner ermittelt?"],
    weg: ["Wir benutzen LEFT JOIN und IS NULL.", "Wir verbinden mit LEFT JOIN, sodass alle Kunden bleiben, und finden die ohne Partner mit IS NULL."],
    kern: ["LEFT JOIN behält alle Zeilen der linken Tabelle.", "Beim LEFT JOIN bleiben alle Zeilen der linken Tabelle erhalten; fehlt ein Partner, steht NULL. Mit WHERE … IS NULL findet man die Zeilen ohne Partner.", "Der Left Outer Join erhält alle Tupel der linken Relation; fehlende Partner werden mit NULL aufgefüllt und über IS NULL selektierbar."]
  };
  blatt["12.2-A7"] = {
    tls: ["Heute ist Abnahme. Frau Lindner prüft den Monatsbericht. Stimmen die Zahlen? Sie erklären ihr jede Abfrage.",
      "Heute ist Abnahme: Frau Lindner prüft den Monatsbericht. Sie vergleicht Ihre Zahlen mit Stichproben, fragt nach, wie jede Kennzahl entsteht, und hat zum Schluss noch einen zusätzlichen Wunsch.",
      "Abnahme des Monatsberichts: Korrektheitsnachweis, Erläuterung der Abfragen und Umsetzung eines Änderungswunsches."]
  };
  return { rid: "12.2-R7", haupt: haupt, sheets: {}, blatt: blatt };
};
