module.exports = {
  "info.0.blocks.0.x": "Stellen Sie sich die neun Artikel als Karteikarten vor. Sie legen die Karten nach Kategorie auf drei Stapel. Dann zählen Sie jeden Stapel. Genau das macht GROUP BY.",
  "info.0.blocks.4.items.0": "`GROUP BY kategorie` macht für jeden Wert in der Spalte kategorie eine Gruppe – also einen Stapel.",
  "info.0.blocks.4.items.1": "Die Aggregatfunktion rechnet für jede Gruppe einzeln.",
  "info.0.blocks.4.items.2": "Im Ergebnis steht eine Zeile je Gruppe.",
  "info.2.blocks.3.x": "Die Reihenfolge der Arbeit: Zuerst wählt WHERE die Rechnungen ab Februar aus. Erst dann werden die Stapel gebildet. Die Teile der Abfrage stehen immer in dieser Reihenfolge: `SELECT … FROM … WHERE … GROUP BY … ORDER BY …;`",
  "info.3.blocks.3.x": "WHERE wählt einzelne Zeilen aus. Das passiert vor dem Gruppieren. HAVING wählt ganze Gruppen aus. Das passiert nach dem Gruppieren. Darum steht nach HAVING eine Aggregatfunktion.",
  "einstieg.0.q": "Nennen Sie die fünf Aggregatfunktionen. Was macht jede?",
  "einstieg.1.q": "Schreiben Sie eine Abfrage. Sie soll zählen, wie viele Artikel in der Kategorie Hardware sind.",
  "einstieg.2.q": "Eine Abfrage hat eine Aggregatfunktion. Wie viele Zeilen hat das Ergebnis?",
  "aufgaben.3.items.1.q": "Durchschnittspreis je Kategorie, gerundet auf zwei Stellen. Wert für Hardware:",
  "aufgaben.3.items.2.q": "Wie viel wurde von jedem Artikel verkauft? Gesamtmenge je Artikelnummer (Tabelle rechnungsposition). Wert für Artikel 5:",
  "aufgaben.3.items.3.q": "Wie viele Positionen hat jede Rechnung? Wert für die Rechnung 1007:",
  "reflexion.q": "Jemand hat die Stunde verpasst. Erklären Sie ihm GROUP BY mit dem Bild der Kartenstapel."
};
