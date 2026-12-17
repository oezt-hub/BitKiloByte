/* 12.1-E15 – Hinweise für die Lehrkraft */
window.LEHRKRAFT = window.LEHRKRAFT || {};
window.LEHRKRAFT["12.1-E15"] = {
 "ziel": "Die Lernenden verwalten Artikel in einer ArrayList, durchlaufen sie mit for-each und berechnen Gesamtbestand und Anzahl knapper Artikel.",
 "ablauf": [
  {
   "l": "Einstieg",
   "m": 8,
   "so": "Partnerarbeit",
   "x": "Herr Lindner nimmt neue Artikel ins Sortiment – das Array aus der letzten Stunde ist voll."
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
   "x": "ArrayList anlegen (import, new, add, size, get), for-each, Klasse Lager mit gesamtBestand()."
  },
  {
   "l": "Erarbeitung",
   "m": 35,
   "so": "Partnerarbeit mit Rollen",
   "x": "Basis: Aufgaben 1–3 (Sortieren, Vorhersage, BlueJ). Standard: 4–6. Experte: 7 und 8."
  },
  {
   "l": "Auswertung, Sicherung, Reflexion",
   "m": 20,
   "so": "Plenum",
   "x": "Präsentation (Basis: Aufgabe 3, sonst Aufgabe 6), Fehler der Stunde (Liste im Konstruktor nicht angelegt), Kernsatz, Blitzcheck, Exit-Ticket."
  }
 ],
 "kopien": "Keine; bei Bedarf Druckfassung über „Drucken“.",
 "vorbereitung": "BlueJ, Beamer. Projekt „wheresoft-lager“ aus E13 weiterverwenden; wer es nicht hat, übernimmt Lieferant und Artikel aus der Information von E13.",
 "stolpersteine": "import vergessen. Liste im Konstruktor nicht mit new angelegt (NullPointerException). Klammern hinter new ArrayList<Artikel> vergessen. Strichpunkt statt Doppelpunkt in for-each. a.bestand statt a.getBestand(). return in der Schleife.",
 "qa": []
};
