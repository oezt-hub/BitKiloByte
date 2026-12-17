/* Problem-Werkstatt, Reihe 2 (Das Bonusprogramm, Frau Roth). Texte als [vereinfacht, standard].
   Neues Szenario seit 16.12.2026 – tls und frage kommen aus tools/reihen/r2.js, hier nur die Werkstatt (pw). */
module.exports = {
  "12.1-E07": {
    pw: {
      stolper: { q: ["In Frau Roths Liste stehen zwei Zeilen: `Zweirad Brenner – 340 P.` und `Café Morgenrot: 120 Punkte`. Was fällt auf?", "In Frau Roths Kontenliste stehen die Zeilen `Zweirad Brenner – 340 P.` und `Café Morgenrot: 120 Punkte`. Was fällt auf?"],
        opts: ["Beide Zeilen sind gleich aufgebaut.", ["Jede Zeile sieht anders aus. Jede wurde einzeln getippt.", "Jede Zeile hat ein anderes Format – und jede wurde einzeln getippt."], "Café Morgenrot hat zu wenig Punkte.", "Die Liste ist richtig, nur unschön."], ok: 1,
        fb: ["Jede Zeile wurde von Hand getippt. Darum sieht jede anders aus. Bei 200 Kunden gibt es 200 Chancen für Fehler – wie 430 statt 340.",
          "Jede Zeile wurde von Hand getippt und ist anders aufgebaut. Bei 200 Kunden gibt es 200 Gelegenheiten für Tippfehler – wie 430 statt 340."] },
      start: ["Ich würde …, damit …", "Man müsste … nur einmal …, sodass …"],
      anstoss: [["Wer kennt Kunde und Punkte eines Kontos am besten?", "Wer „weiß“ am besten, welcher Kunde und welcher Punktestand zu einem Konto gehören?"],
        ["Wie oft möchten Sie das Format „Zweirad Brenner: 340 Punkte“ aufschreiben: einmal oder für jedes Konto neu?", "Wie oft möchten Sie das Format „Zweirad Brenner: 340 Punkte“ festlegen – einmal oder für jedes Konto neu?"]],
      ideen: [
        { x: "Jede Zeile weiter von Hand tippen, nur sorgfältiger.", k: ["Bleibt fehleranfällig. Jede Zeile wird einzeln getippt.", "Bleibt fehleranfällig: Jede Zeile wird weiter einzeln getippt, das Format kann trotzdem abweichen."] },
        { x: ["Das Format einmal in der Klasse Bonuskonto festlegen. Dann zeigt sich jedes Konto selbst an.", "Das Anzeige-Format einmal in der Klasse Bonuskonto festlegen – dann kann sich jedes Konto selbst anzeigen."], k: ["Genau. Einmal schreiben, für jedes Konto benutzen.", "Genau: einmal festlegen, an jedem Konto benutzen. Eine Änderung am Format macht man nur an einer Stelle."] },
        { x: "Eine Tabellenvorlage mit fester Spaltenbreite anlegen.", k: ["Hilft beim Aussehen, aber die Zahlen tippt man weiter selbst ab.", "Verbessert das Aussehen, doch die Werte werden weiter von Hand übertragen – der Tippfehler bleibt möglich."] },
        { x: "Ein Attribut `anzeige` anlegen, in dem der fertige Text steht.", k: ["Dann muss man den Text bei jeder Buchung neu schreiben. Er stimmt schnell nicht mehr.", "Der Text müsste bei jeder Buchung neu gesetzt werden und passt schnell nicht mehr zu den Punkten."] }],
      passt: 1,
      bruecke: ["„Das Format einmal in der Klasse festlegen“ heißt in Java **Methode**. Eine Methode ist eine Fähigkeit, die jedes Objekt der Klasse hat. Man schreibt sie einmal: `public void anzeigen()`. Dann ruft man sie an jedem Objekt auf: `k1.anzeigen();`",
        "Ihre Idee „das Format einmal in der Klasse festlegen“ heißt in Java **Methode**: eine Fähigkeit, die jedes Objekt der Klasse hat. Man schreibt sie einmal (`public void anzeigen()`) und ruft sie an jedem Objekt auf: `k1.anzeigen();`"]
    }
  },
  "12.1-E08": {
    pw: {
      stolper: { q: ["Die Methode `willkommensbonusGeben()` bucht immer 50 Punkte. Frau Roth will Zweirad Brenner 200 Punkte geben. Was tun?", "`willkommensbonusGeben()` bucht immer genau 50 Punkte. Frau Roth möchte Zweirad Brenner 200 Punkte gutschreiben. Was ist das Problem?"],
        opts: ["Viermal willkommensbonusGeben() aufrufen.", "Eine neue Methode `zweihundertGeben()` schreiben.", ["Die Methode muss die Anzahl jedes Mal mitbekommen.", "Die Methode muss die Anzahl beim Aufruf mitbekommen – jedes Mal eine andere."], "Das Konto neu anlegen."], ok: 2,
        fb: ["Für jede Anzahl eine eigene Methode? Bei 25, 30, 200 … geht das nicht. Die Anzahl muss beim Aufruf mitkommen.",
          "Für jede Anzahl eine eigene Methode zu schreiben, ist unmöglich (25, 30, 200 …). Die Anzahl muss beim Aufruf übergeben werden."] },
      start: ["Ich würde der Methode …, damit …", "Beim Aufruf müsste man … mitgeben, sodass …"],
      anstoss: [["Wo sagen Sie Java beim Aufruf, wie viele Punkte es sein sollen?", "An welcher Stelle des Aufrufs `k1.gutschreiben(…)` könnte die Anzahl stehen?"],
        ["Kunden fragen: Was sind meine Punkte wert? Wer soll die Antwort ausrechnen?", "Kunden fragen nach dem Wert ihrer Punkte. Wer sollte das ausrechnen – und wie kommt das Ergebnis zurück ins Testprogramm?"]],
      ideen: [
        { x: "Für jede Anzahl eine eigene Methode schreiben.", k: ["Viel zu viele Methoden. Bei 37 Punkten fehlt wieder eine.", "Unendlich viele Methoden – für jede neue Anzahl fehlt wieder eine."] },
        { x: ["Beim Aufruf die Anzahl in die Klammern schreiben: `k1.gutschreiben(200);`", "Die Anzahl beim Aufruf in den Klammern mitgeben: `k1.gutschreiben(200);`"], k: ["Genau. Die Methode bekommt die Zahl mit und rechnet damit.", "Genau: Die Methode bekommt den Wert mit und arbeitet damit. Eine Methode für alle Anzahlen."] },
        { x: "Das Attribut punkte von außen direkt erhöhen.", k: ["Geht, ist aber gefährlich. Niemand prüft, was dort hineingeschrieben wird.", "Funktioniert technisch, aber niemand kontrolliert die Werte – genau so entstand das Minus-Konto."] },
        { x: "Den Wert in Euro im Testprogramm mit dem Taschenrechner ausrechnen.", k: ["Dann rechnet jeder anders. Das Konto kennt seine Punkte selbst am besten.", "Dann rechnet jede Stelle anders. Die Rechnung gehört in die Klasse, die die Punkte kennt."] }],
      passt: 1,
      bruecke: ["Den Wert in den Klammern nennt man **Argument** (200). In der Methode kommt er im **Parameter** an: `gutschreiben(int anzahl)`. Für das Ergebnis gibt es `return`: `berechneWert()` liefert den Wert in Euro zurück.",
        "Der Wert in den Klammern heißt **Argument** (200); in der Methode kommt er im **Parameter** an: `gutschreiben(int anzahl)`. Für Ergebnisse gibt es den **Rückgabewert**: `berechneWert()` liefert den Wert in Euro mit `return` zurück."]
    }
  },
  "12.1-E09": {
    pw: {
      stolper: { q: ["Im Testprogramm steht `k3.punkte = 0;`. Damit wurde das Minus „repariert“. Was ist das Problem?", "Frau Roth hat das Minus mit `k3.punkte = 0;` „repariert“. Was ist daran problematisch?"],
        opts: ["Nichts, jetzt stimmt das Konto wieder.", ["Jeder kann so jede Zahl hineinschreiben. Niemand prüft das.", "Jeder kann den Punktestand so beliebig überschreiben – ohne Buchung und ohne Prüfung."], "0 ist zu wenig, es müssten 120 sein.", "BlueJ verbietet Zuweisungen in main."], ok: 1,
        fb: ["Wer `k3.punkte = …` schreiben darf, kann jede Zahl setzen: −180, 0 oder 99999. Die Klasse merkt davon nichts.",
          "Solange `punkte` von außen zugänglich ist, kann jede Zahl gesetzt werden – −180, 0 oder 99999. Die Klasse kann nichts prüfen."] },
      start: ["Ich würde …, damit niemand …", "Die Klasse müsste … selbst prüfen, sodass …"],
      anstoss: [["Wer soll entscheiden dürfen, ob eine Einlösung erlaubt ist?", "Wer sollte entscheiden, ob eine Einlösung erlaubt ist – das Testprogramm oder das Konto selbst?"],
        ["Wie kann man eine Tür so bauen, dass nur ein Weg hineinführt?", "Wie lässt sich erzwingen, dass Änderungen nur über einen kontrollierten Weg laufen?"]],
      ideen: [
        { x: "Im Testprogramm vor jedem Einlösen von Hand nachrechnen.", k: ["Das vergisst man leicht. Jedes Testprogramm müsste es neu machen.", "Leicht zu vergessen – und jedes Programm, das die Klasse nutzt, müsste es wiederholen."] },
        { x: ["Die Punkte verstecken. Ändern geht nur über Methoden, die prüfen.", "Die Punkte von außen unzugänglich machen; ändern geht nur über Methoden, die jeden Wert prüfen."], k: ["Genau. Das Konto passt selbst auf seine Punkte auf.", "Genau: Das Konto schützt seine Daten selbst. Jede Änderung läuft über eine prüfende Methode."] },
        { x: "Eine Warnung in die Kontenliste schreiben: „Bitte nicht ins Minus!“", k: ["Eine Warnung hält niemanden auf.", "Ein Hinweis verhindert nichts – das Programm muss es technisch ausschließen."] },
        { x: "Nach jeder Buchung prüfen, ob das Konto im Minus ist, und dann auf 0 setzen.", k: ["Dann sind die Punkte erst falsch und werden dann falsch repariert.", "Dann wäre der Fehler schon passiert – und 0 ist auch nicht der richtige Stand."] }],
      passt: 1,
      bruecke: ["Verstecken heißt in Java **private**. Von außen geht es nur über Methoden: Ein **Getter** liest den Wert, `einloesen` prüft vorher mit **if**. Das nennt man **Datenkapselung**.",
        "„Verstecken“ heißt in Java `private`. Zugriff von außen gibt es nur über Methoden: Ein **Getter** liefert den Wert, `einloesen` prüft vorher mit `if`, ob genug Punkte da sind. Dieses Prinzip heißt **Datenkapselung**."]
    }
  }
};
