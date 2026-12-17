  /* ---------- Version 4: „Rechtschreibprüfung“ für Java und Übersetzer für BlueJ-Fehlermeldungen ---------- */
  var JWORDS = ["String", "System", "Scanner", "ArrayList", "Math", "Integer", "Double", "println", "print", "nextInt", "nextDouble", "nextLine", "public", "private", "protected", "static", "void", "class", "int", "double", "boolean", "char", "return", "if", "else", "for", "while", "do", "switch", "case", "break", "default", "new", "this", "import", "main", "length", "size", "add", "get", "remove", "true", "false", "null", "extends", "super", "try", "catch", "equals"];
  var JLOW = {}; JWORDS.forEach(function (w) { JLOW[w.toLowerCase()] = w; });
  function lev(a, b) { // Editierabstand (klein, für Tippfehler)
    var m = a.length, n = b.length, d = [], i, j; for (i = 0; i <= m; i++) { d[i] = [i]; } for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? d[i - 2][j - 2] + 1 : 99);
    return d[m][n];
  }
  function stripJava(src) { // Texte und Kommentare durch Leerzeichen ersetzen, Zeilen bleiben erhalten
    var out = "", i = 0, s = src, inStr = false, inChr = false, inLine = false, inBlock = false;
    for (i = 0; i < s.length; i++) {
      var c = s[i], n = s[i + 1];
      if (inLine) { if (c === "\n") { inLine = false; out += c; } else out += " "; continue; }
      if (inBlock) { if (c === "*" && n === "/") { inBlock = false; out += "  "; i++; } else out += c === "\n" ? c : " "; continue; }
      if (inStr) { if (c === "\\") { out += "  "; i++; continue; } if (c === '"') { inStr = false; out += '"'; continue; } if (c === "\n") { inStr = false; out += c; continue; } out += "x"; continue; }
      if (inChr) { if (c === "\\") { out += "  "; i++; continue; } if (c === "'") { inChr = false; out += "'"; continue; } out += "x"; continue; }
      if (c === "/" && n === "/") { inLine = true; out += "  "; i++; continue; }
      if (c === "/" && n === "*") { inBlock = true; out += "  "; i++; continue; }
      if (c === '"') { inStr = true; out += '"'; continue; }
      if (c === "'") { inChr = true; out += "'"; continue; }
      out += c;
    }
    return out;
  }
  function javaLint(src) {
    var raw = src.split("\n"), L = stripJava(src).split("\n"), res = [], seen = {};
    function add(i, msg) { var k = i + "|" + msg; if (seen[k]) return; seen[k] = 1; res.push({ ln: i + 1, msg: msg }); }
    var full = /\bclass\s+\w+/.test(L.join("\n")), decl = {}, dm, dre = /\b(?:[A-Za-z_]\w*)(?:<[^>]*>)?(?:\[\])*\s+([a-z_]\w*)\s*(?=[=;,)])/g, WRAP = { Double: 1, Boolean: 1, Character: 1, Long: 1, Float: 1, Short: 1, Byte: 1 };
    while ((dm = dre.exec(L.join("\n")))) decl[dm[1]] = 1;
    L.forEach(function (line, i) {
      var t = line.trim(); if (!t) return;
      // 1. Groß- und Kleinschreibung bekannter Wörter
      (line.match(/[A-Za-z_]\w*/g) || []).forEach(function (w) {
        var c = JLOW[w.toLowerCase()];
        if (c && c !== w && !decl[w] && !WRAP[w] && !(w === "Main" && /class\s+Main/.test(line))) add(i, "`" + w + "` schreibt man `" + c + "` (Java unterscheidet Groß- und Kleinschreibung).");
      });
      // 2. Tippfehler bei println, System, Scanner-Methoden
      var m;
      var re1 = /\.\s*([A-Za-z]\w*)\s*\(/g;
      while ((m = re1.exec(line))) {
        var w = m[1], best = null, bd = 9, KN = ["println", "print", "nextInt", "nextDouble", "nextLine", "equals", "length", "size", "add", "get", "remove"];
        if (KN.indexOf(w) < 0 && !JLOW[w.toLowerCase()]) KN.forEach(function (c) { var dd = lev(w.toLowerCase(), c.toLowerCase()); if (dd < bd && dd <= (c.length > 5 ? 2 : 1)) { bd = dd; best = c; } });
        if (w === "printIn" || w === "printin") best = "println";
        if (best) add(i, "`" + w + "`: Meinten Sie `" + best + "`?" + (best === "println" ? " (am Ende ein kleines L, kein großes i)" : ""));
      }
      (line.match(/\b[A-Za-z]{5,7}(?=\s*\.\s*out\b)/g) || []).forEach(function (w) { if (w !== "System" && w.toLowerCase() !== "system" && lev(w.toLowerCase(), "system") <= 2) add(i, "`" + w + "`: Meinten Sie `System`?"); });
      // 3. Kommazahlen mit Komma
      if (/=\s*-?\d+,\d+\s*;/.test(line) || /\breturn\s+-?\d+,\d+\s*;/.test(line)) add(i, "Kommazahlen schreibt man in Java mit Punkt, zum Beispiel `12.5`.");
      // 4. = statt == in Bedingungen
      var cond = line.match(/\b(if|while)\s*\((.*)\)/);
      if (cond) { var c2 = cond[2].replace(/==|<=|>=|!=/g, ""); if (/=/.test(c2)) add(i, "In einer Bedingung vergleicht man mit `==`. Ein einzelnes `=` ist eine Zuweisung."); if (/"[^"]*"\s*==|==\s*"/.test(raw[i])) add(i, "Texte vergleicht man mit `equals`, nicht mit `==`."); }
      // 5. Semikolon direkt nach if/for/while
      if (/^\s*(if|for|while)\s*\(.*\)\s*;\s*$/.test(line) && !/^\s*\}/.test(line)) add(i, "Nach `" + RegExp.$1 + " (…)` steht kein Semikolon, sonst gehört der Block nicht mehr dazu.");
      // 6. new vergessen
      var nm = line.match(/\b([A-Z]\w*)(?:<[^>]*>)?\s+\w+\s*=\s*([A-Z]\w*)\s*(?:<[^>]*>)?\s*\(/);
      if (nm && nm[2] !== "Math" && nm[2] !== "Integer" && nm[2] !== "Double" && nm[2] !== "String") add(i, "Vor `" + nm[2] + "(…)` fehlt `new`, wenn hier ein Objekt entstehen soll.");
      // 7. Anführungszeichen
      var q = (raw[i].replace(/\\"/g, "").match(/"/g) || []).length; if (q % 2) add(i, "Ein Anführungszeichen \" ist nicht geschlossen.");
      var prev = ""; for (var pj = i - 1; pj >= 0; pj--) if (L[pj].trim()) { prev = L[pj].trim(); break; }
      var starts = !prev || /[;{}:]$/.test(prev);
      // 8. Klammern in einer Anweisung
      if (starts && /;\s*$/.test(t) && !/^for\b/.test(t)) { var o = (t.match(/\(/g) || []).length, cl = (t.match(/\)/g) || []).length; if (o !== cl) add(i, o > cl ? "Hier fehlt eine schließende Klammer )." : "Hier ist eine Klammer ) zu viel."); }
      // 9. fehlendes Semikolon
      var next = ""; for (var j = i + 1; j < L.length; j++) if (L[j].trim()) { next = L[j].trim(); break; }
      var head = /^(if|else|for|while|switch|try|catch|do|public|private|protected|static|class|abstract|final)\b/.test(t) || /^@/.test(t);
      var doWhileEnd = /\}\s*while\s*\(.*\)\s*$/.test(t);
      if (doWhileEnd) add(i, "Nach `while (…)` am Ende einer do-while-Schleife steht ein Semikolon.");
      else if (!(q % 2) && !head && /[\w)\]"'+-]$/.test(t) && !/^(case\b.*|default\s*):?$/.test(t) && !/[+\-*\/,&|(]$/.test(t.replace(/(\+\+|--)$/, "x")) && !/^[+\-*\/.&|?:]/.test(next) && next.charAt(0) !== "{" && !/^\w+\s*:$/.test(t)) add(i, "Am Ende fehlt vermutlich ein Semikolon `;`.");
    });
    // 10. geschweifte Klammern insgesamt
    var all = L.join("\n"), ob = (all.match(/{/g) || []).length, cb = (all.match(/}/g) || []).length;
    if (ob > cb) res.push({ ln: 0, msg: "Es fehlen " + (ob - cb) + " schließende geschweifte Klammer(n) `}`. BlueJ meldet dann: „reached end of file while parsing“." });
    if (cb > ob) res.push({ ln: 0, msg: "Es gibt " + (cb - ob) + " schließende geschweifte Klammer(n) `}` zu viel." });
    // 11. import fehlt
    if (full && /\bScanner\b/.test(all) && !/import\s+java\.util\.(Scanner|\*)\s*;/.test(all)) res.push({ ln: 1, msg: "Für den Scanner fehlt oben `import java.util.Scanner;`." });
    if (full && /\bArrayList\b/.test(all) && !/import\s+java\.util\.(ArrayList|\*)\s*;/.test(all)) res.push({ ln: 1, msg: "Für die ArrayList fehlt oben `import java.util.ArrayList;`." });
    return res.sort(function (a, b) { return a.ln - b.ln; });
  }
  function lintHtml(src) {
    var r = javaLint(src);
    if (!r.length) return '<span class="ok">✓ Rechtschreibung:</span> keine typischen Tippfehler gefunden.';
    return '<span class="warn">Rechtschreibung und Zeichen (wie der Compiler sie sieht):</span>\n' + r.map(function (x) { return '<span class="bad">•</span> ' + (x.ln ? "Zeile " + x.ln + ": " : "") + fmt(x.msg); }).join("\n");
  }

  /* Code-Check: Rechtschreibung + inhaltliche Prüfungen (ohne Ausführung) */
  function codeCheck(id, t, taskEl) {
    var items = visibleItems(t).filter(function (it) { return it.type === "code"; });
    if (!items.length) return false;
    var lines = [], all = true, java = id.indexOf("12.1") === 0;
    items.forEach(function (it) {
      var raw = SB(id).a[aKey(t, it)] || "", src = raw.replace(/\/\/[^\n]*/g, "");
      if (java && raw.trim()) { var lr = javaLint(raw); if (lr.length) all = false; lines.push(lintHtml(raw)); }
      (it.checks || []).forEach(function (c) {
        var ok = new RegExp(c.re, "m").test(src); if (c.not) ok = !ok; if (!ok) all = false;
        lines.push((ok ? '<span class="ok">✓</span> ' : '<span class="bad">✗</span> ') + esc(ok ? c.ok : c.bad));
      });
      if (!java) { var open = (src.match(/{/g) || []).length, close = (src.match(/}/g) || []).length; if (open !== close) { all = false; lines.push('<span class="bad">✗</span> ' + esc("Klammern: " + open + " öffnende und " + close + " schließende geschweifte Klammern.")); } }
    });
    if (!lines.length) return false;
    taskEl.querySelector(".console-slot").innerHTML = '<div class="console"><span class="dim">$ code-check (ohne Ausführung – testen Sie zusätzlich in BlueJ)</span>\n' + lines.join("\n") + "\n" +
      (all ? '<span class="ok">Sieht gut aus.</span> Jetzt in BlueJ übersetzen und ausprobieren.' : '<span class="warn">Noch nicht vollständig.</span> Fehler gehören zum Programmieren dazu: Verbessern Sie Zeile für Zeile und prüfen Sie erneut.') + "</div>";
    return true;
  }

  /* Übersetzer für Fehlermeldungen aus BlueJ */
  var FEHLER_DE = [
    [/';' expected/, "Es fehlt ein Semikolon `;`. Schauen Sie in die markierte Zeile und in die Zeile davor."],
    [/cannot find symbol|cannot resolve symbol/, "Java kennt einen Namen nicht. Prüfen Sie: Tippfehler? Groß- und Kleinschreibung (String, System, println)? Ist die Variable deklariert? Fehlt ein import (Scanner, ArrayList)?"],
    [/reached end of file while parsing/, "Am Ende fehlt mindestens eine schließende geschweifte Klammer `}`. Zählen Sie öffnende und schließende Klammern."],
    [/class,? interface,? enum,? or record expected|class, interface, or enum expected/, "Hier steht Code außerhalb der Klasse, oft wegen einer `}` zu viel weiter oben."],
    [/illegal start of expression/, "Meist fehlt weiter oben eine schließende Klammer `}` oder `)`, oder eine Methode steht innerhalb einer anderen Methode."],
    [/illegal start of type/, "An dieser Stelle darf keine Anweisung stehen. Anweisungen gehören in eine Methode."],
    [/'\)' expected/, "Es fehlt eine schließende runde Klammer `)`."],
    [/'\(' expected/, "Es fehlt eine öffnende runde Klammer `(`, zum Beispiel nach if, while oder einem Methodennamen."],
    [/'\{' expected/, "Es fehlt eine öffnende geschweifte Klammer `{`."],
    [/<identifier> expected/, "Java erwartet hier einen Namen. Oft steht eine Anweisung außerhalb einer Methode, oder Datentyp bzw. Name fehlt."],
    [/not a statement/, "Diese Zeile ist keine vollständige Anweisung, z. B. nur ein Wert ohne Zuweisung oder `==` statt `=`."],
    [/unclosed string literal/, "Ein Text in Anführungszeichen ist nicht geschlossen. Jedes `\"` braucht ein zweites."],
    [/missing return statement/, "Die Methode hat einen Rückgabetyp (z. B. double), aber nicht jeder Weg endet mit `return`."],
    [/incompatible types: possible lossy conversion from double to int/, "Eine Kommazahl (double) soll in eine ganze Zahl (int) gespeichert werden. Nehmen Sie double als Datentyp."],
    [/incompatible types: (\w+) cannot be converted to (\w+)/, "Der Datentyp passt nicht: Ein Wert vom Typ $1 kann nicht als $2 gespeichert werden. Prüfen Sie Datentyp und Anführungszeichen."],
    [/incompatible types: unexpected return value/, "Die Methode ist `void`, gibt aber mit return einen Wert zurück. Ändern Sie den Rückgabetyp."],
    [/variable (\w+) might not have been initialized/, "Die Variable $1 hat noch keinen Wert. Geben Sie ihr bei der Deklaration einen Startwert, z. B. `= 0`."],
    [/variable (\w+) is already defined/, "Die Variable $1 ist schon deklariert. Lassen Sie beim zweiten Mal den Datentyp weg oder wählen Sie einen anderen Namen."],
    [/method (\w+) in class (\w+) cannot be applied to given types/, "Die Argumente beim Aufruf von $1 passen nicht zum Methodenkopf: Anzahl, Reihenfolge oder Datentypen stimmen nicht."],
    [/constructor (\w+) in class (\w+) cannot be applied to given types/, "Die Argumente bei `new $1(…)` passen nicht zum Konstruktor: Anzahl, Reihenfolge oder Datentypen prüfen."],
    [/non-static (method|variable) (\w+)\(?.*cannot be referenced from a static context/, "$2 gehört zu einem Objekt. In der static-Methode main brauchen Sie erst ein Objekt (mit new) oder Sie machen die Methode static."],
    [/else without if/, "Zu diesem else gibt es kein passendes if. Oft steht ein Semikolon nach `if (…)` oder eine Klammer fehlt."],
    [/bad operand types for binary operator/, "Diese Werte lassen sich nicht so verknüpfen, z. B. Text mit `<` vergleichen oder boolean mit Zahl rechnen."],
    [/unreachable statement/, "Diese Zeile wird nie erreicht, meist weil davor ein return oder break steht."],
    [/is public, should be declared in a file named (\w+)\.java/, "Klassenname und Dateiname müssen gleich sein: Die Datei muss $1.java heißen."],
    [/InputMismatchException/, "Die Eingabe passt nicht zum Datentyp: Text statt Zahl? Bei Kommazahlen erwartet der Scanner in BlueJ meist ein Komma, z. B. 12,5."],
    [/ArrayIndexOutOfBoundsException|IndexOutOfBoundsException/, "Zugriff auf einen Platz, den es nicht gibt. Der erste Index ist 0, der letzte length − 1 (bzw. size() − 1). Prüfen Sie den Schleifenkopf: `<` statt `<=`."],
    [/NullPointerException/, "Ein Objekt wird benutzt, das es noch nicht gibt (null). Fehlt ein `new`? Liefert eine Suche null?"],
    [/ArithmeticException: \/ by zero/, "Division durch 0 bei ganzen Zahlen. Prüfen Sie den Teiler, bevor Sie teilen."],
    [/NumberFormatException/, "Ein Text lässt sich nicht in eine Zahl umwandeln, z. B. „zwölf“ oder ein Komma statt Punkt bei parseDouble."]];
  function fehlerUebersetzen(msg) {
    var out = [];
    FEHLER_DE.forEach(function (f) { var m = msg.match(f[0]); if (m) out.push(f[1].replace(/\$(\d)/g, function (_, n) { return m[+n] || ""; })); });
    var z = msg.match(/:(\d+):|line (\d+)|Zeile (\d+)/i);
    return { zeile: z ? (z[1] || z[2] || z[3]) : null, text: out };
  }
  function fehlerHilfe(id, k) {
    return '<details class="more fehlerhilfe"><summary>🛟 BlueJ zeigt eine Fehlermeldung? Hier übersetzen</summary><p class="tier-note" style="margin:4px 0">Kopieren Sie die Meldung aus BlueJ (unten im Editor oder im Terminal) in das Feld. Fehler gehören dazu – auch Profis lesen jeden Tag Fehlermeldungen.</p>' +
      '<textarea class="fehlerin" data-k="' + esc(k) + '" rows="2" placeholder="z. B. cannot find symbol – variable betrg" spellcheck="false"></textarea><div class="fehlerout"></div></details>';
  }
  document.addEventListener("input", function (e) {
    if (!e.target.classList || !e.target.classList.contains("fehlerin")) return;
    var r = fehlerUebersetzen(e.target.value), o = e.target.parentNode.querySelector(".fehlerout");
    if (!e.target.value.trim()) { o.innerHTML = ""; return; }
    o.innerHTML = r.text.length ? "<ul>" + r.text.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul>" + (r.zeile ? '<p class="tier-note">Die Meldung bezieht sich auf Zeile ' + esc(r.zeile) + ". Der Fehler kann auch eine Zeile davor liegen.</p>" : "")
      : '<p class="tier-note">Diese Meldung kenne ich nicht. Lesen Sie die Zeilennummer und vergleichen Sie Ihre Zeile genau mit dem Beispiel aus der Information. Dann fragen Sie Ihre Partnerin oder Ihren Partner.</p>';
  });
