/* Problem-Werkstatt, Reihe 2 (Positionen, die selbst rechnen). Texte als [vereinfacht, standard]. */
module.exports = {
  "12.1-E07": {
    tls: ["Frau Petersen legt Beleg 1019 auf den Tisch. „Jede Zeile hat Herr Brandt von Hand geschrieben“, sagt sie. „Mal mit ‚Stück‘, mal mit ‚x‘. Und einmal mit der Menge −2.“ Im Testprogramm ist es nicht besser: Für jede Position steht dort eine eigene lange Ausgabe. Jede sieht etwas anders aus. Herr Brandt wünscht sich: Jede Position erscheint immer im gleichen Format. Egal, wer das Programm schreibt.",
      "Frau Petersen legt Beleg 1019 auf den Tisch: „Jede Zeile hat Herr Brandt von Hand geschrieben – mal mit ‚Stück‘, mal mit ‚x‘, und einmal mit der Menge −2.“ Im Testprogramm sieht es nicht besser aus: Für jede Position steht dort eine eigene, lange Ausgabezeile, und jede ist etwas anders aufgebaut. Herr Brandt wünscht sich, dass jede Position immer im gleichen Format erscheint – ganz egal, wer das Programm gerade schreibt."],
    frage: ["Herr Brandt will jede Position immer gleich angezeigt bekommen. Wie schaffen wir das, ohne die Anzeige jedes Mal neu zu schreiben?",
      "Herr Brandt will jede Position immer im gleichen Format sehen. Wie sorgen wir dafür, ohne die Anzeige für jede Position neu zu schreiben?"],
    pw: {
      stolper: { q: ["Im Testprogramm stehen zwei Ausgaben: `\"3 Stück Barcode-Scanner, je 129.5\"` und `\"Etikettendrucker 1x à 249.0 EUR\"`. Was fällt auf?", "Im Testprogramm stehen die Ausgaben `\"3 Stück Barcode-Scanner, je 129.5\"` und `\"Etikettendrucker 1x à 249.0 EUR\"`. Was fällt auf?"],
        opts: ["Beide Zeilen sind gleich aufgebaut.", ["Jede Zeile sieht anders aus. Jede wurde einzeln getippt.", "Jede Zeile hat ein anderes Format – und jede wurde einzeln getippt."], "Die Preise sind falsch.", "Java gibt nur die erste Zeile aus."], ok: 1,
        fb: ["Jede Zeile wurde von Hand getippt. Darum sieht jede anders aus. Bei 20 Positionen gibt es 20 Chancen für Fehler – wie die −2 auf Beleg 1019.",
          "Jede Zeile wurde von Hand getippt und ist anders aufgebaut. Bei 20 Positionen gibt es 20 Gelegenheiten für Fehler – wie die −2 auf Beleg 1019."] },
      start: ["Ich würde …, damit …", "Man müsste … nur einmal …, sodass …"],
      anstoss: [["Wer kennt Menge, Artikel und Preis einer Position am besten?", "Wer „weiß“ am besten, welche Menge, welcher Artikel und welcher Preis zu einer Position gehören?"],
        ["Wie oft möchten Sie das Format „3 x Barcode-Scanner zu je 129.5 Euro“ aufschreiben: einmal oder für jede Position neu?", "Wie oft möchten Sie das Format „3 x Barcode-Scanner zu je 129.5 Euro“ aufschreiben – einmal oder für jede Position neu?"]],
      ideen: [
        { x: "Jede Ausgabe im Testprogramm weiter von Hand schreiben, nur sorgfältiger.", k: ["Bleibt fehleranfällig. Jede Zeile wird einzeln getippt. Das Format kann trotzdem anders sein.", "Bleibt fehleranfällig: Jede Zeile wird einzeln getippt, das Format kann trotzdem abweichen."] },
        { x: ["Das Format einmal festlegen, in der Klasse Position. Dann kann jede Position sich selbst anzeigen.", "Das Anzeige-Format einmal festlegen – in der Klasse Position. Dann kann sich jede Position selbst anzeigen."], k: ["Das ist die Idee der Stunde: eine **Methode** `anzeigen()` in der Klasse. Jedes Objekt ruft sie auf: `p1.anzeigen();`", "Das ist die Idee der Stunde: eine **Methode** `anzeigen()` in der Klasse. Jedes Objekt ruft sie auf: `p1.anzeigen();`"] },
        { x: "Eine Word-Vorlage für Positionen anlegen.", k: ["Hilft beim Drucken. Im Programm fehlt die Anzeige aber weiter.", "Hilft beim Drucken, aber nicht im Programm – dort fehlt die Anzeige weiterhin."] },
        { x: "Ein Attribut `anzeige` anlegen, in dem der fertige Text steht.", k: ["Dann muss man den Text wieder von Hand schreiben. Und ändert sich die Menge, stimmt der Text nicht mehr.", "Dann muss man den Text beim Anlegen wieder von Hand schreiben – und ändert sich die Menge, stimmt er nicht mehr."] }],
      passt: 1,
      bruecke: ["„Das Format einmal in der Klasse festlegen“ heißt in Java **Methode**. Eine Methode ist eine Fähigkeit, die jedes Objekt der Klasse hat. Man schreibt sie einmal: `public void anzeigen()`. Dann ruft man sie an jedem Objekt auf: `p1.anzeigen();`",
        "Ihre Idee „das Format einmal in der Klasse festlegen“ heißt in Java **Methode**: eine Fähigkeit, die jedes Objekt der Klasse hat. Man schreibt sie einmal (`public void anzeigen()`) und ruft sie an jedem Objekt auf: `p1.anzeigen();`"]
    }
  },
  "12.1-E08": {
    tls: ["Die Positionen zeigen sich jetzt alle gleich an. Aber Herr Brandt rechnet die Beträge noch mit dem Taschenrechner aus. Er schreibt: „Kann die Position nicht selbst ausrechnen, was sie netto und brutto kostet? Und wie viel Rabatt es bei 2, 3 oder 5 Prozent gibt?“ Mal braucht er die Zahlen für die Rechnung. Mal will er Positionen vergleichen. Nur anzeigen reicht ihm nicht.",
      "Die Positionen zeigen sich jetzt einheitlich an – doch Herr Brandt rechnet die Beträge weiterhin mit dem Taschenrechner aus. In seiner Nachricht bittet er: „Kann die Position nicht selbst ausrechnen, was sie netto und brutto kostet? Und wie viel Rabatt es bei 2, 3 oder 5 Prozent gibt?“ Mal braucht er die Zahlen für die Rechnungssumme, mal für einen Vergleich – nur anzeigen reicht ihm nicht."],
    frage: ["Herr Brandt will mit den Beträgen weiterrechnen. Und er will den Rabatt mal für 2 %, mal für 5 % wissen. Wie bekommt er die Zahlen aus der Position? Und wie sagt er ihr den Prozentsatz?",
      "Herr Brandt will mit den Beträgen der Position weiterrechnen und den Rabatt mal für 2 %, mal für 5 % wissen. Wie bekommt er die Zahlen aus der Position heraus – und wie sagt er ihr, welcher Prozentsatz gilt?"],
    pw: {
      stolper: { q: ["`anzeigen()` schreibt „Netto: 388.5“ ins Terminal. Herr Brandt will alle Positionen einer Rechnung zusammenzählen. Geht das mit `anzeigen()`?", "Die Methode `anzeigen()` druckt „Netto: 388.5“ ins Terminal. Herr Brandt will die Beträge aller Positionen einer Rechnung zusammenzählen. Klappt das mit `anzeigen()`?"],
        opts: ["Ja, die Zahl steht ja im Terminal.", ["Nein. Mit einem Text im Terminal kann das Programm nicht weiterrechnen.", "Nein – mit einem gedruckten Text kann das Programm nicht weiterrechnen."], "Ja, wenn man `anzeigen()` zweimal aufruft.", "Nein, weil 388.5 falsch ist."], ok: 1,
        fb: ["Was im Terminal steht, sieht nur der Mensch. Das Programm kann damit nicht rechnen. Die Position müsste die Zahl dem Programm geben.",
          "Was im Terminal steht, sieht nur der Mensch – das Programm kann damit nicht weiterrechnen. Die Position müsste die Zahl an das Programm herausgeben."] },
      start: ["Ich würde …, damit …", "Die Position müsste …, sodass …"],
      anstoss: [["An der Kasse fragen Sie: „Was kostet das?“ Dann bekommen Sie eine Antwort zurück. Was ist hier die Frage? Was ist die Antwort?", "Wenn Sie an der Kasse fragen „Was kostet das?“, bekommen Sie eine Antwort zurück. Was wäre hier die Frage, was die Antwort?"],
        ["Der Rabatt ist mal 2 %, mal 5 %. Woher weiß die Position, welcher Wert gerade gilt?", "Der Rabatt ist mal 2 %, mal 5 %. Woher soll die Position wissen, welcher Prozentsatz gerade gilt?"]],
      ideen: [
        { x: "Für jeden Prozentsatz eine eigene Methode: rabatt2(), rabatt3(), rabatt5().", k: ["Geht. Aber für 4 % braucht man wieder eine neue Methode. Besser: den Prozentsatz beim Aufruf mitgeben – als **Parameter**.", "Funktioniert, aber für 4 % braucht man wieder eine neue Methode. Besser: den Prozentsatz beim Aufruf mitgeben – als **Parameter**."] },
        { x: ["Die Position rechnet und gibt die Zahl an das Programm zurück. Den Prozentsatz bekommt sie beim Aufruf gesagt.", "Die Position rechnet und gibt die Zahl an das Programm zurück. Den Prozentsatz bekommt sie beim Aufruf mitgeteilt."], k: ["Das ist die Idee der Stunde: Methoden mit **Rückgabewert** (`return`) und mit **Parameter**: `p1.berechneRabatt(3)`.", "Das ist die Idee der Stunde: Methoden mit **Rückgabewert** (`return`) und mit **Parameter**: `p1.berechneRabatt(3)`."] },
        { x: "Die Ergebnisse im Terminal ablesen und abtippen.", k: ["Dann tippt wieder ein Mensch ab. Genau da entstehen Fehler.", "Dann tippt wieder ein Mensch ab – genau dort entstehen die Fehler."] },
        { x: "Netto, Brutto und Rabatt als Attribute speichern.", k: ["Ändert sich die Menge, stimmen die gespeicherten Beträge nicht mehr. Was man ausrechnen kann, rechnet man aus.", "Ändert sich die Menge, stimmen die gespeicherten Beträge nicht mehr. Berechnete Werte speichert man nicht – man berechnet sie bei Bedarf."] }],
      passt: 1,
      bruecke: ["Eine Methode mit **Rückgabetyp** gibt mit `return` ein Ergebnis zurück: `double netto = p1.berechneNetto();`. Werte, die man beim Aufruf mitgibt, heißen **Parameter**: `p1.berechneRabatt(3)`.",
        "Ihre Idee „die Position gibt die Zahl zurück und bekommt den Prozentsatz mitgeteilt“: Eine Methode mit **Rückgabetyp** liefert mit `return` ein Ergebnis an den Aufrufer (`double netto = p1.berechneNetto();`). Werte, die man beim Aufruf mitgibt, heißen **Parameter**: `p1.berechneRabatt(3)`."]
    }
  },
  "12.1-E09": {
    tls: ["Herr Brandt testet die Klasse Position. Ein Kunde will nur noch 2 statt 3 Scanner. Herr Brandt schreibt in sein Testprogramm `p1.menge = 2;`. BlueJ meldet einen Fehler. Am Telefon sagt er: „Ich muss die Menge doch ändern können! Aber bitte so, dass nie wieder eine −2 hineinrutscht.“ Frau Petersen sagt: „Die Menge darf nicht für jeden offen sein. Sonst haben wir die nächste −2.“",
      "Herr Brandt testet die Klasse Position. Ein Kunde reduziert seine Bestellung von 3 auf 2 Scanner. Herr Brandt schreibt in sein Testprogramm `p1.menge = 2;` – und BlueJ meldet einen Fehler. Am Telefon sagt er: „Ich muss die Menge doch ändern können! Aber bitte so, dass nie wieder eine −2 hineinrutscht.“ Frau Petersen ergänzt: „Und die Menge darf nicht wieder offen für jeden sein – sonst haben wir die nächste −2.“"],
    frage: ["Die Menge muss man ändern können. Aber −2 darf nie wieder hineinkommen. Wie geht beides?",
      "Die Menge muss sich ändern lassen – aber eine −2 darf nie wieder hineinkommen. Wie geht beides gleichzeitig?"],
    pw: {
      stolper: { q: ["BlueJ meldet: „menge has private access in Position“. Was bedeutet das?", "BlueJ meldet: „menge has private access in Position“. Was bedeutet das?"],
        opts: ["Die Klasse Position ist kaputt.", ["Von außen darf niemand direkt an `menge`. Das Attribut ist geschützt.", "Von außen darf niemand direkt an `menge` – das Attribut ist geschützt."], "Die Menge ist zu groß.", "Man muss BlueJ neu starten."], ok: 1,
        fb: ["`private` heißt: Nur die Klasse selbst darf das Attribut direkt lesen und ändern. Das ist gut. Sonst könnte jeder `p1.menge = -2;` schreiben. Aber wie ändert man die Menge dann erlaubt?",
          "`private` heißt: Nur die Klasse selbst darf das Attribut direkt lesen und ändern. Dieser Schutz ist gut – sonst könnte jeder `p1.menge = -2;` schreiben. Nur: Wie ändert man die Menge dann auf erlaubtem Weg?"] },
      start: ["Ich würde …, damit …", "Die Menge bleibt …, aber …"],
      anstoss: [["Wie kommt man in ein Gebäude mit Pförtner? Wer entscheidet, ob man hineindarf?", "Wie kommt man in ein Gebäude mit Pförtner hinein – und wer entscheidet, ob man hineindarf?"],
        ["Was müsste man prüfen, bevor eine neue Menge gespeichert wird?", "Was müsste geprüft werden, bevor eine neue Menge gespeichert wird?"]],
      ideen: [
        { x: "`private` einfach entfernen. Dann geht `p1.menge = 2;`.", k: ["Dann geht aber auch wieder `p1.menge = -2;`. Der Schutz wäre weg.", "Dann geht aber auch wieder `p1.menge = -2;` – der Schutz wäre weg."] },
        { x: ["Die Menge bleibt geschützt. Eine Methode ändert sie. Vorher prüft sie, ob der neue Wert sinnvoll ist.", "Die Menge bleibt geschützt. Eine Methode ändert sie – und prüft vorher, ob der neue Wert sinnvoll ist."], k: ["Das ist die Idee der Stunde: ein **Setter** mit Prüfung (`setMenge`). Dazu ein **Getter** zum Lesen (`getMenge`). Das nennt man **Datenkapselung**.", "Das ist die Idee der Stunde: ein **Setter** mit Prüfung (`setMenge`), dazu ein **Getter** zum Lesen (`getMenge`). Das nennt man **Datenkapselung**."] },
        { x: "Für jede Änderung eine neue Position anlegen.", k: ["Geht, ist aber umständlich. Und eine neue Position könnte man wieder mit −2 anlegen.", "Geht, ist aber umständlich – und eine neue Position könnte man wieder mit −2 anlegen."] },
        { x: "Im Testprogramm vor jeder Änderung von Hand prüfen.", k: ["Dann muss jedes Programm selbst daran denken. Einer vergisst es bestimmt.", "Dann muss jedes Programm, das die Position benutzt, selbst daran denken – irgendwer vergisst es bestimmt."] }],
      passt: 1,
      bruecke: ["„Geschützt lassen, aber eine Tür mit Kontrolle einbauen“ heißt **Datenkapselung**. Die Attribute bleiben `private`. Ein **Getter** (`getMenge()`) gibt den Wert heraus. Ein **Setter** (`setMenge(int menge)`) ändert ihn – aber nur, wenn eine `if`-Prüfung den Wert erlaubt.",
        "Ihre Idee „geschützt lassen, aber eine Tür mit Kontrolle einbauen“ heißt **Datenkapselung**: Die Attribute bleiben `private`. Ein **Getter** (`getMenge()`) gibt den Wert heraus, ein **Setter** (`setMenge(int menge)`) ändert ihn – aber nur, wenn eine `if`-Prüfung den Wert erlaubt."]
    }
  }
};
