import json, re, collections
rows=json.load(open("strings.json"))
def clean(s):
    s=re.sub(r"`[^`]*`","‹code›",s); s=re.sub(r"<[^>]+>"," ",s); s=re.sub(r"&nbsp;"," ",s); s=re.sub(r"https?://\S+","‹url›",s)
    return s
def prose(s):
    if len(s)<12: return False
    if re.search(r"[A-Za-z0-9+/]{60,}",s): return False
    w=re.findall(r"\b[a-zäöüß]{3,}\b",s)
    if len(w)<3: return False
    if re.search(r"(;\s*$|\)\s*\{|=>|\bfunction\b|\bvar\b|\bpublic (?:class|void|static|int|double)|\bprivate\b|\n\s+\w+\s*=|SELECT .* FROM|\bSystem\.out)",s): return False
    return True
P=[r for r in rows if prose(r["s"])]
print("Prosatexte:",len(P))
checks={
 "du-Form": r"\b([Dd]u|[Dd]ir|[Dd]ich|[Dd]ein(e[mnrs]?)?|[Ee]uch|[Ee]uer)\b",
 "doppeltes Wort": r"\b(\w{2,})\s+\1\b",
 "Leerzeichen vor Satzzeichen": r"[A-Za-zäöüß] +[,.;:!?](?!\w)",
 "fehlendes Leerzeichen nach Satzzeichen": r"[a-zäöüß]{2}[,;:!?][A-Za-zÄÖÜäöüß]{2}",
 "Satzende ohne Leerzeichen": r"[a-zäöüß]{3}\.[A-ZÄÖÜ][a-zäöü]{2}",
 "gerade Anführungszeichen": r"(?<![=\w])\"[A-Za-zÄÖÜäöü][^\"]{2,40}\"",
 "„ ohne “": r"„[^“”\"]{0,200}$",
 "Bindestrich als Gedankenstrich": r"[a-zäöü] - [a-zäöüA-ZÄÖÜ]",
 "z.B./d.h. ohne Leerzeichen": r"\b(z\.B\.|d\.h\.|u\.a\.|z\.T\.|i\.d\.R\.|o\.ä\.)",
 "alte Rechtschreibung": r"\b(daß|muß|läßt|faßt|paßt|bißchen|mußt|Paß|Schluß|Fluß|Prozeß|Ergebniß|ißt)\b",
 "seid/seit": r"\bseid\b",
 "wieder/wider": r"\b[Ww]ieder(spr|stand|ruf)",
 "Satzanfang klein": r"[a-zäöü]{3}[.!?] +[a-zäöü]{3,}",
 "verb-erst sie": r"\b(Können|Haben|Sind|Möchten|Wollen|Sollen|Dürfen|Müssen|Werden|Würden|Kennen|Wissen|Sehen|Schreiben|Notieren|Prüfen|Erklären|Ergänzen|Lesen|Öffnen|Starten|Testen|Vergleichen|Nutzen|Markieren|Tragen|Legen|Geben|Nennen|Begründen|Beschreiben|Entscheiden|Überlegen|Formulieren|Schauen|Wählen|Klicken|Speichern|Fügen|Erstellen|Ändern|Zeichnen|Ordnen|Bewerten|Achten) sie\b",
 "ihr klein vor Schülerding": r"\bihre?[mnrs]? (Lehrkraft|Antwort|Antworten|Lösung|Partnerin|Partner|Idee|Ideen|Ergebnis|Ergebnisse|Programm|Einschätzung|Notizen|Name|Namen|Code|Klasse|Tabelle|Abfrage|Lernstand|Kurs|Stand|Prüfschritte|Testfälle)\b",
 "Ihnen klein": r"(?<![.!?] )\bihnen\b",
 "dass nach Nomen": r"\b(Programm|Objekt|Ergebnis|Beispiel|Problem|Feld|Fenster|Attribut|Blatt|Datum|Modell|System|Verfahren|Formular|Protokoll),\s*dass\b",
 "so das": r"\bso das\b",
 "Komma vor dass fehlt": r"[a-zäöü] dass\b",
 "Standart": r"\b[Ss]tandart",
 "Zeichen doppelt": r"([,;:!?])\1|\.\.(?!\.)",
 "Leerzeichen doppelt": r"\S  +\S",
}
out={}
for name,rx in checks.items():
    hits=[]
    for r in P:
        c=clean(r["s"])
        for m in re.finditer(rx,c):
            hits.append((r["f"].split("/")[-1],r["l"],c[max(0,m.start()-45):m.end()+35].replace("\n"," ⏎ ")))
    out[name]=hits
json.dump(out,open("patterns.json","w"),ensure_ascii=False)
for k,v in out.items(): print(f"{k}: {len(v)}")
