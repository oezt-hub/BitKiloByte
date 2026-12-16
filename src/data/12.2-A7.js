/* 12.2-A7 – Abnahme (erzeugt mit tools/make_abnahme.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-A7"] = {
 "situation": "Abnahme: Frau Lindner prüft den Monatsbericht.",
 "ziel": "Sie erstellen die Abfragen des Monatsberichts, prüfen ihre Ergebnisse und erklären jede Abfrage der Geschäftsführerin.",
 "ablauf": [
  {
   "k": "E",
   "l": "Code des Tages",
   "m": 5
  },
  {
   "k": "I",
   "l": "Ablauf der Abnahme",
   "m": 10
  },
  {
   "k": "A",
   "l": "Abnahme im Rollenspiel",
   "m": 55
  },
  {
   "k": "V",
   "l": "Übergabe im Plenum",
   "m": 12
  },
  {
   "k": "R",
   "l": "Mängelliste und Reflexion",
   "m": 8
  }
 ],
 "ichkann": [
  "Ich kann Kennzahlen mit COUNT, SUM und GROUP BY berechnen.",
  "Ich kann zwei Tabellen mit INNER JOIN verbinden.",
  "Ich kann mit LEFT JOIN Datensätze ohne Partner finden."
 ],
 "begriffe": [
  "Datensatz",
  "Fremdschlüssel"
 ],
 "info": [
  {
   "title": "So läuft die Abnahme",
   "blocks": [
    {
     "t": "p",
     "x": "Die Abnahme ist der Abschluss der Reihe. Sie **kontrollieren** das Produkt mit der Checkliste und **bewerten** Ihre Arbeit. Es gibt keine Note. Die Abnahme zeigt, was schon sitzt und was Sie nacharbeiten."
    },
    {
     "t": "ol",
     "items": [
      "**Testen:** Gehen Sie die Checkliste „Fertig ist es, wenn …“ durch.",
      "**Ausführen und prüfen:** Jeder Testfall ist eine SQL-Anweisung. ▶ Prüfen zeigt, ob das Ergebnis stimmt.",
      "**Übergeben:** Erklären Sie Ihre Anweisungen dem Auftraggeber in ganzen Sätzen.",
      "**Rückfragen beantworten:** Der Auftraggeber fragt nach, warum Sie etwas so gelöst haben.",
      "**Nachbessern:** Notieren Sie Mängel und beheben Sie sie."
     ]
    },
    {
     "t": "box",
     "kind": "tipp",
     "x": "So läuft eine Abnahme auch im Betrieb: Der Auftraggeber prüft das Produkt gegen die vereinbarten Anforderungen und bestätigt die Übergabe im **Abnahmeprotokoll**. Offene Mängel werden mit einem Termin nachgebessert."
    },
    {
     "t": "box",
     "kind": "merke",
     "x": "**Rollenspiel:** Eine Person ist Entwickler/in und stellt das Produkt vor. Die andere spielt den Auftraggeber, prüft mit der Checkliste und fragt nach. Nach jedem Abschnitt tauschen Sie die Rollen."
    }
   ]
  },
  {
   "title": "Der Monatsbericht",
   "blocks": [
    {
     "t": "code",
     "title": "Relationenmodell der Datenbank wheresoft",
     "code": "kunde (kundennr, firma, plz, ort)\nartikel (artikelnr, bezeichnung, kategorie, preis)\nrechnung (rechnungsnr, datum, status, ↑kundennr)\nrechnungsposition (↑rechnungsnr, ↑artikelnr, menge)"
    },
    {
     "t": "p",
     "x": "Frau Lindner möchte vier Kennzahlen. Jede Kennzahl ist eine Abfrage. ▶ Prüfen zeigt, ob Ihr Ergebnis stimmt."
    }
   ]
  }
 ],
 "aufgaben": [
  {
   "id": "A1",
   "nr": "1",
   "tier": "basis",
   "title": "Testen mit der Checkliste",
   "min": 8,
   "vh": [
    4
   ],
   "afb": "I",
   "x": "Prüfen Sie das Produkt Punkt für Punkt. Haken Sie nur ab, was Sie selbst getestet haben.",
   "items": [
    {
     "id": "a",
     "type": "check",
     "q": "Fertig ist es, wenn …",
     "list": [
      "Die Anzahl offener Rechnungen wird berechnet.",
      "Die Anzahl der Rechnungen je Kunde wird angezeigt.",
      "Offene Rechnungen erscheinen mit dem Namen der Firma.",
      "Kunden ohne Rechnung werden gefunden.",
      "Jede Abfrage lässt sich in ganzen Sätzen erklären."
     ]
    },
    {
     "id": "b",
     "type": "open",
     "q": "Mängelliste: Was fehlt oder funktioniert noch nicht?",
     "ph": "– …",
     "core": false
    }
   ],
   "hints": [
    "Testen heißt: ausprobieren und Ergebnis mit der Erwartung vergleichen, nicht nur hinschauen.",
    "Führen Sie jede Anweisung im SQL-Labor aus und vergleichen Sie das Ergebnis mit dem Datenblatt."
   ],
   "solution": [
    {
     "t": "p",
     "x": "Individuell. Jeder Punkt der Checkliste sollte durch einen Test belegt sein."
    }
   ]
  },
  {
   "id": "A2",
   "nr": "2",
   "tier": "basis",
   "title": "Kennzahlen 1 und 2",
   "min": 10,
   "vh": [
    3
   ],
   "afb": "I",
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Kennzahl 1: Wie viele Rechnungen sind offen?",
     "solution": "SELECT COUNT(*) FROM rechnung WHERE status = 'offen';"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Kennzahl 2: Wie viele Rechnungen hat jeder Kunde? (kundennr und Anzahl)",
     "solution": "SELECT kundennr, COUNT(*) FROM rechnung GROUP BY kundennr;"
    }
   ],
   "hints": [
    "COUNT(*) zählt Zeilen.",
    "Für eine Zahl je Kunde: GROUP BY kundennr."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT COUNT(*) FROM rechnung WHERE status = 'offen';\nSELECT kundennr, COUNT(*) FROM rechnung GROUP BY kundennr;"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "standard",
   "title": "Kennzahlen 3 und 4",
   "min": 14,
   "vh": [
    3
   ],
   "afb": "II",
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Kennzahl 3: Rechnungsnummer und Firma aller offenen Rechnungen.",
     "solution": "SELECT rechnung.rechnungsnr, kunde.firma\nFROM kunde INNER JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.status = 'offen';"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Kennzahl 4: Firmen, die noch nie eine Rechnung bekommen haben.",
     "solution": "SELECT kunde.firma\nFROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;"
    }
   ],
   "hints": [
    "Verbindungsbedingung: Primärschlüssel = Fremdschlüssel.",
    "Kunden ohne Partner: LEFT JOIN und IS NULL."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT rechnung.rechnungsnr, kunde.firma\nFROM kunde INNER JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.status = 'offen';\n\nSELECT kunde.firma\nFROM kunde LEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Den Bericht erklären",
   "min": 10,
   "vh": [
    4
   ],
   "afb": "II",
   "pa": true,
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Erklären Sie Kennzahl 2 Zeile für Zeile, so als säße Frau Lindner vor Ihnen."
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Erklären Sie die Verbindungsbedingung in Kennzahl 3."
    }
   ],
   "hints": [
    "Ohne Fachchinesisch beginnen, dann die Fachbegriffe nennen: Gruppe, Aggregatfunktion, Verbund.",
    "Welche Spalte ist Primärschlüssel, welche Fremdschlüssel?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) Die Abfrage nimmt alle Rechnungen, bildet für jede Kundennummer eine Gruppe und zählt in jeder Gruppe die Zeilen. Ergebnis: je Kunde eine Zeile mit der Anzahl seiner Rechnungen.",
      "b) Jede Rechnung wird mit dem Kunden verbunden, dessen Primärschlüssel kundennr dem Fremdschlüssel kundennr der Rechnung entspricht."
     ]
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Frau Lindner",
   "min": 8,
   "vh": [
    5
   ],
   "afb": "III",
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Warum findet Kennzahl 4 die Kunden nicht mit INNER JOIN?"
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Frau Lindner fragt: „Warum steht der Firmenname nicht einfach in der Tabelle rechnung?“ Antworten Sie ihr."
    }
   ],
   "hints": [
    "Was macht INNER JOIN mit Kunden ohne Rechnung?",
    "Denken Sie an Redundanz und Konsistenz."
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) INNER JOIN zeigt nur Paare, die zusammenpassen. Kunden ohne Rechnung haben keinen Partner und fallen weg. LEFT JOIN behält alle Kunden und setzt bei fehlender Rechnung NULL.",
      "b) Dann stünde der Name bei jeder Rechnung erneut (Redundanz). Ändert sich der Name, müsste man ihn überall ändern; vergisst man eine Stelle, widersprechen sich die Daten (Inkonsistenz)."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Umsatz je Rechnung",
   "min": 10,
   "vh": [
    3
   ],
   "afb": "III",
   "items": [
    {
     "id": "a",
     "type": "sql",
     "q": "Rechnungsnummer und Umsatz (Menge mal Preis, summiert) je Rechnung.",
     "solution": "SELECT rechnungsposition.rechnungsnr, SUM(rechnungsposition.menge * artikel.preis)\nFROM rechnungsposition INNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY rechnungsposition.rechnungsnr;"
    }
   ],
   "hints": [
    "Menge steht in rechnungsposition, Preis in artikel.",
    "SUM(menge * preis) mit GROUP BY rechnungsnr."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT rechnungsposition.rechnungsnr, SUM(rechnungsposition.menge * artikel.preis)\nFROM rechnungsposition INNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY rechnungsposition.rechnungsnr;"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was liefert `SELECT COUNT(*) FROM kunde;`?",
   "opts": [
    "eine Zahl: die Anzahl der Kunden",
    "alle Kunden",
    "die Summe der Kundennummern",
    "den ersten Kunden"
   ],
   "a": [
    0
   ],
   "expl": "COUNT zählt Zeilen."
  },
  {
   "type": "mc",
   "q": "Wozu dient GROUP BY?",
   "opts": [
    "Kennzahlen je Gruppe berechnen",
    "Tabellen verbinden",
    "Zeilen löschen",
    "sortieren"
   ],
   "a": [
    0
   ],
   "expl": "GROUP BY bildet Gruppen, Aggregatfunktionen rechnen je Gruppe."
  },
  {
   "type": "mc",
   "q": "Welche Kunden zeigt ein INNER JOIN von kunde und rechnung?",
   "opts": [
    "nur Kunden mit mindestens einer Rechnung",
    "alle Kunden",
    "nur Kunden ohne Rechnung",
    "keine"
   ],
   "a": [
    0
   ],
   "expl": "INNER JOIN zeigt nur passende Paare."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "bild": {
  "id": "IMG-12.2-A7-01",
  "alt": "Eine Auszubildende stellt der Geschäftsführerin einen Bericht mit Diagrammen vor.",
  "cap": "Abnahme: Die Geschäftsführerin prüft den Monatsbericht.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: Ein helles Chefbüro. Eine Geschäftsführerin sitzt am Schreibtisch und betrachtet aufmerksam einen ausgedruckten Bericht mit einem Balkendiagramm und einem Kreisdiagramm (ohne Beschriftung). Eine Auszubildende steht daneben und erklärt mit Handgeste. Hinter ihr ist auf einem Bildschirm ein Datenbank-Zylinder zu sehen, aus dem Pfeile in die Diagramme fließen. Stimmung: professionell, freundlich, ein wichtiger Termin. Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 }
};
