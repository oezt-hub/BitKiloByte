/* Reihe 5: Gesamthandlung und Teilhandlungen der Stunde (Die Fuhrpark-Datenbank, Herr Schröder). Texte als [einfach, standard]. */
module.exports = function (H, D) {
  const haupt = {
    titel: "Die Fuhrpark-Datenbank", auftraggeber: "Verwaltung, Fuhrpark (Herr Schröder)", produkt: "Entwurf der Fuhrpark-Datenbank: ER-Modell und Tabellen in der 3. Normalform",
    kurz: ["Herr Schröder führt das Fahrtenbuch der Firmenwagen als lange Liste. Die Auswertung stimmt nicht. Sie planen eine Datenbank für den Fuhrpark.", "Herr Schröder aus der Verwaltung führt das Fahrtenbuch der Firmenfahrzeuge als Tabellenkalkulation – und seine Auswertung zählt plötzlich vier statt drei Fahrzeuge. Ziel der Reihe: ein sauberer Entwurf der Fuhrpark-Datenbank, vom ER-Modell bis zu Tabellen in der 3. Normalform."],
    lage: [
      "Die wheresoft GmbH hat drei Firmenfahrzeuge: einen VW ID.3, einen Škoda Octavia und einen Ford Transit. Der Vertrieb fährt damit zu Kunden, der Support liefert Kassen aus. Herr Schröder aus der Verwaltung kümmert sich um den Fuhrpark. Jede Fahrt trägt er in ein Fahrtenbuch ein. In jeder Zeile stehen Datum, Fahrzeug mit Kennzeichen und Modell, Name und Abteilung und die Kilometer.\n\nIm November will er wissen, wie viel jedes Fahrzeug gefahren ist. Die Auswertung zeigt vier Fahrzeuge. Der Transporter steht dreimal anders in der Liste: „Ford Transit“, „Ford Transit Custom“ und „K-WS12“ ohne Leerzeichen.\n\nHerr Okafor aus der Datenbankentwicklung sagt: „Wir bauen eine **Datenbank**. Vorher planen wir sie sauber. Dann steht jedes Fahrzeug nur einmal drin.“",
      "Die wheresoft GmbH unterhält drei Firmenfahrzeuge: einen VW ID.3, einen Škoda Octavia und einen Ford Transit. Der Vertrieb fährt damit zu Kundenterminen, der Support liefert Kassensysteme aus. Herr Schröder aus der Verwaltung betreut den Fuhrpark und führt das **Fahrtenbuch** als Tabellenkalkulation: Jede Zeile enthält Datum, Fahrzeug mit Kennzeichen und Modell, Fahrerin oder Fahrer mit Abteilung, Kilometer und Zweck.\n\nFür die Novemberabrechnung wertet er die Kilometer je Fahrzeug aus – und erhält vier Fahrzeuge. Der Transporter steht in drei Schreibweisen in der Liste. Hinzu kommen neue Wünsche: Wer darf welches Fahrzeug fahren? Wann war welches Fahrzeug in der Werkstatt?\n\nHerr Okafor aus der Datenbankentwicklung schlägt vor, eine **relationale Datenbank** zu entwerfen: „Erst der Plan, dann die Tabellen. Jede Angabe steht genau einmal drin.“"],
    material: [
      { typ: "tabelle", titel: "Fahrtenbuch November 2026 (Auszug)", head: D.FB_HEAD, rows: D.FB_ROWS },
      { typ: "mail", von: "Herr Schröder, Verwaltung", an: "Sie", betreff: "Fuhrpark – was die Datenbank können soll", text: [
        "Hallo,\n\ndas brauche ich:\n\n1. Jedes Fahrzeug und jede Person steht nur einmal drin.\n2. Ich sehe auf einen Blick, wer welche Fahrten gemacht hat.\n3. Ich weiß, wer welches Fahrzeug fahren darf – und seit wann.\n4. Jedes Fahrzeug hat eine Tankkarte.\n5. Die Werkstattaufträge kommen auch in die Datenbank.\n\nViele Grüße\nHerr Schröder",
        "Hallo,\n\nfür den Fuhrpark brauche ich Folgendes:\n\n1. Fahrzeuge und Mitarbeiter werden nur einmal gespeichert; Schreibfehler wie beim Transporter dürfen nicht mehr passieren.\n2. Zu jeder Fahrt ist klar, wer mit welchem Fahrzeug gefahren ist.\n3. Ich kann festhalten, wer welches Fahrzeug fahren darf und seit wann.\n4. Jedes Fahrzeug hat genau eine Tankkarte.\n5. Die Aufträge der Kfz-Service Brandt GmbH sollen ebenfalls in die Datenbank – ohne doppelte Angaben.\n\nViele Grüße\nHerr Schröder"] }],
    problem: ["Wie plant man eine Datenbank, in der jede Angabe nur einmal steht?", "Wie entwirft man eine Datenbank so, dass jede Angabe genau einmal gespeichert ist und sich die Daten nicht widersprechen können?"],
    auftrag: ["Sie planen die Fuhrpark-Datenbank in fünf Schritten: Liste zerlegen, einen Plan zeichnen, klären, wie viele zu wie vielen gehören, Tabellen festlegen, eine unordentliche Liste in Ordnung bringen. Danach entwerfen Sie allein eine Datenbank für Frau Demir.", "Entwerfen Sie die Fuhrpark-Datenbank in fünf Schritten: doppelte Angaben finden und die Liste zerlegen, einen Plan der Daten und ihrer Zusammenhänge zeichnen, klären, wie viele zu wie vielen gehören, aus dem Plan Tabellen ableiten und eine unübersichtliche Liste schrittweise bereinigen. In der Abnahme entwerfen Sie eigenständig die Schulungsdatenbank für Frau Demir."],
    fertig: [
      { id: "12.2-E01", t: "Die Probleme des Fahrtenbuchs sind benannt; die Liste ist in Tabellen zerlegt." },
      { id: "12.2-E02", t: "Mitarbeiter, Fahrt und Fahrzeug stehen in einem Plan der Datenbank." },
      { id: "12.2-E03", t: "Für jede Beziehung ist geklärt, wie viele zu wie vielen gehören, auch bei „darf fahren“." },
      { id: "12.2-E04", t: "Aus dem Plan sind Tabellen mit Schlüsseln geworden." },
      { id: "12.2-E05", t: "Die Werkstattliste ist so zerlegt, dass keine vermeidbare doppelte Angabe bleibt." },
      { id: "12.2-A5", t: "Frau Demir hat den Entwurf der Schulungsdatenbank abgenommen." }]
  };
  const blatt = {};
  blatt["12.2-E01"] = {
    neu: true,
    tls: ["Herr Schröder zeigt seine Auswertung: „Wir haben drei Fahrzeuge. Warum stehen hier vier?“ Der Transporter steht dreimal anders in der Liste. Heute finden Sie heraus, warum – und wie man es besser macht.",
      "Herr Schröder legt seine Novemberauswertung vor: „Wir haben drei Fahrzeuge – warum stehen hier vier?“ Der Transporter ist im Fahrtenbuch in drei Schreibweisen eingetragen. Heute untersuchen Sie, wie doppelt gespeicherte Angaben zu Widersprüchen führen, und zerlegen die Liste in Tabellen."],
    material: [{ typ: "tabelle", titel: "Auswertung November", head: ["**Fahrzeug laut Liste**", "**km im November**"], rows: [["K-WS 101 · VW ID.3", "84"], ["K-WS 12 · Ford Transit", "112"], ["K-WS 12 · Ford Transit Custom", "95"], ["K-WS12 · Ford Transit", "60"]] }],
    erkunden: ["Suchen Sie im Fahrtenbuch: Welche Angaben stehen mehrmals da? Wo passen sie nicht zusammen?", "Welche Angaben stehen im Fahrtenbuch mehrfach, und an welchen Stellen widersprechen sie sich?"],
    frage: ["Warum stimmt die Auswertung nicht?", "Warum führen mehrfach gespeicherte Angaben zu Widersprüchen – und wie vermeidet man sie?"],
    weg: ["Wir finden die doppelten Angaben und verteilen die Liste auf drei Tabellen.", "Wir benennen Redundanz und Anomalien und zerlegen das Fahrtenbuch in die Tabellen fahrt, fahrzeug und mitarbeiter mit Schlüsseln."],
    ideen: ["jedes Fahrzeug nur einmal aufschreiben", "eine Nummer für jedes Fahrzeug", "eine Liste für Fahrzeuge, eine für Fahrten"],
    fehler: { x: "Ein Teammitglied schlägt vor, das Fahrtenbuch so zu lassen und nur besser aufzupassen:", code: "fahrt (fahrtnr, datum, kennzeichen, modell, name, abteilung, km)", q: "Warum löst das das Problem nicht?", a: "Kennzeichen, Modell, Name und Abteilung stehen weiter bei jeder Fahrt. Jede Änderung muss an vielen Stellen gemacht werden – vergisst man eine, widersprechen sich die Daten wieder (Änderungsanomalie)." },
    kern: ["Steht eine Angabe mehrfach da, können sich die Daten widersprechen. Darum steht jede Angabe nur einmal in einer eigenen Tabelle.", "Redundanz (mehrfach gespeicherte Angaben) führt zu Anomalien und Inkonsistenz. Eine Datenbank verteilt die Angaben auf Tabellen und verbindet sie über Schlüssel."],
    praes: { 1: "A3", 2: "A6", 3: "A7" },
    cdt: { code: "Artikel a1 = new Artikel(2001, \"Barcode-Scanner\", 8, l1);\nArtikel a2 = new Artikel(2004, \"Handscanner\", 12, l1);\nl1.setOrt(\"Gütersloh\");", q: "Wie viele Stellen ändern sich durch setOrt? Was hat das mit dem Fahrtenbuch zu tun?", a: "Nur eine – das Lieferant-Objekt l1. Beide Artikel verweisen darauf. Genau das will auch die Datenbank: Jede Angabe steht einmal, andere verweisen darauf." }
  };
  blatt["12.2-E02"] = {
    neu: true,
    tls: ["Die Liste ist zerlegt. Herr Okafor sagt: „Bevor wir Tabellen bauen, zeichnen wir einen Plan.“ Auf dem Plan soll man sehen, welche Daten es gibt und wie sie zusammenhängen.",
      "Das Fahrtenbuch ist in Tabellen zerlegt – doch wie hängen sie zusammen? „Bevor wir eine einzige Tabelle anlegen, zeichnen wir einen Plan“, sagt Herr Okafor. Auf dem Plan soll das ganze Team sehen, welche Daten es gibt und wie Mitarbeiter, Fahrt und Fahrzeug zusammenhängen."],
    material: [{ typ: "notiz", von: "Herrn Okafor", text: ["**Was wir wissen:**\n– Ein Mitarbeiter hat persnr, Name und Abteilung.\n– Eine Fahrt hat fahrtnr, Datum, km und Zweck.\n– Ein Mitarbeiter unternimmt viele Fahrten.\n– Jede Fahrt unternimmt genau ein Mitarbeiter.",
      "**Fachliche Regeln:**\n– Ein Mitarbeiter wird durch persnr, Name und Abteilung beschrieben.\n– Eine Fahrt hat fahrtnr, Datum, Kilometer und Zweck.\n– Ein Mitarbeiter kann beliebig viele Fahrten unternehmen.\n– Jede Fahrt wird von genau einem Mitarbeiter unternommen."] }],
    erkunden: ["Welche Wörter in der Notiz sind „Dinge“? Welche sind Eigenschaften?", "Welche Begriffe der Notiz beschreiben Dinge, welche ihre Eigenschaften, welche eine Beziehung?"],
    frage: ["Wie zeichnet man den Plan einer Datenbank?", "Wie stellt man dar, welche Daten es gibt und wie sie zusammenhängen?"],
    weg: ["Wir zeichnen ein ER-Diagramm mit Rechtecken, Ellipsen und einer Raute.", "Wir zeichnen ein ER-Diagramm in vier Schritten und bestimmen die Kardinalität mit zwei Fragen."],
    ideen: ["Kästchen für die Dinge", "Linien zwischen den Kästchen", "an die Linie schreiben, wie viele"],
    fehler: { x: "So hat ein Teammitglied die Kardinalität eingetragen:", code: "Mitarbeiter  n ── unternimmt ── 1  Fahrt", q: "Was ist falsch?", a: "Die Kardinalitäten sind vertauscht. Ein Mitarbeiter unternimmt viele Fahrten – das n gehört zu Fahrt. Jede Fahrt hat genau einen Mitarbeiter – die 1 gehört zu Mitarbeiter." },
    kern: ["Ein ER-Diagramm zeigt Dinge, Eigenschaften und Beziehungen.", "Das ER-Diagramm zeigt Entitätstypen (Rechteck), Attribute (Ellipse) und Beziehungen (Raute) mit Kardinalitäten wie 1:n."],
    praes: { 1: "A3", 2: "A4", 3: "A6" },
    cdt: { code: "public class Artikel\n{\n    private int nummer;\n    private String bezeichnung;\n    private Lieferant lieferant;\n}", q: "Was davon wäre im ER-Diagramm ein Entitätstyp, was ein Attribut, was eine Beziehung?", a: "Artikel (und Lieferant) sind Entitätstypen, nummer und bezeichnung Attribute. Das Attribut lieferant ist die Beziehung zwischen Artikel und Lieferant." }
  };
  blatt["12.2-E03"] = {
    neu: true,
    tls: ["Herr Schröder fragt: „Wer darf eigentlich welches Fahrzeug fahren?“ Sabine Krüger darf zwei Fahrzeuge fahren. Den Transporter dürfen zwei Personen fahren. Auch das soll in den Plan.",
      "„Wer darf eigentlich welches Fahrzeug fahren – und seit wann?“, fragt Herr Schröder. Sabine Krüger darf zwei Fahrzeuge fahren, den Transporter dürfen zwei Personen fahren. Mit 1:n lässt sich das nicht darstellen. Und auch das Datum „seit“ muss irgendwo in den Plan."],
    material: [{ typ: "tabelle", titel: "Fahrberechtigungen (von Hand notiert)", head: ["**Mitarbeiter**", "**darf fahren**", "**seit**"], rows: [["Sabine Krüger", "VW ID.3", "01.03.2025"], ["Sabine Krüger", "Škoda Octavia", "01.03.2025"], ["Murat Aydın", "Ford Transit", "15.06.2024"], ["Lena Vogt", "VW ID.3", "01.09.2026"], ["Paul Richter", "Ford Transit", "10.10.2026"]] }],
    erkunden: ["Wie viele Fahrzeuge darf eine Person fahren? Wie viele Personen ein Fahrzeug?", "Bestimmen Sie für Mitarbeiter und Fahrzeug beide Richtungen: Wie viele … je …? Wohin gehört das Datum „seit“?"],
    frage: ["Wie zeigt der Plan, wer welches Fahrzeug fahren darf – und seit wann?", "Wie stellt man im Plan dar, wer welches Fahrzeug fahren darf – und wohin gehört das Datum „seit“?"],
    weg: ["Wir bestimmen die Kardinalität mit zwei Fragen und hängen „seit“ an die Raute.", "Wir unterscheiden 1:1, 1:n und n:m mit zwei Fragen, zeichnen das Gesamtmodell des Fuhrparks und modellieren „seit“ als Beziehungsattribut."],
    ideen: ["in beide Richtungen „viele“", "das Datum gehört zu beiden zusammen", "eine eigene Liste der Berechtigungen"],
    fehler: { x: "So hat ein Teammitglied „seit“ modelliert:", code: "Mitarbeiter (persnr, name, abteilung, seit)", q: "Warum passt „seit“ hier nicht?", a: "Sabine Krüger darf zwei Fahrzeuge fahren – eventuell seit verschiedenen Tagen. Beim Mitarbeiter ist aber nur ein Datum möglich. „seit“ hängt von Mitarbeiter **und** Fahrzeug ab und gehört an die Beziehung." },
    kern: ["Es gibt 1:1, 1:n und n:m. Zwei Fragen zeigen, welche es ist.", "Die Kardinalität (1:1, 1:n, n:m) ergibt sich aus zwei Fragen in beide Richtungen. Angaben, die von beiden Seiten abhängen, sind Beziehungsattribute."],
    praes: { 1: "A2", 2: "A3", 3: "A6" },
    cdt: { code: "ArrayList<Artikel> liste = new ArrayList<Artikel>();\nliste.add(a1);\nliste.add(a2);", q: "Ein Lager hat viele Artikel. Welche Kardinalität hätte Lager – Artikel, wenn jeder Artikel in genau einem Lager liegt?", a: "1:n – ein Lager hat viele Artikel, jeder Artikel liegt in genau einem Lager. In Java steht dafür die ArrayList im Lager." }
  };
  blatt["12.2-E04"] = {
    neu: true,
    tls: ["Das ER-Modell ist fertig. Aber die Datenbank kennt keine Rauten, nur Tabellen. Herr Okafor fragt: „Wo kommt ‚seit‘ hin?“ Heute machen Sie aus dem Plan Tabellen.",
      "Das ER-Modell des Fuhrparks steht. Eine Datenbank speichert aber keine Rechtecke und Rauten, sondern nur Tabellen. „Wo landet eigentlich ‚seit‘?“, fragt Herr Okafor. Heute machen Sie aus dem Plan Tabellen."],
    material: [],
    erkunden: ["Welche Teile hat das ER-Modell? Was davon könnte eine Tabelle werden?", "Welche Elemente enthält das ER-Modell, und wie könnten sie in Tabellen abgebildet werden?"],
    frage: ["Wie wird aus dem ER-Modell eine Tabelle?", "Wie wird aus dem ER-Modell des Fuhrparks eine Datenbank aus Tabellen – und wo landet „seit“?"],
    weg: ["Wir wenden drei Regeln an: Entitätstyp, 1:n, n:m.", "Wir wenden drei Regeln an (Entitätstyp → Tabelle, 1:n → Fremdschlüssel auf der n-Seite, n:m → eigene Tabelle) und schlagen über Fremdschlüssel nach."],
    ideen: ["jedes Rechteck eine Tabelle", "die Nummer der anderen Tabelle mitspeichern", "für „darf fahren“ eine eigene Tabelle"],
    fehler: { x: "So hat ein Teammitglied die Beziehung Fahrt – Fahrzeug umgesetzt:", code: "fahrzeug (fahrzeugnr, kennzeichen, modell, ↑fahrtnr)", q: "Was ist falsch?", a: "Der Fremdschlüssel steht auf der 1-Seite. Ein Fahrzeug hat viele Fahrten – in eine Spalte passt nur eine fahrtnr. Richtig: fahrzeugnr als Fremdschlüssel in fahrt." },
    kern: ["Jeder Entitätstyp wird eine Tabelle. Bei 1:n geht der Fremdschlüssel zu den Vielen. n:m bekommt eine eigene Tabelle.", "Drei Regeln: Entitätstyp → Tabelle mit Primärschlüssel; 1:n → Fremdschlüssel auf der n-Seite; n:m → eigene Tabelle mit beiden Schlüsseln und den Beziehungsattributen."],
    praes: { 1: "A2", 2: "A3", 3: "A6" },
    cdt: { code: "Artikel a = lager.suche(2004);\nSystem.out.println(a.getLieferant().getOrt());", q: "Über welchen Weg kommt das Programm an den Ort des Lieferanten?", a: "suche liefert den Artikel, getLieferant() den verknüpften Lieferanten, getOrt() dessen Ort. In der Datenbank geht das genauso über den Fremdschlüssel." }
  };
  blatt["12.2-E05"] = {
    neu: true,
    tls: ["Die Werkstatt schickt alle Aufträge in einer Liste. Der Ölwechsel steht zweimal mit Preis drin. Jetzt wird er teurer. Heute bringen Sie die Liste Schritt für Schritt in Ordnung.",
      "Die Kfz-Service Brandt GmbH schickt alle Werkstattaufträge in einer einzigen Liste – mehrere Leistungen in einem Feld, Preise und Fahrzeugdaten mehrfach. Ausgerechnet jetzt wird der Ölwechsel teurer. Heute bringen Sie die Liste Schritt für Schritt in Ordnung."],
    material: [{ typ: "tabelle", titel: "Werkstattliste der Kfz-Service Brandt GmbH", head: D.WL_HEAD, rows: D.WL_ROWS }],
    erkunden: ["Was ist an der Werkstattliste anders als an einer guten Tabelle?", "Welche Felder enthalten mehrere Werte, welche Angaben stehen mehrfach in der Liste?"],
    frage: ["Wie bringt man die Liste Schritt für Schritt in Ordnung?", "Wie prüft man eine Tabelle systematisch und zerlegt sie, bis keine vermeidbare Redundanz mehr bleibt?"],
    weg: ["Wir gehen drei Prüffragen durch: 1., 2. und 3. Normalform.", "Wir prüfen mit den Fragen der 1., 2. und 3. Normalform und zerlegen die Liste in auftrag, leistung, auftragsposition und fahrzeug."],
    ideen: ["eine Zeile pro Leistung", "Preise nur einmal speichern", "Fahrzeugdaten wieder in die Tabelle fahrzeug"],
    fehler: { x: "So hat ein Teammitglied die Positionen gespeichert:", code: "leistung (leistungsnr, bezeichnung, preis, menge)", q: "Was ist falsch?", a: "Die Menge hängt nicht nur von der Leistung ab, sondern auch vom Auftrag (Wie oft in **diesem** Auftrag?). Sie gehört in auftragsposition (↑auftragsnr, ↑leistungsnr, menge)." },
    kern: ["1. NF: ein Wert pro Feld. 2. NF: alles hängt vom ganzen Schlüssel ab. 3. NF: nichts hängt von einem anderen Nicht-Schlüssel ab.", "Normalisierung: 1. NF – atomare Werte; 2. NF – volle Abhängigkeit vom Primärschlüssel; 3. NF – keine transitiven Abhängigkeiten."],
    praes: { 1: "A2", 2: "A4", 3: "A7" },
    cdt: { code: "fahrt (fahrtnr, datum, km, zweck, ↑persnr, ↑fahrzeugnr)", q: "Welche Regel steckt hinter den zwei Fremdschlüsseln?", a: "Regel 2: Mitarbeiter – Fahrt und Fahrzeug – Fahrt sind 1:n. Der Fremdschlüssel geht jeweils zu den Vielen, also in fahrt." }
  };
  blatt["12.2-A5"] = {
    neu: true,
    tls: ["Abnahme: Frau Demir aus der Personalentwicklung plant die Schulungen in einer Liste. Sie entwerfen allein eine Datenbank dafür und erklären ihr, warum sie besser ist.",
      "Abnahme: Frau Demir aus der Personalentwicklung verwaltet die Schulungen bisher in einer Liste – mit allen bekannten Problemen. Sie entwerfen eigenständig die Schulungsdatenbank, vom ER-Modell bis zur 3. Normalform, und begründen ihr gegenüber Redundanzfreiheit und Konsistenz. In Reihe 6 wird diese Datenbank gebaut."],
    material: [],
    erkunden: ["Was ist an Frau Demirs Liste schlecht?", "Welche Probleme der Liste kennen Sie schon aus dem Fahrtenbuch und der Werkstattliste?"],
    frage: ["Wie entwerfe ich allein eine Datenbank?", "Wie gehe ich beim Datenbankentwurf eigenständig von der Liste bis zur 3. Normalform vor?"],
    weg: ["Wir gehen die Schritte der Reihe durch und prüfen mit der Checkliste.", "Wir analysieren die Liste, erstellen das ER-Modell, leiten das Relationenmodell ab und prüfen es mit der Checkliste."],
    ideen: ["in den Schritten der Reihe vorgehen", "mit der Checkliste prüfen"],
    fehler: { x: "Ein Entwurf:", code: "kurs (kursnr, titel, beginn, tage, raumnr, teilnehmernr)", q: "Was stimmt nicht?", a: "Teilnehmer – Kurs ist n:m. Mit teilnehmernr in kurs kann ein Kurs nur einen Teilnehmer haben. Die Buchungen brauchen eine eigene Tabelle buchung (↑kursnr, ↑teilnehmernr, gebucht_am)." },
    kern: ["Ein guter Entwurf speichert jede Angabe einmal.", "Ein Datenbankentwurf ist gut, wenn jede Angabe genau einmal gespeichert ist (redundanzfrei) und die Tabellen über Schlüssel widerspruchsfrei verbunden sind (konsistent)."],
    praes: { 1: "A2", 2: "A4", 3: "A6" } // Version 13 (Befund 1): Basis präsentiert eine Basis-Aufgabe (vorher A3, Standard)
  };
  return { haupt: haupt, blatt: blatt };
};
