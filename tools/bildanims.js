/* Bild-Animationen (30.12.2026): zeigen, was sich bewegt. Aufbau und Felder siehe Kopf von src/js/bildanim.js.
   sec = Abschnitt der Information (ab 0). ersetzt = true: steht an der Stelle der Schritt-Animation aus tools/anims.js, sonst zusätzlich.
   Kurzschreibweise in der Szene: [name|Text] wird ein Kasten. */
const kas = (h) => h.replace(/\[(\w+)\|([^\]]+)\]/g, '<span class="k" data-k="$1">$2</span>');
const Z = (id, h, i, cls) => `<div class="ba-z${i ? " i" + i : ""}${cls ? " " + cls : ""}"${id ? ` data-z="${id}"` : ""}>${kas(h)}</div>`;
const B = (zeilen, m) => `<div class="ba-b"${m ? ` data-m="${m}"` : ""}>${zeilen.join("")}</div>`;
const T = (t, c) => `<p class="ba-t${c ? " " + c : ""}">${t}</p>`;
const N = (k, t) => `<small data-k="${k}">${t || ""}</small>`;
const V = (k, t, c) => `<span class="k ${c || "g"}" data-k="${k}" data-h>${t}</span>`; // Ergebnis, das erst später erscheint
const O = (m, t, zeilen, k) => `<div class="ba-o"${m ? ` data-m="${m}"` : ""}${k ? ` data-k="${k}" data-h` : ""}>${T(t)}${zeilen.map((x) => `<p>${kas(x)}</p>`).join("")}</div>`;
const BA = (sec, ersetzt, title, szene, steps, o) => ({ sec, ersetzt, block: Object.assign({ t: "anim", kind: "bild", title, szene, steps }, o || {}) });

/* Sequenzdiagramm: Pfeil von Lebenslinie a nach b (0 bis 2), rk = Rückgabe */
const MS = (k, a, b, t, rk) => { const w = 100 / 3, l = w / 2 + Math.min(a, b) * w; return `<div class="ba-mz"><div class="ba-ms${rk ? " rk" : ""}${a > b ? " li" : ""}${a === b ? " se" : ""}" data-k="${k}" data-h="${a > b ? "l" : "r"}" style="left:${l.toFixed(2)}%;width:${a === b ? 50 : (Math.abs(a - b) * w).toFixed(2)}%">${t ? `<b>${t}</b>` : ""}</div></div>`; };
const KARTE = (k, zeilen) => `<div class="ba-o k" data-k="${k}">${zeilen.map((x) => `<p>${x}</p>`).join("")}</div>`;
/* 12.2-E12: die 16 Tickets aus dem Datenblatt der Servicedatenbank [ticketnr, status, kundennr] */
const TICKETS = [[1001, 1, 501], [1002, 1, 502], [1003, 1, 501], [1004, 1, 503], [1005, 1, 504], [1006, 1, 502], [1007, 1, 505], [1008, 1, 501], [1009, 1, 506], [1010, 1, 504], [1011, 0, 503], [1012, 0, 505], [1013, 1, 502], [1014, 0, 506], [1015, 0, 501], [1016, 1, 504]];
const KUNDEN = [501, 502, 503, 504, 505, 506], je = (f) => Object.fromEntries(TICKETS.map(f).filter(Boolean));
const OFFEN = je((t) => !t[1] && ["t" + t[0], "r"]), WEG = je((t) => !t[1] && ["t" + t[0], "aus"]), STAPEL = je((t) => t[1] && ["w" + t[0], "s" + t[2]]), ANZ = (k) => TICKETS.filter((t) => t[1] && t[2] === k).length;
const HAV = Object.fromEntries(KUNDEN.map((k) => ["g" + k, ANZ(k) >= 3 ? "g" : "r"])), CNT = KUNDEN.map((k) => "c" + k), DREI = KUNDEN.filter((k) => ANZ(k) >= 3);

/* Rechnungsobjekt mit änderbaren Werten: k + n, k, e (netto), b (bezahlt) */
const RE = (k, name) => O("", name, [`nummer = [${k}n|0]`, `kunde = [${k}k|null]`, `netto = [${k}e|0.0]`, `bezahlt = [${k}b|false]`], k);
const TAB = (kopf, zeilen) => `<table class="ba-erg"><tr>${kopf.map((x) => `<th>${x}</th>`).join("")}</tr>${zeilen.map((z) => `<tr>${z.map((x) => `<td>${kas(String(x))}</td>`).join("")}</tr>`).join("")}</table>`;
const PUNKT = (k, t, u) => `<div class="ba-ding k" data-k="${k}">${t}${u ? `<small>${u}</small>` : ""}</div>`;
const ERZ = (a, b, verb) => `<div class="ba-er"><span class="k" data-k="ea">${a}</span><i></i><span class="k" data-k="ca">?</span><i></i><span class="rt">${verb}</span><i></i><span class="k" data-k="cb">?</span><i></i><span class="k" data-k="eb">${b}</span></div>`;
/* 12.2-E05: Spalten der Werkstattliste (1. NF). Eine Spalte wandert als Ganzes, doppelte Zeilen klappen ein. */
const SPALTE = (id, kopf, werte, fest) => `<div class="ba-spa k" data-k="${id}"${fest ? " data-h" : ` data-w="${id}"`} style="order:${"123456789".charAt(SPN[id])}"><b>${kopf}</b>${werte.map((w, i) => `<span data-k="${id}${i}">${w}</span>`).join("")}</div>`;
const SPN = { sA: 0, sD: 1, sF: 2, sK: 3, sM: 4, sL: 5, sB: 6, sP: 7, sG: 8, xA: 0, xL: 0, xF: 0 };
const ZU = (id, n) => Object.fromEntries(n.map((i) => [id + i, "zu"])), AUFZU = [1, 4], LEIZU = [4];
const NF2 = Object.assign({}, ...["sD", "sF", "sK", "sM"].map((x) => ZU(x, AUFZU)), ...["sB", "sP"].map((x) => ZU(x, LEIZU)));
const NF3 = Object.assign({}, NF2, ZU("sK", [1, 3, 4]), ZU("sM", [1, 3, 4]));
const ORT2 = { sD: "auf", sF: "auf", sK: "auf", sM: "auf", sB: "lei", sP: "lei" }, ORT3 = Object.assign({}, ORT2, { sK: "fah", sM: "fah" });

module.exports = {
  "12.1-E08": BA(0, true, "So wandert der Wert", `<div class="ba-21"><div class="ba-sp2"><div>${T("Aufruf in main", "w")}${B([
    Z("a1", "k1.gutschreiben([arg|200]);"), Z("a2", "[var|double wert] = [ruf|k1.berechneWert()];"), Z("", `<small data-k="erg" data-h>In wert steht jetzt: </small>${V("wert", "54.0")}`)])}</div>
<div>${T("Methoden in der Klasse Bonuskonto", "p")}<div class="ba-sp2">${B([Z("g1", "public void gutschreiben([par|int anzahl])"), Z("g2", "punkte = punkte + [anz|anzahl];", 1), Z("", N("r1"), 1)], "m1")}${B([
    Z("b1", "public [typ|double] berechneWert()"), Z("b2", "return [ret|punkte / 10.0];", 1), Z("", `<small data-k="r2" data-h>540 / 10.0 = </small>${V("r2w", "54.0")}`, 1)], "m2")}</div></div></div>
${O("k1", "Objekt k1 (Bonuskonto)", ['kunde = "Zweirad Brenner"', "punkte = [pkt|340]"])}</div>`, [
    { x: "Das Objekt `k1` hat 340 Punkte. In main stehen zwei Aufrufe. Sie laufen nacheinander ab." },
    { x: "main ruft `gutschreiben` auf. In der Klammer steht der Wert 200. Das ist das **Argument**.", z: ["a1"], f: { arg: "w" } },
    { x: "Der Wert 200 wird in den **Parameter** `anzahl` kopiert. In der Methode gilt jetzt: anzahl = 200.", z: ["a1", "g1"], m: ["m1"], f: { arg: "w", par: "p" }, t: { r1: "anzahl = 200" }, flug: [["200", "arg", "par", "w"]], halt: ["r1"] },
    { x: "Die Methode rechnet mit dem Parameter: 340 + 200 = 540. Das Objekt hat jetzt 540 Punkte.", z: ["a1", "g2"], m: ["m1", "k1"], f: { anz: "w", pkt: "g" }, t: { r1: "340 + 200 = 540", pkt: "540" }, flug: [["540", "r1", "pkt", "g"]] },
    { x: "Die Methode ist fertig. `void` bedeutet: Es kommt kein Wert zurück. Weiter geht es in main.", z: ["a2"], t: { pkt: "540" } },
    { x: "main ruft `berechneWert` auf. Die Klammer ist leer: Diese Methode braucht kein Argument.", z: ["a2", "b1"], m: ["m2"], f: { ruf: "w" }, t: { pkt: "540" } },
    { x: "Die Methode rechnet 540 / 10.0 = 54.0. Mit `return` gibt sie dieses Ergebnis zurück.", z: ["a2", "b2"], m: ["m2"], f: { ruf: "w", ret: "g" }, t: { pkt: "540" }, an: ["r2", "r2w"] },
    { x: "Der **Rückgabewert** 54.0 kommt genau dort an, wo der Aufruf steht. `double` im Methodenkopf nennt seinen Datentyp.", z: ["a2", "b1"], m: ["m2"], f: { ruf: "g", typ: "p" }, t: { pkt: "540", ruf: "54.0" }, an: ["r2", "r2w"], flug: [["54.0", "r2w", "ruf", "g"]] },
    { x: "main speichert 54.0 in der Variablen `wert`. Die 540 Punkte sind also 54 Euro wert.", z: ["a2"], f: { var: "p" }, t: { pkt: "540" }, an: ["erg", "wert"], flug: [["54.0", "ruf", "wert", "g"]] }
  ], { quiz: { 6: { q: "Gleich rechnet die Methode <code>540 / 10.0</code>. Welchen Wert gibt sie zurück?", opts: ["54", "54.0", "540"], ok: 1, why: "10.0 ist eine Kommazahl, deshalb ist auch das Ergebnis eine: 54.0." } } }),

  "12.1-E12": BA(1, false, "while und do-while im Vergleich", `<div class="ba-2">${["l", "r"].map((s) => { const w = s === "l"; return `<div><div>${T(w ? "while: erst prüfen" : "do-while: erst ausführen", w ? "p" : "w")}${B((w
    ? [Z("l1", "int wahl = 0;"), Z("l2", "while ([lc|wahl != 0])"), Z("", "{", 0, "kl"), Z("l4", "// Menü anzeigen", 1), Z("l5", "wahl = sc.nextInt();", 1), Z("", "}", 0, "kl"), Z("l7", "// weiter im Programm"), Z("", " ")]
    : [Z("r1", "int wahl = 0;"), Z("r2", "do"), Z("", "{", 0, "kl"), Z("r4", "// Menü anzeigen", 1), Z("r5", "wahl = sc.nextInt();", 1), Z("", "}", 0, "kl"), Z("r6", "while ([rc|wahl != 0]);"), Z("r7", "// weiter im Programm")]))}</div>
<div class="ba-o" style="margin-top:10px"><p>wahl = <span class="k" data-k="${s}w">0</span></p><p><small>Bedingung:&nbsp;</small><span class="k" data-k="${s}b">noch nicht geprüft</span></p><p><small>Das Menü erschien:&nbsp;</small><span class="k" data-k="${s}n">0-mal</span></p></div></div>`; }).join("")}</div>`, [
    { x: "Beide Programme beginnen mit `wahl = 0`. Links steht die Bedingung am Anfang der Schleife, rechts am Ende.", z: ["l1", "r1"] },
    { x: "Links prüft Java sofort: 0 != 0 ist falsch. Rechts gibt es noch keine Prüfung, Java geht direkt in die Schleife.", z: ["l2", "r2"], f: { lc: "r", lb: "r" }, t: { lb: "0 != 0 → falsch" } },
    { x: "Links überspringt Java die ganze Schleife. Rechts erscheint das Menü zum ersten Mal.", z: ["l7", "r4"], f: { lb: "r", ln: "r", rn: "g" }, t: { lb: "0 != 0 → falsch", rn: "1-mal" } },
    { x: "Rechts tippt Herr Nowak eine 1 ein, er will eine Sendung berechnen.", z: ["l7", "r5"], f: { ln: "r", rw: "w" }, t: { lb: "0 != 0 → falsch", rn: "1-mal", rw: "1" } },
    { x: "Erst jetzt prüft Java rechts die Bedingung: 1 != 0 ist wahr. Die Schleife läuft noch einmal.", z: ["l7", "r6"], f: { ln: "r", rc: "g", rb: "g" }, t: { lb: "0 != 0 → falsch", rn: "1-mal", rw: "1", rb: "1 != 0 → wahr" } },
    { x: "Das Menü erscheint zum zweiten Mal.", z: ["l7", "r4"], f: { ln: "r", rn: "g" }, t: { lb: "0 != 0 → falsch", rn: "2-mal", rw: "1", rb: "1 != 0 → wahr" } },
    { x: "Herr Nowak tippt eine 0 ein, das bedeutet Ende.", z: ["l7", "r5"], f: { ln: "r", rw: "w" }, t: { lb: "0 != 0 → falsch", rn: "2-mal", rw: "0", rb: "1 != 0 → wahr" } },
    { x: "Java prüft wieder: 0 != 0 ist falsch. Die Schleife ist zu Ende.", z: ["l7", "r6"], f: { ln: "r", rc: "r", rb: "r" }, t: { lb: "0 != 0 → falsch", rn: "2-mal", rb: "0 != 0 → falsch" } },
    { x: "**while** kann ganz ausfallen, das passt zum Prüfen von Eingaben. **do-while** läuft mindestens einmal, das passt zum Menü.", z: ["l7", "r7"], f: { ln: "r", rn: "g" }, t: { lb: "0 != 0 → falsch", rn: "2-mal", rb: "0 != 0 → falsch" } }
  ], { quiz: { 2: { q: "Links ist die Bedingung falsch. Wie oft erscheint das Menü links?", opts: ["einmal", "gar nicht", "immer wieder"], ok: 1, why: "while prüft vor dem ersten Durchlauf. Ist die Bedingung falsch, läuft die Schleife gar nicht." } } }),

  "12.1-E13": BA(2, true, "Zwei Artikel, ein Lieferant", `<div>${T("In main", "w")}${B([
    Z("m1", 'Lieferant l2 = new Lieferant(72, "Printwerk AG", "Essen");'), Z("m2", 'Artikel a2 = new Artikel(2002, "Etikettendrucker", 3, l2);'), Z("m3", 'Artikel a3 = new Artikel(2003, "Thermorollen", 40, l2);'),
    Z("m4", `String firma = a2.getLieferant().getFirma();  ${V("e1", '"Printwerk AG"')}`), Z("m5", 'l2.setOrt("Köln");'), Z("m6", `String ort = a3.getLieferant().getOrt();  ${V("e2", '"Köln"')}`)])}</div>
<div class="ba-2" style="column-gap:90px;align-items:center"><div class="ba-sp2">${O("", "Objekt a2 : Artikel", ["artikelnr = 2002", 'bezeichnung = "Etikettendrucker"', "lieferant = [v2|●]"], "a2")}${O("", "Objekt a3 : Artikel", ["artikelnr = 2003", 'bezeichnung = "Thermorollen"', "lieferant = [v3|●]"], "a3")}</div>
<div>${O("", "Objekt l2 : Lieferant", ["nummer = 72", 'firma = [lf|"Printwerk AG"]', 'ort = [lo|"Essen"]'], "l2")}</div></div>`, [
    { x: "main legt zuerst einen Lieferanten an und danach zwei Artikel. Achten Sie darauf, was im Attribut `lieferant` steht." },
    { x: "Das Lieferant-Objekt entsteht. In main heißt es `l2`.", z: ["m1"], f: { l2: "g" }, an: ["l2"] },
    { x: "Der Artikel a2 bekommt `l2` übergeben. Er speichert keine Kopie, sondern einen **Verweis**: Der Pfeil zeigt auf das Lieferant-Objekt.", z: ["m2"], f: { a2: "g", v2: "w" }, an: ["l2", "a2"], pf: ["p2"] },
    { x: "Auch a3 bekommt `l2`. Beide Pfeile zeigen auf dasselbe Objekt. Es gibt weiterhin nur **einen** Lieferanten.", z: ["m3"], f: { a3: "g", v2: "w", v3: "w" }, an: ["l2", "a2", "a3"], pf: ["p2", "p3"] },
    { x: "`a2.getLieferant()` folgt dem Pfeil zum Lieferanten. Dort liefert `getFirma()` den Namen der Firma.", z: ["m4"], f: { v2: "w", lf: "g" }, an: ["l2", "a2", "a3", "e1"], pf: ["p2", "p3"], flug: [['"Printwerk AG"', "lf", "e1", "g"]] },
    { x: "Die Firma zieht um. Der Ort wird an einer einzigen Stelle geändert: im Lieferant-Objekt.", z: ["m5"], f: { l2: "g", lo: "g" }, t: { lo: '"Köln"' }, an: ["l2", "a2", "a3", "e1"], pf: ["p2", "p3"] },
    { x: "Auch a3 kennt sofort den neuen Ort, denn sein Pfeil zeigt auf dasselbe Objekt. Am Artikel selbst hat sich nichts geändert.", z: ["m6"], f: { v3: "w", lo: "g" }, t: { lo: '"Köln"' }, an: ["l2", "a2", "a3", "e1", "e2"], pf: ["p2", "p3"], flug: [['"Köln"', "lo", "e2", "g"]] }
  ], { pfeile: { p2: ["v2", "l2", "w"], p3: ["v3", "l2", "w"] }, quiz: { 6: { q: "Der Lieferant ist umgezogen. Was liefert <code>a3.getLieferant().getOrt()</code>?", opts: ["Essen", "null", "Köln"], ok: 2, why: "a3 zeigt auf dasselbe Lieferant-Objekt, also auf den neuen Ort." } } }),

  "12.1-E14": BA(1, true, "Aus Aufrufen werden Pfeile", `<div class="ba-2 ba-sq"><div class="ba-sp2"><div>${T("In main", "w")}${B([Z("c1", "lager.auslagern(2001, 5);")])}</div>
<div>${T("In der Klasse Lager", "p")}<div class="ba-sp2">${B([Z("c2", "public void auslagern(int artikelnr, int menge)"), Z("c3", "Artikel a = suche(artikelnr);", 1), Z("c4", "if (a != null)", 1), Z("c5", "a.auslagern(menge);", 2)], "la")}${B([Z("c6", "public Artikel suche(int artikelnr)"), Z("c7", "if (a.getArtikelnr() == artikelnr)", 1), Z("c8", "return a;", 2)], "su")}</div></div>
<div>${T("In der Klasse Artikel", "p")}${B([Z("c9", "public void auslagern(int menge)"), Z("c10", "bestand = bestand - menge;", 1)], "ar")}</div></div>
<div>${T("Sequenzdiagramm (nur der gefundene Artikel)")}<div class="ba-kopf"><span class="k" data-k="h0">main</span><span class="k" data-k="h1">lager : Lager</span><span class="k" data-k="h2">a : Artikel</span></div><div class="ba-seq">${MS("s1", 0, 1, "auslagern(2001, 5)")}${MS("s2", 1, 1, "suche(2001)")}${MS("s3", 1, 2, "getArtikelnr()")}${MS("s4", 2, 1, "2001", 1)}${MS("s5", 1, 2, "auslagern(5)")}${MS("s6", 2, 1, "", 1)}${MS("s7", 1, 0, "", 1)}</div>
<div class="ba-o"><p>bestand von a = <span class="k" data-k="be">8</span></p></div></div></div>`, [
    { x: "Links steht der Code, rechts entsteht das Sequenzdiagramm. Jeder Aufruf wird ein Pfeil. Die Zeit läuft von oben nach unten." },
    { x: "main ruft beim Objekt lager die Methode `auslagern` auf. Der erste Pfeil geht von main zu lager.", z: ["c1", "c2"], m: ["la"], f: { h0: "w", h1: "w", s1: "w" }, an: ["s1"] },
    { x: "lager ruft seine **eigene** Methode `suche` auf. Der Pfeil geht von lager zu lager zurück.", z: ["c1", "c3", "c6"], m: ["la", "su"], f: { h1: "w", s2: "w" }, an: ["s1", "s2"] },
    { x: "`suche` fragt den Artikel nach seiner Nummer. Der Pfeil geht von lager zum Artikel.", z: ["c1", "c3", "c7"], m: ["su"], f: { h1: "w", h2: "w", s3: "w" }, an: ["s1", "s2", "s3"] },
    { x: "Der Artikel antwortet mit 2001. Eine Rückgabe ist ein **gestrichelter** Pfeil. Die Nummer passt, `suche` liefert den Artikel.", z: ["c1", "c3", "c8"], m: ["su"], f: { h1: "w", h2: "w", s4: "w" }, an: ["s1", "s2", "s3", "s4"] },
    { x: "Der Artikel ist gefunden. lager ruft nun beim Artikel dessen Methode `auslagern` auf.", z: ["c1", "c5", "c9"], m: ["la", "ar"], f: { h1: "w", h2: "w", s5: "w" }, an: ["s1", "s2", "s3", "s4", "s5"] },
    { x: "Der Artikel ändert seinen Bestand selbst: 8 - 5 = 3. Danach geht es zurück zu lager.", z: ["c1", "c5", "c10"], m: ["ar"], f: { h1: "w", h2: "g", s6: "w", be: "g" }, t: { be: "3" }, an: ["s1", "s2", "s3", "s4", "s5", "s6"] },
    { x: "Auch `auslagern` in lager ist fertig. Der letzte gestrichelte Pfeil führt zurück zu main.", z: ["c1"], f: { h0: "w", h1: "w", s7: "w" }, t: { be: "3" }, an: ["s1", "s2", "s3", "s4", "s5", "s6", "s7"] }
  ], { quiz: { 6: { q: "Wer ändert gleich den Bestand?", opts: ["main", "das Objekt lager", "das Objekt a"], ok: 2, why: "bestand ist ein Attribut des Artikels. Deshalb ändert ihn der Artikel in seiner eigenen Methode." } } }),

  "12.1-E16": BA(0, true, "Wie suche() durch die Liste geht", `<div>${T("artikelListe")}<div class="ba-liste"><div class="ba-heim"><span class="ba-zg" data-w="a" data-k="zg" data-h>a</span></div><div class="ba-platz" data-p="p0" style="grid-column:1"></div><div class="ba-platz" data-p="p1"></div><div class="ba-platz" data-p="p2"></div>${KARTE("k0", ["artikelnr = 2001", '"Barcode-Scanner"'])}${KARTE("k1", ["artikelnr = 2002", '"Etikettendrucker"'])}${KARTE("k2", ["artikelnr = 2003", '"Thermorollen"'])}</div></div>
<div class="ba-2"><div>${T("In der Klasse Lager", "p")}${B([Z("s1", "public Artikel suche(int artikelnr)"), Z("s2", "for (Artikel a : artikelListe)", 1), Z("s3", "if (a.getArtikelnr() == artikelnr)", 2), Z("s4", "return a;", 3), Z("s5", "return [rn|null];", 1)], "su")}</div>
<div>${T("In main", "w")}${B([Z("m1", `Artikel x = lager.suche([g1|2002]);  ${V("e1", "Artikel 2002")}`), Z("m2", `Artikel y = lager.suche([g2|2099]);  ${V("e2", "null", "r")}`)])}<div class="ba-o" style="margin-top:10px"><p>artikelnr = <span class="k" data-k="nr">–</span></p><p><small>Vergleich:&nbsp;</small><span class="k" data-k="vg">–</span></p></div></div></div>`, [
    { x: "Im Lager liegen drei Artikel. main sucht zuerst die Nummer 2002 und danach die Nummer 2099." },
    { x: "main ruft `suche(2002)` auf. Die gesuchte Nummer steht jetzt im Parameter `artikelnr`.", z: ["m1", "s1"], m: ["su"], f: { g1: "w", nr: "w" }, t: { nr: "2002" }, flug: [["2002", "g1", "nr", "w"]] },
    { x: "Die Schleife beginnt. `a` steht für den ersten Artikel. Seine Nummer passt nicht.", z: ["m1", "s3"], m: ["su"], f: { k0: "w", vg: "r" }, t: { nr: "2002", vg: "2001 == 2002 → falsch" }, an: ["zg"], ort: { a: "p0" } },
    { x: "`a` rückt zum nächsten Artikel. Jetzt stimmen die Nummern überein.", z: ["m1", "s3"], m: ["su"], f: { k1: "g", vg: "g" }, t: { nr: "2002", vg: "2002 == 2002 → wahr" }, an: ["zg"], ort: { a: "p1" } },
    { x: "`return a;` gibt den gefundenen Artikel zurück. Die Methode ist damit **sofort** fertig, 2003 wird nicht mehr geprüft.", z: ["m1", "s4"], m: ["su"], f: { k1: "g", k2: "aus" }, t: { nr: "2002", vg: "2002 == 2002 → wahr" }, an: ["zg", "e1"], ort: { a: "p1" }, flug: [["Artikel 2002", "k1", "e1", "g"]] },
    { x: "Zweite Suche: main ruft `suche(2099)` auf. Diese Nummer gibt es im Lager nicht.", z: ["m2", "s1"], m: ["su"], f: { g2: "w", nr: "w" }, t: { nr: "2099" }, an: ["e1"], flug: [["2099", "g2", "nr", "w"]] },
    { x: "Die Schleife beginnt wieder vorn. Der erste Artikel passt nicht.", z: ["m2", "s3"], m: ["su"], f: { k0: "w", vg: "r" }, t: { nr: "2099", vg: "2001 == 2099 → falsch" }, an: ["zg", "e1"], ort: { a: "p0" } },
    { x: "Auch der zweite Artikel passt nicht.", z: ["m2", "s3"], m: ["su"], f: { k1: "w", vg: "r" }, t: { nr: "2099", vg: "2002 == 2099 → falsch" }, an: ["zg", "e1"], ort: { a: "p1" } },
    { x: "Und der dritte passt ebenfalls nicht. Danach gibt es keinen weiteren Artikel.", z: ["m2", "s3"], m: ["su"], f: { k2: "w", vg: "r" }, t: { nr: "2099", vg: "2003 == 2099 → falsch" }, an: ["zg", "e1"], ort: { a: "p2" } },
    { x: "Erst **nach** der Schleife kommt `return null;`. Das heißt: Es wurde kein Artikel gefunden.", z: ["m2", "s5"], m: ["su"], t: { nr: "2099" }, an: ["e1", "e2"], flug: [["null", "rn", "e2", "r"]] }
  ], { quiz: { 4: { q: "Der Artikel 2002 ist gefunden. Prüft die Schleife danach noch den Artikel 2003?", opts: ["Ja, die Schleife läuft immer bis zum Ende", "Nein, return beendet die Methode"], ok: 1, why: "return beendet die ganze Methode, also auch die Schleife." } } }),

  "12.2-E12": BA(2, false, "WHERE filtert Zeilen, HAVING filtert Stapel", `<div class="ba-2" style="align-items:start"><div>${B([Z("q1", "SELECT kundennr, COUNT(*) AS anzahl"), Z("q2", "FROM ticket"), Z("q3", "WHERE status = 'erledigt'"), Z("q4", "GROUP BY kundennr"), Z("q5", "HAVING COUNT(*) >= 3;")])}</div>
<div>${T("Ergebnis")}<table class="ba-erg"><tr><th>kundennr</th><th>anzahl</th></tr>${DREI.map((k) => `<tr><td>${V("ek" + k, k)}</td><td>${V("ea" + k, ANZ(k))}</td></tr>`).join("")}</table></div></div>
<div>${T("Tabelle ticket: 16 Zeilen")}<div class="ba-feld">${TICKETS.map((t) => `<div><span class="ba-ch" data-w="w${t[0]}" data-k="t${t[0]}">Kunde ${t[2]}<small>${t[0]} ${t[1] ? "erledigt" : "offen"}</small></span></div>`).join("")}</div></div>
<div>${T("Stapel je Kunde")}<div class="ba-stapel">${KUNDEN.map((k) => `<div data-k="g${k}"><b>${k}</b> ${V("c" + k, "Anzahl " + ANZ(k), "p")}<div data-p="s${k}"></div></div>`).join("")}</div></div>`, [
    { x: "Herr Kaya fragt: Welche Kunden haben mindestens 3 erledigte Tickets? Die Datenbank beginnt mit allen 16 Zeilen aus ticket.", z: ["q2"] },
    { x: "**WHERE** prüft jede Zeile einzeln. Die 4 offenen Tickets fallen weg, bevor überhaupt gezählt wird.", z: ["q3"], f: OFFEN },
    { x: "**GROUP BY** legt die übrigen 12 Zeilen auf Stapel, einen für jeden Kunden.", z: ["q4"], f: WEG, ort: STAPEL },
    { x: "`COUNT(*)` zählt die Zeilen in jedem Stapel.", z: ["q1"], f: WEG, ort: STAPEL, an: CNT },
    { x: "**HAVING** prüft ganze Stapel. Stapel mit weniger als 3 Zeilen fallen komplett weg.", z: ["q5"], f: Object.assign({}, WEG, HAV), ort: STAPEL, an: CNT },
    { x: "Jeder Stapel, der übrig bleibt, wird eine Zeile im Ergebnis.", z: ["q1"], f: Object.assign({}, WEG, HAV), ort: STAPEL, an: CNT.concat(DREI.flatMap((k) => ["ek" + k, "ea" + k])), flug: DREI.map((k) => [String(ANZ(k)), "c" + k, "ea" + k, "g"]), halt: DREI.map((k) => "ek" + k) },
    { x: "Merken Sie sich: WHERE filtert **vor** dem Gruppieren einzelne Zeilen, HAVING **danach** ganze Gruppen.", f: Object.assign({}, WEG, HAV), ort: STAPEL, an: CNT.concat(DREI.flatMap((k) => ["ek" + k, "ea" + k])) }
  ], { quiz: { 4: { q: "Gleich prüft <code>HAVING COUNT(*) >= 3</code>. Wie viele Stapel bleiben übrig?", opts: ["6 Stapel", "3 Stapel", "1 Stapel"], ok: 1, why: "Nur die Kunden 501, 502 und 504 haben 3 erledigte Tickets." } } }),

  "12.1-E01": BA(0, false, "Ein Bauplan, viele Objekte", `<div class="ba-plan">${T("Klasse Rechnung (der Bauplan)", "p")}<div class="ba-o" data-m="kl"><p>nummer</p><p>kunde</p><p>netto</p><p>bezahlt</p></div></div>
<div>${T("Objekte (die Exemplare)", "w")}<div class="ba-3">${[1, 2, 3].map((i) => O("", i + ". Objekt", [`nummer = [n${i}|?]`, `kunde = [k${i}|?]`, `netto = [e${i}|?]`, `bezahlt = [b${i}|?]`], "o" + i)).join("")}</div></div>`, (() => {
    const w1 = { n1: "1001", k1: '"Bäckerei Schmitz"', e1: "1030.0", b1: "false" }, w2 = { n2: "1002", k2: '"Zweirad Brenner"', e2: "637.5", b2: "false" }, w3 = { n3: "1003", k3: '"Café Morgenrot"', e3: "285.0", b3: "false" };
    const f = (i, c) => ({ ["n" + i]: c, ["k" + i]: c, ["e" + i]: c, ["b" + i]: c });
    return [
      { x: "Die **Klasse** ist der Bauplan. Sie legt nur fest, welche Angaben jede Rechnung hat. Werte stehen hier noch nicht.", m: ["kl"] },
      { x: "Nach dem Bauplan entsteht ein erstes **Objekt**. Es hat genau die vier Attribute aus dem Bauplan.", m: ["kl"], f: { o1: "g" }, an: ["o1"] },
      { x: "Jetzt bekommt das Objekt seine **Attributwerte**. Sie gelten nur für diese eine Rechnung.", f: f(1, "w"), t: w1, an: ["o1"] },
      { x: "Aus demselben Bauplan entsteht ein zweites Objekt. Die Attribute sind gleich, die Werte sind andere.", m: ["kl"], f: Object.assign({ o2: "g" }, f(2, "w")), t: Object.assign({}, w1, w2), an: ["o1", "o2"] },
      { x: "Das geht beliebig oft. Der Bauplan verbraucht sich nicht und bleibt unverändert.", m: ["kl"], f: Object.assign({ o3: "g" }, f(3, "w")), t: Object.assign({}, w1, w2, w3), an: ["o1", "o2", "o3"] },
      { x: "Die Bäckerei Schmitz bezahlt. Nur beim Objekt 1001 ändert sich der Wert. Die anderen Rechnungen und der Bauplan bleiben gleich.", f: { o1: "g", b1: "g" }, t: Object.assign({}, w1, w2, w3, { b1: "true" }), an: ["o1", "o2", "o3"] }
    ];
  })(), { quiz: { 5: { q: "Die Bäckerei Schmitz bezahlt die Rechnung 1001. Was ändert sich?", opts: ["der Bauplan Rechnung", "alle drei Objekte", "nur das Objekt 1001"], ok: 2, why: "Jedes Objekt hat seine eigenen Attributwerte." } } }),

  "12.1-E04": BA(3, false, "Der liegen gebliebene Zeilenwechsel", `<div class="ba-2"><div>${T("Ohne Abhilfe", "p")}${B([Z("a1", "int nummer = sc.nextInt();"), Z("", " "), Z("a3", "String kunde = sc.nextLine();")], "oh")}</div>
<div>${T("Mit Abhilfe", "p")}${B([Z("b1", "int nummer = sc.nextInt();"), Z("b2", "sc.nextLine();"), Z("b3", "String kunde = sc.nextLine();")], "mi")}</div></div>
<div class="ba-2"><div class="ba-sp2"><div>${T("Getippt, aber noch nicht gelesen", "w")}<div class="ba-heim">${[["z1", "1003"], ["z2", "↵ Enter"], ["z3", "Blumenhaus Thelen"], ["z4", "↵ Enter"]].map(([k, t], i) => `<span class="ba-taste" data-w="${k}" data-k="${k}" data-h style="order:${i}">${t}</span>`).join("")}</div><div class="ba-puffer" data-p="puf"></div></div><div>${T("Schon gelesen")}<div class="ba-puffer" data-p="weg"></div></div></div>
<div>${T("Variablen in main")}<div class="ba-o"><p>nummer = [nr|?]</p><p>kunde = [ku|?]</p></div><p class="ba-t" style="margin:12px 0 0"><span class="k" data-k="st">&nbsp;</span></p></div></div>`.replace(/\[(nr|ku)\|\?\]/g, '<span class="k" data-k="$1">?</span>'), [
    { x: "Links steht das Programm mit dem Fehler, rechts mit der Abhilfe. Zuerst läuft das linke Programm." },
    { x: "Sie tippen 1003 und drücken Enter. Beides kommt beim Programm an, auch der **Zeilenwechsel** der Enter-Taste.", z: ["a1"], m: ["oh"], an: ["z1", "z2"], ort: { z1: "puf", z2: "puf" } },
    { x: "`nextInt()` liest nur die Zahl. Der Zeilenwechsel bleibt liegen.", z: ["a1"], m: ["oh"], f: { nr: "g", z2: "r" }, t: { nr: "1003" }, an: ["z1", "z2"], ort: { z1: "weg", z2: "puf" } },
    { x: "`nextLine()` liest bis zum nächsten Zeilenwechsel. Der liegt schon da, also ist die Zeile leer. Sie können den Namen gar nicht eintippen.", z: ["a3"], m: ["oh"], f: { ku: "r", st: "r", z2: "r" }, t: { nr: "1003", ku: '""', st: "kunde bleibt leer" }, an: ["z1", "z2"], ort: { z1: "weg", z2: "weg" } },
    { x: "Jetzt das rechte Programm. Wieder tippen Sie 1003 und Enter. `nextInt()` liest nur die Zahl.", z: ["b1"], m: ["mi"], f: { nr: "g", z2: "r" }, t: { nr: "1003" }, an: ["z1", "z2"], ort: { z1: "weg", z2: "puf" } },
    { x: "Die zusätzliche Zeile `sc.nextLine();` liest den Zeilenwechsel und räumt ihn damit weg.", z: ["b2"], m: ["mi"], f: { z2: "g" }, t: { nr: "1003" }, an: ["z1", "z2"], ort: { z1: "weg", z2: "weg" } },
    { x: "Es liegt nichts mehr da. Deshalb **wartet** `nextLine()` nun wirklich auf Ihre Eingabe.", z: ["b3"], m: ["mi"], f: { st: "w" }, t: { nr: "1003", st: "Das Programm wartet" }, an: ["z1", "z2"], ort: { z1: "weg", z2: "weg" } },
    { x: "Sie tippen den Namen und drücken Enter. `nextLine()` liest den Namen und auch den Zeilenwechsel.", z: ["b3"], m: ["mi"], f: { ku: "g" }, t: { nr: "1003", ku: '"Blumenhaus Thelen"' }, an: ["z1", "z2", "z3", "z4"], ort: { z1: "weg", z2: "weg", z3: "weg", z4: "weg" } }
  ], { quiz: { 3: { q: "Der Zeilenwechsel liegt noch da. Was steht gleich in <code>kunde</code>?", opts: ["1003", "nichts, ein leerer Text", "Blumenhaus Thelen"], ok: 1, why: "nextLine liest bis zum nächsten Zeilenwechsel. Davor steht kein Zeichen mehr." } } }),

  "12.1-E05": BA(2, true, "Vom Aufruf mit new zum fertigen Objekt", `<div class="ba-21 ba-ob"><div class="ba-sp2"><div>${T("In main", "w")}${B([
    Z("m1", 'Rechnung r1 = new Rechnung([a1|1001], [a2|"Bäckerei Schmitz"], [a3|1030.0]);'), Z("m2", 'Rechnung r2 = new Rechnung([b1|1002], [b2|"Zweirad Brenner"], [b3|637.5]);')])}</div>
<div>${T("Konstruktor in der Klasse Rechnung", "p")}${B([Z("c0", "public Rechnung(int [p1|nummer], String [p2|kunde], double [p3|netto])"), Z("c1", "this.nummer = [q1|nummer];", 1), Z("c2", "this.kunde = [q2|kunde];", 1), Z("c3", "this.netto = [q3|netto];", 1), Z("c4", "this.bezahlt = [q4|false];", 1), Z("", N("pw", "&nbsp;"), 1)], "ko")}</div></div>
<div class="ba-sp2">${RE("r1", "Objekt r1 : Rechnung")}${RE("r2", "Objekt r2 : Rechnung")}</div></div>`, (() => {
    const P1 = { pw: 'nummer = 1001, kunde = "Bäckerei Schmitz", netto = 1030.0' }, P2 = { pw: 'nummer = 1002, kunde = "Zweirad Brenner", netto = 637.5' };
    const R1 = { r1n: "1001", r1k: '"Bäckerei Schmitz"', r1e: "1030.0" }, R2 = { r2n: "1002", r2k: '"Zweirad Brenner"', r2e: "637.5" };
    return [
      { x: "In main werden zwei Rechnungen erzeugt. Beide Male läuft derselbe **Konstruktor**, nur mit anderen Werten." },
      { x: "`new` legt ein neues Objekt an. Darin stehen erst einmal nur Platzhalter, die Java selbst einsetzt.", z: ["m1"], f: { r1: "g" }, an: ["r1"] },
      { x: "Dann ruft Java den Konstruktor auf. Die drei Werte aus der Klammer kommen der Reihe nach in den **Parametern** an.", z: ["m1", "c0"], m: ["ko"], f: { a1: "w", a2: "w", a3: "w", p1: "p", p2: "p", p3: "p" }, t: P1, an: ["r1"], flug: [["1001", "a1", "p1", "w"], ['"Bäckerei Schmitz"', "a2", "p2", "w"], ["1030.0", "a3", "p3", "w"]], halt: ["pw"] },
      { x: "`this.nummer` ist das Attribut im Objekt, `nummer` ist der Parameter. Der Wert 1001 wandert ins Objekt.", z: ["m1", "c1"], m: ["ko"], f: { q1: "p", r1n: "g" }, t: Object.assign({ r1n: "1001" }, P1), an: ["r1"], flug: [["1001", "q1", "r1n", "p"]] },
      { x: "Genauso der Kunde.", z: ["m1", "c2"], m: ["ko"], f: { q2: "p", r1k: "g" }, t: Object.assign({ r1n: "1001", r1k: '"Bäckerei Schmitz"' }, P1), an: ["r1"], flug: [['"Bäckerei Schmitz"', "q2", "r1k", "p"]] },
      { x: "Und der Nettobetrag.", z: ["m1", "c3"], m: ["ko"], f: { q3: "p", r1e: "g" }, t: Object.assign({}, R1, P1), an: ["r1"], flug: [["1030.0", "q3", "r1e", "p"]] },
      { x: "`bezahlt` kommt nicht aus main. Der Konstruktor setzt es bei jeder neuen Rechnung auf false.", z: ["m1", "c4"], m: ["ko"], f: { q4: "g", r1b: "g" }, t: Object.assign({}, R1, P1), an: ["r1"], flug: [["false", "q4", "r1b", "g"]] },
      { x: "Zweiter Aufruf: Wieder entsteht ein neues Objekt, und die Parameter bekommen die neuen Werte.", z: ["m2", "c0"], m: ["ko"], f: { r2: "g", b1: "w", b2: "w", b3: "w", p1: "p", p2: "p", p3: "p" }, t: Object.assign({}, R1, P2), an: ["r1", "r2"], flug: [["1002", "b1", "p1", "w"], ['"Zweirad Brenner"', "b2", "p2", "w"], ["637.5", "b3", "p3", "w"]], halt: ["pw"] },
      { x: "Der Konstruktor füllt jetzt das zweite Objekt. Das erste bleibt unverändert.", z: ["m2", "c4"], m: ["ko"], f: { r2n: "g", r2k: "g", r2e: "g", r2b: "g" }, t: Object.assign({}, R1, R2, P2), an: ["r1", "r2"], flug: [["1002", "q1", "r2n", "p"], ['"Zweirad Brenner"', "q2", "r2k", "p"], ["637.5", "q3", "r2e", "p"]] }
    ];
  })(), { quiz: { 8: { q: "Der Konstruktor läuft zum zweiten Mal. Was passiert mit dem Objekt r1?", opts: ["Es wird überschrieben", "Es bleibt unverändert"], ok: 1, why: "this ist beim zweiten Aufruf das neue Objekt r2." } } }),

  "12.1-E15": BA(1, true, "Eine Liste wächst und wird durchlaufen", `<div class="ba-2 ba-br"><div>${T("In main", "w")}${B([Z("c0", "ArrayList<Artikel> liste = new ArrayList<Artikel>();".replace(/</g, "&lt;")), Z("c1", "liste.add(a1);"), Z("c2", "liste.add(a2);"), Z("c3", "liste.add(a3);"), Z("c4", "int summe = 0;"), Z("c5", "for (Artikel a : liste)"), Z("c6", "summe = summe + a.getBestand();", 1)])}</div>
<div class="ba-o"><p>liste.size() = <span class="k" data-k="sz">–</span></p><p>summe = <span class="k" data-k="su">–</span></p><p><small>Rechnung:&nbsp;</small><span class="k" data-k="re">–</span></p></div></div>
<div>${T("Artikel-Objekte")}<div class="ba-3">${[["a1", 2001, 8], ["a2", 2002, 3], ["a3", 2003, 40]].map(([k, n, b]) => `<div class="ba-fach"><div class="ba-o k" data-w="${k}" data-k="${k}"><p>artikelnr = ${n}</p><p>bestand = <span class="k" data-k="${k}b">${b}</span></p></div></div>`).join("")}</div></div>
<div><div data-k="li" data-h>${T("liste", "p")}<div class="ba-3 ba-idx">${[0, 1, 2].map((i) => `<div data-k="s${i}" data-h><div class="ba-platz" data-p="z${i}"></div><div class="ba-fach" data-p="l${i}"></div><small>Index ${i}</small></div>`).join("")}</div></div><div class="ba-heim"><span class="ba-zg" data-w="zg" data-k="zg" data-h>a</span></div></div>`, (() => {
    const L = { a1: "l0", a2: "l1", a3: "l2" };
    return [
      { x: "In main gibt es drei Artikel-Objekte. Sie sollen in eine Liste." },
      { x: "Die neue Liste ist noch leer. Anders als beim Array legt man keine Länge fest.", z: ["c0"], f: { sz: "p" }, t: { sz: "0" }, an: ["li"] },
      { x: "`add(a1)` hängt den ersten Artikel an. Er bekommt den Index 0.", z: ["c1"], f: { a1: "g", sz: "p" }, t: { sz: "1" }, an: ["li", "s0"], ort: { a1: "l0" } },
      { x: "`add(a2)` hängt den nächsten hinten an. Die Liste wächst von selbst mit.", z: ["c2"], f: { a2: "g", sz: "p" }, t: { sz: "2" }, an: ["li", "s0", "s1"], ort: { a1: "l0", a2: "l1" } },
      { x: "Nach dem dritten `add` liefert `size()` den Wert 3. Der letzte Index ist 2, denn gezählt wird ab 0.", z: ["c3"], f: { a3: "g", sz: "p" }, t: { sz: "3" }, an: ["li", "s0", "s1", "s2"], ort: L },
      { x: "Jetzt sollen alle Bestände addiert werden. Die Summe beginnt bei 0.", z: ["c4"], f: { su: "p" }, t: { sz: "3", su: "0" }, an: ["li", "s0", "s1", "s2"], ort: L },
      { x: "for-each: `a` steht zuerst für den Artikel mit dem Index 0. Sein Bestand kommt zur Summe.", z: ["c6"], f: { a1: "w", su: "g" }, t: { sz: "3", su: "8", re: "0 + 8 = 8" }, an: ["li", "s0", "s1", "s2", "zg"], ort: Object.assign({ zg: "z0" }, L), flug: [["8", "a1b", "su", "g"]], halt: ["re"] },
      { x: "`a` rückt von selbst weiter. Um einen Index müssen Sie sich nicht kümmern.", z: ["c6"], f: { a2: "w", su: "g" }, t: { sz: "3", su: "11", re: "8 + 3 = 11" }, an: ["li", "s0", "s1", "s2", "zg"], ort: Object.assign({ zg: "z1" }, L), flug: [["3", "a2b", "su", "g"]], halt: ["re"] },
      { x: "Der letzte Artikel. Danach gibt es keinen weiteren, und die Schleife ist zu Ende. Der Gesamtbestand ist 51.", z: ["c6"], f: { a3: "w", su: "g" }, t: { sz: "3", su: "51", re: "11 + 40 = 51" }, an: ["li", "s0", "s1", "s2", "zg"], ort: Object.assign({ zg: "z2" }, L), flug: [["40", "a3b", "su", "g"]], halt: ["re"] }
    ];
  })(), { quiz: { 4: { q: "Gleich kommt der dritte Artikel in die Liste. Welchen Index bekommt er?", opts: ["1", "2", "3"], ok: 1, why: "Der erste Eintrag hat den Index 0, der dritte also den Index 2." } } }),

  "12.1-E18": BA(2, true, "Derselbe Aufruf, verschiedene Methoden", `<div>${T("Liste kunden")}<div class="ba-heim"><span class="ba-zg" data-w="k" data-k="zg" data-h>k</span></div><div class="ba-3 ba-idx">${[["Firmenkunde", "Café Morgenrot", "659.6"], ["Privatkunde", "Lena Hoffmann", "646.0"], ["Privatkunde", "Tim Weber", "680.0"]].map(([a, n, p], i) => `<div><div class="ba-platz" data-p="p${i}"></div><div class="ba-o k" data-k="k${i}"><p><b>${a}</b></p><p>name = "${n}"</p><p><small>Preis:&nbsp;</small>${V("pr" + i, p + " Euro")}</p></div></div>`).join("")}</div></div>
<div class="ba-2 ba-br" style="column-gap:60px"><div class="ba-sp2"><div>${T("In main", "w")}${B([Z("m1", "for (Kunde k : kunden)"), Z("m2", "k.berechnePreis(680.0)", 1)])}</div><div>${T("In der Klasse Kunde", "p")}${B([Z("b1", "public double berechnePreis(double listenpreis)"), Z("b2", "listenpreis minus [ruf|berechneRabattProzent()]", 1)], "ku")}</div></div>
<div class="ba-sp2">${[["kf", "Firmenkunde", [Z("f1", "public double berechneRabattProzent()"), Z("f2", "return [rf|3];", 1)]], ["kp", "Privatkunde", [Z("p1", "public double berechneRabattProzent()"), Z("p2", "if (ersteBestellung) return [r5|5];", 1), Z("p3", "return [r0|0];", 1)]]].map(([k, n, z]) => `<div>${T("In der Klasse " + n, "p")}<div data-k="${k}">${B(z, k)}</div></div>`).join("")}</div></div>`, [
    { x: "In der Liste stehen ein Firmenkunde und zwei Privatkunden. Für alle drei ruft main dieselbe Zeile auf: `k.berechnePreis(680.0)`." },
    { x: "`k` steht für den ersten Kunden. `berechnePreis` steht nur einmal da, in der Klasse Kunde. Sie braucht den Rabatt.", z: ["m2", "b2"], m: ["ku"], f: { k0: "w", ruf: "w" }, an: ["zg"], ort: { k: "p0" } },
    { x: "Das Objekt ist ein **Firmenkunde**. Deshalb läuft die Methode aus der Klasse Firmenkunde. Sie liefert 3 Prozent.", z: ["m2", "b2", "f2"], m: ["ku", "kf"], f: { k0: "w", ruf: "w", rf: "g" }, an: ["zg"], ort: { k: "p0" }, pf: ["f"] },
    { x: "680 Euro minus 3 Prozent sind 659.6 Euro.", z: ["m2", "b2"], m: ["ku"], f: { k0: "g" }, an: ["zg", "pr0"], ort: { k: "p0" }, flug: [["659.6 Euro", "ruf", "pr0", "g"]] },
    { x: "Nun steht `k` für Lena Hoffmann, ein **Privatkunde**. Derselbe Aufruf landet jetzt in der anderen Klasse. Es ist die erste Bestellung, also 5 Prozent.", z: ["m2", "b2", "p2"], m: ["ku", "kp"], f: { k1: "w", ruf: "w", r5: "g" }, an: ["zg", "pr0"], ort: { k: "p1" }, pf: ["p"] },
    { x: "680 Euro minus 5 Prozent sind 646 Euro.", z: ["m2", "b2"], m: ["ku"], f: { k1: "g" }, an: ["zg", "pr0", "pr1"], ort: { k: "p1" }, flug: [["646.0 Euro", "ruf", "pr1", "g"]] },
    { x: "Auch Tim Weber ist ein Privatkunde, aber es ist nicht die erste Bestellung. Er bekommt 0 Prozent Rabatt und zahlt 680 Euro.", z: ["m2", "b2", "p3"], m: ["ku", "kp"], f: { k2: "g", ruf: "w", r0: "g" }, an: ["zg", "pr0", "pr1", "pr2"], ort: { k: "p2" }, pf: ["p"], flug: [["680.0 Euro", "ruf", "pr2", "g"]] },
    { x: "**Polymorphie**: Der Aufruf ist immer gleich. Das Objekt entscheidet, welche Methode läuft.", an: ["pr0", "pr1", "pr2"], f: { k0: "g", k1: "g", k2: "g" } }
  ], { pfeile: { f: ["ruf", "kf", "w"], p: ["ruf", "kp", "w"] }, quiz: { 4: { q: "Der nächste Kunde ist Lena Hoffmann, ein Privatkunde. In welcher Klasse läuft <code>berechneRabattProzent()</code>?", opts: ["Kunde", "Firmenkunde", "Privatkunde"], ok: 2, why: "Es läuft immer die Version der Klasse, zu der das Objekt gehört." } } }),

  "12.1-E21": BA(2, false, "Den höchsten Wert finden", `<div>${T("ausgaenge")}<div class="ba-heim"><span class="ba-zg" data-w="i" data-k="zg" data-h>i</span></div><div class="ba-arr">${[12, 7, 15, 4, 9].map((w, i) => `<div><div class="ba-platz" data-p="p${i}"></div><span class="k" data-k="w${i}">${w}</span><small>Index ${i}</small></div>`).join("")}</div></div>
<div class="ba-2" style="align-items:center"><div>${T("Der Teil für das Maximum", "p")}${B([Z("c1", "int max = ausgaenge[0];"), Z("c2", "for (int i = 0; i < ausgaenge.length; i++)".replace("<", "&lt;")), Z("c3", "if (ausgaenge[i] > max)".replace(">", "&gt;"), 1), Z("c4", "max = ausgaenge[i];", 2)])}</div>
<div class="ba-o gr"><p>max = <span class="k" data-k="mx">–</span></p><p><small>Vergleich:&nbsp;</small><span class="k" data-k="vg">–</span></p></div></div>`, (() => {
    const v = (i, a, b, m) => ({ z: [a > b ? "c4" : "c3"], f: { ["w" + i]: a > b ? "g" : "w", vg: a > b ? "g" : "r" }, t: { mx: String(m), vg: `${a} > ${b} → ${a > b ? "wahr" : "falsch"}` }, an: ["zg"], ort: { i: "p" + i } });
    return [
      { x: "Gesucht ist der Tag mit den meisten Warenausgängen. Java sieht immer nur **einen** Wert, nie alle auf einmal." },
      { x: "`max` bekommt zuerst den ersten Wert. Bis jetzt ist 12 der höchste Wert.", z: ["c1"], f: { w0: "w", mx: "g" }, t: { mx: "12" }, flug: [["12", "w0", "mx", "g"]] },
      Object.assign({ x: "Die Schleife beginnt beim Index 0. 12 ist nicht größer als 12, `max` bleibt." }, v(0, 12, 12, 12)),
      Object.assign({ x: "7 ist nicht größer als 12, `max` bleibt." }, v(1, 7, 12, 12)),
      (() => { const s = v(2, 15, 12, 15); s.f.mx = "g"; return Object.assign({ x: "15 ist größer als 12. Der neue Wert **ersetzt** den alten in `max`." }, s, { flug: [["15", "w2", "mx", "g"]] }); })(),
      Object.assign({ x: "Ab jetzt wird mit 15 verglichen. 4 ist nicht größer." }, v(3, 4, 15, 15)),
      Object.assign({ x: "Auch 9 ist nicht größer. Danach ist das Array zu Ende." }, v(4, 9, 15, 15)),
      { x: "In `max` steht 15. Das Muster: mit dem ersten Wert beginnen, vergleichen, bei einem größeren Wert ersetzen.", f: { mx: "g", w2: "g" }, t: { mx: "15" } }
    ];
  })(), { quiz: { 4: { q: "Gleich ist der Wert 15 an der Reihe. Was steht danach in <code>max</code>?", opts: ["12", "15", "27"], ok: 1, why: "15 ist größer als 12 und ersetzt den alten Wert. Addiert wird hier nicht." } } }),

  "12.1-E22": BA(1, false, "Das Programm wartet auf den Klick", `<div class="ba-2" style="align-items:center"><div class="ba-sp2"><div class="ba-fen"><b>Schulungsbuchung</b><div><span>Schulung:</span><span class="fe">Kassensystem Start</span><span>Teilnehmende:</span><span class="fe" data-p="mf"><span class="k" data-k="tf">&nbsp;</span></span><span class="kn k" data-k="bu" data-p="mb">Buchen</span><span class="kn">Leeren</span><span>Meldung:</span><span><span class="k" data-k="me">&nbsp;</span></span></div><span class="ba-maus" data-w="maus"><svg viewBox="0 0 20 26" width="22" height="28"><path d="M2 1v19l5-4 3.500 8 3.500-1.500-3.500-8H17z" fill="#1f2a37" stroke="#fff" stroke-width="1.500"/></svg></span></div>
<div class="ba-o"><p><small>Das Programm:&nbsp;</small><span class="k" data-k="st">wartet</span></p></div></div>
<div class="ba-sp2"><div>${T("Java ruft diese Methode auf", "w")}${B([Z("a1", "actionPerformed([ev|ActionEvent e])"), Z("a2", "if (e.getSource() == buchenKnopf)", 1), Z("a3", "buchenGeklickt();", 2)], "ap")}</div>
<div>${T("In derselben Klasse", "p")}${B([Z("b1", "private void buchenGeklickt()"), Z("b2", "teilnehmer = [te|anzahlFeld.getText()];", 1), Z("b3", "gesamt = [ge|teilnehmer * 680.0];", 1), Z("b4", 'meldung.setText([ms|"Gebucht: …"]);', 1)], "bg")}<p style="margin:6px 0 0"><small>Der Code ist verkürzt.</small></p></div></div></div>`, [
    { x: "Das Fenster ist offen. Jetzt läuft **keine** Zeile unseres Codes. Das Programm wartet auf ein Ereignis.", f: { st: "p" } },
    { x: "Eine Kollegin tippt 3 in das Feld. Unser Code läuft immer noch nicht.", f: { st: "p", tf: "w" }, t: { tf: "3" }, ort: { maus: "mf" } },
    { x: "Sie klickt auf „Buchen“. Der Klick ist ein **Ereignis**.", f: { bu: "w", st: "w" }, t: { tf: "3", st: "ein Klick kommt an" }, ort: { maus: "mb" } },
    { x: "Java erzeugt ein ActionEvent und ruft damit `actionPerformed` auf. Das steht nirgends als Aufruf in unserem Code.", z: ["a1"], m: ["ap"], f: { bu: "w", ev: "w", st: "g" }, t: { tf: "3", st: "läuft" }, ort: { maus: "mb" }, flug: [["ActionEvent", "bu", "ev", "w"]] },
    { x: "Die Methode fragt: Welcher Knopf war es? Es war `buchenKnopf`, also läuft `buchenGeklickt()`.", z: ["a3", "b1"], m: ["ap", "bg"], f: { bu: "w", st: "g" }, t: { tf: "3", st: "läuft" }, ort: { maus: "mb" } },
    { x: "`getText()` holt die 3 aus dem Eingabefeld.", z: ["a3", "b2"], m: ["bg"], f: { tf: "w", te: "g", st: "g" }, t: { tf: "3", te: "3", st: "läuft" }, ort: { maus: "mb" }, flug: [["3", "tf", "te", "w"]] },
    { x: "Das Programm rechnet: 3 mal 680 Euro sind 2040 Euro.", z: ["a3", "b3"], m: ["bg"], f: { ge: "g", st: "g" }, t: { tf: "3", te: "3", ge: "2040.0", st: "läuft" }, ort: { maus: "mb" } },
    { x: "`setText` schreibt das Ergebnis zurück ins Fenster.", z: ["a3", "b4"], m: ["bg"], f: { ms: "g", me: "g", st: "g" }, t: { tf: "3", te: "3", ge: "2040.0", me: "Gebucht: 2040.0 Euro", st: "läuft" }, ort: { maus: "mb" }, flug: [["Gebucht: 2040.0 Euro", "ms", "me", "g"]] },
    { x: "Alle Methoden sind fertig. Das Programm ist aber nicht zu Ende, es **wartet** auf das nächste Ereignis.", f: { st: "p" }, t: { tf: "3", me: "Gebucht: 2040.0 Euro" } }
  ], { quiz: { 8: { q: "<code>buchenGeklickt()</code> ist fertig. Was macht das Programm jetzt?", opts: ["Es beendet sich", "Es wartet auf den nächsten Klick", "Es beginnt wieder von vorn"], ok: 1, why: "Das Fenster bleibt offen. Erst das nächste Ereignis startet wieder eine Methode." } } }),

  "12.2-E01": BA(2, false, "Ein neues Kennzeichen: drei Zeilen oder eine", `<div class="ba-2" style="align-items:center"><div>${T("Die große Liste (Auszug)", "p")}${TAB(["fahrtnr", "fahrzeugnr", "kennzeichen", "name"], [[501, 1, "K-WS 101", "Sabine Krüger"], [502, 3, "[l2|K-WS 12]", "Murat Aydın"], [503, 1, "K-WS 101", "Lena Vogt"], [504, 3, "[l4|K-WS 12]", "Murat Aydın"], [505, 3, "[l5|K-WS12]", "Paul Richter"]])}</div>
<div class="ba-o"><p><small>Neues Kennzeichen für den Transporter:</small></p><p><span class="k" data-k="neu">K-WS 40</span></p><p><small>Zeilen geändert:&nbsp;</small><span class="k" data-k="anz">0</span></p></div></div>
<div class="ba-2" style="column-gap:90px;align-items:center"><div>${T("Tabelle fahrt (Auszug)", "p")}${TAB(["fahrtnr", "persnr", "fahrzeugnr"], [[501, 201, 1], [502, 202, "[r2|3]"], [503, 203, 1], [504, 202, "[r4|3]"], [505, 204, "[r5|3]"]])}</div>
<div>${T("Tabelle fahrzeug", "p")}${TAB(["fahrzeugnr", "kennzeichen", "modell"], [[1, "K-WS 101", "VW ID.3"], [2, "K-WS 102", "Škoda Octavia"], ["[z3|3]", "[fk|K-WS 12]", "Ford Transit"]])}</div></div>`, [
    { x: "Oben steht die große Liste, unten stehen die Tabellen. Der Transporter bekommt ein neues Kennzeichen: K‑WS 40.", f: { neu: "w" } },
    { x: "In der Liste steht das Kennzeichen in jeder Fahrt. Herr Schröder sucht nach „K-WS 12“ und ändert die erste Zeile.", f: { neu: "w", l2: "g" }, t: { l2: "K-WS 40", anz: "1" }, flug: [["K-WS 40", "neu", "l2", "g"]], halt: ["anz"] },
    { x: "Dann ändert er die zweite Zeile.", f: { neu: "w", l4: "g" }, t: { l2: "K-WS 40", l4: "K-WS 40", anz: "2" }, flug: [["K-WS 40", "neu", "l4", "g"]], halt: ["anz"] },
    { x: "In Fahrt 505 steht das Kennzeichen ohne Leerzeichen. Die Suche findet diese Zeile nicht, sie bleibt alt.", f: { l5: "r" }, t: { l2: "K-WS 40", l4: "K-WS 40", anz: "2" } },
    { x: "Jetzt hat ein Fahrzeug zwei Kennzeichen. Die Daten sind **inkonsistent**. Das ist die Änderungsanomalie.", f: { l2: "r", l4: "r", l5: "r" }, t: { l2: "K-WS 40", l4: "K-WS 40", anz: "2" } },
    { x: "In den Tabellen steht das Kennzeichen nur an einer Stelle. **Eine** Änderung genügt.", f: { neu: "w", fk: "g" }, t: { l2: "K-WS 40", l4: "K-WS 40", fk: "K-WS 40", anz: "1" }, flug: [["K-WS 40", "neu", "fk", "g"]], halt: ["anz"] },
    { x: "Alle drei Fahrten verweisen mit der `fahrzeugnr` 3 auf diese Zeile. Sie passen damit sofort zum neuen Kennzeichen.", f: { r2: "w", r4: "w", r5: "w", z3: "w", fk: "g" }, t: { l2: "K-WS 40", l4: "K-WS 40", fk: "K-WS 40", anz: "1" }, pf: ["p2", "p4", "p5"] }
  ], { pfeile: { p2: ["r2", "z3", "w"], p4: ["r4", "z3", "w"], p5: ["r5", "z3", "w"] }, quiz: { 5: { q: "Nun dieselbe Änderung in den Tabellen. Wie viele Zeilen muss Herr Schröder ändern?", opts: ["eine", "drei", "fünf"], ok: 0, why: "Das Kennzeichen steht nur in der Tabelle fahrzeug, und dort nur einmal." } } }),

  "12.2-E02": BA(1, false, "Zwei Fragen, eine Kardinalität", `<div class="ba-2 ba-netz"><div>${T("Mitarbeiter", "p")}<div class="ba-dinge">${[[201, "Sabine Krüger"], [202, "Murat Aydın"], [203, "Lena Vogt"], [204, "Paul Richter"]].map(([n, t]) => PUNKT("m" + n, t, n)).join("")}</div></div>
<div>${T("Fahrt", "w")}<div class="ba-dinge">${[[501, "04.11., 46 km"], [502, "05.11., 112 km"], [503, "11.11., 38 km"], [504, "18.11., 95 km"], [505, "19.11., 60 km"]].map(([n, t]) => PUNKT("f" + n, "Fahrt " + n, t)).join("")}</div></div></div>
${ERZ("Mitarbeiter", "Fahrt", "unternimmt")}`, [
    { x: "Links stehen Mitarbeiter, rechts Fahrten. Welche Zahl gehört an welche Seite der Beziehung? Das klären zwei Fragen." },
    { x: "**Frage 1:** Wie viele Fahrten kann **ein** Mitarbeiter unternehmen? Wir nehmen Murat Aydın.", f: { m202: "w" } },
    { x: "Von Murat Aydın führen zwei Linien zu Fahrten. Es können auch noch mehr werden. Die Antwort heißt: **viele**.", f: { m202: "w", f502: "w", f504: "w" }, pf: ["a2", "a4"] },
    { x: "Gefragt war nach Fahrten. Deshalb steht das **n** bei Fahrt.", f: { cb: "w", eb: "w", f502: "w", f504: "w", m202: "w" }, pf: ["a2", "a4"], t: { cb: "n" } },
    { x: "**Frage 2:** Wie viele Mitarbeiter unternehmen **eine** Fahrt? Wir nehmen die Fahrt 504.", f: { cb: "w", f504: "p" }, t: { cb: "n" } },
    { x: "Von der Fahrt 504 führt nur eine Linie zurück. Die Antwort heißt: **genau einer**.", f: { cb: "w", f504: "p", m202: "p" }, pf: ["b4"], t: { cb: "n" } },
    { x: "Gefragt war nach Mitarbeitern. Deshalb steht die **1** bei Mitarbeiter.", f: { cb: "w", ca: "p", f504: "p", m202: "p", ea: "p" }, pf: ["b4"], t: { cb: "n", ca: "1" } },
    { x: "So sieht es bei allen aus: Jede Fahrt hat genau eine Linie, ein Mitarbeiter kann mehrere haben. Die Beziehung ist **1:n**.", f: { cb: "w", ca: "p", ea: "p", eb: "w" }, pf: ["a1", "a2", "a3", "a4", "a5"], t: { cb: "n", ca: "1" } }
  ], { pfeile: { a1: ["m201", "f501", "w"], a2: ["m202", "f502", "w"], a3: ["m203", "f503", "w"], a4: ["m202", "f504", "w"], a5: ["m204", "f505", "w"], b4: ["f504", "m202", "p"] }, quiz: { 5: { q: "Wie viele Linien führen gleich von der Fahrt 504 zu Mitarbeitern?", opts: ["eine", "zwei", "beliebig viele"], ok: 0, why: "Jede Fahrt wird von genau einem Mitarbeiter unternommen." } } }),

  "12.2-E03": BA(0, false, "Viele zu viele", `<div class="ba-2 ba-netz"><div>${T("Mitarbeiter", "p")}<div class="ba-dinge">${[[201, "Sabine Krüger"], [202, "Murat Aydın"], [204, "Paul Richter"]].map(([n, t]) => PUNKT("m" + n, t, n)).join("")}</div></div>
<div>${T("Fahrzeug", "w")}<div class="ba-dinge">${[[1, "VW ID.3"], [2, "Škoda Octavia"], [3, "Ford Transit"]].map(([n, t]) => PUNKT("z" + n, t, "Nr. " + n)).join("")}</div></div></div>
${ERZ("Mitarbeiter", "Fahrzeug", "darf fahren")}`, [
    { x: "Wer darf welches Fahrzeug fahren? Auch hier helfen zwei Fragen, eine in jede Richtung." },
    { x: "**Frage 1:** Wie viele Fahrzeuge darf **ein** Mitarbeiter fahren? Sabine Krüger darf zwei fahren, also **viele**.", f: { m201: "w", z1: "w", z2: "w" }, pf: ["a1", "a2"] },
    { x: "Gefragt war nach Fahrzeugen. Bei Fahrzeug steht deshalb ein Buchstabe für „viele“: **m**.", f: { cb: "w", m201: "w", z1: "w", z2: "w", eb: "w" }, pf: ["a1", "a2"], t: { cb: "m" } },
    { x: "**Frage 2:** Wie viele Mitarbeiter dürfen **ein** Fahrzeug fahren? Wir nehmen den Ford Transit.", f: { cb: "w", z3: "p" }, t: { cb: "m" } },
    { x: "Auch hier sind es zwei, Murat Aydın und Paul Richter. Die Antwort heißt wieder **viele**.", f: { cb: "w", z3: "p", m202: "p", m204: "p" }, pf: ["b2", "b4"], t: { cb: "m" } },
    { x: "Bei Mitarbeiter steht deshalb **n**. „Viele“ in beide Richtungen ergibt **n:m**.", f: { cb: "w", ca: "p", z3: "p", m202: "p", m204: "p", ea: "p" }, pf: ["b2", "b4"], t: { cb: "m", ca: "n" } },
    { x: "Zum Vergleich: Bei 1:n hat eine Seite immer nur eine Linie. Bei n:m können von **beiden** Seiten mehrere Linien ausgehen.", f: { cb: "w", ca: "p", ea: "p", eb: "w" }, pf: ["a1", "a2", "a3", "a4"], t: { cb: "m", ca: "n" } }
  ], { pfeile: { a1: ["m201", "z1", "w"], a2: ["m201", "z2", "w"], a3: ["m202", "z3", "w"], a4: ["m204", "z3", "w"], b2: ["z3", "m202", "p"], b4: ["z3", "m204", "p"] }, quiz: { 5: { q: "Beide Antworten heißen „viele“. Welche Kardinalität ist das?", opts: ["1:1", "1:n", "n:m"], ok: 2, why: "Bei 1:n hieße eine der beiden Antworten „genau eins“." } } }),

  "12.2-E05": BA(3, true, "Spalten ziehen in eigene Tabellen um", `<div class="ba-nf"><div class="ba-lage"><div data-k="li" data-h>${T("werkstattliste, so wie sie ankommt", "w")}${TAB(["auftragsnr", "datum", "fahrzeugnr", "kennzeichen", "modell", "leistungen"], [
      [7001, "12.11.2026", 3, "K-WS 12", "Ford Transit", "[l1|L1 Ölwechsel 89.00 (1×), L5 Wischerblatt 12.50 (2×)]"], [7002, "20.11.2026", 1, "K-WS 101", "VW ID.3", "L2 Inspektion 240.00 (1×)"], [7003, "02.12.2026", 3, "K-WS 12", "Ford Transit", "[l3|L4 Reifenwechsel 60.00 (1×), L1 Ölwechsel 89.00 (1×)]"]])}</div>
<div data-k="t1" data-h><p class="ba-t p"><span class="k" data-k="t1n">werkstattliste (1. Normalform)</span></p><div class="ba-sps" data-m="t1">${SPALTE("sA", "auftragsnr", [7001, 7001, 7002, 7003, 7003])}${SPALTE("sD", "datum", ["12.11.2026", "12.11.2026", "20.11.2026", "02.12.2026", "02.12.2026"])}${SPALTE("sF", "fahrzeugnr", [3, 3, 1, 3, 3])}${SPALTE("sK", "kennzeichen", ["K-WS 12", "K-WS 12", "K-WS 101", "K-WS 12", "K-WS 12"])}${SPALTE("sM", "modell", ["Ford Transit", "Ford Transit", "VW ID.3", "Ford Transit", "Ford Transit"])}${SPALTE("sL", "leistungsnr", ["L1", "L5", "L2", "L4", "L1"])}${SPALTE("sB", "bezeichnung", ["Ölwechsel", "Wischerblatt", "Inspektion", "Reifenwechsel", "Ölwechsel"])}${SPALTE("sP", "preis", ["89.00", "12.50", "240.00", "60.00", "89.00"])}${SPALTE("sG", "menge", [1, 2, 1, 1, 1])}</div></div></div>
<div class="ba-nf2"><div data-k="ta" data-h>${T("auftrag", "p")}<div class="ba-sps" data-p="auf">${SPALTE("xA", "auftragsnr", [7001, 7002, 7003], 1)}</div></div><div data-k="tl" data-h>${T("leistung", "p")}<div class="ba-sps" data-p="lei">${SPALTE("xL", "leistungsnr", ["L1", "L5", "L2", "L4"], 1)}</div></div><div data-k="tf" data-h>${T("fahrzeug", "p")}<div class="ba-sps kl" data-p="fah">${SPALTE("xF", "fahrzeugnr", [3, 1], 1)}</div></div></div></div>`, [
    { x: "Die Werkstattliste von Herrn Schröder. In der Spalte leistungen stehen bei 7001 und 7003 **mehrere Werte in einem Feld**.", f: { l1: "r", l3: "r" }, an: ["li"] },
    { x: "**1. Normalform:** Jedes Feld enthält genau einen Wert. Eindeutig ist eine Zeile erst durch `auftragsnr` und `leistungsnr` zusammen.", f: { sA: "p", sL: "p" }, an: ["t1"] },
    { x: "Dafür wiederholt sich jetzt viel: Der Ölwechsel L1 steht zweimal da, das Datum von 7001 ebenso.", f: { sB0: "r", sB4: "r", sP0: "r", sP4: "r", sD0: "r", sD1: "r" }, an: ["t1"] },
    { x: "Diese vier Spalten hängen nur von der `auftragsnr` ab, `bezeichnung` und `preis` nur von der `leistungsnr`. Sie brauchen nicht den ganzen Schlüssel.", f: { sD: "w", sF: "w", sK: "w", sM: "w", sB: "g", sP: "g" }, an: ["t1"] },
    { x: "**2. Normalform:** Die Spalten ziehen in eigene Tabellen um, und doppelte Zeilen fallen weg. Übrig bleibt nur, was den ganzen Schlüssel braucht.", f: Object.assign({ xA: "p", xL: "p" }, NF2), t: { t1n: "auftragsposition" }, an: ["t1", "ta", "tl", "xA", "xL"], ort: ORT2 },
    { x: "In auftrag bestimmt die `fahrzeugnr` das Kennzeichen und das Modell. Das ist ein Umweg, der Transporter steht dort zweimal.", f: Object.assign({}, NF2, { sF: "p", sK: "w", sM: "w" }), t: { t1n: "auftragsposition" }, an: ["t1", "ta", "tl", "xA", "xL"], ort: ORT2 },
    { x: "**3. Normalform:** Kennzeichen und Modell ziehen in die Tabelle fahrzeug um. In auftrag bleibt die `fahrzeugnr` als Fremdschlüssel.", f: Object.assign({ xF: "p", sF: "p" }, NF3), t: { t1n: "auftragsposition" }, an: ["t1", "ta", "tl", "tf", "xA", "xL", "xF"], ort: ORT3 },
    { x: "Aus einer Liste sind vier Tabellen geworden. Jede Angabe steht nur noch einmal da, nur die Schlüssel verbinden die Tabellen.", f: NF3, t: { t1n: "auftragsposition" }, an: ["t1", "ta", "tl", "tf", "xA", "xL", "xF"], ort: ORT3 }
  ], { quiz: { 4: { q: "Gleich wird aufgeteilt. Wie oft steht der Ölwechsel L1 danach in der Tabelle leistung?", opts: ["einmal", "zweimal", "dreimal"], ok: 0, why: "L1 steht nur noch einmal da. Welche Aufträge ihn brauchen, steht in auftragsposition." } } }),
};
