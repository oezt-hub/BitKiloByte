/* Baut die Animation einer Einheit als einzelne HTML-Datei zum Mitnehmen (Vorlage für andere Projekte).
   Aufruf: node tools/muster.js 12.1-E08 Ziel.html */
const fs = require("fs"), path = require("path"), W = path.join(__dirname, "..");
const [id, ziel] = process.argv.slice(2), b = require("./bildanims.js")[id].block;
const css = fs.readFileSync(W + "/src/css/app.css", "utf8"), js = fs.readFileSync(W + "/src/js/bildanim.js", "utf8");
const zeilen = css.split("\n"), ab = zeilen.findIndex((z) => z.startsWith(".ba {"));
const wurzel = css.slice(css.indexOf(":root {"), css.indexOf("}", css.indexOf(":root {")) + 1);
const brauche = zeilen.filter((z, i) => i < ab ? /^\.btn(\.primary|\.small)?(:hover)? \{|^\.btn\[disabled\]|^(figure)?\.anim \{|^\.anim \.an-(head|text)|^\.an-q|^\.anim \.an-text li p|^:focus-visible/.test(z) : /^\s*(\.ba|@media)/.test(z) && /\.ba/.test(z));
const sicher = (s) => s.replace(/<\//g, "<\\/");
fs.writeFileSync(ziel, `<!DOCTYPE html>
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
