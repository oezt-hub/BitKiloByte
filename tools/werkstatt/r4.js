/* Problem-Werkstatt, Reihe 4 (Die Lagerverwaltung, Herr Lindner). Texte als [vereinfacht, standard].
   Neues Szenario seit 16.12.2026 – tls und frage kommen aus tools/reihen/r4/didaktik.js, hier nur die Werkstatt (pw). */
module.exports = {
  "12.1-E13": {
    pw: {
      stolper: { q: ["Scantec ist nach Gütersloh gezogen. In der Liste steht Scantec bei 4 Artikeln. Wie viele Stellen muss man ändern? Was passiert, wenn man eine vergisst?", "Scantec ist nach Gütersloh gezogen und steht in Herrn Lindners Liste bei 4 Artikeln. Wie viele Stellen muss man ändern – und was passiert, wenn man eine vergisst?"],
        opts: ["Eine Stelle. Alles gut.", ["Vier Stellen. Vergisst man eine, steht Scantec mit zwei Orten in der Liste.", "Vier Stellen – vergisst man eine, steht Scantec mit zwei Orten in der Liste."], "Keine. Der Ort ist egal.", "Vier Stellen, aber Java korrigiert Fehler selbst."], ok: 1,
        fb: ["Wer dieselben Daten mehrmals speichert, muss jede Änderung mehrmals machen. Vergisst man eine Stelle, widersprechen sich die Daten. Genau das ist passiert.",
          "Wer dieselben Daten mehrfach speichert, muss jede Änderung mehrfach machen. Vergisst man eine Stelle, widersprechen sich die Daten – genau das ist passiert."] },
      start: ["Ich würde …, damit …", "Jeder Lieferant …, und jeder Artikel …"],
      anstoss: [["In Ihrem Handy steht jeder Kontakt einmal. Wie „weiß“ eine Nachricht, von wem sie kommt?", "In Ihrem Handy steht jeder Kontakt genau einmal. Wie „weiß“ eine Nachricht trotzdem, von wem sie kommt?"],
        ["Was muss der Artikel über den Lieferanten speichern: seine ganzen Daten? Oder nur, wer er ist?", "Was müsste der Artikel über den Lieferanten speichern – seine ganzen Daten oder nur, wer er ist?"]],
      ideen: [
        { x: "Bei jedem Artikel die Lieferantendaten weiter abtippen, aber besser aufpassen.", k: ["Das Problem bleibt: Jeder Umzug muss an vielen Stellen geändert werden.", "Das Problem bleibt: Jeder Umzug muss an vielen Stellen geändert werden."] },
        { x: ["Jeden Lieferanten nur einmal als eigenes Objekt anlegen. Jeder Artikel merkt sich nur, welcher Lieferant gemeint ist.", "Jeden Lieferanten nur einmal als eigenes Objekt anlegen. Jeder Artikel merkt sich nur, welcher Lieferant gemeint ist."], k: ["Das ist die Idee der Lerneinheit: eine **Assoziation**. Der Artikel bekommt das Attribut `private Lieferant lieferant;`. Das ist ein **Verweis** auf das eine Lieferant-Objekt.", "Das ist die Idee der Lerneinheit: eine **Assoziation**. Der Artikel bekommt das Attribut `private Lieferant lieferant;` – einen **Verweis** auf das eine Lieferant-Objekt."] },
        { x: "Die Lieferantendaten ganz weglassen.", k: ["Dann weiß niemand mehr, wo man nachbestellen muss.", "Dann weiß niemand mehr, bei wem nachbestellt werden muss."] },
        { x: "Bei einem Umzug alle Artikel löschen und neu anlegen.", k: ["Viel Arbeit. Und dabei können Bestände verloren gehen.", "Viel Arbeit – und dabei können Bestände verloren gehen."] }],
      passt: 1,
      bruecke: ["„Jeden Lieferanten einmal, der Artikel zeigt nur auf ihn“ heißt **Assoziation**: Eine Klasse kennt eine andere. Der Artikel bekommt ein Attribut vom Typ `Lieferant`: `private Lieferant lieferant;`. Zieht der Lieferant um, ändert man den Ort einmal im Lieferant-Objekt. Alle Artikel sehen die Änderung. Im Klassendiagramm zeichnet man eine Linie zwischen den Klassen.",
        "Ihre Idee „jeden Lieferanten einmal, der Artikel zeigt nur auf ihn“ heißt **Assoziation**: Eine Klasse kennt eine andere. Der Artikel bekommt ein Attribut vom Typ `Lieferant` (`private Lieferant lieferant;`). Ändert sich der Ort, ändert man ihn einmal im Lieferant-Objekt – alle Artikel sehen die Änderung. Im Klassendiagramm zeichnet man eine Linie zwischen den Klassen."]
    }
  },
  "12.1-E21": {
    pw: {
      stolper: { q: ["Für die fünf Tage bräuchte man bisher fünf Variablen: montag bis freitag. Herr Lindner will jetzt den ganzen Monat auswerten. Was passiert?", "Mit dem bisherigen Wissen bräuchte man für die fünf Tage fünf Variablen: montag bis freitag. Was passiert, wenn Herr Lindner den ganzen Monat auswerten will?"],
        opts: ["Nichts, fünf reichen.", ["Man muss viele neue Variablen anlegen und den Code an vielen Stellen ändern.", "Man muss viele neue Variablen anlegen und den Code an mehreren Stellen ergänzen."], "Java legt die Variablen selbst an.", "Die anderen Tage werden nicht beachtet."], ok: 1,
        fb: ["Für jeden weiteren Tag müsste man das Programm ändern. Für ein Jahr wären es über 250 Variablen.",
          "Für jeden weiteren Tag müsste man das Programm an mehreren Stellen ändern – für ein Jahr wären es über 250 Variablen."] },
      start: ["Ich würde …, damit …", "Alle Tageswerte …, dann …"],
      anstoss: [["Denken Sie an eine Tablettenbox: viele Fächer, durchnummeriert, alle gleich.", "Denken Sie an eine Tablettenbox für die Woche: viele gleiche Fächer, durchnummeriert."],
        ["Wie zählen Sie eine lange Liste von Hand zusammen? Zeile für Zeile?", "Wie gehen Sie vor, wenn Sie eine lange Liste von Hand zusammenzählen?"]],
      ideen: [
        { x: "Für jeden Tag eine eigene Variable.", k: ["Klappt nur, solange es wenige und immer gleich viele Werte sind.", "Klappt nur, solange die Zahl der Werte klein und fest ist – und jeder Wert muss einzeln im Code stehen."] },
        { x: ["Alle Werte in nummerierte Fächer legen. Dann Fach für Fach durchgehen.", "Alle Werte in eine nummerierte Reihe von Fächern legen und dann Fach für Fach durchgehen."], k: ["Das ist die Idee der Lerneinheit: ein **Array** (`int[] ausgaenge`). Man greift über den **Index** zu: `ausgaenge[0]`. Eine `for`-Schleife geht bis `ausgaenge.length`.", "Das ist die Idee der Lerneinheit: ein **Array** (`int[] ausgaenge`), Zugriff über den **Index** (`ausgaenge[0]`) und eine `for`-Schleife bis `ausgaenge.length`."] },
        { x: "Die Werte in einen langen Text schreiben: \"12;7;15;…\"", k: ["Mit Text kann das Programm nicht rechnen. Man müsste ihn erst wieder zerlegen.", "Mit Text kann das Programm nicht rechnen – man müsste ihn erst wieder zerlegen."] },
        { x: "Die Summe vorher mit dem Taschenrechner ausrechnen und nur sie speichern.", k: ["Dann kennt das Programm weder den stärksten Tag noch die Anzahl der Tage über 10 Stück.", "Dann kennt das Programm weder den stärksten Tag noch die Anzahl der Tage über 10 Stück."] }],
      passt: 1,
      bruecke: ["„Nummerierte Fächer, eins nach dem anderen durchgehen“ heißt **Array**: `int[] ausgaenge = {12, 7, 15, 4, 9};`. Jedes Fach hat einen **Index**. Er beginnt bei 0. Mit `for (int i = 0; i < ausgaenge.length; i++)` geht das Programm alle Fächer durch. So rechnet es Summe, Maximum und Anzahl aus.",
        "Ihre Idee „nummerierte Fächer, eins nach dem anderen durchgehen“ heißt **Array**: `int[] ausgaenge = {12, 7, 15, 4, 9};`. Jedes Fach hat einen **Index**, beginnend bei 0. Mit `for (int i = 0; i < ausgaenge.length; i++)` durchläuft das Programm alle Fächer und berechnet Summe, Maximum und Anzahl."]
    }
  },
  "12.1-E15": {
    pw: {
      stolper: { q: ["Das Lager speichert die Artikel in `new Artikel[3]`. Jetzt kommt ein vierter Artikel ins Sortiment. Was passiert?", "Das Lager speichert seine Artikel in einem Array `new Artikel[3]`. Was passiert, wenn ein vierter Artikel ins Sortiment kommt?"],
        opts: ["Das Array wird automatisch größer.", ["Es ist kein Platz mehr. Man bräuchte ein neues, größeres Array.", "Es ist kein Platz mehr – man müsste ein neues, größeres Array anlegen und alles umkopieren."], "Der erste Artikel wird überschrieben.", "Java speichert den vierten Artikel woanders."], ok: 1,
        fb: ["Ein Array hat eine feste Länge. Für ein Sortiment, das wächst, passt das nicht.", "Ein Array hat eine feste Länge, die beim Anlegen feststeht. Für ein wachsendes Sortiment ist das unpraktisch."] },
      start: ["Wir bräuchten eine Liste, die …", "Das Lager sollte …, damit …"],
      anstoss: [["Denken Sie an einen Einkaufszettel: Was tun Sie, wenn Ihnen noch etwas einfällt?", "Denken Sie an einen Einkaufszettel: Was tun Sie, wenn Ihnen unterwegs noch etwas einfällt?"],
        ["Wie rechnen Sie aus, wie viele Stück insgesamt im Lager liegen?", "Wie ergibt sich der Gesamtbestand aus den einzelnen Artikeln?"]],
      ideen: [
        { x: "Gleich ein Array mit 1000 Plätzen anlegen.", k: ["Dann sind fast alle Plätze leer. Und irgendwann reicht auch 1000 nicht.", "Dann bleibt der meiste Platz leer – und irgendwann reichen auch 1000 Plätze nicht."] },
        { x: ["Eine Liste, an die man hinten neue Artikel anhängt. Sie wird so lang, wie man braucht.", "Eine Liste, an die man neue Artikel hinten anhängt und die so lang wird, wie nötig."], k: ["Das ist die Idee der Lerneinheit: die **ArrayList**. Mit `add` hängt man an, mit `size()` fragt man die Länge, und `for-each` geht alle Artikel durch.", "Das ist die Idee der Lerneinheit: die **ArrayList**. `add` hängt an, `size()` liefert die Anzahl, und die `for-each`-Schleife durchläuft alle Artikel."] },
        { x: "Für jeden neuen Artikel ein neues Programm schreiben.", k: ["Dann müsste man ständig programmieren. Das Lager soll das selbst können.", "Dann müsste man bei jeder Änderung programmieren – das Lager soll das selbst können."] },
        { x: "Nur die zehn wichtigsten Artikel speichern.", k: ["Dann fehlen alle anderen. Herr Lindner braucht den ganzen Bestand.", "Dann fehlen alle anderen Artikel – Herr Lindner braucht den ganzen Bestand."] }],
      passt: 1,
      bruecke: ["„Eine Liste, die mitwächst“ heißt **ArrayList**: `ArrayList<Artikel> artikelListe = new ArrayList<Artikel>();`. Mit `artikelListe.add(a)` kommt ein Artikel dazu. Mit `for (Artikel a : artikelListe)` geht das Programm jeden Artikel durch und addiert zum Beispiel die Bestände.",
        "Ihre Idee „eine Liste, die mitwächst“ heißt **ArrayList**: `ArrayList<Artikel> artikelListe = new ArrayList<Artikel>();`. `artikelListe.add(a)` hängt einen Artikel an, und `for (Artikel a : artikelListe)` durchläuft alle Artikel – zum Beispiel, um den Gesamtbestand zu berechnen."]
    }
  },
  "12.1-E16": {
    pw: {
      stolper: { q: ["Auf einem Lieferschein steht Artikel 2099. Den gibt es im Lager nicht. Was soll das Programm tun?", "Auf einem Lieferschein steht Artikel 2099 – den gibt es im Lager nicht. Wie sollte das Programm reagieren?"],
        opts: ["Beim ersten Artikel auslagern.", "Einfach abstürzen.", ["Melden, dass es den Artikel nicht gibt, und nichts buchen.", "Melden, dass es die Nummer nicht gibt, und nichts buchen."], "Einen neuen Artikel 2099 anlegen."], ok: 2,
        fb: ["Bei einem Tippfehler soll das Programm Bescheid geben. Es darf nicht den falschen Artikel ändern und nicht abstürzen.", "Bei einem Tippfehler soll das Programm Bescheid geben – es darf weder den falschen Artikel ändern noch abstürzen."] },
      start: ["Das Programm geht …, bis …", "Wenn es den Artikel nicht findet, …"],
      anstoss: [["Wie suchen Sie im Regal einen Karton mit einer bestimmten Nummer?", "Wie gehen Sie vor, wenn Sie im Regal einen Karton mit einer bestimmten Nummer suchen?"],
        ["Woran merken Sie, dass es den Karton gar nicht gibt?", "Wann wissen Sie sicher, dass es den Karton gar nicht gibt?"]],
      ideen: [
        { x: "Den Artikel an Position 2099 in der Liste nehmen.", k: ["Die Artikelnummer ist keine Position. So viele Artikel gibt es gar nicht.", "Die Artikelnummer ist keine Position in der Liste – so viele Artikel gibt es gar nicht."] },
        { x: ["Jeden Artikel der Reihe nach ansehen, bis die Nummer passt. Am Ende melden, wenn keiner gepasst hat.", "Jeden Artikel der Reihe nach prüfen, bis die Nummer passt – und erst am Ende melden, wenn keiner gepasst hat."], k: ["Das ist die Idee der Lerneinheit: die **lineare Suche**. Passt die Nummer, gibt `return a;` den Artikel zurück. Passt keiner, liefert die Methode `null`.", "Das ist die Idee der Lerneinheit: die **lineare Suche**. Bei einem Treffer gibt `return a;` den Artikel zurück; passt keiner, liefert die Methode nach der Schleife `null`."] },
        { x: "Herr Lindner soll sich nie vertippen.", k: ["Fehler passieren immer. Das Programm muss damit umgehen.", "Tippfehler lassen sich nicht vermeiden – das Programm muss damit umgehen können."] },
        { x: "Nur den ersten Artikel prüfen.", k: ["Dann findet man nur Artikel 2001. Alle anderen nicht.", "Dann findet das Programm nur den ersten Artikel, alle anderen nicht."] }],
      passt: 1,
      bruecke: ["„Der Reihe nach ansehen, bis die Nummer passt“ heißt **lineare Suche**. Die Methode `suche(int artikelnr)` geht mit for-each durch die Liste. Passt die Nummer, gibt sie den Artikel zurück. Sonst liefert sie `null`. Wer das Ergebnis benutzt, prüft vorher: `if (a != null)`.",
        "Ihre Idee „der Reihe nach prüfen, bis die Nummer passt“ heißt **lineare Suche**: `suche(int artikelnr)` durchläuft die Liste mit for-each, gibt bei einem Treffer den Artikel zurück und sonst `null`. Wer das Ergebnis benutzt, prüft vorher mit `if (a != null)`."]
    }
  },
  "12.1-E14": {
    pw: {
      stolper: { q: ["Frau Yıldız liest den Code von auslagern. Sie fragt: „Wer ruft hier wen auf?“ Was hilft ihr am schnellsten?", "Frau Yıldız liest den Code von auslagern und fragt: „Wer ruft hier eigentlich wen auf – und in welcher Reihenfolge?“ Was hilft ihr am schnellsten?"],
        opts: ["Noch einmal den ganzen Code lesen.", "Das Klassendiagramm.", ["Eine Zeichnung: Objekte nebeneinander, Pfeile für die Aufrufe von oben nach unten.", "Eine Zeichnung mit den beteiligten Objekten nebeneinander und den Aufrufen als Pfeile in zeitlicher Reihenfolge."], "Die Ausgabe im Terminal."], ok: 2,
        fb: ["Das Klassendiagramm zeigt nur, was es gibt. Wer wann wen aufruft, zeigt eine Zeichnung des Ablaufs.", "Das Klassendiagramm zeigt die Struktur, nicht den Ablauf. Die Reihenfolge der Aufrufe zeigt eine Zeichnung des Ablaufs."] },
      start: ["Oben stehen …, und die Pfeile …", "Zuerst ruft …, dann …"],
      anstoss: [["Wie würden Sie einen Staffellauf aufzeichnen: Wer gibt wann an wen weiter?", "Wie würden Sie einen Staffellauf zeichnen, damit man sieht, wer wann an wen übergibt?"],
        ["Was soll in der Zeichnung oben stehen, was nach unten laufen?", "Was steht in der Zeichnung oben, und was zeigt die Richtung nach unten?"]],
      ideen: [
        { x: "Den Code ausdrucken und bunt markieren.", k: ["Hilft ein bisschen. Aber die Reihenfolge sieht man nicht auf einen Blick.", "Hilft etwas – die Reihenfolge zwischen den Objekten sieht man aber nicht auf einen Blick."] },
        { x: ["Die Objekte oben nebeneinander. Jeder Aufruf ist ein Pfeil, von oben nach unten in der Reihenfolge.", "Die Objekte oben nebeneinander, jeder Aufruf als Pfeil – von oben nach unten in zeitlicher Reihenfolge."], k: ["Das ist die Idee der Lerneinheit: das **Sequenzdiagramm**.", "Das ist die Idee der Lerneinheit: das **Sequenzdiagramm** der UML."] },
        { x: "Nur die Ausgabe ansehen.", k: ["Die Ausgabe zeigt das Ergebnis, nicht den Weg dahin.", "Die Ausgabe zeigt das Ergebnis, nicht, welche Objekte daran beteiligt waren."] },
        { x: "Das Klassendiagramm noch größer zeichnen.", k: ["Das Klassendiagramm zeigt keine Reihenfolge.", "Auch ein größeres Klassendiagramm zeigt keine zeitliche Reihenfolge."] }],
      passt: 1,
      bruecke: ["„Objekte nebeneinander, Pfeile von oben nach unten“ heißt **Sequenzdiagramm**. Oben stehen die Objekte, zum Beispiel `lager : Lager`. Nach unten läuft die Zeit. Ein Pfeil ist ein Methodenaufruf, ein gestrichelter Pfeil zurück ist die Rückgabe.",
        "Ihre Idee heißt **Sequenzdiagramm**: Oben stehen die beteiligten Objekte (`lager : Lager`), nach unten läuft die Zeit. Durchgezogene Pfeile sind Methodenaufrufe, gestrichelte Pfeile zurück die Rückgaben."]
    }
  }
};
