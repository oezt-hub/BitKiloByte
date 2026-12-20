/* Erzeugt die Blätter der Reihen aus tools/reihen/*.js und sammelt die Didaktik (Gesamthandlung und Teilhandlung der Stundeen)
   in tools/didaktik_gen.js, die tools/merge_didaktik.js über alles andere legt.
   Aufruf: node tools/make_reihen.js [r2 r3 …] */
const fs = require("fs"), path = require("path");
const H = require("./lib_sheet.js");
const dir = path.join(__dirname, "reihen");
const only = process.argv.slice(2);
const files = fs.readdirSync(dir).filter(f => /\.js$/.test(f)).sort();
const genFile = path.join(__dirname, "didaktik_gen.js");
let G = { haupt: {}, blatt: {} };
if (fs.existsSync(genFile)) { const w = {}; new Function("window", fs.readFileSync(genFile, "utf8"))(w); G = w.DIDAKTIK_G || G; }
files.forEach(f => {
  const key = f.replace(/\.js$/, "");
  if (only.length && only.indexOf(key) < 0) return;
  delete require.cache[require.resolve(path.join(dir, f))];
  const R = require(path.join(dir, f))(H);
  Object.keys(R.sheets).forEach(id => H.writeSheet(id, R.sheets[id][0], R.sheets[id][1], "tools/reihen/" + f));
  if (R.haupt) G.haupt[R.rid] = R.haupt;
  Object.keys(R.blatt || {}).forEach(id => { G.blatt[id] = R.blatt[id]; });
  console.log(key + ": " + Object.keys(R.sheets).join(", "));
});
fs.writeFileSync(genFile, "/* Erzeugt mit tools/make_reihen.js */\nwindow.DIDAKTIK_G = " + JSON.stringify(G, null, 1) + ";\n");
