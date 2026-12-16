/* Problem-Werkstatt, Reihe 1 (Rechnungen als Objekte). Texte als [vereinfacht, standard]; ein einzelner Text gilt für beide.
   Grundsatz: Die Teil-Lernsituation zeigt das Problem, nicht die Lösung. Die Lösungsidee entsteht in der Werkstatt. */
module.exports = {
  "12.1-M01": {
    tls: ["Montagmorgen in der Entwicklung. Frau Petersen legt Ihnen drei Rechnungen hin: an die Bäckerei Sonnenschein, an Zweirad Kettenblatt und an das Blumenhaus Tulpe. „Wir brauchen ein Programm für alle unsere Rechnungen“, sagt sie. „Heute sind es drei. Nächstes Jahr sind es Hunderte. Und jede sieht etwas anders aus.“ Bevor jemand Code schreibt, soll das Team klären: Wie beschreibt man eine Rechnung im Programm? Die Beschreibung soll das ganze Team lesen können.",
      "Montagmorgen in der Entwicklung: Frau Petersen legt Ihnen drei Rechnungen aus dem letzten Monat auf den Tisch – an die Bäckerei Sonnenschein, an Zweirad Kettenblatt und an das Blumenhaus Tulpe. „Wir brauchen ein Programm, das alle unsere Rechnungen verwalten kann“, sagt sie. „Heute sind es drei, nächstes Jahr Hunderte – und jede sieht ein bisschen anders aus.“ Bevor eine Zeile Code entsteht, soll das Team klären, wie man eine Rechnung im Programm beschreibt, und zwar so, dass alle im Team diese Beschreibung lesen können."],
    frage: ["Das Programm soll viele Rechnungen kennen. Wie beschreiben wir eine Rechnung so, dass die Beschreibung für alle Rechnungen passt?",
      "Das Programm soll alle Rechnungen verwalten – heute drei, bald Hunderte. Wie beschreiben wir eine Rechnung so, dass die Beschreibung für alle passt?"],
    pw: {
      stolper: { q: ["Schauen Sie die drei Rechnungen an. Was steht auf allen drei – nur mit anderen Werten?", "Vergleichen Sie die drei Rechnungen. Was steht auf allen drei – nur jeweils mit einem anderen Wert?"],
        opts: ["eine Rechnungsnummer", "der Artikel „Barcode-Scanner“", "der Ort Köln", "der Betrag 350 €"], ok: 0,
        fb: ["Jede Rechnung hat eine Nummer (1001, 1002, 1003). Die Werte sind verschieden. Barcode-Scanner, Köln und 350 € stehen nur auf einer Rechnung.",
          "Auf allen drei steht eine Rechnungsnummer, nur mit anderen Werten (1001, 1002, 1003). Barcode-Scanner, Köln oder 350 € stehen dagegen nur auf einer einzigen Rechnung."] },
      start: ["Ich würde …, damit …", "Man könnte …, sodass …"],
      anstoss: [["Denken Sie an ein Formular, zum Beispiel eine Überweisung: Was ist schon gedruckt? Was schreibt man jedes Mal neu?", "Denken Sie an ein Formular, zum Beispiel einen Überweisungsträger: Was ist darauf schon vorgedruckt, und was füllt man jedes Mal neu aus?"],
        ["Was müsste auf einer Vorlage für alle Rechnungen stehen? Was nicht?", "Was müsste auf so einer „Vorlage“ für alle Rechnungen stehen – und was gehört nicht darauf?"]],
      ideen: [
        { x: "Jede Rechnung genau so ins Programm abtippen, wie sie ist.", k: ["Klappt bei drei Rechnungen. Bei Hunderten nicht. Und jede neue Rechnung heißt: Das Programm ändern.", "Klappt bei drei Rechnungen, aber nicht bei Hunderten – und jede neue Rechnung hieße: das Programm ändern."] },
        { x: ["Eine Vorlage festlegen: Welche Angaben hat jede Rechnung? Die Werte kommen später dazu.", "Eine Vorlage festlegen: Welche Angaben hat jede Rechnung? Die einzelnen Werte kommen später dazu."], k: ["Das ist die Idee der Stunde: eine **Klasse** als Bauplan. Die Angaben heißen **Attribute**.", "Das ist die Idee der Stunde: eine **Klasse** als Bauplan. Die Angaben heißen **Attribute**, aufgezeichnet wird der Bauplan als **UML-Klassendiagramm**."] },
        { x: "Die Rechnungen als Fotos im Programm speichern.", k: ["Fotos kann man ansehen. Aber das Programm kann damit nicht rechnen oder sortieren.", "Fotos kann man ansehen, aber das Programm kann damit weder rechnen noch sortieren."] },
        { x: "Nur eine Liste mit den Beträgen anlegen.", k: ["Dann fehlen Nummer, Kunde und ob bezahlt ist. Das braucht die Buchhaltung aber.", "Dann fehlen Nummer, Kunde und Zahlungsstand – genau die braucht die Buchhaltung aber."] }],
      passt: 1,
      bruecke: ["Eine Vorlage für alle Rechnungen heißt in der Informatik **Klasse**. Die Angaben auf der Vorlage heißen **Attribute**. Man zeichnet die Klasse als **UML-Klassendiagramm**. So kann das ganze Team sie lesen.",
        "Ihre Idee „eine Vorlage, auf der steht, welche Angaben jede Rechnung hat“ heißt in der Informatik **Klasse**. Die Angaben heißen **Attribute**. Den Bauplan zeichnet man als **UML-Klassendiagramm** – so kann ihn das ganze Team lesen."]
    }
  },
  "12.1-M02": {
    frage: ["Herr Brandt will mit den Beträgen rechnen. Wie muss die Klasse die vier Angaben speichern, damit das Programm richtig damit arbeitet?",
      "Herr Brandt will mit den Beträgen rechnen. Wie muss die Klasse die vier Angaben speichern, damit das Programm richtig mit ihnen umgehen kann?"],
    pw: {
      stolper: { q: ["Ein Programm speichert den Betrag als Text: „238,50 €“. Jetzt soll es das Brutto ausrechnen. Was passiert?", "Ein Programm speichert den Nettobetrag als Text „238,50 €“. Was passiert, wenn es daraus das Brutto ausrechnen soll?"],
        opts: ["Es rechnet 238,50 · 1,19 richtig aus.", ["Es kann nicht rechnen. „238,50 €“ sind für den Computer nur Zeichen.", "Es kann nicht rechnen – „238,50 €“ ist für den Computer nur eine Folge von Zeichen."], "Es rundet auf 238 €.", "Es rechnet, aber nur ohne das €-Zeichen."], ok: 1,
        fb: ["Mit Text kann der Computer nicht rechnen. „238,50 €“ sind für ihn Zeichen wie Buchstaben. Zahlen muss man als Zahlen speichern.",
          "Mit Text kann der Computer nicht rechnen – „238,50 €“ sind für ihn Zeichen wie Buchstaben. Wer rechnen will, muss Zahlen als Zahlen speichern."] },
      start: ["Ich würde …, damit …", "Man müsste …, weil …"],
      anstoss: [["Welche der vier Angaben braucht man zum Rechnen? Welche liest nur ein Mensch?", "Welche der vier Angaben braucht das Programm zum Rechnen, welche liest nur ein Mensch?"],
        ["Wie viele mögliche Werte hat „bezahlt“?", "Wie viele verschiedene Werte kann die Angabe „bezahlt“ überhaupt haben?"]],
      ideen: [
        { x: "Alles als Text speichern – Text kann alles aufnehmen.", k: ["Klingt praktisch. Aber mit Text kann man nicht rechnen. Der Betrag braucht einen Zahl-Typ: **double**.", "Klingt praktisch, aber mit Text kann man nicht rechnen. Der Nettobetrag braucht einen Zahl-Datentyp (**double**)."] },
        { x: ["Für jede Angabe die passende Art wählen: ganze Zahl, Kommazahl, Text oder ja/nein.", "Für jede Angabe die passende Art wählen: ganze Zahl, Kommazahl, Text oder ja/nein."], k: ["Das ist die Idee der Stunde: Jede Angabe wird ein **Attribut** mit einem **Datentyp**.", "Das ist die Idee der Stunde: Jede Angabe wird ein **Attribut** mit passendem **Datentyp**: int, double, String, boolean."] },
        { x: "Alles als Kommazahl speichern, dann kann man immer rechnen.", k: ["Den Kundennamen kann man nicht als Zahl speichern. Und „Rechnung 1001,0“ wäre seltsam.", "Den Kundennamen kann man nicht als Zahl speichern – und eine Rechnungsnummer 1001,0 wäre seltsam."] },
        { x: "„bezahlt“ als Text „ja“ oder „nein“ speichern.", k: ["Geht, aber es passieren Fehler: „Ja“, „ja“, „jo“ … Für ja/nein gibt es einen eigenen Typ: **boolean**.", "Geht, ist aber fehleranfällig („Ja“, „ja“, „jo“ …). Für genau zwei Zustände gibt es einen eigenen Datentyp: **boolean** mit true und false."] }],
      passt: 1,
      bruecke: ["In Java wird jede Angabe ein **Attribut** mit einem **Datentyp**. Ganze Zahl: `int`. Kommazahl: `double`. Text: `String`. Ja oder nein: `boolean`.",
        "Ihre Idee „für jede Angabe die passende Art wählen“ heißt in Java: Jede Angabe wird ein **Attribut** mit einem **Datentyp** – ganze Zahlen `int`, Kommazahlen `double`, Text `String`, ja/nein `boolean`."]
    }
  },
  "12.1-M03": {
    frage: ["Herr Brandt sieht von der Klasse noch nichts. Wie bringen wir das Programm dazu, zu starten, die Rechnung zu zeigen und das Brutto selbst auszurechnen?",
      "Herr Brandt sieht von der Klasse bisher nichts. Wie bringen wir das Programm dazu, zu starten, die Rechnung anzuzeigen und den Bruttobetrag selbst auszurechnen?"],
    pw: {
      stolper: { q: ["In der Skizze steht: Netto 200 Euro, Brutto 238 Euro. Wie kommt man auf 238?", "In Herrn Brandts Skizze stehen 200 Euro netto und „Brutto: 238.0 Euro“. Wie kommt man auf 238?"],
        opts: ["200 + 19", "200 · 1,19", "200 · 0,19", "200 + 38 Euro Versand"], ok: 1,
        fb: ["Brutto = Netto · 1,19. Das sind 19 % Umsatzsteuer dazu. 200 · 0,19 = 38 ist nur die Steuer. Diese Rechnung soll das Programm selbst machen.",
          "Brutto = Netto · 1,19 (19 % Umsatzsteuer). 200 · 0,19 = 38 ist nur die Steuer selbst. Genau diese Rechnung soll künftig das Programm übernehmen."] },
      start: ["Ich würde …, damit …", "Zuerst …, dann …"],
      anstoss: [["Ein Programm ist wie ein Rezept: Wo fängt man beim Lesen an?", "Ein Programm ist wie ein Rezept: Irgendwo muss man mit dem Lesen anfangen. Wo?"],
        ["Was soll in der Skizze Zeile für Zeile auf dem Bildschirm stehen?", "Was soll laut Skizze Zeile für Zeile auf dem Bildschirm erscheinen – und welche Zeile muss gerechnet werden?"]],
      ideen: [
        { x: "Das Brutto vorher mit dem Taschenrechner ausrechnen und ins Programm schreiben.", k: ["Dann rechnet wieder ein Mensch. Genau da passieren die Fehler. Das Programm soll rechnen: `netto * 1.19`.", "Dann rechnet wieder ein Mensch – genau dort passieren die Fehler. Das Programm soll selbst rechnen: `netto * 1.19`."] },
        { x: ["Dem Programm sagen, wo es anfängt. Dann gibt es Zeile für Zeile aus und rechnet das Brutto selbst.", "Dem Programm sagen, wo es anfangen soll, und es dann Zeile für Zeile ausgeben lassen – das Brutto rechnet es selbst."], k: ["Das ist die Idee der Stunde: Der Startpunkt heißt **main-Methode**. Die Ausgabe macht `System.out.println`.", "Das ist die Idee der Stunde: Der Startpunkt heißt **main-Methode**, die Ausgabe macht `System.out.println`, die Rechnung `netto * 1.19`."] },
        { x: "Die Klasse in BlueJ anklicken, dann sieht man die Rechnung.", k: ["Im Objektinspektor sieht man nur die Werte. Keine schöne Anzeige und kein Brutto.", "Im Objektinspektor sieht man nur die Werte – keine Anzeige für Herrn Brandt und kein Brutto."] },
        { x: "Die Rechnung in Word schreiben und ausdrucken.", k: ["Dann braucht man kein Programm. Und Word rechnet das Brutto nicht.", "Dann wäre das Programm überflüssig – und Word rechnet das Brutto nicht von selbst."] }],
      passt: 1,
      bruecke: ["Der feste Startpunkt heißt **main-Methode**. Mit `System.out.println(…)` erscheint eine Zeile im **Terminal**. Das Brutto rechnet das Programm selbst: `netto * 1.19`.",
        "Ihre Idee „sagen, wo das Programm anfängt, und dann Zeile für Zeile ausgeben“: Der feste Startpunkt heißt **main-Methode**. Mit `System.out.println(…)` erscheint eine Zeile im **Terminal**. Und das Brutto rechnet das Programm selbst mit `netto * 1.19`."]
    }
  },
  "12.1-M04": {
    frage: ["Herr Brandt will den Betrag selbst eintippen. Wie kommt die Zahl in das Programm, während es läuft?",
      "Herr Brandt will jeden Betrag selbst eintippen. Wie kommt eine Zahl, die er tippt, in das laufende Programm?"],
    pw: {
      stolper: { q: ["Im Code steht: `double netto = 200.0;` Herr Brandt hat heute eine Rechnung über 350 Euro. Was muss er bisher tun?", "Im Code steht bisher `double netto = 200.0;`. Herr Brandt hat heute eine Rechnung über 350 Euro netto. Was muss er bisher tun?"],
        opts: ["Nichts – das Programm fragt ihn.", ["Jemanden aus der Entwicklung bitten, die Zahl im Code zu ändern.", "Jemanden aus der Entwicklung bitten, die Zahl im Code zu ändern und neu zu starten."], "Die Zahl in die Skizze schreiben.", "350 ins Terminal tippen, obwohl nichts gefragt wird."], ok: 1,
        fb: ["Genau das ist das Problem: Der Betrag steht fest im Code. Für jede neue Rechnung muss jemand den Code ändern.",
          "Genau das ist das Problem: Der Betrag steht fest im Code. Für jede neue Rechnung muss jemand den Code ändern – das ist langsam und fehleranfällig."] },
      start: ["Ich würde …, damit …", "Das Programm müsste …, sodass …"],
      anstoss: [["Wie ist es am Geldautomaten: Wer fragt? Wer tippt? Was passiert mit der Eingabe?", "Wie läuft es am Geldautomaten: Wer fragt, wer tippt, und was passiert danach mit der Eingabe?"],
        ["Wo muss die getippte Zahl landen, damit man danach mit ihr rechnen kann?", "Wo muss die eingetippte Zahl im Programm landen, damit man danach mit ihr rechnen kann?"]],
      ideen: [
        { x: ["Das Programm fragt nach dem Betrag, wartet und merkt sich die Zahl.", "Das Programm fragt nach dem Betrag, wartet und merkt sich die eingetippte Zahl."], k: ["Das ist die Idee der Stunde: Der **Scanner** liest die Tastatur. `nextDouble()` holt die Zahl in eine **Variable**.", "Das ist die Idee der Stunde: Mit dem **Scanner** liest das Programm die Tastatur, `nextDouble()` holt die Zahl in eine **Variable**."] },
        { x: "Für jeden typischen Betrag ein eigenes Programm schreiben.", k: ["Es gibt unendlich viele Beträge. Das klappt nie.", "Es gibt unendlich viele mögliche Beträge – das klappt nie."] },
        { x: "Herr Brandt lernt, den Code selbst zu ändern.", k: ["Er ist Buchhalter, kein Entwickler. Und jede Änderung im Code kann Fehler bringen.", "Er ist Buchhalter, kein Entwickler – und jede Änderung im Code ist eine neue Fehlerquelle."] },
        { x: "Alle Beträge vorher in eine Liste im Code schreiben.", k: ["Neue Rechnungen kennt man vorher nicht. Die Liste wäre nie aktuell.", "Künftige Rechnungen kennt man vorher nicht – die Liste wäre nie aktuell."] }],
      passt: 0,
      bruecke: ["Java hat dafür ein Werkzeug: den **Scanner**. Er liest die Tastatur. `nextDouble()` wartet auf eine Kommazahl. Die Zahl landet in einer **Variablen**. Mit ihr rechnet das Programm weiter.",
        "Ihre Idee „das Programm fragt, wartet und merkt sich die Zahl“: Java bringt dafür ein Werkzeug mit, den **Scanner**. Er liest die Tastatur; `nextDouble()` wartet auf eine Kommazahl, die dann in einer **Variablen** landet – mit ihr rechnet das Programm weiter."]
    }
  },
  "12.1-M05": {
    tls: ["Herr Brandt kann jetzt Beträge eintippen. Aber das Programm kennt immer nur eine Rechnung. Im November hat die wheresoft GmbH 23 Rechnungen geschrieben. Jede hat eine eigene Nummer, einen eigenen Kunden und einen eigenen Betrag. Frau Petersen zeigt Ihnen einen Auszug aus der Liste. „Aus unserem Bauplan sollen jetzt echte Rechnungen werden“, sagt sie. „Letzte Woche fehlte im Test bei einer Rechnung die Nummer. Das darf in der Buchhaltung nicht passieren.“",
      "Herr Brandt kann jetzt Beträge eintippen, doch das Programm kennt immer nur eine einzige Rechnung. Im November hat die wheresoft GmbH 23 Rechnungen geschrieben – jede mit eigener Nummer, eigenem Kunden und eigenem Betrag. Frau Petersen zeigt Ihnen einen Auszug aus der Liste. „Aus unserem Bauplan sollen jetzt echte Rechnungen entstehen“, sagt sie. „Letzte Woche fehlte im Test bei einer Rechnung die Nummer – so etwas darf in der Buchhaltung nicht passieren.“"],
    frage: ["Im November gab es 23 Rechnungen. Wie entstehen aus dem Bauplan viele echte Rechnungen – jede mit ihren eigenen Werten?",
      "Im November gab es 23 Rechnungen. Wie entstehen aus unserem Bauplan viele echte Rechnungen – jede mit ihren eigenen Werten, ohne dass etwas vergessen wird?"],
    pw: {
      stolper: { q: ["Ein Kollege hat in BlueJ eine Rechnung angelegt. Im Objektinspektor steht: nummer = 0, kunde = null, netto = 0.0. Was ist passiert?", "Ein Kollege hat in BlueJ eine Rechnung angelegt. Der Objektinspektor zeigt: nummer = 0, kunde = null, netto = 0.0. Was ist passiert?"],
        opts: ["Das Programm ist kaputt.", ["Er hat die Werte nicht eingetragen. Die Rechnung ist leer.", "Er hat vergessen, die Werte einzutragen – die Rechnung ist leer."], "Die Rechnung wurde gelöscht.", "Der Bauplan ist falsch."], ok: 1,
        fb: ["Eine neue Rechnung ist am Anfang leer: 0, null, 0.0. Wer das Eintragen vergisst, hat eine leere Rechnung. Genau das darf nicht passieren.",
          "Eine neu angelegte Rechnung ist zunächst leer (0, null, 0.0). Wer das Eintragen vergisst, bekommt eine leere Rechnung – genau das darf in der Buchhaltung nicht passieren."] },
      start: ["Ich würde …, damit …", "Man müsste …, sodass …"],
      anstoss: [["Wie ist es bei einem Online-Formular: Kann man „Absenden“ klicken, wenn Pflichtfelder leer sind?", "Wie ist es bei einem Online-Formular: Kann man auf „Absenden“ klicken, solange Pflichtfelder leer sind?"],
        ["Wann ist der beste Moment für Nummer, Kunde und Betrag: vor, beim oder nach dem Anlegen?", "Wann wäre der beste Moment, um Nummer, Kunde und Betrag festzulegen – vor, beim oder nach dem Anlegen der Rechnung?"]],
      ideen: [
        { x: "Für jede Rechnung eine eigene Klasse schreiben (Rechnung1001, Rechnung1002 …).", k: ["23 Klassen mit fast gleichem Code. Und jeden Monat neue. Doppelter Code bringt Fehler.", "23 Klassen mit fast gleichem Code – und jeden Monat neue. Doppelter Code ist eine Fehlerquelle."] },
        { x: "Eine Rechnung anlegen und danach jeden Wert einzeln eintragen.", k: ["Das geht. Aber man kann etwas vergessen – wie im Test.", "Funktioniert – aber man kann etwas vergessen, genau wie im Test."] },
        { x: ["Beim Anlegen die Werte gleich mitgeben. Ohne Werte kein Anlegen.", "Beim Anlegen die Werte gleich mitgeben – ohne Werte kein Anlegen."], k: ["Das ist die Idee der Stunde: der **Konstruktor**. `new Rechnung(1003, \"Blumenhaus Tulpe\", 708.0)` macht ein **Objekt** mit seinen Werten.", "Das ist die Idee der Stunde: der **Konstruktor**. Mit `new Rechnung(1003, \"Blumenhaus Tulpe\", 708.0)` entsteht ein **Objekt** – gleich mit seinen Werten."] },
        { x: "Alle 23 Rechnungen in einem einzigen großen Objekt speichern.", k: ["Dann ist eine Rechnung keine Rechnung mehr. Wie man viele Objekte zusammen verwaltet, lernen Sie in Reihe 4.", "Dann wäre eine Rechnung keine eigene Rechnung mehr. Wie man viele Objekte gemeinsam verwaltet, lernen Sie in Reihe 4."] }],
      passt: 2,
      bruecke: ["„Beim Anlegen die Werte gleich mitgeben“ heißt in Java **Konstruktor**. Mit `new` entsteht nach dem Bauplan (der **Klasse**) ein **Objekt**. Der Konstruktor sorgt dafür: Jedes Objekt hat von Anfang an seine Werte.",
        "Ihre Idee „beim Anlegen die Werte gleich mitgeben“ heißt in Java **Konstruktor**. Mit `new` entsteht nach dem Bauplan (der **Klasse**) ein **Objekt**. Der Konstruktor sorgt dafür, dass jedes Objekt von Anfang an seine eigenen Werte hat."]
    }
  }
};
