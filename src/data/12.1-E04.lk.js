/* 12.1-E04 – Hinweise für die Lehrkraft */
window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-E04"] = {
 "ziel": "Die Lernenden lesen Eingaben zur Laufzeit mit dem Scanner ein und erweitern das Rechnungsprogramm nach dem EVA-Prinzip.",
 "ablauf": [
  {
   "l": "Einstieg",
   "m": 8,
   "so": "Partnerarbeit",
   "x": "E-Mail „Betrag ändern?“ und Code-Ausschnitt: Welche Zeile müsste man ändern?"
  },
  {
   "l": "Code des Tages, Anknüpfen",
   "m": 10,
   "so": "Partnerarbeit",
   "x": "Code des Tages erklären, Vorwissen aktivieren, Selbsteinschätzung."
  },
  {
   "l": "Information",
   "m": 17,
   "so": "Plenum",
   "x": "EVA, Scanner in vier Schritten, Programm am Beamer mit Eingabe 350 starten, Stolperfallen zeigen."
  },
  {
   "l": "Erarbeitung",
   "m": 35,
   "so": "Partnerarbeit mit Rollen",
   "x": "Aufgaben 1–6; 3 und 5 am Rechner im Projekt wheresoft-rechnung."
  },
  {
   "l": "Auswertung, Sicherung, Reflexion",
   "m": 20,
   "so": "Plenum",
   "x": "Präsentation (Basis: Aufgabe 3, sonst Aufgabe 5: nextLine-Falle), Fehler der Stunde, Blitzcheck, Exit-Ticket."
  }
 ],
 "kopien": "Keine; bei Bedarf Druckfassung über „Drucken“.",
 "vorbereitung": "Beamer. Programmiert wird im Code-Fenster von ByteBach (BlueJ-Anleitungen: BlueJ-Ecke).",
 "stolpersteine": "Vorab auf einem Schulrechner testen, ob nextDouble() Komma oder Punkt erwartet (hängt an der Ländereinstellung des Rechners). import vergessen. Falsches Dezimalzeichen bei der Eingabe (InputMismatchException). nextLine nach nextInt liest leere Zeile. int netto = sc.nextDouble().",
 "qa": []
};
