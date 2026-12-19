/* Problem-Werkstatt, Zusatzreihen Z1 (Vererbung) und Z2 (Fehlerbehandlung und Fenster). Texte als [vereinfacht, standard]. */
module.exports = {
  "12.1-E17": {
    tls: ["Frau Seidel möchte: In der Anzeige soll zuerst die Kundennummer stehen. Ein Kollege ändert die Klasse Firmenkunde. Privatkunde vergisst er. Seitdem sehen die Anzeigen verschieden aus. „Die beiden Klassen sind doch fast gleich“, sagt er. „Warum muss ich alles doppelt ändern?“",
      "Frau Seidel möchte, dass in der Anzeige zuerst die Kundennummer steht. Ein Kollege ändert die Klasse Firmenkunde – und vergisst Privatkunde. Seitdem sehen die Anzeigen unterschiedlich aus. „Die beiden Klassen sind doch zu 80 Prozent gleich“, sagt er. „Warum muss ich alles doppelt ändern?“"],
    frage: ["Firmenkunde und Privatkunde haben fast denselben Code. Wie schreiben wir das Gleiche nur einmal? Und wie behält jede Kundenart ihre Besonderheit?",
      "Firmenkunde und Privatkunde haben großteils denselben Code. Wie schreiben wir das Gemeinsame nur einmal – und behalten trotzdem, was jede Kundenart besonders macht?"],
    pw: {
      stolper: { q: ["In beiden Klassen stehen `kundennr`, `name`, `ort` und `anzeigen()`. Ein Kollege ändert `anzeigen()` nur in Firmenkunde. Was passiert?", "In beiden Klassen stehen `kundennr`, `name`, `ort` und `anzeigen()`. Ein Kollege ändert `anzeigen()` nur in Firmenkunde. Was passiert?"],
        opts: ["Beide Anzeigen ändern sich.", ["Nur Firmenkunden werden anders angezeigt. Die Anzeigen passen nicht mehr zusammen.", "Nur die Firmenkunden werden anders angezeigt – die Anzeigen passen nicht mehr zusammen."], "Java meldet einen Fehler.", "Privatkunde übernimmt die Änderung beim nächsten Start."], ok: 1,
        fb: ["Doppelter Code muss doppelt geändert werden. Vergisst man eine Stelle, passt nichts mehr zusammen. Genau das ist passiert.",
          "Doppelter Code muss doppelt geändert werden. Vergisst man eine Stelle, passen die Teile nicht mehr zusammen – genau das ist passiert."] },
      start: ["Ich würde …, damit …", "Das Gleiche …, und das Besondere …"],
      anstoss: [["Was haben ein Firmenkunde und ein Privatkunde gemeinsam? Was hat nur einer von beiden?", "Was haben ein Firmenkunde und ein Privatkunde gemeinsam – und was hat nur einer von beiden?"],
        ["Hund und Katze sind beide Tiere. Was haben sie dadurch gemeinsam?", "Hund und Katze sind beide Säugetiere. Was haben sie dadurch automatisch gemeinsam?"]],
      ideen: [
        { x: "Beide Klassen behalten. Bei jeder Änderung eine Checkliste abhaken.", k: ["Hilft etwas. Aber der doppelte Code bleibt. Jede Änderung ist doppelte Arbeit.", "Hilft etwas – aber der doppelte Code bleibt, und jede Änderung bleibt doppelte Arbeit."] },
        { x: ["Das Gleiche in eine eigene Klasse schreiben. Firmenkunde und Privatkunde übernehmen es. Sie ergänzen nur ihr Besonderes.", "Das Gemeinsame in eine eigene Klasse schreiben. Firmenkunde und Privatkunde übernehmen es und ergänzen nur ihr Besonderes."], k: ["Das ist die Idee der Stunde: **Vererbung**. Die **Oberklasse** `Kunde` hat das Gemeinsame. Die **Unterklassen** erben es mit `extends`. Sie ergänzen zum Beispiel `ustId`.", "Das ist die Idee der Stunde: **Vererbung**. Die **Oberklasse** `Kunde` enthält das Gemeinsame, die **Unterklassen** erben es mit `extends` und ergänzen zum Beispiel `ustId`."] },
        { x: "Eine einzige Klasse für alle Kunden mit allen Attributen beider Arten.", k: ["Dann hätte jeder Privatkunde ein leeres Feld für die Umsatzsteuer-ID. Und Sonderregeln werden unübersichtlich.", "Dann hätte jeder Privatkunde ein leeres Feld für die Umsatzsteuer-ID – und Sonderregeln würden unübersichtlich."] },
        { x: "Privatkunde löschen und alle als Firmenkunden führen.", k: ["Dann fehlen die Besonderheiten der Privatkunden, zum Beispiel die Regel für die erste Bestellung.", "Dann fehlen den Privatkunden ihre Besonderheiten – zum Beispiel die Regel für die erste Bestellung."] }],
      passt: 1,
      bruecke: ["„Das Gleiche einmal, das Besondere extra“ heißt **Vererbung**: `public class Firmenkunde extends Kunde`. Die **Oberklasse** `Kunde` hat, was alle haben. Die **Unterklassen** erben es und ergänzen nur ihr Besonderes. `super(…)` ruft den Konstruktor der Oberklasse auf.",
        "Ihre Idee „das Gemeinsame einmal, das Besondere extra“ heißt **Vererbung**: `public class Firmenkunde extends Kunde`. Die **Oberklasse** `Kunde` enthält, was alle haben; die **Unterklassen** erben es und ergänzen nur ihr Besonderes. `super(…)` ruft den Konstruktor der Oberklasse auf. Im Klassendiagramm zeigt ein Pfeil mit leerem Dreieck auf die Oberklasse."]
    }
  },
  "12.1-E18": {
    frage: ["Firmenkunden bekommen 3 %. Privatkunden bekommen bei der ersten Bestellung 5 %. Wie fragt Frau Seidel alle Kunden mit derselben Methode – und jeder bekommt seinen richtigen Rabatt?",
      "Firmenkunden bekommen 3 %, Privatkunden bei der ersten Bestellung 5 %. Wie fragt Frau Seidel für alle Kunden einer Liste mit derselben Methode den Rabatt ab – und jeder bekommt trotzdem seinen richtigen?"],
    pw: {
      stolper: { q: ["Die Schulung kostet 680 €. Ein Firmenkunde bekommt 3 % Rabatt. Was zahlt er?", "Die Schulung kostet 680 €, ein Firmenkunde bekommt 3 % Rabatt. Was zahlt er?"],
        opts: ["680,00 €", "659,60 €", "646,00 €", "700,40 €"], ok: 1,
        fb: ["3 % von 680 € sind 20,40 €. Also 659,60 €. Ein Privatkunde mit erster Bestellung zahlt 646,00 € (5 %). Dieselbe Frage – zwei verschiedene Regeln.",
          "3 % von 680 € sind 20,40 €, also 659,60 €. Ein Privatkunde mit erster Bestellung zahlt 646,00 € (5 %). Dieselbe Frage – zwei verschiedene Regeln."] },
      start: ["Ich würde …, damit …", "Jede Kundenart …"],
      anstoss: [["Im Restaurant fragen Sie: „Was kostet das Menü?“ Für ein Kind kostet es vielleicht weniger. Wer kennt die Regel?", "Im Restaurant fragen alle „Was kostet das Menü?“ – für Kinder oder Stammgäste gilt vielleicht ein anderer Preis. Wer kennt jeweils die Regel?"],
        ["Wo soll die Rabatt-Regel stehen: im Programm, das fragt? Oder bei der Kundenart selbst?", "Wo sollte die Rabatt-Regel stehen – im Programm, das fragt, oder bei der Kundenart selbst?"]],
      ideen: [
        { x: "Im Programm mit `if` fragen, welche Kundenart es ist. Dann rechnen.", k: ["Geht. Aber bei jeder neuen Kundenart muss man alle diese Stellen suchen und ändern.", "Geht, aber bei jeder neuen Kundenart muss man alle diese `if`-Stellen suchen und ändern."] },
        { x: ["Jede Kundenart hat dieselbe Methode für den Rabatt. Aber jede rechnet mit ihrer eigenen Regel.", "Jede Kundenart hat dieselbe Methode für den Rabatt – aber jede rechnet nach ihrer eigenen Regel."], k: ["Das ist die Idee der Stunde: **Überschreiben**. Jede Unterklasse schreibt `berechneRabattProzent()` neu (`@Override`). Java nimmt beim Aufruf die passende Version: **Polymorphie**.", "Das ist die Idee der Stunde: **Überschreiben**. Jede Unterklasse schreibt `berechneRabattProzent()` neu (`@Override`). Beim Aufruf entscheidet Java, welche Version passt: **Polymorphie**."] },
        { x: "Zwei Listen führen: eine für Firmenkunden, eine für Privatkunden.", k: ["Dann muss man alles doppelt durchgehen. Und bei einer dritten Kundenart braucht man eine dritte Liste.", "Dann muss man alles doppelt durchgehen – und bei einer dritten Kundenart eine dritte Liste anlegen."] },
        { x: "Allen Kunden 4 % geben. Das ist der Durchschnitt.", k: ["Dann stimmt der Preis für niemanden. Und die Regeln des Vertriebs sind verletzt.", "Dann stimmen die Preise für niemanden – und die Vertriebsregeln sind verletzt."] }],
      passt: 1,
      bruecke: ["„Dieselbe Methode, jede Kundenart mit eigener Regel“ heißt **Überschreiben**: Die Unterklasse schreibt eine geerbte Methode neu (`@Override`). Ruft man `k.berechneRabattProzent()` auf, nimmt Java die Version der echten Kundenart. Das heißt **Polymorphie**. Soll es „einfach nur Kunde“ nicht geben, macht man die Oberklasse **abstrakt**.",
        "Ihre Idee „dieselbe Methode, jede Kundenart mit eigener Regel“ heißt **Überschreiben**: Die Unterklasse schreibt eine geerbte Methode neu (`@Override`). Ruft man `k.berechneRabattProzent()` an einem Kunden aus der Liste auf, nimmt Java automatisch die Version der echten Kundenart – das nennt man **Polymorphie**. Soll es „einfach nur Kunde“ nicht geben, macht man die Oberklasse **abstrakt**."]
    }
  },
  "12.1-E19": {
    tls: ["Sie testen das alte Buchungsprogramm. Sie tippen „drei“ ein. Das Programm bricht mit einer roten Meldung ab. Frau Demir sagt: „Das darf bei unseren Kolleginnen nicht passieren. Die tippen auch mal ‚drei‘.“",
      "Sie testen das alte Buchungsprogramm und tippen „drei“ ein – das Programm bricht mit einer roten Meldung ab. Frau Demir schüttelt den Kopf: „Das darf bei unseren Kolleginnen nicht passieren. Die tippen auch mal ‚drei‘.“"],
    frage: ["Wer „drei“ statt 3 eintippt, bringt das Programm zum Absturz. Wie bleibt das Programm stabil? Und wie hilft es der Person, es richtig zu machen?",
      "Wer „drei“ statt 3 eintippt, bringt das Buchungsprogramm zum Absturz. Wie bleibt das Programm bei so einem Fehler stabil – und hilft der Person, es richtig zu machen?"],
    pw: {
      stolper: { q: ["Das Programm fragt nach der Teilnehmerzahl. Welche Eingabe bringt es zum Absturz?", "Das Programm erwartet die Teilnehmerzahl. Welche Eingabe bringt es zum Absturz?"],
        opts: ["3", "„drei“", "12", "1"], ok: 1,
        fb: ["`Integer.parseInt(\"drei\")` kann aus Buchstaben keine Zahl machen. Java meldet eine **NumberFormatException**. Ohne Schutz bricht das Programm ab.",
          "`Integer.parseInt(\"drei\")` kann aus Buchstaben keine Zahl machen. Java wirft eine **NumberFormatException** – und ohne Vorkehrung bricht das Programm ab."] },
      start: ["Ich würde …, damit …", "Wenn …, dann soll das Programm …"],
      anstoss: [["Was macht ein Navi, wenn Sie falsch abbiegen? Hört es auf? Oder rechnet es neu?", "Was macht ein Navi, wenn Sie falsch abbiegen – bricht es ab oder rechnet es neu?"],
        ["An welcher Stelle passiert der Fehler? Was soll dort stattdessen passieren?", "An welcher Stelle im Programm passiert der Fehler – und was soll stattdessen passieren?"]],
      ideen: [
        { x: "Ganz groß über das Eingabefeld schreiben: „Bitte nur Ziffern!“", k: ["Hilft vielleicht. Aber wer sich vertippt, bringt das Programm trotzdem zum Absturz.", "Hilft vielleicht – aber wer sich vertippt, bringt das Programm trotzdem zum Absturz."] },
        { x: ["Die gefährliche Stelle absichern: Klappt die Umwandlung nicht, fängt das Programm den Fehler auf. Es gibt einen Hinweis und fragt neu.", "Die gefährliche Stelle absichern: Klappt die Umwandlung nicht, fängt das Programm den Fehler auf, gibt einen Hinweis und fragt neu."], k: ["Das ist die Idee der Stunde: **Ausnahmebehandlung** mit `try { … } catch (NumberFormatException e) { … }`. Dazu eine Schleife, die fragt, bis die Eingabe stimmt.", "Das ist die Idee der Stunde: **Ausnahmebehandlung** mit `try { … } catch (NumberFormatException e) { … }`, dazu eine Schleife, die so lange fragt, bis die Eingabe stimmt."] },
        { x: "Das Programm nach dem Absturz einfach neu starten.", k: ["Dann sind alle Eingaben weg. Und beim nächsten Tippfehler passiert es wieder.", "Dann sind alle Eingaben weg – und beim nächsten Tippfehler passiert es wieder."] },
        { x: "Vor der Umwandlung jedes Zeichen selbst prüfen: Ist es eine Ziffer?", k: ["Geht, ist aber viel Code. Und leicht falsch (Minus? Leerzeichen?). Java hat dafür einen eingebauten Weg.", "Geht, ist aber viel Code und leicht fehlerhaft (Minuszeichen? Leerzeichen?). Java bietet dafür einen eingebauten Weg."] }],
      passt: 1,
      bruecke: ["„Die gefährliche Stelle absichern und bei Fehlern neu fragen“ heißt **Ausnahmebehandlung**. Was schiefgehen kann, steht in `try { … }`. Passiert eine **Exception**, springt Java in `catch (NumberFormatException e) { … }`. Das Programm läuft weiter. Eine `do-while`-Schleife fragt, bis die Eingabe stimmt.",
        "Ihre Idee „die gefährliche Stelle absichern und bei Fehlern neu fragen“ heißt **Ausnahmebehandlung**: Was schiefgehen kann, steht in `try { … }`. Tritt eine **Exception** auf, springt Java in `catch (NumberFormatException e) { … }` – das Programm läuft weiter. Mit einer `do-while`-Schleife fragt es, bis die Eingabe stimmt."]
    }
  },
  "12.1-E20": {
    frage: ["Frau Demirs Team will Fenster statt Terminal. Den Kurs soll man aus einer Liste wählen. Wie fragt das Programm in Fenstern? Und was wählt man besser aus, statt es zu tippen?",
      "Frau Demirs Team will Fenster statt Terminal – mit einer Liste, aus der man den Kurs auswählt. Wie fragt das Programm Angaben in Fenstern ab, und welche Angaben wählt man besser aus, statt sie zu tippen?"],
    pw: {
      stolper: { q: ["Im Terminal tippen Kolleginnen den Kurs ein: „Excel Grundlage“, „excel grundlagen“, „Excel-Grundlagen“. Was ist das Problem?", "Im Terminal tippen Kolleginnen den Kurs ein: „Excel Grundlage“, „excel grundlagen“, „Excel-Grundlagen“. Was ist das Problem?"],
        opts: ["Keins. Das Programm versteht alles.", ["Jede Schreibweise ist anders. Das Programm erkennt den Kurs nicht sicher.", "Jede Schreibweise ist anders – das Programm erkennt den Kurs nicht sicher."], "Der Kurs ist zu teuer.", "Das Terminal kann keine Umlaute."], ok: 1,
        fb: ["Freie Eingabe heißt: viele Schreibweisen, viele Fehler. Gibt es nur wenige feste Möglichkeiten, ist eine Auswahl sicherer als Tippen.",
          "Freie Eingabe heißt: viele Schreibweisen, viele Fehler. Wo es nur wenige feste Möglichkeiten gibt, ist eine Auswahl sicherer als Tippen."] },
      start: ["Ich würde …, damit …", "Für … ein Fenster, und für …"],
      anstoss: [["Wie wählen Sie in einer App Ihre Kleidergröße? Tippen Sie „M“? Oder klicken Sie?", "Wie wählen Sie in einer Shopping-App Ihre Kleidergröße – tippen Sie „M“ ein oder klicken Sie?"],
        ["Welche Angaben gibt es nur in wenigen festen Varianten: Kurs, Teilnehmerzahl, Firmenname?", "Welche der Angaben – Kurs, Teilnehmerzahl, Firmenname – gibt es nur in wenigen festen Varianten?"]],
      ideen: [
        { x: "Im Terminal bleiben und eine Liste mit den genauen Kursnamen danebenlegen.", k: ["Tippfehler bleiben möglich. Und das Team wollte ja weg vom Terminal.", "Tippfehler bleiben möglich – und das Team wollte ja gerade weg vom Terminal."] },
        { x: ["Fenster nutzen: den Kurs aus einer Liste wählen. Die Teilnehmerzahl in ein Feld tippen. Am Ende eine Meldung mit dem Preis.", "Fenster nutzen: den Kurs aus einer Liste auswählen, die Teilnehmerzahl in ein Feld tippen, am Ende eine Meldung mit dem Preis."], k: ["Das ist die Idee der Stunde: **Dialogfenster** mit `JOptionPane`. `showInputDialog` für Eingaben, auch mit Auswahlliste. `showMessageDialog` für Meldungen.", "Das ist die Idee der Stunde: **Dialogfenster** mit `JOptionPane` – `showInputDialog` für Eingaben (auch mit Auswahlliste) und `showMessageDialog` für Meldungen."] },
        { x: "Für jeden Kurs ein eigenes Programm schreiben.", k: ["Drei Programme statt einem. Bei jedem neuen Kurs noch eins.", "Drei Programme statt einem – und bei jedem neuen Kurs ein weiteres."] },
        { x: "Alle Angaben aus Listen wählen, auch die Teilnehmerzahl.", k: ["Bei Zahlen bis 100 wäre die Liste riesig. Zahlen tippt man besser ein – und sichert sie mit try-catch ab.", "Bei Zahlen bis 100 wäre die Liste riesig – Zahlen tippt man besser ein und sichert Tippfehler mit try-catch ab."] }],
      passt: 1,
      bruecke: ["„Auswählen statt tippen, Meldung im Fenster“ heißt in Java **Dialogfenster** mit `JOptionPane`. `showInputDialog(…)` fragt eine Eingabe ab. Mit einem Array von Kursen wird daraus eine Auswahlliste. `showMessageDialog(…)` zeigt das Ergebnis.",
        "Ihre Idee „auswählen statt tippen, Meldung im Fenster“ heißt in Java **Dialogfenster** mit `JOptionPane`: `showInputDialog(…)` fragt eine Eingabe ab – mit einem Array von Kursen sogar als Auswahlliste – und `showMessageDialog(…)` zeigt das Ergebnis. Die Teilnehmerzahl sichern Sie weiter mit try-catch ab."]
    }
  },
  "12.1-E22": {
    frage: ["Frau Demirs Team bucht mit Fenstern. Aber nach jeder Buchung ist das Programm zu Ende. Wie bleibt ein Fenster offen und reagiert erst, wenn jemand auf „Buchen“ klickt?",
      "Frau Demirs Team bucht mit Dialogfenstern – doch nach jeder Buchung ist das Programm beendet. Wie bleibt ein Fenster offen und reagiert genau dann, wenn jemand auf „Buchen“ oder „Leeren“ klickt?"],
    pw: {
      stolper: { q: ["Eine Kollegin bucht mit dem Programm aus E20. Dann ruft der nächste Kunde an. Was muss sie tun?", "Eine Kollegin hat gerade mit dem Programm aus E20 gebucht, da ruft der nächste Kunde an. Was muss sie tun?"],
        opts: ["Nichts. Das Programm fragt von selbst weiter.", ["Das Programm neu starten und alle Fenster wieder der Reihe nach durchklicken.", "Das Programm neu starten und alle Dialoge wieder in derselben Reihenfolge durchklicken."], "Im letzten Fenster auf „OK“ klicken, dann geht es weiter.", "Den Computer neu starten."], ok: 1,
        fb: ["Bei Dialogfenstern bestimmt das Programm die Reihenfolge. Nach der letzten Meldung ist main fertig. Für jede Buchung beginnt alles von vorn.",
          "Bei Dialogfenstern bestimmt das Programm die Reihenfolge, und nach der letzten Meldung ist main fertig. Für jede weitere Buchung beginnt alles von vorn."] },
      start: ["Das Fenster soll …, und wenn jemand klickt, …", "Ich würde ein Fenster bauen, das …, und bei einem Klick auf … soll …"],
      anstoss: [["Wer bestimmt in einer App auf Ihrem Handy, was als Nächstes passiert: die App oder Sie?", "Wer bestimmt in einer App auf Ihrem Handy, was als Nächstes passiert – die App oder Sie?"],
        ["Woher weiß das Programm, dass jemand geklickt hat? Muss es ständig nachschauen? Oder kann es Bescheid bekommen?", "Woher weiß das Programm, dass jemand geklickt hat – muss es ständig nachschauen, oder kann es Bescheid bekommen?"]],
      ideen: [
        { x: "Die Dialoge aus E20 in eine Schleife packen, damit sie immer wieder kommen.", k: ["Dann bucht man mehrmals. Aber die Reihenfolge bleibt fest. Und man kann vor dem Abschicken nichts mehr ändern.", "Dann lässt sich mehrmals buchen – aber die Reihenfolge bleibt fest, und vor dem Abschicken kann man nichts mehr korrigieren."] },
        { x: ["Ein Fenster mit Liste, Feld und zwei Knöpfen bauen. Bei einem Klick wird das Programm benachrichtigt und rechnet.", "Ein Fenster mit Auswahlliste, Eingabefeld und den Schaltflächen „Buchen“ und „Leeren“ bauen. Bei einem Klick wird das Programm benachrichtigt und reagiert."], k: ["Das ist die Idee der Stunde: **Ereignissteuerung**. Das Fenster bleibt offen. Ein Klick ist ein Ereignis, und Java ruft dann eine Methode auf.", "Das ist die Idee der Stunde: **Ereignissteuerung**. Das Fenster bleibt offen; jeder Klick ist ein Ereignis, auf das das Programm mit einer Methode reagiert."] },
        { x: "Das Programm fragt jede Sekunde nach, ob jemand geklickt hat.", k: ["Das geht, ist aber umständlich. Java kann das besser: Es sagt dem Programm Bescheid, wenn geklickt wurde.", "Das ginge, wäre aber umständlich und verschwendet Rechenzeit. Java meldet einen Klick von selbst – man muss nur zuhören."] },
        { x: "Alles im Terminal lassen und nach jeder Buchung fragen: „Noch eine? (j/n)“", k: ["Dann bucht man mehrmals. Aber das Team wollte ja weg vom Terminal.", "Damit sind mehrere Buchungen möglich – aber das Team wollte ja gerade weg vom Terminal."] }],
      passt: 1,
      bruecke: ["„Benachrichtigt werden, wenn jemand klickt“ heißt in Java **Ereignissteuerung**. Die Klasse wird mit `implements ActionListener` zum Zuhörer. `buchenKnopf.addActionListener(this)` meldet sie an. Bei jedem Klick ruft Java `actionPerformed(e)` auf. `e.getSource()` verrät, welcher Knopf es war.",
        "Ihre Idee „benachrichtigt werden, wenn jemand klickt“ heißt in Java **Ereignissteuerung**: Mit `implements ActionListener` wird die Klasse zum Zuhörer, `buchenKnopf.addActionListener(this)` meldet sie an, und bei jedem Klick ruft Java `actionPerformed(e)` auf. Mit `e.getSource()` finden Sie heraus, welche Schaltfläche es war. Tippfehler fangen Sie weiter mit try-catch ab."]
    }
  }
};
