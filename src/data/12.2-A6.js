/* 12.2-A6 – Abnahme (erzeugt mit tools/make_abnahme.js) */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.2-A6"] = {
 "situation": "Abnahme: Herr Okafor will Testfälle sehen.",
 "ziel": "Sie formulieren für jeden Testfall die passende SQL-Anweisung, führen sie aus und erklären sie.",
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
  "Ich kann eine Tabelle mit Primär- und Fremdschlüssel anlegen.",
  "Ich kann Datensätze einfügen, ändern und löschen.",
  "Ich kann Abfragen mit WHERE und ORDER BY formulieren."
 ],
 "begriffe": [
  "Primärschlüssel",
  "Fremdschlüssel",
  "Datensatz"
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
   "title": "Die Datenbank wheresoft",
   "blocks": [
    {
     "t": "code",
     "title": "Relationenmodell der Datenbank wheresoft",
     "code": "kunde (kundennr, firma, plz, ort)\nartikel (artikelnr, bezeichnung, kategorie, preis)\nrechnung (rechnungsnr, datum, status, ↑kundennr)\nrechnungsposition (↑rechnungsnr, ↑artikelnr, menge)"
    },
    {
     "t": "p",
     "x": "Primärschlüssel stehen vorne (im Heft unterstreichen), ↑ markiert einen Fremdschlüssel. Die Daten kennen Sie vom Datenblatt. Jede Aufgabe startet mit dem ursprünglichen Datenbestand."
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
      "Die Datenbank und eine neue Tabelle lassen sich mit SQL anlegen.",
      "Neue Datensätze lassen sich einfügen.",
      "Datensätze lassen sich gezielt ändern und löschen, ohne andere zu treffen.",
      "Abfragen zeigen genau die gewünschten Spalten und Zeilen, sortiert und gefiltert."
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
   "title": "Testfall: Tabelle anlegen",
   "min": 8,
   "vh": [
    3
   ],
   "afb": "I",
   "x": "Die wheresoft GmbH speichert künftig ihre Lieferanten: Lieferantennummer (ganze Zahl, Primärschlüssel), Firma (Text bis 60 Zeichen, Pflicht) und Ort (Text bis 40 Zeichen).",
   "items": [
    {
     "id": "a",
     "type": "sql",
     "q": "Legen Sie die Tabelle lieferant an.",
     "solution": "CREATE TABLE lieferant (\n  lieferantnr INTEGER PRIMARY KEY,\n  firma VARCHAR(60) NOT NULL,\n  ort VARCHAR(40)\n);"
    }
   ],
   "hints": [
    "CREATE TABLE name ( spalte DATENTYP, … );",
    "Primärschlüssel: `lieferantnr INTEGER PRIMARY KEY`, Pflichtfeld: `NOT NULL`."
   ],
   "solution": [
    {
     "t": "code",
     "code": "CREATE TABLE lieferant (\n  lieferantnr INTEGER PRIMARY KEY,\n  firma VARCHAR(60) NOT NULL,\n  ort VARCHAR(40)\n);"
    }
   ]
  },
  {
   "id": "A3",
   "nr": "3",
   "tier": "basis",
   "title": "Testfälle: einfügen, ändern, löschen",
   "min": 12,
   "vh": [
    3
   ],
   "afb": "I",
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Neuer Kunde: 108, Kiosk Ecke, 59065 Hamm.",
     "solution": "INSERT INTO kunde VALUES (108, 'Kiosk Ecke', '59065', 'Hamm');"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Die Bäckerei Sonnenschein (101) zieht nach 53113 Bonn.",
     "solution": "UPDATE kunde SET plz = '53113', ort = 'Bonn' WHERE kundennr = 101;"
    },
    {
     "id": "c",
     "type": "sql",
     "lbl": "c",
     "q": "Rechnung 1010 wird storniert. Löschen Sie zuerst ihre Positionen, dann die Rechnung.",
     "solution": "DELETE FROM rechnungsposition WHERE rechnungsnr = 1010;\nDELETE FROM rechnung WHERE rechnungsnr = 1010;"
    }
   ],
   "hints": [
    "INSERT INTO tabelle VALUES (…); – Texte in einfachen Anführungszeichen.",
    "Bei UPDATE und DELETE nie das WHERE vergessen, sonst trifft es alle Zeilen."
   ],
   "solution": [
    {
     "t": "code",
     "code": "INSERT INTO kunde VALUES (108, 'Kiosk Ecke', '59065', 'Hamm');\nUPDATE kunde SET plz = '53113', ort = 'Bonn' WHERE kundennr = 101;\nDELETE FROM rechnungsposition WHERE rechnungsnr = 1010;\nDELETE FROM rechnung WHERE rechnungsnr = 1010;"
    }
   ]
  },
  {
   "id": "A4",
   "nr": "4",
   "tier": "standard",
   "title": "Testfälle: Abfragen",
   "min": 12,
   "vh": [
    3
   ],
   "afb": "II",
   "items": [
    {
     "id": "a",
     "type": "sql",
     "lbl": "a",
     "q": "Firma und Ort aller Kunden aus Köln.",
     "solution": "SELECT firma, ort FROM kunde WHERE ort = 'Köln';"
    },
    {
     "id": "b",
     "type": "sql",
     "lbl": "b",
     "q": "Bezeichnung und Preis aller Artikel unter 200 Euro, vom billigsten zum teuersten.",
     "solution": "SELECT bezeichnung, preis FROM artikel WHERE preis < 200 ORDER BY preis;"
    },
    {
     "id": "c",
     "type": "sql",
     "lbl": "c",
     "q": "Alle offenen Rechnungen (alle Spalten), die neueste zuerst.",
     "solution": "SELECT * FROM rechnung WHERE status = 'offen' ORDER BY datum DESC;"
    }
   ],
   "hints": [
    "SELECT Spalten FROM Tabelle WHERE Bedingung ORDER BY Spalte;",
    "Absteigend sortieren: DESC."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT firma, ort FROM kunde WHERE ort = 'Köln';\nSELECT bezeichnung, preis FROM artikel WHERE preis < 200 ORDER BY preis;\nSELECT * FROM rechnung WHERE status = 'offen' ORDER BY datum DESC;"
    }
   ]
  },
  {
   "id": "A5",
   "nr": "5",
   "tier": "standard",
   "title": "Rückfragen von Herrn Okafor",
   "min": 10,
   "vh": [
    5
   ],
   "afb": "III",
   "pa": true,
   "items": [
    {
     "id": "a",
     "type": "open",
     "lbl": "a",
     "q": "Erklären Sie Ihrer Partnerin oder Ihrem Partner die Anweisung aus Aufgabe 3 b Wort für Wort."
    },
    {
     "id": "b",
     "type": "open",
     "lbl": "b",
     "q": "Warum müssen in Aufgabe 3 c zuerst die Positionen gelöscht werden?"
    },
    {
     "id": "c",
     "type": "open",
     "lbl": "c",
     "q": "Ein Kollege schreibt `DELETE FROM rechnung;`. Nehmen Sie Stellung."
    }
   ],
   "hints": [
    "Worauf verweist der Fremdschlüssel rechnungsnr in rechnungsposition?",
    "Was fehlt dem Befehl des Kollegen?"
   ],
   "solution": [
    {
     "t": "ul",
     "items": [
      "a) UPDATE ändert Datensätze in der Tabelle kunde. SET legt die neuen Werte für plz und ort fest. WHERE kundennr = 101 sorgt dafür, dass nur die Bäckerei Sonnenschein geändert wird.",
      "b) Die Positionen verweisen über den Fremdschlüssel auf die Rechnung. Würde man die Rechnung zuerst löschen, zeigten die Positionen ins Leere; die Datenbank verweigert das (referenzielle Integrität).",
      "c) Ohne WHERE werden alle Rechnungen gelöscht. Das ist fast nie gewollt; richtig wäre eine Bedingung, z. B. WHERE rechnungsnr = 1010."
     ]
    }
   ]
  },
  {
   "id": "A6",
   "nr": "6",
   "tier": "experte",
   "title": "Testfall mit zwei Bedingungen",
   "min": 6,
   "vh": [
    3
   ],
   "afb": "II",
   "items": [
    {
     "id": "a",
     "type": "sql",
     "q": "Bezeichnung aller Hardware-Artikel, die mehr als 150 Euro kosten.",
     "solution": "SELECT bezeichnung FROM artikel WHERE kategorie = 'Hardware' AND preis > 150;"
    }
   ],
   "hints": [
    "Zwei Bedingungen verbinden Sie mit AND."
   ],
   "solution": [
    {
     "t": "code",
     "code": "SELECT bezeichnung FROM artikel WHERE kategorie = 'Hardware' AND preis > 150;"
    }
   ]
  }
 ],
 "quiz": [
  {
   "type": "mc",
   "q": "Was passiert bei `DELETE FROM kunde;` ohne WHERE?",
   "opts": [
    "Alle Kunden werden gelöscht.",
    "Nichts.",
    "Nur der erste Kunde wird gelöscht.",
    "Die Tabelle wird umbenannt."
   ],
   "a": [
    0
   ],
   "expl": "Ohne WHERE gilt der Befehl für alle Zeilen."
  },
  {
   "type": "mc",
   "q": "Welche Anweisung ändert vorhandene Daten?",
   "opts": [
    "INSERT",
    "UPDATE",
    "SELECT",
    "CREATE"
   ],
   "a": [
    1
   ],
   "expl": "UPDATE … SET … WHERE …"
  },
  {
   "type": "mc",
   "q": "Was bewirkt ORDER BY preis DESC?",
   "opts": [
    "sortiert vom teuersten zum billigsten",
    "sortiert vom billigsten zum teuersten",
    "zeigt nur den teuersten",
    "löscht den Preis"
   ],
   "a": [
    0
   ],
   "expl": "DESC: absteigend."
  }
 ],
 "reflexion": {
  "q": "Welche Rückfrage des Auftraggebers konnten Sie sicher beantworten, bei welcher haben Sie gezögert? Was arbeiten Sie bis zur nächsten Stunde nach?",
  "a": "Individuell. Erwartet wird eine konkrete Rückfrage oder ein Fachbegriff und ein konkreter Schritt zum Nacharbeiten."
 },
 "bild": {
  "id": "IMG-12.2-A6-01",
  "alt": "Ein Datenbankentwickler und ein Auszubildender prüfen eine Datenbank mit einer Checkliste.",
  "cap": "Abnahme: Jeder Testfall wird an der Datenbank geprüft.",
  "prompt": "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD9E1), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: In einem Büro mit Serverschrank im Hintergrund stehen ein Datenbankentwickler und ein Auszubildender vor einem großen Bildschirm. Darauf ist ein stilisierter Datenbank-Zylinder zu sehen, aus dem drei kleine Tabellen-Raster herausragen. Daneben schwebt eine Checkliste mit mehreren grünen Häkchen und einem roten Kreuz. Der Auszubildende tippt auf einer Tastatur, der Entwickler zeigt auf das rote Kreuz (ein Testfall muss noch nachgebessert werden). Alle Personen sind divers dargestellt (Alter, Geschlecht, Herkunft). WICHTIG: keinerlei Text, Buchstaben, Ziffern, Zahlen oder Logos im Bild, auch nicht auf Bildschirmen, Papieren oder Schildern. Querformat 16:9."
 }
};
