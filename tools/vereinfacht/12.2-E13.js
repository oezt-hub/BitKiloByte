module.exports = {
  "info.0.blocks.0.x": "Im Einstieg haben Sie das von Hand gemacht. Der JOIN macht es für alle Rechnungen auf einmal.",
  "info.0.blocks.2.x": "**Ergebnis (10 Zeilen), hier die ersten 5:**",
  "info.0.blocks.4.items.0": "`FROM rechnung INNER JOIN kunde` nennt die beiden Tabellen, die man verbinden will.",
  "info.0.blocks.4.items.1": "Nach `ON` steht, wie die Zeilen zusammenpassen: Der Fremdschlüssel der einen Tabelle ist gleich dem Primärschlüssel der anderen Tabelle.",
  "info.0.blocks.4.items.2": "Die Spalte kundennr gibt es in beiden Tabellen. Darum schreibt man den Tabellennamen davor: `rechnung.kundennr` und `kunde.kundennr`.",
  "info.0.blocks.5.x": "So arbeitet das DBMS: Es nimmt jede Zeile der Tabelle rechnung. Es sucht in der Tabelle kunde die Zeile mit derselben Kundennummer. Diese Zeile hängt es an.",
  "info.2.blocks.0.x": "Was steht auf der Rechnung 1001? Die Mengen stehen in der Tabelle rechnungsposition. Die Bezeichnungen und Preise stehen in der Tabelle artikel.",
  "info.3.blocks.0.x": "Für jede weitere Tabelle schreibt man noch eine Zeile mit INNER JOIN und ON.",
  "einstieg.1.q": "Welche Fremdschlüssel gibt es in der Tabelle rechnung? Welche in der Tabelle rechnungsposition?",
  "einstieg.2.q": "Schauen Sie auf das Datenblatt: Welche Firma hat die Rechnung 1008 bekommen? Beschreiben Sie, wie Sie das gefunden haben.",
  "aufgaben.3.items.1.q": "Rechnungsnummer und Firma aller Rechnungen an Kunden aus Köln. Zeilen:",
  "aufgaben.3.items.3.q": "Auf welchen Rechnungen steht der Barcode-Scanner? Die Rechnungsnummern. Zeilen:",
  "reflexion.q": "Zuerst wurden die Daten auf mehrere Tabellen verteilt. Mit dem JOIN führt man sie wieder zusammen. Warum macht man das? Nennen Sie den Vorteil."
};
