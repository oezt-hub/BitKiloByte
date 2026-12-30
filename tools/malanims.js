/* Gemalte Bilder in Bewegung (30.12.2026). Je Lerneinheit { sec, block }; tools/lib_sheet.js hängt den Block ans Ende des Abschnitts.
   Bildteile: tools/malbilder/ (alle.sh) → src/img/mal/ und info.json. Abspieler: src/js/malanim.js (dort steht, was ein Schritt enthält).
   Nur im Informationsteil: Die Schritte nennen Fachbegriffe, der Einstieg darf nichts vorwegnehmen. */
const INFO = require("./malbilder/info.json");
const MONO = 0.602;
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const text = (x, y, t, fs, o) => `<text x="${x}" y="${y}" font-size="${fs || 34}"${o || ""}>${esc(t)}</text>`;
/* Schild mit Text: k = Schlüssel, verborgen = erscheint erst mit „an“ */
const schild = (k, x, y, t, o) => { o = o || {}; const fs = o.fs || 34, b = Math.round(t.length * fs * MONO + fs), h = Math.round(fs * 1.75); return `<g class="ma-s"${k ? ` data-k="${k}"` : ""}${o.da ? "" : " data-h"}><rect x="${x - b / 2}" y="${y - h / 2}" width="${b}" height="${h}" rx="12"/>${text(x, y + 2, t, fs)}</g>`; };
const bild = (id, datei, m) => `<image href="img/mal/${id}-${datei}.webp" x="${m[0]}" y="${m[1]}" width="${m[2]}" height="${m[3]}"/>`;
const mitte = (m) => [m[0] + m[2] / 2, m[1] + m[3] / 2];
const teil = (name, c, inhalt) => `<g data-s="${name}" data-c="${c[0]} ${c[1]}">${inhalt}</g>`;
const szene = (id, w, h, alt, inhalt) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}"><g class="ma-bild"><image href="img/IMG-${id}-01.webp" width="${w}" height="${h}"/>${((INFO[id] || {}).flicken || []).map((f) => bild(id, f[0], f.slice(1))).join("")}</g>${inhalt}</svg>`;
const MA = (sec, title, sz, steps, o) => ({ sec, block: Object.assign({ t: "anim", kind: "mal", title, szene: sz, steps }, o || {}) });

module.exports = {
  "12.1-E09": (() => {
    const chip = (n, x, y, t, c) => teil(n, [x, y], `<g class="ma-s ${c}">${schild("", x, y, t, { da: 1 }).replace('<g class="ma-s">', "<g>")}</g>`);
    return MA(0, "Der direkte Griff und der Weg über den Schalter", szene("12.1-E09", 1920, 1080, "Ein Glaskasten mit einem Beleg darin. Links greift jemand mit einer Zange danach, rechts bedient eine Person am Schalter.",
      `<circle class="ma-glut" data-k="stopp" data-h cx="729" cy="487" r="108" style="stroke:#a83232"/>` +
      schild("p120", 955, 520, "punkte = 120", { fs: 36 }) + schild("p170", 955, 520, "punkte = 170", { fs: 36 }) +
      schild("priv", 830, 850, "private int punkte;", { fs: 36 }) +
      chip("griff", 400, 250, "k3.punkte = -180;", "r") + chip("ruf", 1640, 265, "k3.gutschreiben(50);", "g")), [
      { x: "Im Glaskasten liegt das Objekt `k3` mit 120 Punkten. Das Glas steht für **private**: Man kommt von außen nicht direkt an die Punkte heran.", an: ["p120", "priv"] },
      { x: "Links versucht jemand den direkten Griff: `k3.punkte = -180;`. Der Compiler lehnt das ab: „punkte has private access in Bonuskonto“.", an: ["p120", "priv", "stopp"], f: { priv: "r" }, ort: { griff: [640, 335, 1, -8] }, flug: [{ w: "griff", ueber: [[480, 250], [690, 360]], dauer: 1700 }] },
      { x: "Rechts geht es richtig. Der Schalter steht für die öffentlichen **Methoden**. Dort kommt der Aufruf `k3.gutschreiben(50);` an.", an: ["p120", "priv"], ort: { griff: [640, 335, 1, -8, .35], ruf: [1330, 330, 1, 0] }, f: {}, flug: [{ w: "ruf", ueber: [[1560, 230]], dauer: 1700 }] },
      { x: "Die Methode gehört zur Klasse. Sie darf an die Punkte und ändert sie: 120 + 50 = 170.", an: ["p170", "priv"], f: { p170: "g" }, ort: { griff: [640, 335, 1, -8, .35], ruf: [1330, 330, 1, 0] } },
      { x: "Das ist **Datenkapselung**: Die Attribute sind `private`, geändert wird nur über Methoden. So entscheidet die Klasse selbst, welche Werte sie annimmt.", an: ["p170", "priv"], ort: { griff: [640, 335, 1, -8, .35], ruf: [1330, 330, 1, 0] } }
    ], { start: { griff: [400, 200, 1, 0, 0], ruf: [1640, 200, 1, 0, 0] }, quiz: { 1: { q: "Ein anderes Programm schreibt <code>k3.punkte = -180;</code>. Was passiert?", opts: ["Das Konto hat danach -180 Punkte", "Der Code lässt sich nicht übersetzen"], ok: 1, why: "punkte ist private. Der Compiler meldet deshalb einen Fehler, bevor das Programm startet." } } });
  })(),

  "12.1-E10": (() => {
    const id = "12.1-E10", m = INFO[id].figur, c = mitte(m), fig = (n, t) => teil(n, c, bild(id, "figur", m) + schild("", c[0], 405, t, { fs: 62, da: 1 }));
    const gabel = [790, 745, .52], links = [600, 660, .46], rechts = [1035, 455, .3], unten = [790, 905, .6, 0, 0];
    return MA(0, "An der Weggabelung", szene(id, 1920, 1080, "Eine Weggabelung mit Wegweiser. Eine Figur, die eine Sendung darstellt, geht einen der beiden Wege.",
      schild("bed", 793, 205, "gewicht <= 2 ?", { fs: 44, da: 1 }) + `<g data-k="wegweiser">${text(752, 343, "wahr", 40, ' transform="rotate(-11 752 343)"')}${text(850, 440, "falsch", 40, ' transform="rotate(12 850 440)"')}</g>` +
      schild("r1", 384, 312, "return 4.5;", { fs: 40 }) + schild("r2", 1130, 300, "return 7.5;", { fs: 40 }) + fig("zwei", "2.5 kg") + fig("eins", "1.5 kg")), [
      { x: "Eine Sendung kommt an eine Weggabelung. Auf dem Schild steht die **Bedingung**: `gewicht <= 2`. Dahinter liegen zwei Wege." },
      { x: "Die erste Sendung wiegt 1,5 kg. An der Gabelung prüft Java die Bedingung mit diesem Wert: `1.5 <= 2`.", f: { bed: "w" }, ort: { eins: gabel }, flug: [{ w: "eins", ueber: [[960, 850], [800, 860]], huepf: 6, dauer: 2600 }] },
      { x: "Die Bedingung ist **wahr**. Die Sendung nimmt den `if`-Weg und kostet 4,50 Euro. Der andere Weg wird nicht betreten.", an: ["r1"], f: { bed: "g", r1: "g" }, ort: { eins: links }, flug: [{ w: "eins", ueber: [[700, 715]], huepf: 4, dauer: 1900 }] },
      { x: "Die zweite Sendung wiegt 2,5 kg. Java prüft wieder: `2.5 <= 2`.", an: ["r1"], f: { bed: "w" }, ort: { eins: links, zwei: gabel }, flug: [{ w: "zwei", huepf: 3, dauer: 1700 }] },
      { x: "Die Bedingung ist **falsch**. Die Sendung nimmt den `else`-Weg und kostet 7,50 Euro.", an: ["r1", "r2"], f: { bed: "r", r2: "g" }, ort: { eins: links, zwei: rechts }, flug: [{ w: "zwei", ueber: [[935, 610], [1050, 575], [960, 490]], huepf: 7, dauer: 2700 }] },
      { x: "Jede Sendung geht genau **einen** der beiden Wege, nie beide und nie keinen.", an: ["r1", "r2"], ort: { eins: links, zwei: rechts } }
    ], { start: { zwei: unten }, quiz: { 4: { q: "Welchen Weg nimmt die Sendung mit 2,5 kg?", opts: ["den if-Weg", "den else-Weg", "beide nacheinander"], ok: 1, why: "2.5 <= 2 ist falsch. Deshalb läuft der else-Teil, und nur dieser." } } });
  })(),

  "12.1-E11": (() => {
    const id = "12.1-E11", m = INFO[id].auto, c = mitte(m), auto = (n, t) => teil(n, c, bild(id, "auto", m) + `<g data-g>${schild("", c[0], c[1] - 88, t, { fs: 34, da: 1 })}</g>`);
    const an = [962, 975, .95, 0, 0], E = [1330, 838, .9], A = [962, 572, .72], S = [592, 838, .9];
    return MA(1, "Jeder Fall hat seine Ausfahrt", szene(id, 1920, 1080, "Ein Kreisverkehr mit drei Ausfahrten. Ein kleines Auto fährt hinein und nimmt die passende Ausfahrt.",
      schild("sw", 1215, 1035, "switch (art)", { fs: 38, da: 1 }) + schild("cE", 1590, 1035, 'case "E"', { fs: 38, da: 1 }) + schild("cA", 962, 290, 'case "A"', { fs: 38, da: 1 }) + schild("cS", 418, 1035, "default", { fs: 38, da: 1 }) + auto("a", "A") + auto("s", "S") + auto("e", "E")), [
      { x: "Der Kreisverkehr steht für `switch (art)`. Für jeden Fall gibt es eine Ausfahrt: `case \"E\"`, `case \"A\"` und für alles andere `default`.", ort: { e: an.slice(0, 4) } },
      { x: "Das erste Auto hat die Versandart **E**. Gleich die erste Ausfahrt passt: Express, also 7,50 Euro Zuschlag. `break` heißt: abfahren, der switch ist zu Ende.", f: { cE: "g" }, ort: { e: E }, flug: [{ w: "e", ueber: [[1060, 868], [1190, 838]], dauer: 2300 }] },
      { x: "Das zweite Auto hat die Versandart **A**. An `case \"E\"` fährt es vorbei und nimmt die Ausfahrt `case \"A\"`: Abholung, die Kosten sind 0.", f: { cA: "g" }, ort: { e: E, a: A }, flug: [{ w: "a", ueber: [[1070, 868], [1195, 800], [1190, 690], [1060, 640]], dauer: 3000 }] },
      { x: "Das dritte Auto hat die Versandart **S**. Kein `case` passt, deshalb nimmt es die Ausfahrt `default`. Dort ändert sich an den Kosten nichts.", f: { cS: "g" }, ort: { e: E, a: A, s: S.concat([0, 1, -1]) }, flug: [{ w: "s", ueber: [[1070, 868], [1200, 800], [1190, 690], [962, 632], [745, 690], [712, 790]], spiegelt: .5, dauer: 3800 }] },
      { x: "Der Wert von `art` entscheidet über die Ausfahrt. Fehlt das `break`, läuft Java einfach in den nächsten Fall weiter.", ort: { e: E, a: A, s: S.concat([0, 1, -1]) } }
    ], { start: { e: an, a: an, s: an }, quiz: { 3: { q: 'Das nächste Auto hat die Versandart <code>"S"</code>. Wohin fährt es?', opts: ['zu case "E"', 'zu case "A"', "zu default"], ok: 2, why: "Für S gibt es kein eigenes case. Dann gilt default." } } });
  })(),

  "12.1-E14": (() => {
    const id = "12.1-E14", I = INFO[id], G = { m1: [367, 560, 34, 195], l1: [943, 492, 34, 163], a1: [1523, 560, 34, 221], l2: [943, 709, 34, 161], m2: [367, 773, 34, 163] };
    const P = [["main", 384, 165], ["lager : Lager", 960, 130], ["a : Artikel", 1540, 190]];
    const B = [
      { pf: "M480 470Q622 384 858 370", sp: "M836 354L860 370L838 387", t: "gesamtBestand()", s: [662, 296], e: [0, 1, 430], dreh: [609, 400] },
      { pf: "M1046 385Q1280 376 1446 465", sp: "M1433 440L1447 466L1417 467", t: "getBestand()", s: [1262, 318], e: [1, 2, 550], dreh: [1212, 385] },
      { pf: "M1506 645Q1300 744 1004 750", sp: "M1026 733L1002 750L1027 765", t: "8", s: [1262, 664], e: [2, 1, 730], d: 1, dreh: [1309, 695] },
      { pf: "M922 780Q730 850 472 844", sp: "M494 828L470 843L495 859", t: "8", s: [690, 764], e: [1, 0, 890], d: 1, dreh: [722, 810] }];
    const strich = (d) => d ? ' stroke-dasharray="19 15"' : "";
    const briefe = B.map((b, i) => { const f = "f" + (i + 1), k = "b" + (i + 1); return teil(k, mitte(I[k]), `<g class="ma-fl" style="transform-origin:${b.dreh[0]}px ${b.dreh[1]}px">${bild(id, f, I[f])}</g>` + bild(id, k, I[k])); }).join("");
    const pfeile = B.map((b, i) => `<g data-k="pf${i}" data-h><mask id="ma-e14-${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path class="ma-zug" pathLength="1" d="${b.pf}"/></mask><g mask="url(#ma-e14-${i})"><path class="ma-pf" d="${b.pf}"${strich(b.d)}/></g><path class="ma-pf ma-sp" d="${b.sp}"/></g>` + schild("t" + i, b.s[0], b.s[1], b.t, { fs: 36 })).join("");
    const plan = `<g data-k="plan" data-h>${P.map((p) => `<path class="ma-pf" style="stroke-width:5" stroke-dasharray="18 14" d="M${p[1]} ${p[2] + 36}V1060"/>`).join("")}${[[0, 380, 560], [1, 430, 460], [2, 550, 180]].map(([i, y, h]) => `<rect x="${P[i][1] - 17}" y="${y}" width="34" height="${h}" rx="4" style="fill:#fff1a8;stroke:#2b3680;stroke-width:5"/>`).join("")}${B.map((b) => { const [a, z, y] = b.e, r = z > a ? 1 : -1, x0 = P[a][1] + 22 * r, x1 = P[z][1] - 24 * r; return `<path class="ma-pf" d="M${x0} ${y}H${x1}"${strich(b.d)}/><path class="ma-pf" d="M${x1 - 24 * r} ${y - 17}L${x1} ${y}L${x1 - 24 * r} ${y + 17}"/>${schild("", (x0 + x1) / 2, y - 52, b.t, { fs: 36, da: 1 })}`; }).join("")}</g>`;
    const glut = Object.entries(G).map(([k, [x, y, w, h]]) => `<rect class="ma-glut" data-k="g${k}" data-h x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" rx="9"/>`).join("");
    const bis = (n) => [].concat(...Array.from({ length: n }, (_, i) => ["pf" + i, "t" + i]));
    const ab = { b1: [622, 500, .5, 0, 0], b2: [1200, 480, .5, 0, 0], b3: [1540, 660, .5, 0, 0], b4: [960, 790, .5, 0, 0] };
    const flug = (k, z, ueber) => ({ ort: { [k]: z.concat([.4, 0, 0]) }, flug: [{ w: k, ueber, blitz: 1, bogen: 1.15, dreh: 6, dauer: 2300 }], treff: .75 });
    return MA(0, "Wer schickt wem eine Nachricht?", szene(id, 1920, 1080, "Drei Personen stehen im Büro nebeneinander und schicken sich nacheinander Briefe. Am Ende bleibt das Sequenzdiagramm übrig.",
      glut + pfeile + plan + P.map((p, i) => schild("n" + i, p[1], p[2], p[0], { fs: 40, da: 1 })).join("") + briefe), [
      { x: "Drei Beteiligte arbeiten zusammen: `main`, das Objekt `lager` und der Artikel `a`. Zur Vereinfachung liegt nur ein Artikel im Lager." },
      Object.assign({ x: "`main` möchte den gesamten Bestand wissen und ruft bei `lager` die Methode `gesamtBestand()` auf.", an: bis(1).concat(["gm1", "gl1"]), f: { n1: "w" } }, flug("b1", [960, 570], [[600, 400], [760, 335], [880, 400]])),
      Object.assign({ x: "`lager` kennt die Zahl nicht selbst. Es fragt beim Artikel nach: `getBestand()`.", an: bis(2).concat(["gl1", "ga1"]), f: { n2: "w" } }, flug("b2", [1540, 650], [[1230, 375], [1420, 420], [1510, 540]])),
      Object.assign({ x: "Der Artikel kennt seinen Bestand. Die 8 geht als **Rückgabe** an `lager`. Der Pfeil ist gestrichelt.", an: bis(3).concat(["gl2"]), f: { n1: "w" } }, flug("b3", [960, 785], [[1330, 735], [1120, 765]])),
      Object.assign({ x: "`lager` gibt die 8 an `main` zurück. Jetzt hat `main` die Antwort.", an: bis(4).concat(["gm2"]), f: { n0: "w" } }, flug("b4", [384, 850], [[780, 850], [560, 855]])),
      { x: "Ohne die Personen bleibt das **Sequenzdiagramm** übrig: Die Zeit läuft nach unten, Aufrufe sind durchgezogen, Rückgaben gestrichelt.", an: ["plan"], blass: 1 }
    ], { start: ab, quiz: { 3: { q: "An wen geht die Antwort des Artikels?", opts: ["direkt an main", "an lager"], ok: 1, why: "Eine Rückgabe geht immer an den, der die Methode aufgerufen hat. Das war lager." } } });
  })(),

  "12.1-E19": (() => {
    const id = "12.1-E19", m = INFO[id].karte, c = mitte(m);
    return MA(0, "Das Netz fängt den Fehler auf", szene(id, 1920, 1080, "Ein Sicherheitsnetz fängt eine Karte mit Fragezeichen auf. Daneben steht ein Roboter, der Eingaben in Zahlen umwandelt.",
      schild("pi", 1160, 200, "Integer.parseInt(eingabe)", { fs: 36, da: 1 }) + schild("netz", 640, 945, "catch: fängt die Ausnahme auf", { fs: 36, da: 1 }) +
      schild("e1", 850, 285, 'eingabe = "drei"', { fs: 36 }) + schild("e2", 850, 285, 'eingabe = "3"', { fs: 36 }) + schild("hin", 676, 470, "Bitte eine ganze Zahl eingeben.", { fs: 36 }) +
      teil("karte", c, bild(id, "karte", m)) + `<g data-k="drei" data-h>${text(1437, 510, "3", 92, ' transform="rotate(-10 1437 510)"')}</g>`), [
      { x: "Der Roboter steht für `Integer.parseInt`: Er macht aus einem Text eine Zahl. Darunter hängt ein Netz für den Fall, dass etwas schiefgeht." },
      { x: "Jemand tippt „drei“ ein. Das ist für uns eine Zahl, für Java nur ein Text aus Buchstaben.", an: ["e1"], f: { e1: "w" }, ort: { karte: [850, 400, .62, 0, 1] } },
      { x: "`parseInt` kann daraus keine Zahl machen. Es entsteht eine **Ausnahme**. Ohne Netz würde das Programm hier abbrechen, `catch` fängt sie auf.", an: ["e1"], f: { e1: "r", netz: "w" }, ort: { karte: c }, flug: [{ w: "karte", ueber: [[760, 440], [690, 690], [676, 640]], dreh: -14, dauer: 2200 }] },
      { x: "Im `catch`-Teil steht, was dann passieren soll, zum Beispiel ein Hinweis. Danach läuft das Programm weiter.", an: ["hin"], f: { netz: "w", hin: "g" }, ort: { karte: c } },
      { x: "Bei der Eingabe „3“ klappt die Umwandlung. Der `catch`-Teil wird übersprungen, das Netz bleibt leer.", an: ["e2", "drei"], f: { e2: "g", pi: "g" }, ort: { karte: [676, 666, 1, 0, 0] } }
    ], { start: { karte: [850, 330, .5, 0, 0] }, quiz: { 2: { q: "Was würde ohne das Netz passieren?", opts: ["Das Programm bricht mit einer Fehlermeldung ab", "Java setzt automatisch 3 ein", "Java setzt automatisch 0 ein"], ok: 0, why: "Eine Ausnahme, die niemand auffängt, beendet das Programm." } } });
  })(),

  "12.2-E08": (() => {
    const id = "12.2-E08", I = INFO[id], X = [725, 1255], Y = (i) => 232 + i * 66, Z = [["204", "Richter", "Support"], ["205", "Becker", "Buchhaltung"], ["206", "Yıldız", "Entwicklung"], ["211", "Krause", "Personal"]];
    const zelle = (x, i, t, o) => `<text class="li" x="${x}" y="${Y(i) + 34}" font-size="30"${o || ""}>${esc(t)}</text>`;
    const zeile = (r, i) => `<g data-k="z${i}"${i === 4 ? " data-h" : ""} class="ma-s"><rect x="${X[0]}" y="${Y(i)}" width="${X[1] - X[0]}" height="66" style="stroke-width:2"/>${zelle(745, i, r[0])}${zelle(835, i, r[1])}${i === 2 ? "" : zelle(1010, i, r[2])}</g>`;
    const tab = `<rect x="${X[0] - 5}" y="${Y(0) - 5}" width="${X[1] - X[0] + 10}" height="${5 * 66 + 10}" rx="10" style="fill:#fff;stroke:#2b3680;stroke-width:5"/><rect x="${X[0]}" y="${Y(0)}" width="${X[1] - X[0]}" height="66" fill="#e9edf5"/>${zelle(745, 0, "nr")}${zelle(835, 0, "nachname")}${zelle(1010, 0, "abteilung")}${Z.map((r, i) => zeile(r, i + 1)).join("")}<g data-k="alt" data-h>${zelle(1010, 2, "Buchhaltung")}</g><g data-k="neu" data-h>${zelle(1010, 2, "Einkauf", ' style="fill:#1a6b45"')}</g>`;
    const sql = (k, t) => schild(k, 960, 1022, t, { fs: 30 }), w = (n) => teil(n, mitte(I[n]), bild(id, n, I[n]));
    return MA(2, "Stempel, Stift und Radiergummi", szene(id, 1920, 1080, "Ein Aktenschrank mit einer Tabelle. Auf dem Tisch davor liegen ein Stempel, ein Bleistift und ein Radiergummi.",
      tab + sql("s1", "INSERT INTO teilnehmer … VALUES (211, 'Jana', 'Krause', 'Personal');") + sql("s2", "UPDATE teilnehmer SET abteilung = 'Einkauf' WHERE teilnehmernr = 205;") + sql("s3", "DELETE FROM teilnehmer WHERE teilnehmernr = 211;") + sql("s4", "DELETE FROM teilnehmer;") + w("stempel") + w("stift") + w("radierer")), [
      { x: "Das ist ein Ausschnitt aus der Tabelle teilnehmer. Auf dem Tisch liegen drei Werkzeuge: Der Stempel steht für `INSERT`, der Stift für `UPDATE`, der Radiergummi für `DELETE`.", an: ["alt"] },
      { x: "`INSERT` stempelt eine **neue Zeile** in die Tabelle. Die vorhandenen Zeilen bleiben, wie sie sind.", an: ["alt", "z4", "s1"], f: { z4: "g" }, flug: [{ w: "stempel", ueber: [[800, 380], [960, 415], [960, 300], [760, 520]], dauer: 2800 }], treff: .55 },
      { x: "`UPDATE` ändert Werte in **vorhandenen** Zeilen. Der Stift schreibt nur in die Zeile, die `WHERE` nennt: Teilnehmer 205.", an: ["neu", "z4", "s2"], f: { z2: "w" }, flug: [{ w: "stift", ueber: [[1130, 330], [1190, 245], [1290, 250], [1160, 560]], dauer: 2800 }], treff: .55 },
      { x: "`DELETE` radiert die **ganze Zeile** weg. Auch hier sagt `WHERE`, welche Zeile gemeint ist: Teilnehmerin 211.", an: ["neu", "s3"], flug: [{ w: "radierer", ueber: [[1280, 560], [1240, 445], [900, 460], [1180, 640]], dauer: 2800 }], treff: .55 },
      { x: "Achtung: **Ohne** `WHERE` trifft `DELETE` alle Zeilen. Die Tabelle gibt es noch, aber sie ist leer. Verhindern kann das nur ein Fremdschlüssel, den die Datenbank prüft. Kontrollieren Sie deshalb immer zuerst die Bedingung.", an: ["s4"], f: { z1: "weg", z2: "weg", z3: "weg", s4: "r" }, flug: [{ w: "radierer", ueber: [[1240, 260], [880, 280], [1220, 350], [880, 400], [1200, 620]], dauer: 3400 }], treff: .6 }
    ], { quiz: { 4: { q: "Welche Zeilen meint <code>DELETE FROM teilnehmer;</code> ohne WHERE?", opts: ["keine", "nur die erste", "alle"], ok: 2, why: "Ohne Bedingung sind alle Zeilen gemeint. Eine Rückfrage gibt es nicht." } } });
  })(),

  "12.2-E11": (() => {
    const id = "12.2-E11", I = INFO[id], N = ["k1", "k2", "k3", "k4", "k5", "k6"], offen = ["k3", "k5"];
    const karte = (n) => { const c = mitte(I[n]), o = offen.includes(n); return teil(n, c, bild(id, n, I[n]) + `<g class="ma-s ${o ? "w" : ""}">${schild("", c[0], c[1] + 22, o ? "offen" : "erledigt", { fs: 21, da: 1 }).replace('<g class="ma-s">', "<g>")}</g>`); };
    const hinein = [858, 440, .5, 0, 0], alle = {}, wo = {}, zwei = {}; N.forEach((n) => { alle[n] = hinein; const c = mitte(I[n]); if (!offen.includes(n)) wo[n] = zwei[n] = [c[0], c[1], 1, 0, .28]; }); offen.forEach((n) => { zwei[n] = hinein; });
    const fall = (L) => L.map((n) => ({ w: n, ueber: [[(mitte(I[n])[0] + 858) / 2, Math.max(mitte(I[n])[1], 190)], [858, 300]], dauer: 1500 }));
    const zahl = (k, t) => `<g data-k="${k}" data-h><rect x="722" y="708" width="276" height="154" rx="14" fill="#e3f1fd"/>${text(860, 790, t, 130)}</g>`;
    return MA(0, "Viele Tickets hinein, eine Zahl heraus", szene(id, 1672, 941, "Zettel fallen in einen großen Trichter. Unten zeigt ein Bildschirm eine einzige Zahl.",
      zahl("leer", "?") + zahl("n6", "6") + zahl("n2", "2") + schild("q1", 860, 912, "SELECT COUNT(*) FROM ticket;", { fs: 27 }) + schild("q2", 860, 912, "SELECT COUNT(*) FROM ticket WHERE status = 'offen';", { fs: 27 }) +
      `<clipPath id="ma-e11-tr"><path d="M0 0H1672V340H1086Q1040 362 862 364Q690 362 646 340H0Z"/></clipPath><g clip-path="url(#ma-e11-tr)">${N.map(karte).join("")}</g>`), [
      { x: "Jeder Zettel ist ein Ticket, also eine Zeile der Tabelle. Wir betrachten nur die sechs Zettel mit Schild: vier sind erledigt, zwei sind offen.", an: ["leer"] },
      { x: "`COUNT(*)` wirft alle Zeilen in den Trichter. Unten kommt nur **ein** Wert heraus: 6. Die einzelnen Tickets sieht man im Ergebnis nicht mehr.", an: ["n6", "q1"], f: { q1: "w" }, ort: alle, flug: fall(N), takt: 260 },
      { x: "Jetzt kommt eine Bedingung dazu. `WHERE status = 'offen'` sortiert **vor** dem Trichter aus: Die erledigten Tickets zählen nicht mit.", an: ["leer", "q2"], f: { q2: "w" }, ort: wo },
      { x: "Nur die zwei offenen Tickets fallen in den Trichter. `COUNT(*)` liefert 2.", an: ["n2", "q2"], f: { q2: "g" }, ort: zwei, flug: fall(offen), takt: 450 },
      { x: "Eine **Aggregatfunktion** macht aus vielen Zeilen einen Wert. In der ganzen Servicedatenbank sind es 16 Tickets, davon 4 offen.", an: ["n2", "q2"], ort: zwei }
    ], { quiz: { 3: { q: "Welche Zahl zeigt der Bildschirm gleich?", opts: ["6", "4", "2"], ok: 2, why: "WHERE lässt nur die offenen Tickets durch, und davon gibt es zwei." } } });
  })()
};
