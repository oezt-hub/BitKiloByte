/* Baut die Animation einer Einheit als einzelne HTML-Datei zum Mitnehmen (Vorlage für andere Projekte).
   Aufruf: node tools/muster.js 12.1-E08 Ziel.html
           node tools/muster.js alle Ziel.html      (alle Bild-Animationen untereinander, zum Durchsehen) */
const fs = require("fs"), path = require("path"), W = path.join(__dirname, "..");
const [id, ziel] = process.argv.slice(2), ALLE = require("./bildanims.js"), b = (ALLE[id] || ALLE["12.1-E08"]).block;
const css = fs.readFileSync(W + "/src/css/app.css", "utf8"), js = fs.readFileSync(W + "/src/js/bildanim.js", "utf8");
const zeilen = css.split("\n"), ab = zeilen.findIndex((z) => z.startsWith(".ba {"));
const wurzel = css.slice(css.indexOf(":root {"), css.indexOf("}", css.indexOf(":root {")) + 1);
const brauche = zeilen.filter((z, i) => i < ab ? /^\.btn(\.primary|\.small)?(:hover)? \{|^\.btn\[disabled\]|^(figure)?\.anim \{|^\.anim \.an-(head|text)|^\.an-q|^\.anim \.an-text li p|^:focus-visible/.test(z) : /^\s*(\.ba|@media)/.test(z) && /\.ba/.test(z));
const sicher = (s) => s.replace(/<\//g, "<\\/");
if (id === "alle") {
  global.window = {};
  const L = Object.keys(ALLE).sort((x, y) => x.localeCompare(y)).map((k) => { eval(fs.readFileSync(W + "/src/data/" + k + ".js", "utf8")); return { id: k, ort: window.CONTENT[k].info[ALLE[k].sec].title, b: ALLE[k].block }; });
  const reihe = (r, t) => `<h2>${t}</h2><nav class="wahl">${L.filter((x) => x.id.startsWith(r)).map((x) => `<a href="#${x.id}"><b>${x.id.slice(5)}</b> ${x.b.title}</a>`).join("")}</nav>`;
  fs.writeFileSync(ziel, `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>ByteBach: neue Animationen</title>
<meta name="claude:search" content="Übersicht der neuen Erklär-Animationen in ByteBach für Java und Datenbanken. Jede Animation lässt sich abspielen, anhalten und Schritt für Schritt vor- und zurückgehen, mit kurzer Vorhersage-Frage.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
${wurzel}
* { box-sizing: border-box; min-width: 0; }
html { scroll-padding-top: 12px; }
body { margin: 0; color-scheme: light; font-family: var(--sans); color: var(--ink); background: var(--paper); line-height: 1.55; font-size: 17px; overflow-x: clip; }
main { max-width: 1120px; margin: 0 auto; padding: 24px 16px 60px; }
h1 { font-size: clamp(28px, 4.5vw, 42px); line-height: 1.1; margin: 0 0 10px; } h2 { font-size: 20px; margin: 22px 0 8px; } section { margin-top: 56px; } section h3 { margin: 0; font-size: 22px; line-height: 1.25; } section > p { margin: 2px 0 0; color: var(--ink-2); }
.wahl { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 8px; } .wahl a { display: flex; gap: 12px; align-items: center; min-height: 46px; padding: 8px 14px; background: #fff; border: 1px solid var(--line); border-radius: 9px; color: var(--ink); text-decoration: none; line-height: 1.3; } .wahl a:hover { border-color: var(--schritt); } .wahl b { color: var(--schritt); }
section .hoch { display: inline-block; padding: 8px 0; color: var(--accent); }
button { font: inherit; color: inherit; }
code { font-family: var(--mono); background: #f1f2f5; border-radius: 5px; padding: .05em .35em; font-size: .92em; }
${brauche.join("\n")}
</style>
</head>
<body>
<main><h1 id="oben">${L.length} neue Animationen</h1><p style="margin:0">Jede steht so in der Information der genannten Lerneinheit.</p>
${reihe("12.1", "12.1 Java")}${reihe("12.2", "12.2 Datenbanken")}
${L.map((x) => `<section id="${x.id}"><h3>${x.id}</h3><p>Im Abschnitt „${x.ort}“</p><div data-platz></div><a class="hoch" href="#oben">Zur Übersicht</a></section>`).join("\n")}
</main>
<script>
${js}
</script>
<script>
var L = ${sicher(JSON.stringify(L.map((x) => x.b)))};
function fmt(s) { return s.replace(/\`([^\`]+)\`/g, "<code>$1</code>").replace(/\\*\\*([^*]+)\\*\\*/g, "<b>$1</b>"); }
document.querySelectorAll("[data-platz]").forEach(function (p, i) { p.innerHTML = BildAnim.html(L[i], fmt); });
</script>
</body>
</html>
`);
} else fs.writeFileSync(ziel, `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Animation: ${b.title}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Vorlage für Erklär-Animationen mit weichen Übergängen. Eine Datei, keine fremden Bibliotheken.
     1. Gestaltung  2. Abspieler (bleibt für jede Animation gleich)  3. Inhalt (nur dieser Teil ist je Animation neu).
     Aufbau und Felder des Inhalts stehen als Kommentar am Anfang des Abspielers. -->
<style>
/* ===== 1. Gestaltung ===== */
${wurzel}
* { box-sizing: border-box; }
body { margin: 0; color-scheme: light; font-family: var(--sans); color: var(--ink); background: var(--paper); line-height: 1.6; font-size: 17px; }
main { max-width: 1120px; margin: 0 auto; padding: 18px 12px 32px; }
button { font: inherit; color: inherit; }
code { font-family: var(--mono); background: #f1f2f5; border-radius: 5px; padding: .05em .35em; font-size: .92em; }
${brauche.join("\n")}
</style>
</head>
<body>
<main id="buehne"></main>
<script>
/* ===== 2. Abspieler ===== */
${js}
</script>
<script>
/* ===== 3. Inhalt ===== */
var INHALT = ${sicher(JSON.stringify(b, null, 1))};
function fmt(s) { return s.replace(/\`([^\`]+)\`/g, "<code>$1</code>").replace(/\\*\\*([^*]+)\\*\\*/g, "<b>$1</b>"); }
document.getElementById("buehne").innerHTML = BildAnim.html(INHALT, fmt);
</script>
</body>
</html>
`);
