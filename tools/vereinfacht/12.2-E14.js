module.exports = {
  "info.0.blocks.0.x": "Der INNER JOIN zeigt nur Paare: eine Rechnung mit ihrem Kunden. Ein Kunde ohne Rechnung hat keinen Partner. Darum fehlt er im Ergebnis.",
  "info.1.blocks.3.items.0": "Beim `LEFT JOIN` bleiben alle Zeilen der linken Tabelle. Links ist die Tabelle vor den Wörtern LEFT JOIN. Hier ist das kunde.",
  "info.1.blocks.3.items.1": "Hat eine Zeile keinen Partner, bleiben die Felder der rechten Tabelle leer. Das DBMS zeigt dann `NULL`.",
  "info.1.blocks.3.items.2": "NULL heißt: Hier ist kein Wert. Das kennen Sie aus Java: null heißt dort „kein Objekt“.",
  "info.3.blocks.3.x": "`COUNT(spalte)` zählt nur Felder, die nicht NULL sind. Darum steht bei Kunden ohne Rechnung eine 0.",
  "einstieg.0.q": "INNER JOIN: Was steht nach dem Wort ON?",
  "einstieg.1.q": "Schreiben Sie eine Abfrage. Sie soll Rechnungsnummer und Firma aller Rechnungen zeigen.",
  "aufgaben.0.items.1.q": "Eine Liste aller Kunden mit ihren Rechnungen. Auch Kunden ohne Rechnung sollen dabei sein.",
  "aufgaben.0.items.3.q": "Alle Artikel mit ihrer verkauften Menge. Auch Artikel, die nie verkauft wurden.",
  "aufgaben.3.items.0.q": "Führen Sie die Abfrage aus Aufgabe 3 aus. Welche Artikel hat noch nie jemand gekauft?",
  "aufgaben.3.items.1.q": "Zeigen Sie für jeden Kunden: Kundennummer, Firma und Anzahl seiner Rechnungen. Auch wenn es 0 sind. Zeilen:",
  "aufgaben.3.items.2.q": "Zeigen Sie für jeden Artikel: Bezeichnung und verkaufte Gesamtmenge. Auch für Artikel, die nie verkauft wurden. Was steht bei der Kassenlade?",
  "reflexion.q": "Nennen Sie eine Frage aus einem Betrieb, die nur der LEFT JOIN beantworten kann. Nennen Sie auch eine Frage, für die der INNER JOIN reicht."
};
