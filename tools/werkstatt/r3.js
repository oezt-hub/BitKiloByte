/* Problem-Werkstatt, Reihe 3 (Der Versandkostenrechner, Herr Nowak). Texte als [vereinfacht, standard].
   Neues Szenario seit 16.12.2026 – tls und frage kommen aus tools/reihen/r3.js, hier nur die Werkstatt (pw). */
module.exports = {
  "12.1-E10": {
    pw: {
      stolper: { q: ["Das Päckchen ans Café Morgenrot wog genau 2,0 kg. Laut Liste: bis 2 kg 4,50 €, sonst 7,50 €. Was hätte es kosten müssen?", "Das Päckchen an das Café Morgenrot wog genau 2,0 kg. Laut Preisliste kosten Sendungen bis 2 kg 4,50 €, schwerere 7,50 €. Welcher Betrag wäre richtig gewesen?"],
        opts: [["4,50 €, weil „bis 2 kg“ die 2 kg mit einschließt.", "4,50 € – „bis 2 kg“ schließt 2,0 kg mit ein."], "7,50 €, weil 2 kg schon zu schwer ist.", "6,00 €, der Mittelwert.", "Das kann man nicht sagen."], ok: 0,
        fb: ["Genau an der Grenze passieren die meisten Fehler. „Bis 2 kg“ heißt: 2 kg zählen noch dazu.", "An Grenzen entstehen die meisten Fehler. „Bis 2 kg“ heißt „höchstens 2 kg“ – 2,0 kg gehören noch zum günstigen Preis."] },
      start: ["Wenn …, dann …, sonst …", "Das Programm müsste prüfen, ob …, und dann …"],
      anstoss: [["Welche Frage muss das Programm zu jeder Sendung stellen?", "Welche Ja-nein-Frage muss das Programm zu jeder Sendung beantworten?"],
        ["Wie formulieren Sie „bis 2 kg“ als Vergleich?", "Wie lässt sich „bis 2 kg“ als Vergleich mit dem Gewicht ausdrücken?"]],
      ideen: [
        { x: "Herr Nowak soll sich die Grenze besser merken.", k: ["Bleibt fehleranfällig. Bei vielen Sendungen vertut man sich wieder.", "Bleibt fehleranfällig – bei vielen Sendungen am Tag passiert der Fehler wieder."] },
        { x: ["Das Programm prüft: Ist das Gewicht höchstens 2 kg? Wenn ja, 4,50 €, sonst 7,50 €.", "Das Programm prüft eine Bedingung: Gewicht höchstens 2 kg? Wenn ja 4,50 €, sonst 7,50 €."], k: ["Genau. Eine Frage, zwei Antworten.", "Genau: eine Bedingung, zwei mögliche Wege."] },
        { x: "Für jedes mögliche Gewicht den Preis einzeln eintragen.", k: ["Es gibt unendlich viele Gewichte, zum Beispiel 1,37 kg.", "Gewichte sind Kommazahlen – es gibt unendlich viele davon."] },
        { x: "Immer 7,50 € nehmen, dann ist es nie zu wenig.", k: ["Dann zahlen Kunden zu viel. Das gibt Ärger.", "Dann zahlen Kunden zu viel – das führt zu Reklamationen."] }],
      passt: 1,
      bruecke: ["„Wenn …, dann …, sonst …“ heißt in Java **if** und **else**: `if (gewicht <= 2) { … } else { … }`. Das nennt man **Verzweigung**.",
        "„Wenn – dann – sonst“ heißt in Java `if` und `else`: `if (gewicht <= 2) { … } else { … }`. Diese Kontrollstruktur heißt **Verzweigung**."]
    }
  },
  "12.1-E11": {
    pw: {
      stolper: { q: ["Ein Teammitglied prüft zuerst `gewicht <= 31.5`, dann `gewicht <= 10`, dann `gewicht <= 2`. Was kostet 1 kg?", "Ein Teammitglied prüft die Stufen in der Reihenfolge `<= 31.5`, `<= 10`, `<= 2`. Welchen Preis bekommt eine Sendung mit 1 kg?"],
        opts: ["4,50 €", "7,50 €", ["12,00 €, weil schon die erste Bedingung stimmt.", "12,00 € – schon die erste Bedingung ist wahr."], "gar keinen"], ok: 2,
        fb: ["1 ist kleiner als 31,5. Darum greift schon die erste Stufe. Die Reihenfolge ist wichtig.", "1 <= 31,5 ist bereits wahr, alle weiteren Stufen werden übersprungen. Die Reihenfolge der Bedingungen entscheidet."] },
      start: ["Zuerst prüft man …, dann …", "Für die Versandart könnte man …"],
      anstoss: [["Mit welcher Grenze sollte man anfangen?", "Mit welcher Grenze sollte die Prüfung beginnen, damit jede Sendung in der richtigen Stufe landet?"],
        ["Bei der Versandart gibt es nur S, E und A. Braucht man dafür Vergleiche wie „kleiner als“?", "Die Versandart hat genau drei feste Werte. Braucht man dafür Bereichsvergleiche?"]],
      ideen: [
        { x: "Für jede Stufe ein eigenes if, ohne else.", k: ["Dann werden mehrere ifs wahr. Der letzte Preis überschreibt die anderen.", "Dann können mehrere Bedingungen wahr sein, und der zuletzt gesetzte Preis gewinnt."] },
        { x: ["Die Stufen von unten nach oben prüfen. Die erste wahre zählt. Die Versandart danach getrennt behandeln.", "Die Stufen von der kleinsten Grenze an prüfen – die erste wahre zählt – und die Versandart danach getrennt behandeln."], k: ["Genau. Erst das Gewicht, dann die Versandart.", "Genau: erst die Staffel, dann der Zuschlag für die Versandart."] },
        { x: "Für jede Kombination aus Gewicht und Versandart eine eigene Methode.", k: ["Das wären 12 Methoden. Zu viel.", "Das wären zwölf Methoden – unübersichtlich und fehleranfällig."] },
        { x: "Herr Nowak rechnet den Express-Zuschlag selbst dazu.", k: ["Genau das hat er schon einmal vergessen.", "Genau das wurde schon einmal vergessen."] }],
      passt: 1,
      bruecke: ["Stufen prüft man mit **else if**: Die erste wahre Bedingung entscheidet. Für feste Werte wie S, E, A gibt es **switch-case**.",
        "Für Stufen nutzt man `else if` – die erste wahre Bedingung entscheidet. Für einen Wert mit festen Möglichkeiten (S, E, A) ist `switch-case` übersichtlicher."]
    }
  },
  "12.1-E12": {
    pw: {
      stolper: { q: ["Herr Nowak tippt aus Versehen 0 kg. Das Programm rechnet 4,50 €. Was ist das Problem?", "Herr Nowak gibt versehentlich 0 kg ein, das Programm berechnet 4,50 €. Worin liegt das Problem?"],
        opts: ["Der Preis ist falsch, es müssten 7,50 € sein.", ["Das Programm prüft die Eingabe nicht und fragt nicht nach.", "Das Programm prüft die Eingabe nicht und fragt nicht erneut nach."], "0 kg gibt es nicht, also ist alles in Ordnung.", "Das Menü fehlt."], ok: 1,
        fb: ["0 kg ist ein Tippfehler. Das Programm sollte so lange fragen, bis das Gewicht stimmt.", "0 kg ist offensichtlich ein Eingabefehler. Das Programm sollte so lange nachfragen, bis ein gültiges Gewicht eingegeben wurde."] },
      start: ["Das Programm soll so lange …, bis …", "Solange …, soll das Programm …"],
      anstoss: [["Wie oft muss das Programm nachfragen? Wissen Sie das vorher?", "Wie oft muss das Programm nachfragen – und steht das vorher fest?"],
        ["Soll das Menü auch dann einmal erscheinen, wenn Herr Nowak gleich aufhören will?", "Muss das Menü mindestens einmal erscheinen?"]],
      ideen: [
        { x: "Einmal nachfragen mit if.", k: ["Wer zweimal falsch tippt, kommt trotzdem durch.", "Bei zwei Fehleingaben hintereinander kommt der Fehler trotzdem durch."] },
        { x: ["Wiederholen, solange die Eingabe falsch ist. Das Menü wiederholen, bis „Ende“ gewählt wird.", "Nachfragen wiederholen, solange die Eingabe ungültig ist – und das Menü wiederholen, bis „Ende“ gewählt wird."], k: ["Genau. Beides ist eine Wiederholung mit Bedingung.", "Genau: In beiden Fällen wird wiederholt, solange eine Bedingung gilt."] },
        { x: "Den Code für 40 Sendungen 40-mal untereinander schreiben.", k: ["Und bei 41 Sendungen? Das passt nie.", "Und bei 41 Sendungen? Die Anzahl ist vorher nicht bekannt."] },
        { x: "Herr Nowak soll vorsichtiger tippen.", k: ["Tippfehler passieren immer. Das Programm muss sie abfangen.", "Tippfehler lassen sich nie ganz vermeiden – das Programm muss sie abfangen."] }],
      passt: 1,
      bruecke: ["„So lange wiederholen, wie …“ heißt in Java **while**. Soll es mindestens einmal laufen, nimmt man **do-while**.",
        "„Wiederholen, solange eine Bedingung gilt“ heißt in Java `while`. Soll der Rumpf mindestens einmal laufen – wie beim Menü –, nimmt man `do-while`."]
    }
  },
  "12.1-E12b": {
    pw: {
      stolper: { q: ["Vier Pakete, Herr Nowak schreibt die Etiketten von Hand. Was kann passieren?", "Herr Nowak beschriftet vier Pakete von Hand. Was kann dabei passieren?"],
        opts: ["Nichts, vier Etiketten sind wenig.", ["Er verzählt sich oder vergisst ein Etikett.", "Er verzählt sich, vergisst ein Etikett oder schreibt eine Nummer doppelt."], "Die Pakete werden zu schwer.", "Das Programm stürzt ab."], ok: 1,
        fb: ["Genau das ist beim Autohaus Ruhrblick passiert. Ein Programm verzählt sich nicht.", "Genau das ist beim Autohaus Ruhrblick passiert. Ein Programm, das mitzählt, macht diesen Fehler nicht."] },
      start: ["Das Programm zählt von … bis … und …", "Für jede Zahl von 1 bis … soll …"],
      anstoss: [["Wissen Sie vorher, wie oft gedruckt wird?", "Steht vor dem Drucken fest, wie viele Etiketten gebraucht werden?"],
        ["Was ändert sich von Etikett zu Etikett?", "Welcher Teil des Etiketts ändert sich von Paket zu Paket?"]],
      ideen: [
        { x: "Vier println-Zeilen untereinander schreiben.", k: ["Klappt nur bei genau vier Paketen.", "Funktioniert nur bei genau vier Paketen."] },
        { x: ["Von 1 bis zur Anzahl zählen und bei jeder Zahl ein Etikett drucken.", "Von 1 bis zur Paketanzahl zählen und bei jedem Schritt ein Etikett drucken."], k: ["Genau. Die Anzahl steht vorher fest.", "Genau: Die Anzahl steht vorher fest, ein Zähler läuft mit."] },
        { x: "Ein Menü: Herr Nowak drückt für jedes Etikett eine Taste.", k: ["Dann muss er wieder selbst zählen.", "Dann zählt wieder Herr Nowak – und kann sich verzählen."] },
        { x: "Nur ein Etikett drucken und „4 Pakete“ draufschreiben.", k: ["Dann fehlen auf drei Paketen die Etiketten.", "Dann sind drei Pakete unbeschriftet."] }],
      passt: 1,
      bruecke: ["Wenn man vorher weiß, wie oft, nimmt man die Zählschleife **for**: `for (int i = 1; i <= anzahl; i++)`.",
        "Steht die Anzahl der Wiederholungen vorher fest, nutzt man die Zählschleife `for`: `for (int i = 1; i <= anzahl; i++)` – Start, Bedingung, Schritt."]
    }
  }
};
