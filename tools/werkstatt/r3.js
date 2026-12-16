/* Problem-Werkstatt, Reihe 3 (Angebotsrechner: Verzweigungen und Schleifen). Texte als [vereinfacht, standard]. */
module.exports = {
  "12.1-E10": {
    tls: ["Frau Seidel zeigt Ihnen das Angebot an das Café Morgenrot: genau 1000 Euro netto, Rabatt 0 Euro. „Ich habe ‚ab 1000‘ als ‚über 1000‘ gelesen“, sagt sie. Der Angebotsrechner soll diese Regel künftig selbst richtig anwenden: Ab 1000 Euro gibt es 3 % Rabatt, sonst keinen. Auch genau an der Grenze soll er richtig liegen.",
      "Frau Seidel zeigt Ihnen das Angebot an das Café Morgenrot: genau 1000 Euro netto, Rabatt 0 Euro. „Ich habe ‚ab 1000‘ als ‚über 1000‘ gelesen“, gibt sie zu. Künftig soll der Angebotsrechner die erste Regel der Staffel selbst anwenden: Ab 1000 Euro gibt es 3 % Rabatt, sonst keinen – und zwar auch genau an der Grenze richtig."],
    frage: ["Ab 1000 Euro gibt es 3 % Rabatt. Sonst gibt es keinen. Wie macht der Angebotsrechner das selbst richtig – auch bei genau 1000 Euro?",
      "Ab 1000 Euro gibt es 3 % Rabatt, sonst keinen. Wie sorgt der Angebotsrechner selbst dafür, dass jeder Betrag richtig behandelt wird – auch genau 1000 Euro?"],
    pw: {
      stolper: { q: ["Das Café Morgenrot bestellt für genau 1.000,00 € netto. Ab 1000 € gibt es 3 % Rabatt. Wie hoch ist der richtige Endbetrag netto?", "Das Café Morgenrot bestellt für genau 1.000,00 € netto, ab 1000 € gibt es 3 % Rabatt. Wie hoch wäre der richtige Endbetrag netto gewesen?"],
        opts: ["1.000,00 €", "970,00 €", "1.030,00 €", "997,00 €"], ok: 1,
        fb: ["„Ab 1000“ heißt: 1000 gehört schon dazu. 3 % von 1000 € sind 30 €. Also 970 €. Genau an dieser Grenze muss das Programm richtig entscheiden.",
          "„Ab 1000“ heißt: 1000 gehört schon dazu. 3 % von 1000 € sind 30 €, also 970 €. Genau an dieser Grenze muss das Programm richtig entscheiden."] },
      start: ["Wenn …, dann …, sonst …", "Ich würde …, damit …"],
      anstoss: [["Wie sagen Sie einer neuen Kollegin die Regel in einem Satz? Beginnen Sie mit „Wenn …“.", "Wie erklären Sie einer neuen Kollegin die Regel in einem einzigen Satz? Beginnen Sie mit „Wenn …“."],
        ["Mit welchen Beträgen würden Sie testen, ob die Regel genau an der Grenze stimmt?", "Mit welchen Beträgen würden Sie prüfen, ob die Regel genau an der Grenze stimmt?"]],
      ideen: [
        { x: "Frau Seidel bekommt einen Zettel mit der Regel an den Bildschirm.", k: ["Hilft. Aber ein Mensch kann sich immer noch verlesen – genau das ist passiert.", "Hilft, aber ein Mensch kann sich immer noch verlesen – genau das ist passiert."] },
        { x: ["Das Programm prüft den Betrag: Wenn er mindestens 1000 ist, zieht es 3 % ab. Sonst nicht.", "Das Programm prüft den Betrag: Wenn er mindestens 1000 ist, zieht es 3 % ab, sonst nicht."], k: ["Das ist die Idee der Stunde: eine **Verzweigung** mit `if (netto >= 1000) … else …`. Das `>=` sorgt dafür, dass genau 1000 dazugehört.", "Das ist die Idee der Stunde: eine **Verzweigung** mit `if (netto >= 1000) … else …`. Das `>=` sorgt dafür, dass genau 1000 dazugehört."] },
        { x: "Immer 3 % Rabatt geben, dann gibt es keinen Ärger.", k: ["Dann verschenkt die wheresoft GmbH bei jedem kleinen Angebot Geld.", "Dann verschenkt die wheresoft GmbH bei jedem kleinen Angebot Geld."] },
        { x: "Das Programm prüft, ob der Betrag über 1000 ist.", k: ["Fast. Aber „über 1000“ ist `> 1000`. Dann bekommt genau 1000 keinen Rabatt. Das war Frau Seidels Fehler.", "Fast – aber „über 1000“ ist `> 1000`. Dann bekäme genau 1000 Euro keinen Rabatt. Das war Frau Seidels Fehler."] }],
      passt: 1,
      bruecke: ["„Wenn der Betrag mindestens 1000 ist, dann …, sonst …“ heißt in Java **Verzweigung**: `if (netto >= 1000) { … } else { … }`. Die Bedingung in der Klammer ist wahr oder falsch. Im **Struktogramm** zeichnet man sie mit zwei Zweigen. Man testet genau an der Grenze: 999,99 €, 1000 € und 1000,01 €.",
        "Ihre Idee „wenn der Betrag mindestens 1000 ist, dann …, sonst …“ heißt in Java **Verzweigung**: `if (netto >= 1000) { … } else { … }`. Die Bedingung in der Klammer ist wahr oder falsch; im **Struktogramm** zeichnet man sie mit zwei Zweigen. Getestet wird genau an der Grenze: 999,99 €, 1000 € und 1000,01 €."]
    }
  },
  "12.1-E11": {
    tls: ["Die Regel aus der letzten Stunde funktioniert. Aber die Rabattstaffel hat mehr als zwei Stufen. Und die Kundengruppen fehlen noch. Genau das war das Problem bei Zweirad Kettenblatt: Als Stammkunde hätte es einen Prozentpunkt mehr bekommen müssen. Frau Seidel seufzt: „Es gibt eben nicht nur ‚Rabatt oder kein Rabatt‘.“",
      "Die Regel aus der letzten Stunde funktioniert – aber die Rabattstaffel hat mehr als zwei Stufen, und die Kundengruppen fehlen noch. Genau das wurde Zweirad Kettenblatt zum Verhängnis: Als Stammkunde hätte es einen Prozentpunkt mehr bekommen müssen. Frau Seidel seufzt: „Es gibt eben nicht nur ‚Rabatt oder kein Rabatt‘.“"],
    frage: ["Die Staffel hat vier Stufen. Dazu kommen drei Kundengruppen. Wie findet der Angebotsrechner immer den richtigen Rabatt?",
      "Die Staffel hat vier Stufen, dazu kommen drei Kundengruppen. Wie findet der Angebotsrechner für jeden Betrag und jede Gruppe den richtigen Rabatt?"],
    pw: {
      stolper: { q: ["Zweirad Kettenblatt ist Stammkunde (S). Es bestellt für 1.200 € netto. Welcher Rabatt ist richtig? Schauen Sie in die Staffel.", "Der Stammkunde Zweirad Kettenblatt (Gruppe S) bestellt für 1.200 € netto. Welcher Rabatt wäre laut Staffel richtig gewesen?"],
        opts: ["3 %", "4 %", "5 %", "1 %"], ok: 1,
        fb: ["Ab 1000 € gilt die Stufe 3 %. Stammkunden bekommen 1 Prozentpunkt dazu: 4 %. Der Rechner muss also zwei Dinge prüfen: die Stufe und die Kundengruppe. Der Fehler hat den Kunden 12 € gekostet.",
          "Ab 1000 € gilt die Stufe 3 %, Stammkunden bekommen 1 Prozentpunkt dazu: 4 %. Der Rechner muss also zwei Dinge prüfen – die Stufe nach dem Betrag und die Kundengruppe. Der Fehler hat den Kunden 12 € gekostet."] },
      start: ["Zuerst würde ich …, dann …", "Ich würde …, damit …"],
      anstoss: [["Sie wenden die Staffel von Hand an. Prüfen Sie zuerst „ab 500“ oder zuerst „ab 5000“? Was passiert bei 6000 € in beiden Fällen?", "Wenn Sie die Staffel von Hand anwenden: Prüfen Sie zuerst „ab 500“ oder zuerst „ab 5000“? Was passiert bei 6000 € in beiden Fällen?"],
        ["Die Kundengruppe ist N, S oder G. Wie legen Sie für jeden Buchstaben fest, was passiert?", "Die Kundengruppe ist N, S oder G. Wie würden Sie für jeden Buchstaben festlegen, was passiert?"]],
      ideen: [
        { x: "Für jede Stufe ein eigenes, unabhängiges „Wenn“.", k: ["Dann passen bei 6000 € mehrere Stufen. Welcher Rabatt gilt dann? Es darf immer nur eine Stufe gelten.", "Dann passen bei 6000 € gleich mehrere Stufen – welcher Rabatt gilt dann? Die Stufen müssen sich gegenseitig ausschließen."] },
        { x: ["Von der höchsten Grenze nach unten prüfen: ab 5000, sonst ab 1000, sonst ab 500, sonst 0 %. Danach je nach Gruppe etwas dazurechnen.", "Von der höchsten Grenze nach unten prüfen: zuerst ab 5000, sonst ab 1000, sonst ab 500, sonst 0 %. Danach je nach Gruppe etwas dazurechnen."], k: ["Das ist die Idee der Stunde: eine **Mehrfachverzweigung** mit `if … else if … else` in der richtigen Reihenfolge. Für die Gruppen N, S, G passt `switch-case`.", "Das ist die Idee der Stunde: eine **Mehrfachverzweigung** mit `if … else if … else` – in der richtigen Reihenfolge. Für die Gruppen N, S und G passt `switch-case`."] },
        { x: "Die Rabattstaffel ausdrucken und neben den Bildschirm legen.", k: ["So ist es heute schon. Genau damit sind die Fehler passiert.", "Das ist der heutige Stand – und genau damit sind die Fehler passiert."] },
        { x: "Von der niedrigsten Grenze nach oben prüfen: zuerst ab 500, sonst ab 1000 …", k: ["Klingt logisch, ist aber falsch: Bei 1200 € passt schon „ab 500“. Der Rest wird nicht mehr geprüft. Ergebnis: 2 % statt 3 %.", "Klingt logisch, ist aber falsch: Bei 1200 € passt schon „ab 500“, der Rest wird nicht mehr geprüft – Ergebnis 2 % statt 3 %."] }],
      passt: 1,
      bruecke: ["„Von oben nach unten prüfen, der erste Treffer gilt“ heißt in Java **Mehrfachverzweigung**: `if (netto >= 5000) … else if (netto >= 1000) … else if (netto >= 500) … else …`. Für die Kundengruppen N, S und G gibt es `switch (gruppe)` mit einem `case` für jede Gruppe.",
        "Ihre Idee „von oben nach unten prüfen, der erste Treffer gilt“ heißt in Java **Mehrfachverzweigung**: `if (netto >= 5000) … else if (netto >= 1000) … else if (netto >= 500) … else …`. Für die Kundengruppen N, S und G gibt es `switch (gruppe)` mit einem `case` je Gruppe."]
    }
  },
  "12.1-E12": {
    frage: ["Frau Seidel will nicht für jedes Angebot neu starten. Und −50 soll nicht durchkommen. Wie wiederholt das Programm etwas, solange es nötig ist?",
      "Frau Seidel will nicht für jedes Angebot neu starten, und −50 soll gar nicht erst durchkommen. Wie bringen wir das Programm dazu, Dinge so lange zu wiederholen, wie es nötig ist?"],
    pw: {
      stolper: { q: ["Frau Seidel tippt −50 ein. Das Programm rechnet ein Angebot über −50 € aus. Was müsste stattdessen passieren?", "Frau Seidel tippt −50 ein, und das Programm berechnet ein Angebot über −50 €. Was müsste stattdessen passieren?"],
        opts: ["Das Programm beendet sich.", ["Das Programm sagt Bescheid und fragt noch einmal. So lange, bis der Betrag stimmt.", "Das Programm meldet den Fehler und fragt erneut – so lange, bis der Betrag stimmt."], "Das Programm rechnet mit 50 € weiter.", "Das Programm fragt genau einmal nach."], ok: 1,
        fb: ["Einmal nachfragen reicht nicht. Wer zweimal falsch tippt, kommt sonst wieder durch. Das Programm muss fragen, **solange** die Eingabe falsch ist.",
          "Einmal nachfragen reicht nicht: Wer zweimal falsch tippt, käme wieder durch. Das Programm muss fragen, **solange** die Eingabe falsch ist."] },
      start: ["Das Programm soll …, solange …", "Ich würde …, damit …"],
      anstoss: [["Wie läuft eine PIN-Abfrage am Handy? Wann hört sie auf zu fragen?", "Wie läuft eine PIN-Abfrage am Handy ab – und wann hört sie auf zu fragen?"],
        ["Das Menü soll mindestens einmal kommen. Die Nachfrage nach dem Betrag nur, wenn er falsch ist. Was ist der Unterschied?", "Das Menü soll mindestens einmal erscheinen, die Nachfrage nach dem Betrag nur, wenn er falsch ist. Worin liegt der Unterschied?"]],
      ideen: [
        { x: "Den Code für ein Angebot zwanzigmal untereinander kopieren.", k: ["Beim 21. Angebot ist Schluss. Und man weiß vorher nicht, wie viele Angebote es werden.", "Und beim 21. Angebot ist Schluss. Außerdem weiß man vorher nicht, wie viele Angebote es werden."] },
        { x: ["Das Programm wiederholt das Menü, bis 0 kommt. Und es fragt den Betrag neu ab, solange er falsch ist.", "Das Programm wiederholt das Menü, bis 0 kommt, und fragt den Betrag neu ab, solange er falsch ist."], k: ["Das ist die Idee der Stunde: **Schleifen**. Das Menü mit `do … while (wahl != 0)`. Die Prüfung der Eingabe mit `while (netto <= 0)`.", "Das ist die Idee der Stunde: **Schleifen** – das Menü mit `do … while (wahl != 0)` (läuft mindestens einmal), die Eingabeprüfung mit `while (netto <= 0)` (läuft nur bei Fehlern)."] },
        { x: "Bei falscher Eingabe beendet sich das Programm.", k: ["Dann muss Frau Seidel wieder neu starten. Genau das wollte sie nicht mehr.", "Dann muss Frau Seidel wieder neu starten – genau das wollte sie loswerden."] },
        { x: "Mit `if` prüfen und einmal neu fragen.", k: ["Hilft beim ersten Fehler. Tippt sie zweimal falsch, kommt der falsche Wert trotzdem durch.", "Hilft beim ersten Fehler. Tippt sie zweimal falsch, kommt der falsche Wert trotzdem durch."] }],
      passt: 1,
      bruecke: ["„Wiederholen, solange es nötig ist“ heißt **Schleife**. `while (Bedingung)` prüft zuerst und wiederholt, solange die Bedingung wahr ist. Das passt für die Nachfrage bei falscher Eingabe. `do … while` läuft mindestens einmal und prüft danach. Das passt für das Menü.",
        "Ihre Idee „wiederholen, solange es nötig ist“ heißt **Schleife**. `while (Bedingung)` prüft zuerst und wiederholt, solange die Bedingung wahr ist – passend für die Nachfrage bei falscher Eingabe. `do … while` läuft mindestens einmal und prüft danach – passend für das Menü."]
    }
  },
  "12.1-E12b": {
    frage: ["Frau Seidel braucht Ratenpläne für 6, 12 oder 24 Monate. Wie macht der Angebotsrechner den Plan für jede Zahl von Monaten?",
      "Frau Seidel braucht Ratenpläne für 6, 12 oder 24 Monate. Wie erstellt der Angebotsrechner den Plan für jede beliebige Zahl von Monaten?"],
    pw: {
      stolper: { q: ["Der Endbetrag ist 1.152 €. Die Bäckerei zahlt in 6 Monaten. Wie hoch ist eine Rate? Was ändert sich von Zeile zu Zeile?", "Der Endbetrag ist 1.152 €, die Bäckerei zahlt in 6 Monaten. Wie hoch ist eine Rate – und was ändert sich von Zeile zu Zeile im Plan?"],
        opts: [["192 € – nur die Monatsnummer zählt hoch.", "192 € – nur die Monatsnummer zählt hoch."], "192 € – die Rate wird jeden Monat kleiner.", "1.152 € in jedem Monat.", "115,20 € – die Monatsnummer bleibt gleich."], ok: 0,
        fb: ["1.152 € : 6 = 192 €. In jeder Zeile steht dieselbe Rate. Nur der Monat zählt hoch: 1, 2, 3 … 6. Und vorher steht fest, wie viele Zeilen es werden.",
          "1.152 € : 6 = 192 €. In jeder Zeile steht dieselbe Rate, nur der Monat zählt hoch: 1, 2, 3 … 6 – und vorher steht fest, wie viele Zeilen es werden."] },
      start: ["Ich würde …, bis …", "Zuerst …, dann …"],
      anstoss: [["Wie zählen Sie die Monate von Hand ab? Wo fangen Sie an? Wo hören Sie auf? Wie kommen Sie zum nächsten?", "Wie zählen Sie die Monate von Hand ab: Wo fangen Sie an, wo hören Sie auf, und wie kommen Sie zum nächsten?"],
        ["Woher weiß das Programm, wie viele Monate es diesmal sind?", "Woher weiß das Programm, wie viele Monate es diesmal sind?"]],
      ideen: [
        { x: "Sechs Zeilen `System.out.println(…)` untereinander schreiben.", k: ["Klappt nur für 6 Monate. Für 12 oder 24 müsste man den Code ändern.", "Klappt nur für 6 Monate – für 12 oder 24 müsste man den Code ändern."] },
        { x: ["Die Rate einmal ausrechnen. Dann von Monat 1 bis zur gewünschten Zahl hochzählen und jede Zeile ausgeben.", "Die Rate einmal ausrechnen, dann von Monat 1 bis zur gewünschten Monatszahl hochzählen und jede Zeile ausgeben."], k: ["Das ist die Idee der Stunde: eine **Zählschleife** `for (int monat = 1; monat <= monate; monat++)` in der Methode `zeigeRatenplan(int monate)`.", "Das ist die Idee der Stunde: eine **Zählschleife** `for (int monat = 1; monat <= monate; monat++)` in der Methode `zeigeRatenplan(int monate)`."] },
        { x: "Eine `while`-Schleife, die läuft, bis Frau Seidel stopp sagt.", k: ["Hier weiß man vorher genau, wie oft. Dafür gibt es eine passendere Schleife mit eingebautem Zähler.", "Hier weiß man vorher genau, wie oft – dafür gibt es eine passendere Schleife mit eingebautem Zähler."] },
        { x: "Den Ratenplan in der Tabellenkalkulation machen.", k: ["Geht. Aber dann ist er nicht im Angebotsrechner. Frau Seidel müsste zwischen Programmen wechseln.", "Geht, aber dann ist er nicht im Angebotsrechner – Frau Seidel müsste zwischen Programmen wechseln."] }],
      passt: 1,
      bruecke: ["„Von 1 bis zur Monatszahl hochzählen“ heißt **for-Schleife**: `for (int monat = 1; monat <= monate; monat++) { … }`. Start, Bedingung und Schritt stehen in einer Zeile. Das passt, wenn vorher feststeht, wie oft. Die Monatszahl bekommt die Methode als Parameter.",
        "Ihre Idee „von 1 bis zur Monatszahl hochzählen“ heißt **for-Schleife**: `for (int monat = 1; monat <= monate; monat++) { … }`. Start, Bedingung und Schritt stehen in einer Zeile – ideal, wenn vorher feststeht, wie oft wiederholt wird. Die Monatszahl bekommt die Methode als Parameter."]
    }
  }
};
