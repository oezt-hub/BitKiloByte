/* Problem-Werkstatt, Reihe 4 (Kunden, Rechnungen, Rechnungsbuch). Texte als [vereinfacht, standard]. */
module.exports = {
  "12.1-M13": {
    tls: ["Frau Krüger zeigt auf ihre Liste: „Zweirad Kettenblatt steht hier zweimal. Einmal mit Dortmund, einmal mit Bochum. Was stimmt denn nun?“ Der Kunde ist umgezogen. Geändert wurde aber nur eine Zeile. Frau Krüger sagt: „So etwas darf nicht mehr passieren.“",
      "Frau Krüger zeigt auf ihre Liste: „Zweirad Kettenblatt steht hier zweimal – einmal mit Dortmund, einmal mit Bochum. Was stimmt denn nun?“ Der Kunde ist umgezogen, geändert wurde aber nur eine Zeile. „So etwas darf uns nicht mehr passieren“, sagt Frau Krüger."],
    frage: ["Zweirad Kettenblatt steht mit jeder Rechnung neu in der Liste. Mal mit Dortmund, mal mit Bochum. Wie weiß jede Rechnung, zu welchem Kunden sie gehört – ohne die Kundendaten mehrfach zu speichern?",
      "Zweirad Kettenblatt steht mit jeder Rechnung neu in der Liste – einmal mit Dortmund, einmal mit Bochum. Wie kann jede Rechnung wissen, zu welchem Kunden sie gehört, ohne dass die Kundendaten mehrfach gespeichert werden?"],
    pw: {
      stolper: { q: ["Zweirad Kettenblatt ist nach Bochum gezogen. In der Liste steht der Kunde bei 4 Rechnungen. Wie viele Stellen muss man ändern? Was passiert, wenn man eine vergisst?", "Zweirad Kettenblatt ist nach Bochum gezogen und steht in Frau Krügers Liste bei 4 Rechnungen. Wie viele Stellen muss man ändern – und was passiert, wenn man eine vergisst?"],
        opts: ["Eine Stelle. Alles gut.", ["Vier Stellen. Vergisst man eine, steht der Kunde mit zwei Orten in der Liste.", "Vier Stellen – vergisst man eine, steht der Kunde mit zwei Orten in der Liste."], "Keine. Der Ort ist egal.", "Vier Stellen, aber Java korrigiert Fehler selbst."], ok: 1,
        fb: ["Wer dieselben Daten mehrmals speichert, muss jede Änderung mehrmals machen. Vergisst man eine Stelle, widersprechen sich die Daten. Genau das ist passiert.",
          "Wer dieselben Daten mehrfach speichert, muss jede Änderung mehrfach machen. Vergisst man eine Stelle, widersprechen sich die Daten – genau das ist passiert."] },
      start: ["Ich würde …, damit …", "Jeder Kunde …, und jede Rechnung …"],
      anstoss: [["In Ihrem Handy steht jeder Kontakt einmal. Wie „weiß“ eine Nachricht, von wem sie kommt?", "In Ihrem Handy steht jeder Kontakt genau einmal. Wie „weiß“ eine Nachricht trotzdem, von wem sie kommt?"],
        ["Was muss die Rechnung über den Kunden speichern: seine ganzen Daten? Oder nur, wer er ist?", "Was müsste die Rechnung über den Kunden speichern – seine ganzen Daten oder nur, wer er ist?"]],
      ideen: [
        { x: "Bei jeder Rechnung die Kundendaten weiter abtippen, aber besser aufpassen.", k: ["Das Problem bleibt: Jeder Umzug muss an vielen Stellen geändert werden.", "Das Problem bleibt: Jeder Umzug muss an vielen Stellen geändert werden."] },
        { x: ["Jeden Kunden nur einmal als eigenes Objekt anlegen. Jede Rechnung merkt sich nur, welcher Kunde gemeint ist.", "Jeden Kunden nur einmal als eigenes Objekt anlegen. Jede Rechnung merkt sich nur, welcher Kunde gemeint ist."], k: ["Das ist die Idee der Stunde: eine **Assoziation**. Die Rechnung bekommt das Attribut `private Kunde kunde;`. Das ist ein **Verweis** auf das eine Kunden-Objekt.", "Das ist die Idee der Stunde: eine **Assoziation**. Die Rechnung bekommt das Attribut `private Kunde kunde;` – einen **Verweis** auf das eine Kunden-Objekt."] },
        { x: "Die Kundendaten ganz weglassen.", k: ["Dann weiß niemand mehr, wohin die Rechnung geht.", "Dann weiß niemand mehr, an wen die Rechnung geht."] },
        { x: "Bei einem Umzug alle Rechnungen löschen und neu schreiben.", k: ["Viel Arbeit. Und alte Rechnungen soll man in der Buchhaltung nicht nachträglich verändern.", "Viel Arbeit – und alte Rechnungen soll man in der Buchhaltung nicht nachträglich verändern."] }],
      passt: 1,
      bruecke: ["„Jeden Kunden einmal, die Rechnung zeigt nur auf ihn“ heißt **Assoziation**: Eine Klasse kennt eine andere. Die Rechnung bekommt ein Attribut vom Typ `Kunde`: `private Kunde kunde;`. Zieht der Kunde um, ändert man den Ort einmal im Kunden-Objekt. Alle Rechnungen sehen die Änderung. Im Klassendiagramm zeichnet man eine Linie zwischen den Klassen.",
        "Ihre Idee „jeden Kunden einmal, die Rechnung zeigt nur auf ihn“ heißt **Assoziation**: Eine Klasse kennt eine andere. Die Rechnung bekommt ein Attribut vom Typ `Kunde` (`private Kunde kunde;`). Ändert sich der Ort, ändert man ihn einmal im Kunden-Objekt – alle Rechnungen sehen die Änderung. Im Klassendiagramm zeichnet man eine Linie zwischen den Klassen."]
    }
  },
  "12.1-M21": {
    tls: ["Frau Krüger möchte drei Dinge wissen: Wie viel schuldet Zweirad Kettenblatt insgesamt? Welcher Betrag ist der höchste? Wie viele Rechnungen liegen über 500 Euro? Der Kunde hat vier offene Rechnungen. Mit Ihrem bisherigen Wissen bräuchten Sie vier Variablen. Frau Krüger lacht: „Und bei 100 Rechnungen dann 100 Variablen?“",
      "Frau Krüger möchte wissen, wie viel Zweirad Kettenblatt insgesamt schuldet, welcher Betrag der höchste ist und wie viele Rechnungen über 500 Euro liegen. Der Kunde hat vier offene Rechnungen – mit Ihrem bisherigen Wissen bräuchten Sie vier Variablen. Frau Krüger lacht: „Und bei 100 Rechnungen dann 100 Variablen?“"],
    frage: ["Frau Krüger will die Summe, den höchsten Betrag und die Anzahl über 500 Euro wissen. Wie speichern wir viele Beträge so, dass das Programm mit allen rechnen kann?",
      "Frau Krüger will Summe, höchsten Betrag und die Anzahl der Rechnungen über 500 Euro wissen. Wie speichern wir viele Beträge so, dass das Programm mit allen auf einmal rechnen kann?"],
    pw: {
      stolper: { q: ["Für die vier Beträge bräuchte man bisher vier Variablen: betrag1 bis betrag4. Morgen kommt eine fünfte Rechnung dazu. Was passiert?", "Mit dem bisherigen Wissen bräuchte man für die vier Beträge vier Variablen: betrag1 bis betrag4. Was passiert, wenn morgen eine fünfte Rechnung dazukommt?"],
        opts: ["Nichts, vier reichen.", ["Man muss eine neue Variable anlegen und den Code an vielen Stellen ändern.", "Man muss eine neue Variable anlegen und den Code an mehreren Stellen ergänzen."], "Java legt die Variable selbst an.", "Die fünfte Rechnung wird nicht beachtet."], ok: 1,
        fb: ["Für jede neue Rechnung müsste man das Programm ändern. Bei 100 Rechnungen wären es 100 Variablen.",
          "Für jede neue Rechnung müsste man das Programm an mehreren Stellen ändern – bei 100 Rechnungen wären es 100 Variablen."] },
      start: ["Ich würde …, damit …", "Alle Beträge …, dann …"],
      anstoss: [["Denken Sie an eine Tablettenbox: viele Fächer, durchnummeriert, alle gleich.", "Denken Sie an eine Tablettenbox für die Woche: viele gleiche Fächer, durchnummeriert."],
        ["Wie zählen Sie eine lange Liste von Hand zusammen? Zeile für Zeile?", "Wie gehen Sie vor, wenn Sie eine lange Liste von Hand zusammenzählen?"]],
      ideen: [
        { x: "Für jeden Betrag eine eigene Variable.", k: ["Klappt nur, solange es wenige und immer gleich viele Beträge sind.", "Klappt nur, solange die Zahl der Beträge klein und fest ist – und jeder Betrag muss einzeln im Code stehen."] },
        { x: ["Alle Beträge in nummerierte Fächer legen. Dann Fach für Fach durchgehen.", "Alle Beträge in eine nummerierte Reihe von Fächern legen und dann Fach für Fach durchgehen."], k: ["Das ist die Idee der Stunde: ein **Array** (`double[] betraege`). Man greift über den **Index** zu: `betraege[0]`. Eine `for`-Schleife geht bis `betraege.length`.", "Das ist die Idee der Stunde: ein **Array** (`double[] betraege`), Zugriff über den **Index** (`betraege[0]`) und eine `for`-Schleife bis `betraege.length`."] },
        { x: "Die Beträge in einen langen Text schreiben: \"462.32;308.21;…\"", k: ["Mit Text kann das Programm nicht rechnen. Man müsste ihn erst wieder zerlegen.", "Mit Text kann das Programm nicht rechnen – man müsste ihn erst wieder zerlegen."] },
        { x: "Die Summe vorher mit dem Taschenrechner ausrechnen und nur sie speichern.", k: ["Dann kennt das Programm weder den höchsten Betrag noch die Anzahl über 500 €.", "Dann kennt das Programm weder den höchsten Betrag noch die Anzahl über 500 €."] }],
      passt: 1,
      bruecke: ["„Nummerierte Fächer, eins nach dem anderen durchgehen“ heißt **Array**: `double[] betraege = {462.32, 308.21, 129.50, 899.00};`. Jedes Fach hat einen **Index**. Er beginnt bei 0. Mit `for (int i = 0; i < betraege.length; i++)` geht das Programm alle Fächer durch. So rechnet es Summe, Maximum und Anzahl aus.",
        "Ihre Idee „nummerierte Fächer, eins nach dem anderen durchgehen“ heißt **Array**: `double[] betraege = {462.32, 308.21, 129.50, 899.00};`. Jedes Fach hat einen **Index**, beginnend bei 0. Mit `for (int i = 0; i < betraege.length; i++)` geht das Programm alle Fächer durch und berechnet Summe, Maximum und Anzahl."]
    }
  },
  "12.1-M15": {
    tls: ["Jeden Tag kommen neue Rechnungen dazu. Ein Array hat eine feste Länge. Es ist schnell voll. „Ich weiß heute doch nicht, wie viele Rechnungen wir im Dezember schreiben“, sagt Frau Krüger. „Und wie viel noch offen ist, will ich auch wissen.“",
      "Jeden Tag kommen neue Rechnungen hinzu – ein Array mit fester Länge ist da schnell voll. „Ich weiß doch heute nicht, wie viele Rechnungen wir im Dezember schreiben“, sagt Frau Krüger. „Und ausrechnen, wie viel noch offen ist, möchte ich auch.“"],
    frage: ["Niemand weiß vorher, wie viele Rechnungen es werden. Wie speichert das Rechnungsbuch beliebig viele Rechnungen? Und wie rechnet es mit allen?",
      "Niemand weiß vorher, wie viele Rechnungen es werden. Wie speichert das Rechnungsbuch beliebig viele Rechnungen – und rechnet trotzdem mit allen?"],
    pw: {
      stolper: { q: ["Das Array hat Platz für 10 Rechnungen: `new Rechnung[10]`. Heute kommt die elfte. Was passiert?", "Das Array hat Platz für 10 Rechnungen (`new Rechnung[10]`). Heute kommt die elfte dazu. Was passiert?"],
        opts: ["Das Array wird von selbst größer.", ["Es ist voll. Die elfte passt nicht hinein. Das Programm bricht mit einem Fehler ab.", "Es ist voll – die elfte passt nicht hinein, das Programm bricht mit einem Fehler ab."], "Die erste Rechnung wird überschrieben.", "Java legt ein zweites Array an."], ok: 1,
        fb: ["Ein Array hat eine feste Länge. Ist es voll, passt nichts mehr hinein. Das Programm meldet einen Fehler.",
          "Ein Array hat eine feste Länge. Ist es voll, passt nichts mehr hinein – das Programm meldet einen Fehler (ArrayIndexOutOfBoundsException)."] },
      start: ["Ich würde …, damit …", "Man bräuchte …, die …"],
      anstoss: [["Eine Einkaufsliste auf Papier: Muss man vorher wissen, wie lang sie wird?", "Wie ist es bei einer Einkaufsliste auf Papier: Muss man vorher wissen, wie lang sie wird?"],
        ["Welche Rechnungen gehören zur offenen Summe: alle oder nur bestimmte?", "Welche Rechnungen gehören zur offenen Summe – alle oder nur bestimmte?"]],
      ideen: [
        { x: "Ein sehr großes Array anlegen, zum Beispiel für 10.000 Rechnungen.", k: ["Verschwendet Platz. Und irgendwann ist auch das voll.", "Verschwendet Platz – und irgendwann ist auch das voll. Man weiß nie sicher, wie groß es sein muss."] },
        { x: ["Eine Liste nehmen, die mitwächst. Jede neue Rechnung kommt hinten dazu. Für die Summe nur die offenen zusammenzählen.", "Eine Liste nehmen, die mitwächst: Jede neue Rechnung wird hinten angehängt. Für die Summe nur die offenen zusammenzählen."], k: ["Das ist die Idee der Stunde: eine **ArrayList** (`ArrayList<Rechnung>`). `add()` hängt an. Eine **for-each-Schleife** geht alle durch. `if (!r.isBezahlt())` nimmt nur die offenen.", "Das ist die Idee der Stunde: eine **ArrayList** (`ArrayList<Rechnung>`). `add()` hängt an, eine **for-each-Schleife** geht alle durch, `if (!r.isBezahlt())` filtert die offenen."] },
        { x: "Jeden Monat ein neues Array anlegen.", k: ["Dann liegen die Rechnungen in vielen Arrays. Die Summe über alle wird mühsam.", "Dann sind die Rechnungen auf viele Arrays verteilt – die Summe über alle wird mühsam."] },
        { x: "Alle Rechnungen zusammenzählen, egal ob bezahlt.", k: ["Dann stimmt die offene Summe nicht. Bezahlte Rechnungen gehören nicht dazu.", "Dann stimmt die offene Summe nicht – bezahlte Rechnungen gehören nicht hinein."] }],
      passt: 1,
      bruecke: ["„Eine Liste, die mitwächst“ heißt in Java **ArrayList**: `ArrayList<Rechnung> rechnungen = new ArrayList<Rechnung>();`. Mit `add(r)` kommt eine Rechnung dazu. `size()` sagt, wie viele es sind. Mit `for (Rechnung r : rechnungen)` geht das Programm alle durch. Es addiert nur die offenen.",
        "Ihre Idee „eine Liste, die mitwächst“ heißt in Java **ArrayList**: `ArrayList<Rechnung> rechnungen = new ArrayList<Rechnung>();`. Mit `add(r)` kommt eine Rechnung hinzu, `size()` sagt, wie viele es sind. Mit `for (Rechnung r : rechnungen)` geht das Programm alle durch – und addiert nur die offenen."]
    }
  },
  "12.1-M16": {
    frage: ["Auf dem Kontoauszug stehen RE 1032 und RE 1099. Wie findet das Rechnungsbuch eine Rechnung über ihre Nummer? Und was passiert, wenn es die Nummer nicht gibt?",
      "Auf dem Kontoauszug stehen RE 1032 und RE 1099. Wie findet das Rechnungsbuch eine Rechnung über ihre Nummer – und was soll passieren, wenn es die Nummer gar nicht gibt?"],
    pw: {
      stolper: { q: ["Im Rechnungsbuch stehen die Rechnungen 1031, 1032 und 1034. Auf dem Kontoauszug steht „RE 1099 Kiosk Ecke“. Was ist hier los?", "Im Rechnungsbuch stehen die Rechnungen 1031, 1032 und 1034. Auf dem Kontoauszug steht „RE 1099 Kiosk Ecke“. Was ist hier los?"],
        opts: ["Die Rechnung 1099 ist bezahlt.", ["Zu 1099 gibt es keine Rechnung im Buch. Die Zahlung passt zu keiner Rechnung.", "Zu 1099 gibt es keine Rechnung im Buch – die Zahlung lässt sich nicht zuordnen."], "1099 ist dieselbe wie 1032.", "Das Rechnungsbuch ist kaputt."], ok: 1,
        fb: ["Eine Zahlung ohne passende Rechnung. Vielleicht ein Tippfehler. Das Programm darf dann nicht abstürzen. Es muss Bescheid sagen.",
          "Eine Zahlung ohne passende Rechnung – vielleicht ein Tippfehler im Verwendungszweck. Das Programm darf dann nicht abstürzen, sondern muss Bescheid sagen."] },
      start: ["Ich würde …, bis …", "Das Programm müsste …, und wenn …"],
      anstoss: [["Wie suchen Sie in einem Stapel Papierrechnungen eine bestimmte Nummer?", "Wie suchen Sie in einem Stapel Papierrechnungen nach einer bestimmten Nummer?"],
        ["Was soll Frau Krüger sehen, wenn die Nummer nicht im Buch steht?", "Was soll Frau Krüger sehen, wenn die Nummer nicht im Buch steht?"]],
      ideen: [
        { x: "Frau Krüger sucht die Rechnung von Hand in der Liste.", k: ["Bei vielen Rechnungen dauert das. Und genau dabei passieren Verwechslungen.", "Bei Hunderten von Rechnungen dauert das – und genau dabei passieren Verwechslungen."] },
        { x: ["Das Programm geht die Rechnungen eine nach der anderen durch, bis die Nummer passt. Findet es keine, meldet es das.", "Das Programm geht die Rechnungen eine nach der anderen durch, bis die Nummer passt. Findet es keine, meldet es das."], k: ["Das ist die Idee der Stunde: eine **lineare Suche** mit for-each. `suche(int nummer)` gibt die Rechnung zurück – oder `null`, wenn es sie nicht gibt.", "Das ist die Idee der Stunde: eine **lineare Suche** mit for-each. `suche(int nummer)` gibt die Rechnung zurück – oder `null`, wenn es sie nicht gibt. `bezahlen()` prüft auf `null` und meldet den Fehler."] },
        { x: "Die Rechnungsnummer als Platz in der Liste nehmen: `rechnungen.get(1032)`.", k: ["Die Liste hat keine 1032 Plätze. Der Index ist der Platz in der Liste, nicht die Rechnungsnummer. Das Programm stürzt ab.", "Die Liste hat keine 1032 Plätze – der Index ist die Position in der Liste, nicht die Rechnungsnummer. Das Programm würde abstürzen."] },
        { x: "Einfach die erste offene Rechnung als bezahlt markieren.", k: ["Dann wird die falsche Rechnung bezahlt. Und der Kunde wird später zu Unrecht gemahnt.", "Dann wird die falsche Rechnung bezahlt – und der Kunde später zu Unrecht gemahnt."] }],
      passt: 1,
      bruecke: ["„Eine nach der anderen ansehen, bis die Nummer passt“ heißt **lineare Suche**: `for (Rechnung r : rechnungen) { if (r.getNummer() == nummer) return r; }`. Nach der Schleife steht `return null;`. `null` heißt: kein Objekt. Wer das Ergebnis benutzt, prüft zuerst `if (r != null)`.",
        "Ihre Idee „eine nach der anderen ansehen, bis die Nummer passt“ heißt **lineare Suche**: `for (Rechnung r : rechnungen) { if (r.getNummer() == nummer) return r; }` und nach der Schleife `return null;`. `null` heißt „kein Objekt“. Wer das Ergebnis benutzt, prüft zuerst `if (r != null)` – sonst stürzt das Programm ab."]
    }
  },
  "12.1-M14": {
    tls: ["Frau Neumann ist neu im Entwicklungsteam. Sie soll das Rechnungsbuch weiterentwickeln. „Was passiert eigentlich alles bei `rb.bezahlen(1032)`?“, fragt sie. Den ganzen Code wollen Sie ihr nicht vorlesen. Sie soll den Ablauf auf einen Blick sehen.",
      "Frau Neumann ist neu im Entwicklungsteam und soll das Rechnungsbuch weiterentwickeln. „Was passiert eigentlich alles bei `rb.bezahlen(1032)`?“, fragt sie. Den ganzen Code wollen Sie ihr nicht vorlesen – sie soll den Ablauf auf einen Blick sehen."],
    frage: ["Frau Neumann fragt: Was passiert alles bei `rb.bezahlen(1032)`? Wie zeigen wir ihr den Ablauf zwischen den Objekten auf einen Blick?",
      "Frau Neumann fragt, was bei `rb.bezahlen(1032)` alles passiert. Wie zeigen wir ihr den Ablauf zwischen den Objekten auf einen Blick – ohne den ganzen Code vorzulesen?"],
    pw: {
      stolper: { q: ["Bei `rb.bezahlen(1032)` passiert einiges. Welche Objekte sind beteiligt?", "Bei `rb.bezahlen(1032)` passiert einiges. Welche Objekte sind beteiligt?"],
        opts: ["nur das Rechnungsbuch", "das Testprogramm, das Rechnungsbuch und die Rechnung 1032", "nur die Rechnung 1032", "alle Kunden"], ok: 1,
        fb: ["Das Testprogramm ruft `bezahlen` am Rechnungsbuch auf. Das Rechnungsbuch sucht die Rechnung. Dann ruft es an ihr `bezahlen()` auf. Drei Objekte sprechen nacheinander miteinander.",
          "Das Testprogramm ruft `bezahlen` am Rechnungsbuch auf, das Rechnungsbuch sucht die Rechnung und ruft an ihr `bezahlen()` auf – drei Objekte reden nacheinander miteinander."] },
      start: ["Ich würde …, damit …", "Man könnte zeichnen, …"],
      anstoss: [["Wie zeigt ein Comic, wer wann mit wem spricht?", "Wie zeigt ein Comic, wer wann mit wem spricht?"],
        ["Was ist für Frau Neumann wichtiger: jede Zeile Code? Oder wer wen in welcher Reihenfolge aufruft?", "Was ist für Frau Neumann wichtiger: jede Codezeile – oder wer wen in welcher Reihenfolge aufruft?"]],
      ideen: [
        { x: "Frau Neumann den ganzen Code ausdrucken.", k: ["Sie sieht jede Zeile. Aber nicht auf einen Blick, wer wen aufruft.", "Sie sieht jede Zeile, aber nicht auf einen Blick, wer wen aufruft."] },
        { x: ["Die Objekte nebeneinander zeichnen. Pfeile zeigen, wer wen in welcher Reihenfolge aufruft – von oben nach unten.", "Die Objekte nebeneinander zeichnen und mit Pfeilen zeigen, wer wen in welcher Reihenfolge aufruft – von oben nach unten."], k: ["Das ist die Idee der Stunde: ein **Sequenzdiagramm**. Oben stehen die Objekte. Nach unten läuft die Zeit. Pfeile sind Methodenaufrufe. Gestrichelte Pfeile sind Rückgaben.", "Das ist die Idee der Stunde: ein **Sequenzdiagramm**. Oben die Objekte, nach unten läuft die Zeit, Pfeile sind Methodenaufrufe, gestrichelte Pfeile die Rückgaben."] },
        { x: "Das Klassendiagramm zeigen.", k: ["Es zeigt, welche Klassen es gibt. Aber nicht, was nacheinander passiert.", "Es zeigt, welche Klassen es gibt und wie sie zusammenhängen – aber nicht, was nacheinander passiert."] },
        { x: "Den Ablauf als Text aufschreiben.", k: ["Geht. Aber bei mehreren Objekten wird es schnell unübersichtlich.", "Geht, wird aber bei mehreren Objekten schnell unübersichtlich."] }],
      passt: 1,
      bruecke: ["„Objekte nebeneinander, Pfeile von oben nach unten“ heißt **Sequenzdiagramm** (UML). Jedes Objekt hat eine Lebenslinie nach unten. Ein Pfeil ist ein Methodenaufruf. Ein gestrichelter Pfeil ist die Rückgabe.",
        "Ihre Idee „Objekte nebeneinander, Pfeile von oben nach unten“ heißt **Sequenzdiagramm** (UML). Jedes Objekt hat eine Lebenslinie nach unten, ein Pfeil ist ein Methodenaufruf, ein gestrichelter Pfeil die Rückgabe. So sieht man auf einen Blick, wer wen in welcher Reihenfolge aufruft."]
    }
  }
};
