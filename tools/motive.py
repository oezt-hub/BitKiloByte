"""Bildmotive für die Situationsbilder der Blätter (Prompts für eine Bild-KI).
Der Stil entspricht den Bildern auf M08 und M09. Im Bild steht nie Text."""
STIL = ("Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, "
        "Mintgrün #D3F2D9, Rosa #FFD6E2) mit Akzenten in Dunkelblau #2B3A8F, klare dunkle Konturen, leicht verspielt, "
        "heller Hintergrund (#FBFAF6). Ort: das helle Büro der wheresoft GmbH, eines kleinen Softwarehauses. "
        "Personen jugendlich bis jung erwachsen, divers, freundlich. Motiv: ")
ENDE = " Kein Text, keine Buchstaben, keine Ziffern, keine Logos im Bild."
MOTIVE = {
    "12.1-E01": "Eine Entwicklerin hält einen großen Bauplan mit drei Kästchen (UML-Klassendiagramm, ohne lesbare Schrift). Daneben stehen drei gleich gebaute, aber unterschiedlich bemalte kleine Häuser, die nach diesem Plan entstanden sind – Sinnbild für eine Klasse und ihre Objekte.",
    "12.1-E02": "Ein Karteikasten mit vier unterschiedlich geformten Fächern (rund für ganze Zahlen, oval für Kommazahlen, lang für Texte, ein Kippschalter für ja/nein). Eine Buchhalterin legt passende Karten in die richtigen Fächer.",
    "12.1-E03": "Ein Laptop mit dunklem Terminalfenster. Aus dem Bildschirm kommt wie aus einem Drucker ein Rechnungskopf heraus. Eine Buchhalterin daneben freut sich.",
    "12.1-E04": "Eine Person tippt auf einer Tastatur. Die Eingaben fliegen als kleine Kärtchen in einen Trichter, der in einen freundlichen Computer führt; rechts kommt ein fertiger Beleg heraus (Eingabe – Verarbeitung – Ausgabe).",
    "12.1-E05": "Eine Stempelmaschine mit einem Bauplan an der Seite presst aus leeren Formularen zwei verschiedene, ausgefüllte Rechnungen (Konstruktor erzeugt Objekte).",
    "12.1-E06": "Zwei Entwickler untersuchen mit einer großen Lupe einen Computer, aus dem eine kleine Warnwolke steigt. Auf einem Klebezettel stehen nur ein großes Komma und ein großer Punkt nebeneinander.",
    "12.1-E07": "Eine Werkbank mit gleichen Werkzeugkästen. Ein Roboterarm holt immer wieder denselben Kasten mit einem Listen-Symbol (Menü) heraus, statt alles neu zu bauen.",
    "12.1-E10": "Eine Weggabelung mit Wegweiser ohne Schrift: Ein Weg führt zu einem Geschenk mit Prozentzeichen (Rabatt), der andere geradeaus weiter. Ein Rechnungsblatt mit Beinen steht davor und überlegt.",
    "12.1-E11": "Ein Kreisverkehr mit drei Ausfahrten. An jeder Ausfahrt steht ein unterschiedlich großes Geschenk mit Prozentzeichen (Rabattstaffel).",
    "12.1-E12": "Ein Karussell, auf dem Rechnungsblätter nacheinander an einem Stempel vorbeifahren. Neben dem Karussell ein Zählwerk mit Punkten statt Ziffern (Wiederholung).",
    "12.1-E12b": "Ein Wandkalender mit sechs Feldern. Eine Hand legt sechs gleich hohe Münzstapel (Raten) nacheinander in die Felder.",
    "12.1-E13": "Zwei große Karten mit Gesichtern: eine Rechnung und ein Kunde mit Haus-Symbol. Die Rechnung hält die Kundenkarte an einem Band und schickt ihr einen kleinen Briefumschlag (Botschaft).",
    "12.1-E14": "Drei Figuren stehen nebeneinander, von jeder führt eine gestrichelte Linie nach unten. Zwischen ihnen fliegen nacheinander Briefumschläge mit Pfeilen hin und her – ein Sequenzdiagramm als Szene.",
    "12.1-E15": "Ein Ordner, aus dem eine wachsende Kette von Kärtchen (Rechnungspositionen) hängt. Eine Hand hängt gerade ein weiteres Kärtchen an (dynamische Liste).",
    "12.1-E16": "Eine Person geht mit einer Lupe an einer langen Regalreihe mit gleichen Kartons entlang und findet einen leuchtenden Karton. Daneben hebt ein Etikettiergerät die Preisschilder aller Kartons mit einem Pfeil nach oben an.",
    "12.1-E17": "Ein Stammbaum aus Karten: Oben eine allgemeine Kundenkarte mit drei Farbstreifen, darunter zwei speziellere Karten (Firmengebäude-Symbol und Wohnhaus-Symbol), die die drei Farbstreifen übernehmen und je einen eigenen Streifen ergänzen.",
    "12.1-E18": "Zwei unterschiedliche Rechenmaschinen (eine mit Firmengebäude-, eine mit Wohnhaus-Symbol) haben denselben großen Knopf, zeigen aber unterschiedlich große Prozent-Geschenke. Über ihnen schwebt eine nur gestrichelt gezeichnete, durchsichtige Vorlage-Maschine (abstrakte Klasse).",
    "12.1-E19": "Ein Sicherheitsnetz fängt eine herunterfallende Eingabekarte mit Fragezeichen auf. Ein freundlicher Roboter (das Programm) arbeitet unbeschadet weiter und hält eine neue, leere Karte hin.",
    "12.1-E20": "Ein großer Bildschirm mit einem schlichten Programmfenster: ein Eingabefeld, eine aufgeklappte Auswahlliste und eine Schaltfläche (alles ohne Schrift). Eine Buchhalterin klickt zufrieden mit der Maus.",
    "12.1-E22": "Ein großer Bildschirm mit einem Programmfenster, das offen bleibt: eine Auswahlliste, ein Eingabefeld und zwei Schaltflächen (alles ohne Schrift). Ein Mauszeiger klickt auf eine Schaltfläche; von dort läuft ein kleiner Funke (das Ereignis) zu einem freundlichen Ohr-Symbol mit Glocke (der Zuhörer), das aufleuchtet. Eine Kollegin mit Telefon-Headset nickt zufrieden.",
    "12.1-P": "Eine Schülerin stellt vor einem kleinen Team an einem großen Bildschirm einen Tipp vor (Glühbirnen-Symbol). Das Team hört aufmerksam zu.",
    "12.1-R": "Ein Klemmbrett als Fehlerprotokoll mit Häkchen und kleinen Käfer-Symbolen. Eine Person streicht einen Käfer durch und notiert die Berichtigung.",
    "12.1-S1": "Ein Trainingsparcours im Sportstil: Hürden und Kegel sind aus geschweiften Klammern und Semikolons gebaut. Schülerinnen und Schüler laufen konzentriert und gut gelaunt durch die Stationen.",
    "12.1-S2": "Ein kleines Lager mit Regalen voller Geräte (Barcode-Scanner, Etikettendrucker). Eine Ampel an einem fast leeren Regal leuchtet rot.",
    "12.2-E01": "Eine riesige, unordentliche Liste auf einem Bildschirm, in der derselbe Eintrag mehrfach in widersprüchlichen Farben vorkommt. Eine Person schneidet die Liste mit einer großen Schere in zwei ordentliche Tabellen.",
    "12.2-E02": "Ein Whiteboard mit Rechtecken, Ovalen und einer Raute, verbunden durch Linien (ein ER-Diagramm ohne Schrift). Zwei Personen planen mit Klebezetteln.",
    "12.2-E03": "Viele Rechnungsblätter und viele Artikelkartons sind mit bunten Fäden kreuz und quer verbunden. In der Mitte sitzt ein Knoten mit einem kleinen Stapel-Symbol (die Menge).",
    "12.2-E04": "Eine Übersetzungsmaschine: Oben werden Formen eines ER-Diagramms (Rechteck, Oval, Raute) eingeworfen, unten kommen ordentliche Tabellen mit Zeilen und Spalten heraus.",
    "12.2-E05": "Eine große, unordentliche Tabelle läuft über ein Förderband durch drei Prüfstationen mit Sieben. Am Ende liegen drei kleine, saubere Tabellen auf dem Tisch.",
    "12.2-E06": "Ein Schulungsraum mit einer Pinnwand voller Terminzettel. Eine Person ordnet die Zettel zu einem Plan aus Formen und Tabellen.",
    "12.2-E07": "Freundliche Bauarbeiter setzen aus Bauteilen vier leere, beschriftungslose Regale (Tabellen) zusammen. Auf einem ausgerollten Bauplan sind Formen und Verbindungslinien zu sehen.",
    "12.2-E08": "Ein Aktenschrank mit Datenbank-Zylinder-Symbol und drei Werkzeugen davor: ein Plus-Stempel (einfügen), ein Stift (ändern) und ein Radiergummi (löschen).",
    "12.2-E09": "Über einer großen Tabelle arbeiten eine Schere und ein Sieb: Die Schere schneidet einzelne Spalten heraus (Projektion), das Sieb lässt nur bestimmte Zeilen durch (Selektion).",
    "12.2-E10": "Eine Sortiermaschine ordnet Kärtchen der Größe nach. Daneben sucht eine Lupe Kärtchen mit einer bestimmten Form heraus.",
    "12.2-E11": "Viele kleine Belege fließen in einen Trichter. Unten kommt eine einzige große Kachel mit einem Diagramm-Symbol heraus (Kennzahl).",
    "12.2-E12": "Spielkarten werden nach Farben auf Stapel sortiert. Über jedem Stapel schwebt ein kleines Balkendiagramm.",
    "12.2-E13": "Zwei lange Tabellenstreifen werden wie die Hälften eines Reißverschlusses an passenden Stellen zusammengezogen.",
    "12.2-E14": "Eine Reihe von Kunden-Kärtchen: Die meisten sind mit Rechnungs-Kärtchen verbunden, einige stehen allein und werden von einem Scheinwerfer angestrahlt (Werbeaktion).",
    "12.2-S1": "Ein Lieferwagen bringt Kartons. Daneben zeichnet eine Person auf einem Klemmbrett ein Diagramm aus Rechtecken, Ovalen und Rauten.",
    "12.2-S2": "Ein Stapel Kärtchen mit Fragezeichen liegt neben einem Laptop mit Datenbank-Zylinder-Symbol, aus dem Kärtchen mit Häkchen kommen.",
    "12.2-D": "Ein aufgeklappter Ordner mit vier farbigen Tabellenblättern, die mit dünnen Linien verbunden sind.",
    "12.2-R": "Ein Klemmbrett als Fehlerprotokoll mit Häkchen und kleinen Käfer-Symbolen neben einem Datenbank-Zylinder. Eine Person streicht einen Käfer durch und notiert die Berichtigung.",
    "12.2-P": "Eine Schülerin stellt vor einem kleinen Team an einem großen Bildschirm mit Datenbank-Zylinder-Symbol einen Tipp vor (Glühbirnen-Symbol).",
}


def bild(sid):
    m = MOTIVE.get(sid)
    if not m:
        return None
    return {"id": f"IMG-{sid}-01", "alt": m.split(".")[0] + ".", "prompt": STIL + m + ENDE,
            "format": "16:9, mindestens 1600 × 900 Pixel"}
