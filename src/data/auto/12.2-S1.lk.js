window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.2-S1"] = {
"auto": true,
"ablauf": [
{
"l": "Einweisung",
"m": 5,
"so": "Plenum / Einzelarbeit",
"x": "Arbeitsweise und Ruhe-Regel klären. Die Klausurschreibenden sitzen getrennt."
},
{
"l": "Aufwärmen und Spickzettel lesen",
"m": 15,
"so": "Einzelarbeit / Partnerarbeit",
"x": ""
},
{
"l": "Stationen 1 bis 7 in Einzelarbeit, leise Partnerhilfe ist erlaubt",
"m": 55,
"so": "Einzelarbeit / Partnerarbeit",
"x": "Stationen 8 und 9 für Schnelle."
},
{
"l": "Selbstkontrolle mit dem ausliegenden Lösungsblatt und Checkliste",
"m": 15,
"so": "Plenum / Einzelarbeit",
"x": ""
}
],
"qa": [],
"pool": [
{
"id": "12.2-S1-A1",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Begriffe**. Betrachten Sie die Tabelle lieferant.\na) Wie viele Datensätze und wie viele Attribute hat die Tabelle?\nb) Welches Attribut ist der Primärschlüssel?\nc) Notieren Sie die Tabelle in Kurzschreibweise.",
"loesung": "a) 3 Datensätze und 3 Attribute. b) lieferantnr c) lieferant(lieferantnr, firma, ort)",
"eh": [
{
"p": 1,
"x": "a) 3 Datensätze und 3 Attribute."
},
{
"p": 1,
"x": "b) lieferantnr"
},
{
"p": 1,
"x": "c) lieferant(lieferantnr, firma, ort)"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-S1-A2",
"afb": "I",
"p": 3,
"type": "open",
"q": "**Anomalien**. Bisher stehen alle Bestellungen in einer Liste mit den Spalten bestellnr, datum, lieferantfirma, lieferantort, artikel und menge. Schreiben Sie die passende Anomalie dahinter.\na) Die Bürowelt West zieht um. Der Ort wird nur in zwei von fünf Zeilen geändert.\nb) Der neue Lieferant Kassenprofi Süd lässt sich erst eintragen, wenn es eine Bestellung gibt.\nc) Die einzige Bestellung bei Bürowelt West wird gelöscht. Der Ort des Lieferanten ist danach nicht mehr bekannt.",
"loesung": "a) Änderungsanomalie b) Einfügeanomalie c) Löschanomalie",
"eh": [
{
"p": 1,
"x": "a) Änderungsanomalie"
},
{
"p": 1,
"x": "b) Einfügeanomalie"
},
{
"p": 1,
"x": "c) Löschanomalie"
}
],
"space": 130,
"auto": true
},
{
"id": "12.2-S1-A3",
"afb": "I",
"p": 5,
"type": "open",
"q": "**Kardinalitäten**. Schreiben Sie 1:1, 1:n oder n:m dahinter.\na) Ein Lieferant erhält mehrere Bestellungen. Eine Bestellung geht an genau einen Lieferanten.\nb) Eine Bestellung umfasst mehrere Artikel. Ein Artikel kommt in mehreren Bestellungen vor.\nc) In einem Schulungsraum stehen mehrere Geräte. Ein Gerät steht in genau einem Raum.\nd) Jeder Firmenwagen hat genau einen Stellplatz. Auf jedem Stellplatz steht genau ein Firmenwagen.\ne) Ein Kunde bucht mehrere Kurse. Ein Kurs wird von mehreren Kunden gebucht.",
"loesung": "a) 1:n b) n:m c) 1:n d) 1:1 e) n:m",
"eh": [
{
"p": 1,
"x": "a) 1:n"
},
{
"p": 1,
"x": "b) n:m"
},
{
"p": 1,
"x": "c) 1:n"
},
{
"p": 1,
"x": "d) 1:1"
},
{
"p": 1,
"x": "e) n:m"
}
],
"space": 190,
"auto": true
},
{
"id": "12.2-S1-A4",
"afb": "I",
"p": 4,
"type": "open",
"q": "**Ein ER-Diagramm lesen**. \na) Welche Entitätstypen gibt es?\nb) Nennen Sie die drei Schlüsselattribute.\nc) Lesen Sie die Beziehung „umfasst“ in beide Richtungen und schreiben Sie die zwei Sätze auf.\nd) Warum hängt das Attribut menge an der Raute und nicht am Artikel?",
"loesung": "a) Lieferant, Bestellung, Artikel b) lieferantnr, bestellnr, artikelnr c) Eine Bestellung umfasst mehrere Artikel. Ein Artikel kommt in mehreren Bestellungen vor. d) Die Menge hängt von der Bestellung und vom Artikel ab: Derselbe Artikel wird in jeder Bestellung in einer anderen Menge bestellt. Sie ist deshalb ein Beziehungsattribut.",
"eh": [
{
"p": 1,
"x": "a) Lieferant, Bestellung, Artikel"
},
{
"p": 1,
"x": "b) lieferantnr, bestellnr, artikelnr"
},
{
"p": 1,
"x": "c) Eine Bestellung umfasst mehrere Artikel. Ein Artikel kommt in mehreren Bestellungen vor."
},
{
"p": 1,
"x": "d) Die Menge hängt von der Bestellung und vom Artikel ab: Derselbe Artikel wird in jeder Bestellung in einer anderen Menge bestellt. Sie ist deshalb ein Beziehungsattribut."
}
],
"space": 160,
"auto": true
},
{
"id": "12.2-S1-A5",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Das Relationenmodell**. Überführen Sie das ER-Diagramm aus Station 4 in ein Relationenmodell. Notieren Sie alle Tabellen in Kurzschreibweise.",
"loesung": "Siehe Lösung im Blatt.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.2-S1-A6",
"afb": "II",
"p": 1,
"type": "open",
"q": "**Ein ER-Diagramm zeichnen**. In jedem Schulungsraum stehen mehrere Geräte (zum Beispiel Beamer und Rechner). Jedes Gerät steht in genau einem Raum. Zum Raum werden die Raumnummer und der Name gespeichert. Zum Gerät werden die Gerätenummer, die Bezeichnung und das Kaufdatum gespeichert.",
"loesung": "Erklärung: In einem Raum stehen mehrere Geräte, deshalb steht das n bei Gerät. Ein Gerät steht in genau einem Raum, deshalb steht die 1 bei Schulungsraum.",
"eh": [
{
"p": 1,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 70,
"auto": true
},
{
"id": "12.2-S1-A7",
"afb": "II",
"p": 2,
"type": "open",
"q": "**Die zweite Normalform**. Gegeben ist die Tabelle bestellposition(bestellnr, artikelnr, bezeichnung, menge).\na) Welches Attribut hängt nur von einem Teil des Schlüssels ab?\nb) Zerlegen Sie die Tabelle in zwei Tabellen.",
"loesung": "a) Die bezeichnung. Sie hängt nur von der artikelnr ab. b) artikel(artikelnr, bezeichnung) und bestellposition(bestellnr, ↑artikelnr, menge).",
"eh": [
{
"p": 1,
"x": "a) Die bezeichnung. Sie hängt nur von der artikelnr ab."
},
{
"p": 1,
"x": "b) artikel(artikelnr, bezeichnung) und bestellposition(bestellnr, ↑artikelnr, menge)."
}
],
"space": 100,
"auto": true
},
{
"id": "12.2-S1-A8",
"afb": "III",
"p": 2,
"type": "open",
"q": "**Die dritte Normalform**. Gegeben ist die Tabelle bestellung(bestellnr, datum, lieferantnr, lieferantfirma, lieferantort).\na) Warum ist die dritte Normalform verletzt?\nb) Zerlegen Sie die Tabelle.",
"loesung": "a) lieferantfirma und lieferantort hängen von der lieferantnr ab und nicht direkt von der bestellnr. Die lieferantnr ist in dieser Tabelle kein Schlüssel. Bei jeder Bestellung desselben Lieferanten stehen Firma und Ort erneut da. b) bestellung(bestellnr, datum, ↑lieferantnr) und lieferant(lieferantnr, firma, ort).",
"eh": [
{
"p": 1,
"x": "a) lieferantfirma und lieferantort hängen von der lieferantnr ab und nicht direkt von der bestellnr. Die lieferantnr ist in dieser Tabelle kein Schlüssel. Bei jeder Bestellung desselben Lieferanten stehen Firma und Ort erneut da."
},
{
"p": 1,
"x": "b) bestellung(bestellnr, datum, ↑lieferantnr) und lieferant(lieferantnr, firma, ort)."
}
],
"space": 100,
"auto": true
},
{
"id": "12.2-S1-A9",
"afb": "III",
"p": 4,
"type": "open",
"q": "**Daten eintragen**. Die Bestellung 9001 vom 05.04.2027 geht an den Lieferanten 501. Bestellt werden 10 Stück des Artikels 6 und 4 Stück des Artikels 7. Tragen Sie die Daten in die Tabellen Ihres Relationenmodells aus Station 5 ein. **bestellung** **bestellposition**",
"loesung": "**bestellung** **bestellposition**",
"eh": [
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
},
{
"p": 2,
"x": "vollständig und fachlich richtig (siehe Lösung)"
}
],
"space": 100,
"auto": true
}
],
"ziel": "Die Lernenden, die nicht mitschreiben, wenden Grundbegriffe, ER-Modell, Relationenmodell und Normalformen am Beispiel Bestellwesen selbstständig an und schätzen ihren Lernstand ein.",
"kopien": "Blatt S1 für alle Lernenden ohne Klausur. Die Seiten „Lösungen“ dieses Abschnitts (ohne Lehrkraft-Notiz) dreimal zum Auslegen.",
"vorbereitung": "Kein Rechner nötig. Die Klausur dauert 135 Minuten und reicht über die Doppelstunde hinaus: Aufsicht absprechen. Das Blatt nach der Stunde einsammeln oder wieder mitbringen lassen, es wird in der Rückgabe-Stunde (Blatt R) gebraucht."
};
