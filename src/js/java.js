/* ByteBach – Java im Browser (Stufe 2, 16.12.2026)
   Ein kleiner Java-Übersetzer und -Interpreter für den Umfang von 12.1:
   Klassen, Attribute, Konstruktoren, Methoden, Datentypen, Verzweigungen, Schleifen,
   Arrays, ArrayList, Scanner, Vererbung, abstrakte Klassen, try/catch, JOptionPane.
   Version 12 (19.12.2026): kleine Fenster mit Swing (JFrame, JLabel, JTextField, JButton, JComboBox, JPanel,
   GridLayout, FlowLayout) und Ereignissteuerung mit ActionListener. Das Fenster zeichnet die Oberfläche (io.gui),
   Klicks laufen über JAVA.fire(maschine, knopf) als eigener Ablauf („AWT-EventQueue-0“).
   - JAVA.compile(dateien)  -> { ok, errors, prog }   (Fehlermeldungen wie javac/BlueJ plus deutsche Erklärung)
   - JAVA.machine(prog, io) -> Maschine, die Schritt für Schritt läuft (Debugger, Objekt-Werkbank)
   Keine Netzverbindung, kein eval: alles läuft in dieser Datei. */
(function () {
  "use strict";

  /* ======================= Lexer ======================= */
  var KW = ("abstract boolean break byte case catch char class continue default do double else enum extends final finally float for if " +
    "implements import instanceof int interface long new null package private protected public return short static super switch this throw throws " +
    "true false try void while var").split(" ");
  function D(o) { var x = Object.create(null); if (o) for (var k in o) x[k] = o[k]; return x; }
  var KWS = D(); KW.forEach(function (k) { KWS[k] = 1; });
  var OPS = [">>>=", "<<=", ">>=", ">>>", "...", "->", "::", "++", "--", "&&", "||", "==", "!=", "<=", ">=", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "<<", ">>",
    "+", "-", "*", "/", "%", "=", "<", ">", "!", "~", "?", ":", ";", ",", ".", "(", ")", "[", "]", "{", "}", "&", "|", "^", "@"];

  function CErr(line, col, msg, de) { this.line = line; this.col = col; this.msg = msg; this.de = de; }

  function lex(src, file) {
    var toks = [], i = 0, line = 1, ls = 0, n = src.length;
    function err(m, de) { throw new CErr(line, i - ls + 1, m, de); }
    while (i < n) {
      var c = src[i];
      if (c === "\n") { line++; i++; ls = i; continue; }
      if (c === " " || c === "\t" || c === "\r" || c === "\f" || c === " ") { i++; continue; }
      if (c === "/" && src[i + 1] === "/") { while (i < n && src[i] !== "\n") i++; continue; }
      if (c === "/" && src[i + 1] === "*") {
        var j = src.indexOf("*/", i + 2); if (j < 0) err("unclosed comment", "Ein Kommentar /* … wird nicht mit */ geschlossen.");
        for (var q = i; q < j; q++) if (src[q] === "\n") { line++; ls = q + 1; }
        i = j + 2; continue;
      }
      var t = { line: line, col: i - ls + 1, pos: i };
      if (/[A-Za-z_$À-ɏ]/.test(c)) {
        var s = i; while (i < n && /[A-Za-z0-9_$À-ɏ]/.test(src[i])) i++;
        var w = src.slice(s, i); t.k = KWS[w] ? "kw" : "id"; t.v = w;
      } else if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(src[i + 1] || ""))) {
        var s2 = i, isD = false;
        if (c === "0" && /[xX]/.test(src[i + 1] || "")) { i += 2; while (/[0-9a-fA-F_]/.test(src[i] || "")) i++; t.k = "num"; t.v = parseInt(src.slice(s2 + 2, i).replace(/_/g, ""), 16); t.nt = "int"; }
        else {
          while (/[0-9_]/.test(src[i] || "")) i++;
          if (src[i] === "." && /[0-9]/.test(src[i + 1] || "")) { isD = true; i++; while (/[0-9_]/.test(src[i] || "")) i++; }
          else if (src[i] === "." && !/[A-Za-z_]/.test(src[i + 1] || "")) { isD = true; i++; }
          if (/[eE]/.test(src[i] || "") && /[0-9+-]/.test(src[i + 1] || "")) { isD = true; i++; if (/[+-]/.test(src[i])) i++; while (/[0-9]/.test(src[i] || "")) i++; }
          var raw = src.slice(s2, i).replace(/_/g, ""), nt = isD ? "double" : "int";
          if (/[dDfF]/.test(src[i] || "")) { nt = /[fF]/.test(src[i]) ? "float" : "double"; i++; }
          else if (/[lL]/.test(src[i] || "")) { nt = "long"; i++; }
          t.k = "num"; t.v = Number(raw); t.nt = nt; t.raw = src.slice(s2, i);
          if (nt === "int" && t.v > 2147483648) { i = s2; err("integer number too large", "Die Zahl ist zu groß für int (höchstens 2147483647)."); }
        }
      } else if (c === '"') {
        if (src.slice(i, i + 3) === '"""') err("text blocks are not supported", "Textblöcke mit \"\"\" werden hier nicht unterstützt.");
        i++; var out = "";
        while (true) {
          if (i >= n || src[i] === "\n") err("unclosed string literal", "Ein Text in Anführungszeichen wird nicht geschlossen. Es fehlt das zweite \".");
          if (src[i] === '"') { i++; break; }
          if (src[i] === "\\") { out += esc1(); continue; }
          out += src[i++];
        }
        t.k = "str"; t.v = out;
      } else if (c === "'") {
        i++; var ch;
        if (src[i] === "\\") ch = esc1(); else if (src[i] === "'" || src[i] === "\n" || i >= n) err("empty character literal", "Zwischen den einfachen Anführungszeichen ' ' muss genau ein Zeichen stehen."); else ch = src[i++];
        if (src[i] !== "'") err("unclosed character literal", "Ein Zeichen (char) steht in einfachen Anführungszeichen, z. B. 'S'. Für Text nehmen Sie doppelte: \"Text\".");
        i++; t.k = "chr"; t.v = ch.charCodeAt(0);
      } else {
        var op = null;
        for (var o = 0; o < OPS.length; o++) if (src.substr(i, OPS[o].length) === OPS[o]) { op = OPS[o]; break; }
        if (!op) {
          if (c === "„" || c === "“" || c === "”") err("illegal character: '" + c + "'", "Typografische Anführungszeichen („ “) versteht Java nicht. Nehmen Sie das gerade Zeichen \" (Umschalt + 2).");
          if (c === "‘" || c === "’" || c === "´" || c === "`") err("illegal character: '" + c + "'", "Für ein Zeichen (char) nehmen Sie das gerade Hochkomma ' (Umschalt + #).");
          err("illegal character: '" + c + "'", "Dieses Zeichen versteht Java nicht.");
        }
        i += op.length; t.k = "op"; t.v = op;
      }
      t.end = i; toks.push(t);
    }
    toks.push({ k: "eof", v: "<EOF>", line: line, col: i - ls + 1, pos: n, end: n });
    return toks;
    function esc1() {
      var e = src[i + 1]; i += 2;
      switch (e) {
        case "n": return "\n"; case "t": return "\t"; case "r": return "\r"; case "b": return "\b"; case "f": return "\f";
        case "0": return "\0"; case "s": return " ";
        case "\\": return "\\"; case "'": return "'"; case '"': return '"';
        case "u": var hx = src.substr(i, 4); i += 4; return String.fromCharCode(parseInt(hx, 16));
        default: i -= 1; err("illegal escape character", "Nach \\ ist nur n, t, \\, \" oder ' erlaubt (z. B. \\n für eine neue Zeile).");
      }
    }
  }

  /* ======================= Parser ======================= */
  var PRIM = D({ "int": 1, "double": 1, "boolean": 1, "char": 1, "long": 1, "float": 1, "short": 1, "byte": 1 });

  function Parser(toks, file) { this.t = toks; this.p = 0; this.file = file; }
  Parser.prototype = {
    peek: function (o) { return this.t[Math.min(this.p + (o || 0), this.t.length - 1)]; },
    next: function () { return this.t[this.p++]; },
    is: function (v, o) { var t = this.peek(o); return (t.k === "op" || t.k === "kw") && t.v === v; },
    isId: function (o) { return this.peek(o).k === "id"; },
    eat: function (v) { if (this.is(v)) { this.p++; return true; } return false; },
    fail: function (t, msg, de) { throw new CErr(t.line, t.col, msg, de); },
    expect: function (v, de) {
      if (this.is(v)) return this.next();
      var t = this.peek(), prev = this.t[this.p - 1];
      if (v === ";" && prev) this.fail({ line: prev.line, col: prev.col + String(prev.v).length }, "';' expected", de || "Es fehlt ein Semikolon ; am Ende der Anweisung.");
      if (v === ")") this.fail(t, "')' expected", de || "Es fehlt eine schließende runde Klammer ).");
      if (v === "(") this.fail(t, "'(' expected", de || "Hier fehlt eine öffnende runde Klammer (.");
      if (v === "}" && t.k === "eof") this.fail(t, "reached end of file while parsing", "Am Ende fehlt mindestens eine schließende geschweifte Klammer }. Zählen Sie öffnende und schließende Klammern.");
      if (v === "{") this.fail(t, "'{' expected", de || "Hier fehlt eine öffnende geschweifte Klammer {.");
      if (v === "]") this.fail(t, "']' expected", de || "Es fehlt eine schließende eckige Klammer ].");
      this.fail(t, "'" + v + "' expected", de || "Hier erwartet Java das Zeichen " + v + ".");
    },
    ident: function (what) {
      var t = this.peek();
      if (t.k === "id") { this.p++; return t.v; }
      if (t.k === "kw" && !/^(true|false|null|this|super|new)$/.test(t.v) && what !== "expr") this.fail(t, "<identifier> expected", "„" + t.v + "“ ist ein reserviertes Wort in Java und kann kein Name sein.");
      this.fail(t, "<identifier> expected", what === "type" ? "Hier erwartet Java einen Datentyp oder Klassennamen." : "Hier erwartet Java einen Namen.");
    },

    unit: function () {
      var u = { imports: [], classes: [], file: this.file };
      if (this.eat("package")) { while (!this.is(";") && this.peek().k !== "eof") this.next(); this.expect(";"); }
      while (this.is("import")) {
        var it = this.next(), parts = [], stat = this.eat("static");
        parts.push(this.ident());
        while (this.eat(".")) { if (this.eat("*")) { parts.push("*"); break; } parts.push(this.ident()); }
        this.expect(";", "Nach der import-Anweisung fehlt ein Semikolon ;.");
        u.imports.push({ name: parts.join("."), line: it.line, stat: stat });
      }
      while (this.peek().k !== "eof") {
        if (this.eat(";")) continue;
        if (this.is("import")) this.fail(this.peek(), "class, interface, enum, or record expected", "import-Anweisungen stehen ganz oben in der Datei, vor der Klasse.");
        u.classes.push(this.classDecl());
      }
      return u;
    },
    mods: function () {
      var m = {}, t;
      while (true) {
        t = this.peek();
        if (t.k === "op" && t.v === "@") { this.next(); this.ident(); if (this.is("(")) { var d = 0; do { if (this.is("(")) d++; if (this.is(")")) d--; this.next(); } while (d > 0); } m.override = true; continue; }
        if (t.k === "kw" && /^(public|private|protected|static|final|abstract)$/.test(t.v)) {
          if (m[t.v]) this.fail(t, "repeated modifier", "Der Modifizierer „" + t.v + "“ steht doppelt.");
          m[t.v] = true; this.next(); continue;
        }
        if (t.k === "id" && /^(synchronized|transient|volatile|native|strictfp|default)$/.test(t.v)) { this.next(); continue; }
        return m;
      }
    },
    classDecl: function () {
      var m = this.mods(), t = this.peek(), iface = false;
      if (this.is("enum")) this.fail(t, "enum is not supported", "Aufzählungen (enum) werden in diesem Java-Labor nicht unterstützt.");
      if (this.eat("interface")) iface = true;
      else if (!this.eat("class")) {
        if (t.k === "id" && /^(Class|Klasse)$/.test(t.v)) this.fail(t, "class, interface, enum, or record expected", "„class“ wird kleingeschrieben.");
        if (t.k === "op" && t.v === "}") this.fail(t, "class, interface, enum, or record expected", "Hier steht eine schließende Klammer } zu viel. Die Klasse ist schon vorher zu Ende.");
        this.fail(t, "class, interface, enum, or record expected", "Hier steht Code außerhalb der Klasse. Oft steht weiter oben eine } zu viel, oder eine Methode steht außerhalb von class … { }.");
      }
      var nameT = this.peek(), c = { kind: iface ? "interface" : "class", name: this.ident(), line: nameT.line, mods: m, abstract: !!m.abstract || iface, iface: iface,
        sup: null, impls: [], fields: [], methods: [], ctors: [], file: this.file };
      if (this.is("<")) this.fail(this.peek(), "generic classes are not supported", "Eigene generische Klassen werden hier nicht unterstützt.");
      if (this.eat("extends")) {
        if (iface) { c.impls.push(this.type().n); while (this.eat(",")) c.impls.push(this.type().n); }
        else c.sup = this.type().n;
      }
      if (this.eat("implements")) { c.impls.push(this.type().n); while (this.eat(",")) c.impls.push(this.type().n); }
      this.expect("{");
      while (!this.is("}")) {
        if (this.peek().k === "eof") this.expect("}");
        if (this.eat(";")) continue;
        this.member(c);
      }
      this.expect("}");
      return c;
    },
    member: function (c) {
      var st = this.peek(), m = this.mods();
      if (this.is("class") || this.is("interface")) this.fail(this.peek(), "nested classes are not supported", "Klassen in Klassen werden hier nicht unterstützt. Schreiben Sie jede Klasse für sich.");
      if (this.is("{")) this.fail(this.peek(), "initializer blocks are not supported", "Hier steht ein Block { … } ohne Methodenkopf. Gehört der Code in eine Methode oder in den Konstruktor?");
      if (c.iface && !m.static) { if (!m.private) m.public = true; }
      // Konstruktor
      if (this.isId() && this.peek().v === c.name && this.is("(", 1)) {
        var ct = this.next(), k = { kind: "ctor", name: c.name, mods: m, line: ct.line, params: this.params(), cls: c.name };
        k.throws = this.throwsList();
        k.body = this.block();
        c.ctors.push(k); return;
      }
      var tt = this.peek(), ty;
      if (this.eat("void")) ty = { n: "void" };
      else {
        if (this.isId() && this.is("(", 1)) this.fail(tt, "invalid method declaration; return type required", "Vor dem Methodennamen fehlt der Rückgabetyp (z. B. void, int, double, String). Oder: Ein Konstruktor heißt genau wie die Klasse („" + c.name + "“).");
        ty = this.type();
      }
      var nt = this.peek(), name = this.ident();
      if (this.is("(")) {
        var md = { kind: "method", name: name, ret: ty, mods: m, line: nt.line, params: this.params(), cls: c.name };
        md.throws = this.throwsList();
        if (c.iface && !m.static && !this.is("{")) md.mods.abstract = true;
        if (this.eat(";")) { if (!md.mods.abstract && !c.iface) this.fail(nt, "missing method body, or declare abstract", "Die Methode hat keinen Rumpf { … }. Entweder fehlt der Rumpf, oder die Methode muss abstract sein."); md.body = null; }
        else { if (md.mods.abstract) this.fail(this.peek(), "abstract methods cannot have a body", "Eine abstrakte Methode hat keinen Rumpf: Schreiben Sie nur den Kopf mit ; am Ende."); md.body = this.block(); }
        c.methods.push(md); return;
      }
      if (ty.n === "void") this.fail(nt, "'(' expected", "Nach dem Namen einer void-Methode folgt die Parameterliste ( ).");
      // Attribute
      var first = true;
      do {
        var dn = first ? { v: name, line: nt.line } : (function (p) { var x = p.peek(); return { v: p.ident(), line: x.line }; })(this);
        first = false;
        var fty = ty, dims = 0; while (this.eat("[")) { this.expect("]"); dims++; }
        if (dims) fty = { n: ty.n, a: ty.a, d: (ty.d || 0) + dims };
        var f = { name: dn.v, type: fty, mods: m, line: dn.line, cls: c.name, init: null };
        if (this.eat("=")) f.init = this.is("{") ? this.arrayInit(fty) : this.expr();
        c.fields.push(f);
      } while (this.eat(","));
      if (this.is("(") ) this.fail(this.peek(), "';' expected", "");
      this.expect(";", "Nach der Attribut-Deklaration fehlt ein Semikolon ;.");
    },
    throwsList: function () { var l = []; if (this.eat("throws")) { l.push(this.type().n); while (this.eat(",")) l.push(this.type().n); } return l; },
    params: function () {
      this.expect("("); var ps = [];
      if (!this.is(")")) {
        do {
          this.eat("final"); var pt = this.peek();
          if (pt.k === "id" && (this.is(",", 1) || this.is(")", 1))) this.fail(pt, "<identifier> expected", "Bei jedem Parameter steht zuerst der Datentyp, dann der Name, z. B. (String kunde, double betrag).");
          var ty = this.type(), va = false;
          if (this.eat("...")) { va = true; ty = { n: ty.n, a: ty.a, d: (ty.d || 0) + 1 }; }
          var nt = this.peek(), nm = this.ident(); while (this.eat("[")) { this.expect("]"); ty = { n: ty.n, a: ty.a, d: (ty.d || 0) + 1 }; }
          ps.push({ name: nm, type: ty, line: nt.line, va: va });
        } while (this.eat(","));
      }
      this.expect(")"); return ps;
    },
    type: function () {
      var t = this.peek(), n;
      if (t.k === "kw" && (PRIM[t.v] || t.v === "var")) { this.next(); n = t.v; }
      else if (t.k === "id") { n = this.next().v; while (this.is(".") && this.isId(1)) { this.next(); n = this.next().v; var q = true; } }
      else this.fail(t, "<identifier> expected", "Hier erwartet Java einen Datentyp (z. B. int, double, String) oder einen Klassennamen.");
      var ty = { n: n, line: t.line, col: t.col, qual: !!q };
      if (this.is("<")) {
        this.next(); ty.a = [];
        if (!this.is(">")) { do { if (this.eat("?")) { if (this.eat("extends") || this.eat("super")) ty.a.push(this.type()); else ty.a.push({ n: "Object" }); } else ty.a.push(this.type()); } while (this.eat(",")); }
        this.closeAngle();
      }
      var d = 0; while (this.is("[") && this.is("]", 1)) { this.next(); this.next(); d++; }
      if (d) ty.d = d;
      return ty;
    },
    closeAngle: function () {
      var t = this.peek();
      if (t.k === "op" && t.v === ">") { this.next(); return; }
      if (t.k === "op" && (t.v === ">>" || t.v === ">>>" || t.v === ">=" || t.v === ">>=")) { t.v = t.v.slice(1); t.col++; return; }
      this.fail(t, "'>' expected", "Bei Typangaben wie ArrayList<String> fehlt die schließende spitze Klammer >.");
    },
    // Ist an Position p eine lokale Variablendeklaration?
    looksDecl: function () {
      var save = this.p, ok = false;
      try {
        var t = this.peek();
        if (t.k === "kw" && t.v === "final") return true;
        if (!(t.k === "id" || (t.k === "kw" && (PRIM[t.v] || t.v === "var")))) return false;
        this.type();
        ok = this.isId() && (this.is("=", 1) || this.is(";", 1) || this.is(",", 1) || this.is("[", 1) || this.is(":", 1) || this.peek(1).k !== "op");
        if (ok && this.peek(1).k !== "op" && this.peek(1).k !== "eof") {
          // "int x y" o. ä.: trotzdem Deklaration (Fehler kommt später)
          ok = true;
        }
      } catch (e) { ok = false; }
      this.p = save; return ok;
    },
    block: function () {
      var t = this.expect("{"), b = { k: "block", line: t.line, body: [] };
      while (!this.is("}")) { if (this.peek().k === "eof") this.expect("}"); b.body.push(this.stmt()); }
      b.endLine = this.peek().line;
      this.expect("}"); return b;
    },
    localDecl: function (noSemi) {
      var t = this.peek(); this.eat("final");
      var ty = this.type(), ds = [];
      do {
        var nt = this.peek(), nm = this.ident(), dty = ty;
        while (this.eat("[")) { this.expect("]"); dty = { n: ty.n, a: ty.a, d: (ty.d || 0) + 1 }; }
        var init = null;
        if (this.eat("=")) init = this.is("{") ? this.arrayInit(dty) : this.expr();
        else if (this.isId() || this.peek().k === "num" || this.peek().k === "str") this.fail(this.peek(), "';' expected", "Zwischen Name und Wert fehlt das Gleichheitszeichen =, oder es fehlt ein Semikolon ;.");
        ds.push({ name: nm, type: dty, init: init, line: nt.line, col: nt.col });
      } while (this.eat(","));
      if (!noSemi) this.expect(";");
      return { k: "local", line: t.line, type: ty, decls: ds };
    },
    stmt: function () {
      var t = this.peek(), s;
      if (t.k === "op") {
        if (t.v === "{") return this.block();
        if (t.v === ";") { this.next(); return { k: "empty", line: t.line }; }
      }
      if (t.k === "kw") switch (t.v) {
        case "if": {
          this.next(); this.expect("(");
          var c = this.expr(); this.expect(")");
          if (this.is(";")) { var se = this.peek(); s = { k: "if", line: t.line, cond: c, then: this.stmt(), semi: se.line }; }
          else s = { k: "if", line: t.line, cond: c, then: this.stmt() };
          if (this.eat("else")) s.els = this.stmt();
          return s;
        }
        case "else": this.fail(t, "'else' without 'if'", "Zu diesem else gehört kein if. Häufige Ursachen: ein Semikolon direkt nach if (…), oder mehrere Anweisungen ohne { } zwischen if und else.");
        case "while": {
          this.next(); this.expect("("); var wc = this.expr(); this.expect(")");
          var semi = this.is(";") ? this.peek().line : 0;
          return { k: "while", line: t.line, cond: wc, body: this.stmt(), semi: semi };
        }
        case "do": {
          this.next(); var body = this.stmt();
          if (!this.is("while")) this.fail(this.peek(), "'while' expected", "Nach dem Rumpf einer do-Schleife folgt while (Bedingung);");
          var wt = this.next(); this.expect("("); var dc = this.expr(); this.expect(")");
          this.expect(";", "Nach while (…) am Ende einer do-while-Schleife steht ein Semikolon ;.");
          return { k: "do", line: t.line, cond: dc, body: body, condLine: wt.line };
        }
        case "for": {
          this.next(); this.expect("(");
          if (this.looksDecl()) {
            var sv = this.p; this.eat("final"); var fty = this.type();
            if (this.isId() && this.is(":", 1)) { var fn = this.ident(); this.next(); var fe = this.expr(); this.expect(")"); return { k: "foreach", line: t.line, type: fty, name: fn, expr: fe, body: this.stmt() }; }
            this.p = sv;
          }
          var init = [];
          if (!this.is(";")) { if (this.looksDecl()) init.push(this.localDecl(true)); else { do { var ie = this.expr(); init.push({ k: "expr", line: ie.line, e: ie }); } while (this.eat(",")); } }
          if (this.is(",")) this.fail(this.peek(), "';' expected", "Im for-Kopf trennen Semikolons die drei Teile: for (Start; Bedingung; Schritt).");
          this.expect(";", "Im for-Kopf trennen Semikolons die drei Teile: for (Start; Bedingung; Schritt).");
          var fc = this.is(";") ? null : this.expr();
          this.expect(";", "Im for-Kopf trennen Semikolons die drei Teile: for (Start; Bedingung; Schritt).");
          var upd = [];
          if (!this.is(")")) { do { var ue = this.expr(); upd.push({ k: "expr", line: ue.line, e: ue }); } while (this.eat(",")); }
          this.expect(")");
          var fsemi = this.is(";") ? this.peek().line : 0;
          return { k: "for", line: t.line, init: init, cond: fc, upd: upd, body: this.stmt(), semi: fsemi };
        }
        case "switch": return this.switchStmt();
        case "return": { this.next(); var re = this.is(";") ? null : this.expr(); this.expect(";"); return { k: "return", line: t.line, e: re }; }
        case "break": { this.next(); if (this.isId()) this.next(); this.expect(";"); return { k: "break", line: t.line }; }
        case "continue": { this.next(); if (this.isId()) this.next(); this.expect(";"); return { k: "continue", line: t.line }; }
        case "throw": { this.next(); var te = this.expr(); this.expect(";"); return { k: "throw", line: t.line, e: te }; }
        case "try": {
          this.next(); var tr = { k: "try", line: t.line, catches: [] };
          if (this.is("(")) this.fail(this.peek(), "try-with-resources is not supported", "try mit Ressourcen ( … ) wird hier nicht unterstützt.");
          tr.block = this.block();
          while (this.is("catch")) {
            var ct = this.next(); this.expect("("); this.eat("final");
            var types = [this.type().n]; while (this.eat("|")) types.push(this.type().n);
            var cn = this.ident(); this.expect(")");
            tr.catches.push({ types: types, name: cn, line: ct.line, block: this.block() });
          }
          if (this.eat("finally")) tr.fin = this.block();
          if (!tr.catches.length && !tr.fin) this.fail(this.peek(), "'catch' or 'finally' expected", "Nach dem try-Block folgt mindestens ein catch-Block.");
          return tr;
        }
        case "catch": this.fail(t, "'catch' without 'try'", "Zu diesem catch gehört kein try-Block direkt davor.");
        case "class": this.fail(t, "class declarations inside methods are not supported", "Hier beginnt eine Klasse mitten in einer Methode. Fehlt weiter oben eine schließende Klammer }?");
        case "public": case "private": case "protected": case "static":
          this.fail(t, "illegal start of expression", "„" + t.v + "“ darf nicht in einer Methode stehen. Oft fehlt weiter oben eine schließende Klammer }, sodass die nächste Methode in der vorigen landet.");
      }
      if (this.looksDecl()) return this.localDecl();
      var e = this.expr();
      if (!/^(assign|call|new|inc|preinc|ctorcall)$/.test(e.k)) {
        if (this.is(";")) this.fail(e, "not a statement", "Das ist keine vollständige Anweisung. Soll der Wert gespeichert (=) oder ausgegeben (System.out.println) werden?");
      }
      if (this.isId() && e.k === "name") this.fail(this.peek(), "';' expected", "Hier stehen zwei Namen hintereinander. Fehlt ein Datentyp-Wort, ein Operator oder ein Semikolon?");
      this.expect(";");
      return { k: "expr", line: t.line, e: e };
    },
    switchStmt: function () {
      var t = this.next(); this.expect("("); var e = this.expr(); this.expect(")"); this.expect("{");
      var cases = [], arrow = null;
      while (!this.is("}")) {
        var ct = this.peek(), labels = null;
        if (this.eat("default")) labels = null;
        else if (this.eat("case")) { labels = [this.expr(true)]; while (this.eat(",")) labels.push(this.expr(true)); }
        else this.fail(ct, "case, default, or '}' expected", "In einem switch-Block beginnt jeder Fall mit case Wert: oder default:.");
        var c = { labels: labels, line: ct.line, body: [] };
        if (this.eat("->")) {
          if (arrow === false) this.fail(ct, "different case kinds used in the switch", "Mischen Sie nicht case … : und case … ->.");
          arrow = true;
          if (this.is("{")) c.body.push(this.block());
          else if (this.is("throw")) c.body.push(this.stmt());
          else { var x = this.expr(); this.expect(";"); c.body.push({ k: "expr", line: x.line, e: x }); }
        } else {
          if (!this.is(":")) this.fail(this.peek(), "':' or '->' expected", "Nach case Wert folgt ein Doppelpunkt : (z. B. case 1:).");
          this.next();
          if (arrow === true) this.fail(ct, "different case kinds used in the switch", "Mischen Sie nicht case … : und case … ->.");
          arrow = false;
          while (!this.is("case") && !this.is("default") && !this.is("}")) { if (this.peek().k === "eof") this.expect("}"); c.body.push(this.stmt()); }
        }
        cases.push(c);
      }
      this.expect("}");
      return { k: "switch", line: t.line, e: e, cases: cases, arrow: !!arrow };
    },
    arrayInit: function (ty) {
      var t = this.expect("{"), els = [];
      var et = ty ? { n: ty.n, a: ty.a, d: (ty.d || 1) - 1 } : null;
      while (!this.is("}")) { els.push(this.is("{") ? this.arrayInit(et) : this.expr()); if (!this.eat(",")) break; }
      this.expect("}");
      return { k: "arrinit", line: t.line, col: t.col, els: els, type: ty };
    },

    /* ---- Ausdrücke ---- */
    expr: function (noAssign) { return this.assign(noAssign); },
    assign: function (noAssign) {
      var l = this.cond();
      var t = this.peek();
      if (!noAssign && t.k === "op" && /^(=|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|<<=|>>=)$/.test(t.v)) {
        this.next();
        if (!/^(name|field|index)$/.test(l.k)) this.fail(t, "unexpected type", "Links vom " + t.v + " muss eine Variable stehen, die einen Wert aufnehmen kann.");
        var r = this.assign();
        return { k: "assign", op: t.v, l: l, r: r, line: t.line, col: t.col };
      }
      return l;
    },
    cond: function () {
      var c = this.bin(0);
      if (this.is("?")) { var t = this.next(), a = this.assign(); this.expect(":", "Beim Bedingungsoperator ? : fehlt der Doppelpunkt."); var b = this.cond(); return { k: "cond", c: c, a: a, b: b, line: t.line, col: t.col }; }
      return c;
    },
    bin: function (lvl) {
      var LV = [["||"], ["&&"], ["|"], ["^"], ["&"], ["==", "!="], ["<", ">", "<=", ">=", "instanceof"], ["<<", ">>", ">>>"], ["+", "-"], ["*", "/", "%"]];
      if (lvl >= LV.length) return this.unary();
      var l = this.bin(lvl + 1);
      while (true) {
        var t = this.peek();
        if (!((t.k === "op" || t.k === "kw") && LV[lvl].indexOf(t.v) >= 0)) return l;
        this.next();
        if (t.v === "instanceof") { var ty = this.type(), bn = this.isId() ? this.ident() : null; l = { k: "instanceof", e: l, type: ty, bind: bn, line: t.line, col: t.col }; continue; }
        var r = this.bin(lvl + 1);
        l = { k: "bin", op: t.v, l: l, r: r, line: t.line, col: t.col };
      }
    },
    unary: function () {
      var t = this.peek();
      if (t.k === "op") {
        if (t.v === "+" || t.v === "-" || t.v === "!" || t.v === "~") {
          this.next();
          if (t.v === "-" && this.peek().k === "num" && !this.is(".", 1) && !this.is("[", 1)) { var nt = this.next(); return { k: "lit", v: -nt.v, t: nt.nt, line: t.line, col: t.col }; }
          return { k: "un", op: t.v, e: this.unary(), line: t.line, col: t.col };
        }
        if (t.v === "++" || t.v === "--") { this.next(); var e = this.unary(); if (!/^(name|field|index)$/.test(e.k)) this.fail(t, "unexpected type", "++ und -- gehen nur bei Variablen."); return { k: "preinc", op: t.v, e: e, line: t.line, col: t.col }; }
        if (t.v === "(") {
          var n1 = this.peek(1);
          if (n1.k === "kw" && PRIM[n1.v]) {
            this.next(); var ty = this.type(); this.expect(")");
            return { k: "cast", type: ty, e: this.unary(), line: t.line, col: t.col };
          }
          if (n1.k === "id" && /^[A-Z]/.test(n1.v)) {
            var save = this.p;
            try {
              this.next(); var cty = this.type();
              if (this.is(")")) {
                var a = this.peek(1);
                if (a.k === "id" || a.k === "str" || a.k === "num" || a.k === "chr" || (a.k === "kw" && /^(this|new|super|true|false|null)$/.test(a.v)) || (a.k === "op" && (a.v === "(" || a.v === "!"))) {
                  this.next(); return { k: "cast", type: cty, e: this.unary(), line: t.line, col: t.col };
                }
              }
            } catch (ex) { if (!(ex instanceof CErr)) throw ex; }
            this.p = save;
          }
        }
      }
      return this.postfix(this.primary());
    },
    postfix: function (e) {
      while (true) {
        var t = this.peek();
        if (this.is(".")) {
          this.next();
          if (this.is("<")) { this.next(); while (!this.is(">")) this.next(); this.next(); }
          var nt = this.peek();
          if (nt.k === "kw" && nt.v === "class") { this.next(); e = { k: "lit", v: null, t: "null", line: nt.line, col: nt.col }; continue; }
          var nm = this.ident("expr");
          if (this.is("(")) e = { k: "call", obj: e, name: nm, args: this.args(), line: nt.line, col: nt.col };
          else e = { k: "field", obj: e, name: nm, line: nt.line, col: nt.col };
          continue;
        }
        if (this.is("[")) { this.next(); var ix = this.expr(); this.expect("]"); e = { k: "index", a: e, i: ix, line: t.line, col: t.col }; continue; }
        if (this.is("++") || this.is("--")) {
          this.next();
          if (!/^(name|field|index)$/.test(e.k)) this.fail(t, "unexpected type", "++ und -- gehen nur bei Variablen.");
          e = { k: "inc", op: t.v, e: e, line: t.line, col: t.col }; continue;
        }
        if (t.k === "op" && t.v === "::") this.fail(t, "method references are not supported", "Methodenreferenzen mit :: werden hier nicht unterstützt.");
        return e;
      }
    },
    args: function () {
      var a = []; this.expect("(");
      if (!this.is(")")) { do { a.push(this.expr()); } while (this.eat(",")); }
      if (!this.is(")")) {
        var t = this.peek();
        if (t.k === "str" || t.k === "id" || t.k === "num") this.fail(t, "')' expected", "Zwischen den Teilen fehlt ein + (zum Verbinden von Text) oder ein Komma (zwischen Argumenten).");
      }
      this.expect(")"); return a;
    },
    primary: function () {
      var t = this.next();
      switch (t.k) {
        case "num": return { k: "lit", v: t.v, t: t.nt, line: t.line, col: t.col };
        case "str": return { k: "lit", v: t.v, t: "String", line: t.line, col: t.col };
        case "chr": return { k: "lit", v: t.v, t: "char", line: t.line, col: t.col };
        case "id":
          if (this.is("->")) this.fail(t, "lambda expressions are not supported", "Lambda-Ausdrücke werden hier nicht unterstützt.");
          if (this.is("(")) return { k: "call", obj: null, name: t.v, args: this.args(), line: t.line, col: t.col };
          return { k: "name", name: t.v, line: t.line, col: t.col };
        case "kw":
          switch (t.v) {
            case "true": case "false": return { k: "lit", v: t.v === "true", t: "boolean", line: t.line, col: t.col };
            case "null": return { k: "lit", v: null, t: "null", line: t.line, col: t.col };
            case "this":
              if (this.is("(")) return { k: "ctorcall", sup: false, args: this.args(), line: t.line, col: t.col };
              return { k: "this", line: t.line, col: t.col };
            case "super":
              if (this.is("(")) return { k: "ctorcall", sup: true, args: this.args(), line: t.line, col: t.col };
              this.expect("."); var nt = this.peek(), nm = this.ident();
              if (this.is("(")) return { k: "call", obj: { k: "super", line: t.line, col: t.col }, name: nm, args: this.args(), line: nt.line, col: nt.col };
              return { k: "field", obj: { k: "super", line: t.line, col: t.col }, name: nm, line: nt.line, col: nt.col };
            case "new": return this.newExpr(t);
            case "int": case "double": case "boolean": case "char": case "long": case "float": case "short": case "byte":
              if (this.is(".") && this.peek(1).v === "class") { this.next(); this.next(); return { k: "lit", v: null, t: "null", line: t.line, col: t.col }; }
              this.fail(t, "'.class' expected", "Hier steht ein Datentyp mitten in einem Ausdruck. Deklarieren Sie Variablen in einer eigenen Anweisung (z. B. int x = 5;).");
          }
          this.fail(t, "illegal start of expression", "„" + t.v + "“ kann hier nicht stehen.");
        case "op":
          if (t.v === "(") {
            var e = this.expr(); this.expect(")");
            if (e.k === "assign") e.paren = true;
            return { k: "paren", e: e, line: t.line, col: t.col };
          }
          if (t.v === "{") this.fail(t, "illegal start of expression", "Eine Array-Liste { … } geht nur direkt bei der Deklaration. Sonst: new int[] { … }.");
          if (t.v === ")") this.fail(t, "illegal start of expression", "Hier fehlt etwas vor der schließenden Klammer ).");
          if (t.v === "=") this.fail(t, "illegal start of expression", "Hier steht ein = zu viel. Zum Vergleichen schreibt man ==.");
          this.fail(t, "illegal start of expression", "Das Zeichen " + t.v + " kann hier nicht stehen.");
        case "eof": this.fail(t, "reached end of file while parsing", "Die Datei endet mitten im Code. Meist fehlt eine schließende Klammer } oder ).");
      }
      this.fail(t, "illegal start of expression", "");
    },
    newExpr: function (t) {
      var tt = this.peek(), n;
      if (tt.k === "kw" && PRIM[tt.v]) { this.next(); n = tt.v; }
      else if (tt.k === "id") { n = this.next().v; while (this.is(".") && this.isId(1)) { this.next(); n = this.next().v; var q = true; } }
      else this.fail(tt, "<identifier> expected", "Nach new folgt der Klassenname, z. B. new Sendung(…).");
      var ty = { n: n, line: tt.line, col: tt.col, qual: !!q };
      if (this.is("<")) { this.next(); ty.a = []; if (!this.is(">")) { do { ty.a.push(this.type()); } while (this.eat(",")); } else ty.diamond = true; this.closeAngle(); if (!ty.a.length) delete ty.a; }
      if (this.is("[")) {
        var dims = [], d = 0;
        while (this.is("[")) { this.next(); if (this.is("]")) { this.next(); d++; } else { if (d > dims.length) this.fail(this.peek(), "']' expected", ""); dims.push(this.expr()); this.expect("]"); d++; } }
        ty.d = d;
        if (this.is("{")) { if (dims.length) this.fail(this.peek(), "array creation with both dimension expression and initialization is illegal", "Entweder Größe in [ ] oder Werte in { }, nicht beides."); return this.arrayInit(ty); }
        if (!dims.length) this.fail(this.peek(), "array dimension missing", "Beim Erzeugen eines Arrays fehlt die Größe in [ ], z. B. new int[5].");
        return { k: "newarr", type: ty, dims: dims, line: t.line, col: t.col };
      }
      if (!this.is("(")) this.fail(this.peek(), "'(' or '[' expected", "Nach new Klassenname folgen runde Klammern mit den Argumenten, z. B. new Sendung(\"Café\", 2.0).");
      var args = this.args();
      if (this.is("{")) this.fail(this.peek(), "anonymous classes are not supported", "Anonyme Klassen werden hier nicht unterstützt.");
      return { k: "new", type: ty, args: args, line: t.line, col: t.col };
    }
  };

  function parse(src, file) {
    var p = new Parser(lex(src, file), file);
    return p.unit();
  }

  /* ======================= Typen ======================= */
  function tstr(ty) {
    if (!ty) return "?";
    var s = ty.n;
    if (ty.a && ty.a.length) s += "<" + ty.a.map(tstr).join(",") + ">";
    else if (ty.diamond) s += "<>";
    for (var i = 0; i < (ty.d || 0); i++) s += "[]";
    return s;
  }
  var NUMRANK = D({ "byte": 1, "short": 2, "char": 2, "int": 3, "long": 4, "float": 5, "double": 6 });
  var BOX = D({ "int": "Integer", "double": "Double", "boolean": "Boolean", "char": "Character", "long": "Long", "float": "Float", "short": "Short", "byte": "Byte" });
  var UNBOX = D(); Object.keys(BOX).forEach(function (k) { UNBOX[BOX[k]] = k; });
  function isArr(t) { return /\[\]$/.test(t); }
  function elemOf(t) { return t.slice(0, -2); }
  function isPrimT(t) { return !!NUMRANK[t] || t === "boolean"; }
  function isNumT(t) { return !!NUMRANK[t]; }
  function isIntT(t) { return t === "int" || t === "long" || t === "short" || t === "byte" || t === "char"; }
  function unbox(t) { return UNBOX[t] || t; }
  function baseOf(t) { var i = t.indexOf("<"); return i < 0 ? t.replace(/(\[\])+$/, "") : t.slice(0, i); }
  function targsOf(t) {
    var i = t.indexOf("<"); if (i < 0) return [];
    var inner = t.slice(i + 1, t.lastIndexOf(">")), out = [], d = 0, cur = "";
    for (var k = 0; k < inner.length; k++) { var c = inner[k]; if (c === "<") d++; if (c === ">") d--; if (c === "," && !d) { out.push(cur); cur = ""; } else cur += c; }
    if (cur) out.push(cur); return out;
  }
  function binNum(a, b) {
    a = unbox(a); b = unbox(b);
    if (a === "double" || b === "double") return "double";
    if (a === "float" || b === "float") return "float";
    if (a === "long" || b === "long") return "long";
    return "int";
  }

  /* ======================= Bibliothek (Signaturen) ======================= */
  // "name(Typ,Typ):Rückgabe", Präfix "static ", Typ "any" = alles, "E" = Typparameter, "Object..." = beliebig viele
  var LIB = D({
    "Object": { sup: null, m: ["toString():String", "equals(Object):boolean", "hashCode():int", "getClass():Object"] },
    "String": { sup: "Object", m: ["length():int", "charAt(int):char", "substring(int):String", "substring(int,int):String", "equals(Object):boolean",
      "equalsIgnoreCase(String):boolean", "compareTo(String):int", "compareToIgnoreCase(String):int", "contains(String):boolean", "startsWith(String):boolean",
      "endsWith(String):boolean", "indexOf(char):int", "indexOf(String):int", "indexOf(String,int):int", "lastIndexOf(char):int", "lastIndexOf(String):int", "isEmpty():boolean", "isBlank():boolean",
      "trim():String", "strip():String", "toUpperCase():String", "toLowerCase():String", "replace(char,char):String", "replace(String,String):String", "split(String):String[]",
      "concat(String):String", "repeat(int):String", "toCharArray():char[]", "matches(String):boolean", "hashCode():int", "toString():String",
      "static valueOf(any):String", "static format(String,Object...):String", "static join(String,Object...):String"] },
    "Math": { sup: "Object", m: ["static abs(int):int", "static abs(long):long", "static abs(double):double", "static max(int,int):int", "static max(long,long):long", "static max(double,double):double",
      "static min(int,int):int", "static min(long,long):long", "static min(double,double):double", "static pow(double,double):double", "static sqrt(double):double", "static cbrt(double):double",
      "static round(double):long", "static floor(double):double", "static ceil(double):double", "static random():double", "static signum(double):double", "static hypot(double,double):double"],
      f: { PI: "double", E: "double" } },
    "Integer": { sup: "Number", m: ["static parseInt(String):int", "static valueOf(int):Integer", "static valueOf(String):Integer", "static toString(int):String", "static compare(int,int):int", "static sum(int,int):int",
      "static max(int,int):int", "static min(int,int):int", "intValue():int", "doubleValue():double", "compareTo(Integer):int", "equals(Object):boolean", "toString():String"], f: { MAX_VALUE: "int", MIN_VALUE: "int" } },
    "Double": { sup: "Number", m: ["static parseDouble(String):double", "static valueOf(double):Double", "static valueOf(String):Double", "static toString(double):String", "static compare(double,double):int",
      "static isNaN(double):boolean", "doubleValue():double", "intValue():int", "compareTo(Double):int", "equals(Object):boolean", "toString():String"], f: { MAX_VALUE: "double", MIN_VALUE: "double" } },
    "Long": { sup: "Number", m: ["static parseLong(String):long", "longValue():long", "toString():String"], f: { MAX_VALUE: "long", MIN_VALUE: "long" } },
    "Boolean": { sup: "Object", m: ["static parseBoolean(String):boolean", "booleanValue():boolean", "toString():String"] },
    "Character": { sup: "Object", m: ["static isDigit(char):boolean", "static isLetter(char):boolean", "static isLetterOrDigit(char):boolean", "static isUpperCase(char):boolean", "static isLowerCase(char):boolean",
      "static isWhitespace(char):boolean", "static toUpperCase(char):char", "static toLowerCase(char):char", "static getNumericValue(char):int", "charValue():char", "toString():String"] },
    "Number": { sup: "Object", m: ["intValue():int", "doubleValue():double"] },
    "System": { sup: "Object", m: ["static currentTimeMillis():long", "static nanoTime():long", "static exit(int):void"], f: { out: "PrintStream", err: "PrintStream", "in": "InputStream" } },
    "PrintStream": { sup: "Object", m: ["println():void", "println(any):void", "print(any):void", "printf(String,Object...):PrintStream", "format(String,Object...):PrintStream"] },
    "InputStream": { sup: "Object", m: [] },
    "Scanner": { sup: "Object", imp: "java.util", ctors: ["(InputStream)", "(String)"], m: ["nextInt():int", "nextDouble():double", "nextLong():long", "nextBoolean():boolean", "next():String", "nextLine():String",
      "hasNextInt():boolean", "hasNextDouble():boolean", "hasNext():boolean", "hasNextLine():boolean", "close():void"] },
    "ArrayList": { sup: "Object", imp: "java.util", gen: ["E"], ctors: ["()", "(int)"], m: ["add(E):boolean", "add(int,E):void", "get(int):E", "set(int,E):E", "remove(int):E", "remove(Object):boolean",
      "size():int", "isEmpty():boolean", "contains(Object):boolean", "indexOf(Object):int", "lastIndexOf(Object):int", "clear():void", "toString():String", "equals(Object):boolean"] },
    "Random": { sup: "Object", imp: "java.util", ctors: ["()", "(long)"], m: ["nextInt():int", "nextInt(int):int", "nextInt(int,int):int", "nextDouble():double", "nextBoolean():boolean"] },
    "Arrays": { sup: "Object", imp: "java.util", m: ["static toString(any):String", "static sort(any):void", "static fill(any,any):void"] },
    "JOptionPane": { sup: "Object", imp: "javax.swing", m: ["static showInputDialog(Object):String", "static showInputDialog(Object,Object):String", "static showInputDialog(Object,Object,String,int):String",
      "static showInputDialog(Object,Object,String,int,Object,Object[],Object):Object", "static showMessageDialog(Object,Object):void", "static showMessageDialog(Object,Object,String,int):void",
      "static showConfirmDialog(Object,Object):int", "static showConfirmDialog(Object,Object,String,int):int", "static showConfirmDialog(Object,Object,String,int,int):int"],
      f: { YES_OPTION: "int", NO_OPTION: "int", CANCEL_OPTION: "int", OK_OPTION: "int", CLOSED_OPTION: "int", DEFAULT_OPTION: "int", YES_NO_OPTION: "int", YES_NO_CANCEL_OPTION: "int",
        OK_CANCEL_OPTION: "int", ERROR_MESSAGE: "int", INFORMATION_MESSAGE: "int", WARNING_MESSAGE: "int", QUESTION_MESSAGE: "int", PLAIN_MESSAGE: "int" } },
    "Thread": { sup: "Object", m: ["static sleep(long):void throws InterruptedException"] },
    /* ---- Version 12: Fenster (Swing) und Ereignisse ---- */
    "Component": { sup: "Object", imp: "java.awt", m: ["setVisible(boolean):void", "isVisible():boolean", "setEnabled(boolean):void", "isEnabled():boolean", "setSize(int,int):void", "setPreferredSize(Object):void"] },
    "Container": { sup: "Component", imp: "java.awt", m: ["add(Component):Component", "remove(Component):void", "removeAll():void", "setLayout(LayoutManager):void", "getComponentCount():int"] },
    "LayoutManager": { sup: "Object", imp: "java.awt", iface: true, m: [] },
    "GridLayout": { sup: "LayoutManager", imp: "java.awt", ctors: ["()", "(int,int)", "(int,int,int,int)"], m: [] },
    "FlowLayout": { sup: "LayoutManager", imp: "java.awt", ctors: ["()"], m: [] },
    "JComponent": { sup: "Container", imp: "javax.swing", m: ["setToolTipText(String):void"] },
    "JFrame": { sup: "Container", imp: "javax.swing", ctors: ["()", "(String)"], m: ["setTitle(String):void", "getTitle():String", "setDefaultCloseOperation(int):void", "setLocationRelativeTo(Component):void",
      "setLocation(int,int):void", "pack():void", "dispose():void", "setResizable(boolean):void", "getContentPane():Container"], f: { EXIT_ON_CLOSE: "int", DISPOSE_ON_CLOSE: "int", HIDE_ON_CLOSE: "int", DO_NOTHING_ON_CLOSE: "int" } },
    "JPanel": { sup: "JComponent", imp: "javax.swing", ctors: ["()", "(LayoutManager)"], m: [] },
    "JLabel": { sup: "JComponent", imp: "javax.swing", ctors: ["()", "(String)"], m: ["setText(String):void", "getText():String"] },
    "JTextField": { sup: "JComponent", imp: "javax.swing", ctors: ["()", "(int)", "(String)", "(String,int)"], m: ["setText(String):void", "getText():String", "setEditable(boolean):void", "isEditable():boolean", "requestFocus():void", "addActionListener(ActionListener):void"] },
    "JButton": { sup: "JComponent", imp: "javax.swing", ctors: ["()", "(String)"], m: ["setText(String):void", "getText():String", "addActionListener(ActionListener):void", "setActionCommand(String):void", "getActionCommand():String"] },
    "JComboBox": { sup: "JComponent", imp: "javax.swing", gen: ["E"], ctors: ["()", "(Object[])"], m: ["addItem(E):void", "getSelectedItem():Object", "getSelectedIndex():int", "setSelectedIndex(int):void",
      "setSelectedItem(Object):void", "getItemCount():int", "getItemAt(int):E", "removeAllItems():void", "addActionListener(ActionListener):void"] },
    "ActionListener": { sup: "Object", imp: "java.awt.event", iface: true, abs: ["actionPerformed(ActionEvent):void"], m: ["actionPerformed(ActionEvent):void"] },
    "ActionEvent": { sup: "Object", imp: "java.awt.event", m: ["getSource():Object", "getActionCommand():String"] },
    "Throwable": { sup: "Object", ctors: ["()", "(String)"], m: ["getMessage():String", "toString():String", "printStackTrace():void"], pkg: "java.lang" }
  });
  var EXC = [["Exception", "Throwable"], ["RuntimeException", "Exception"], ["ArithmeticException", "RuntimeException"], ["NullPointerException", "RuntimeException"],
    ["IndexOutOfBoundsException", "RuntimeException"], ["ArrayIndexOutOfBoundsException", "IndexOutOfBoundsException"], ["StringIndexOutOfBoundsException", "IndexOutOfBoundsException"],
    ["IllegalArgumentException", "RuntimeException"], ["NumberFormatException", "IllegalArgumentException"], ["IllegalStateException", "RuntimeException"],
    ["ClassCastException", "RuntimeException"], ["NegativeArraySizeException", "RuntimeException"], ["UnsupportedOperationException", "RuntimeException"],
    ["NoSuchElementException", "RuntimeException", "java.util"], ["InputMismatchException", "NoSuchElementException", "java.util"],
    ["IOException", "Exception", "java.io"], ["ConcurrentModificationException", "RuntimeException", "java.util"], ["ArrayStoreException", "RuntimeException"], ["IllegalFormatException", "IllegalArgumentException", "java.util"], ["IllegalFormatConversionException", "IllegalFormatException", "java.util"], ["MissingFormatArgumentException", "IllegalFormatException", "java.util"], ["UnknownFormatConversionException", "IllegalFormatException", "java.util"], ["InterruptedException", "Exception"], ["Error", "Throwable"], ["StackOverflowError", "Error"], ["OutOfMemoryError", "Error"]];
  EXC.forEach(function (x) { LIB[x[0]] = { sup: x[1], ctors: ["()", "(String)"], m: [], imp: x[2] && x[2] !== "java.lang" ? x[2] : null, pkg: x[2] || "java.lang", exc: true }; });
  LIB.Throwable.exc = true;
  var GUI = D({ Component: 1, Container: 1, JComponent: 1, JFrame: 1, JPanel: 1, JLabel: 1, JTextField: 1, JButton: 1, JComboBox: 1, GridLayout: 1, FlowLayout: 1 });
  ["Integer", "Double", "Long", "Boolean", "Character"].forEach(function (k) { LIB[k].box = true; });

  function sig(s, cls) {
    var st = /^static /.test(s); if (st) s = s.slice(7);
    var th = null, ti = s.indexOf(" throws "); if (ti >= 0) { th = [s.slice(ti + 8)]; s = s.slice(0, ti); }
    var m = /^(\w*)\((.*)\)(?::(.+))?$/.exec(s);
    var ps = m[2] ? m[2].split(",") : [], va = false;
    if (ps.length && /\.\.\.$/.test(ps[ps.length - 1])) { va = true; ps[ps.length - 1] = ps[ps.length - 1].replace("...", "[]"); }
    return { name: m[1], ptypes: ps, ret: m[3] || "void", static: st, va: va, lib: true, cls: cls, throws: th || [] };
  }
  Object.keys(LIB).forEach(function (k) {
    var L = LIB[k]; L.name = k; L.lib = true;
    L.methods = D(); (L.m || []).forEach(function (s) { var g = sig(s, k); (L.methods[g.name] = L.methods[g.name] || []).push(g); });
    L.ctorSigs = (L.ctors || []).map(function (s) { return sig(s, k); });
    L.fieldT = D(L.f);
  });

  /* ======================= Prüfen (wie der Compiler) ======================= */
  function Checker(units) {
    this.units = units; this.errors = []; this.warnings = []; this.classes = D();
  }
  function suggest(name, list) {
    var low = name.toLowerCase(), best = null;
    list.forEach(function (x) {
      if (x === name) return;
      if (x.toLowerCase() === low) best = x;
      else if (!best && x.length > 2 && lev(x.toLowerCase(), low) <= (low.length > 5 ? 2 : 1)) best = x;
    });
    return best;
  }
  function lev(a, b) {
    var d = [], i, j; for (i = 0; i <= a.length; i++) d[i] = [i];
    for (j = 1; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  function deArg(ts) { return ts.length ? ts.join(", ") : "keine Argumente"; }

  Checker.prototype = {
    err: function (node, msg, de, file) {
      if (this.errors.length > 30) return;
      var f = file || (this.cur && this.cur.file) || "";
      for (var i = 0; i < this.errors.length; i++) if (this.errors[i].line === node.line && this.errors[i].file === f && this.errors[i].msg === msg) return;
      this.errors.push({ file: f, line: node.line || 0, col: node.col || 0, msg: msg, de: de || "" });
    },
    warn: function (node, de) { var f = (this.cur && this.cur.file) || ""; this.warnings.push({ file: f, line: node.line || 0, col: node.col || 0, msg: "Hinweis", de: de }); },
    cls: function (n) { return this.classes[n] || null; },
    known: function (n) { return !!(this.classes[n] || LIB[n]); },
    imported: function (n, file) {
      var L = LIB[n]; if (!L || !L.imp) return true;
      var imps = this.importsOf[file] || [];
      return imps.some(function (i) { return i === L.imp + "." + n || i === L.imp + ".*"; });
    },
    supOf: function (n) { var c = this.classes[n]; if (c) return c.sup || "Object"; var L = LIB[n]; return L ? L.sup : null; },
    isSub: function (a, b) {
      // a ist b oder Unterklasse/Implementierung von b
      if (a === b) return true;
      var seen = 0;
      var stack = [a];
      while (stack.length && seen++ < 50) {
        var x = stack.pop(); if (x === b) return true;
        var c = this.classes[x];
        if (c) { stack.push(c.sup || "Object"); (c.impls || []).forEach(function (i) { stack.push(i); }); }
        else if (LIB[x] && LIB[x].sup) stack.push(LIB[x].sup);
      }
      return b === "Object";
    },
    isRef: function (t) { return !isPrimT(t) && t !== "void"; },
    assignable: function (from, to, phase, constVal) {
      if (from === "?" || to === "?" || from === to) return true;
      if (to === "any") return from !== "void";
      if (from === "void") return false;
      if (from === "null") return this.isRef(to);
      if (isPrimT(from) && isPrimT(to)) {
        if (from === "boolean" || to === "boolean") return false;
        if (to === "char") return constVal !== undefined && from === "int" && constVal >= 0 && constVal <= 65535;
        if ((to === "byte" || to === "short") && constVal !== undefined && from === "int") return true;
        if (from === "char") return NUMRANK[to] >= 3;
        return NUMRANK[from] <= NUMRANK[to] && !(from === "char" && to === "short");
      }
      if (phase !== 1) {
        if (isPrimT(from) && !isPrimT(to)) return BOX[from] === to || to === "Object" || (to === "Number" && isNumT(from));
        if (!isPrimT(from) && isPrimT(to)) { var ub = UNBOX[from]; return !!ub && this.assignable(ub, to, 1); }
      }
      if (isPrimT(from) || isPrimT(to)) return false;
      if (isArr(from) || isArr(to)) {
        if (to === "Object") return true;
        if (!(isArr(from) && isArr(to))) return false;
        var ef = elemOf(from), et = elemOf(to);
        if (isPrimT(ef) || isPrimT(et)) return ef === et;
        return this.assignable(ef, et, 1);
      }
      var bf = baseOf(from), bt = baseOf(to);
      if (bf !== bt) return this.isSub(bf, bt);
      var af = targsOf(from), at = targsOf(to);
      if (!af.length || !at.length) return true;
      return af.join(",") === at.join(",");
    },
    typeOk: function (ty, node, file) {
      // prüft, ob ein Typ bekannt ist; liefert Typ-String
      var t = tstr(ty);
      var b = ty.n;
      if (PRIM[b] || b === "void" || b === "var") return t;
      if (b === "Integer" && false) return t;
      if (!this.known(b)) {
        var s = suggest(b, Object.keys(this.classes).concat(Object.keys(LIB), ["String", "int", "double", "boolean", "char"]));
        this.err(ty.line ? ty : node, "cannot find symbol\n  symbol:   class " + b, "Java kennt den Typ „" + b + "“ nicht." + (s ? " Meinten Sie „" + s + "“?" : b.toLowerCase() === "string" ? " Meinten Sie „String“ (mit großem S)?" : " Prüfen Sie die Schreibweise. Gibt es die Klasse im Projekt?"), file);
        return "?";
      }
      if (!ty.qual && !this.imported(b, file || this.cur.file)) {
        this.err(ty.line ? ty : node, "cannot find symbol\n  symbol:   class " + b, "Für „" + b + "“ fehlt ganz oben in der Datei: import " + LIB[b].imp + "." + b + ";", file);
      }
      if (b === "ArrayList" && (!ty.a || !ty.a.length) && !ty.diamond) this.warn(ty.line ? ty : node, "Geben Sie bei ArrayList den Typ der Elemente an, z. B. ArrayList<String>.");
      (ty.a || []).forEach(function (a) { if (PRIM[a.n] && !a.d) this.err(a.line ? a : node, "unexpected type\n  required: reference\n  found:    " + a.n, "In spitzen Klammern stehen keine einfachen Datentypen. Statt <" + a.n + "> schreiben Sie <" + BOX[a.n] + ">.", file); else this.typeOk(a, node, file); }, this);
      return t;
    },

    run: function () {
      var self = this; this.importsOf = {};
      // 1. Klassen sammeln
      this.units.forEach(function (u) {
        self.importsOf[u.file] = u.imports.map(function (i) { return i.name; });
        u.imports.forEach(function (i) {
          var parts = i.name.split("."), last = parts.pop(), pk = parts.join(".");
          var okPk = /^(java\.util|java\.io|javax\.swing|java\.lang|java\.awt|java\.awt\.event|java\.math|java\.text)$/.test(pk) || /^(java\.util|javax\.swing|java\.io|java\.lang|java\.awt|java\.awt\.event)$/.test(i.name.replace(/\.\*$/, ""));
          if (i.name === "java.swing.JOptionPane" || pk === "java.swing") self.err(i, "package java.swing does not exist", "Das Paket heißt javax.swing (mit x): import javax.swing.JOptionPane;", u.file);
          else if (/^Java\./.test(i.name) || /^java\.Util/.test(i.name)) self.err(i, "package " + pk + " does not exist", "Paketnamen schreibt man klein: import java.util.Scanner;", u.file);
          else if (!okPk) self.err(i, "package " + pk + " does not exist", "Dieses Paket gibt es nicht. Prüfen Sie die Schreibweise, z. B. import java.util.Scanner;", u.file);
          else if (last !== "*" && LIB[last] === undefined && !/^(java\.util\.(List|Map|HashMap|Collections)|java\.io\..*|java\.awt\.(?!event\.)\w+|java\.awt\.event\.(MouseListener|KeyListener|MouseEvent|KeyEvent|WindowAdapter|WindowEvent)|java\.text\..*|java\.math\..*)$/.test(i.name)) self.err(i, "cannot find symbol\n  symbol:   class " + last + "\n  location: package " + pk, "Die Klasse „" + last + "“ gibt es im Paket " + pk + " nicht. Prüfen Sie Groß- und Kleinschreibung (z. B. Scanner, ArrayList).", u.file);
        });
        u.classes.forEach(function (c) {
          if (self.classes[c.name] || (LIB[c.name] && !/^(Rechnung)$/.test(c.name) && (LIB[c.name].lib && ["String", "Object", "System", "Math", "Scanner", "ArrayList", "Integer", "Double"].indexOf(c.name) >= 0))) {
            self.err(c, "duplicate class: " + c.name, "Die Klasse " + c.name + " gibt es schon. Jede Klasse braucht einen eigenen Namen.", u.file); return;
          }
          c.file = u.file; self.classes[c.name] = c;
          c.fieldMap = D(); c.methodMap = D();
          c.fields.forEach(function (f) {
            if (c.fieldMap[f.name]) self.err(f, "variable " + f.name + " is already defined in class " + c.name, "Das Attribut " + f.name + " gibt es in der Klasse schon.", u.file);
            c.fieldMap[f.name] = f; if (c.iface) { f.mods.static = true; f.mods.final = true; }
          });
          c.methods.forEach(function (m) { (c.methodMap[m.name] = c.methodMap[m.name] || []).push(m); });
          if (c.sup === c.name) self.err(c, "cyclic inheritance involving " + c.name, "Eine Klasse kann nicht von sich selbst erben.", u.file);
        });
      });
      // 2. Signaturen auflösen
      Object.keys(this.classes).forEach(function (n) {
        var c = self.classes[n]; self.cur = c;
        if (c.sup) {
          if (!self.known(c.sup)) self.err(c, "cannot find symbol\n  symbol: class " + c.sup, "Die Oberklasse „" + c.sup + "“ gibt es nicht. Prüfen Sie die Schreibweise." + (suggest(c.sup, Object.keys(self.classes)) ? " Meinten Sie „" + suggest(c.sup, Object.keys(self.classes)) + "“?" : ""));
          else if (self.classes[c.sup] && self.classes[c.sup].iface) self.err(c, "no interface expected here", "Ein Interface wird mit implements eingebunden, nicht mit extends.");
          else if (c.sup === "String" || c.sup === "Math" || c.sup === "Integer") self.err(c, "cannot inherit from final " + c.sup, "Von " + c.sup + " kann man nicht erben.");
        }
        c.fields.forEach(function (f) { f.t = self.typeOk(f.type, f); });
        c.methods.forEach(function (m) { m.rt = m.ret.n === "void" ? "void" : self.typeOk(m.ret, m); m.ptypes = m.params.map(function (p) { return self.typeOk(p.type, p); }); m.va = m.params.length && m.params[m.params.length - 1].va; });
        c.ctors.forEach(function (k) { k.ptypes = k.params.map(function (p) { return self.typeOk(p.type, p); }); });
        // doppelte Methoden
        Object.keys(c.methodMap).forEach(function (mn) {
          var l = c.methodMap[mn];
          for (var i = 1; i < l.length; i++) for (var j = 0; j < i; j++) if (l[i].ptypes.join(",") === l[j].ptypes.join(",")) self.err(l[i], "method " + mn + "(" + l[i].ptypes.join(",") + ") is already defined in class " + c.name, "Die Methode " + mn + " mit diesen Parametern gibt es schon. Zwei Methoden dürfen nur denselben Namen haben, wenn sich die Parameter unterscheiden.");
        });
        for (var i = 1; i < c.ctors.length; i++) for (var j = 0; j < i; j++) if (c.ctors[i].ptypes.join(",") === c.ctors[j].ptypes.join(",")) self.err(c.ctors[i], "constructor " + c.name + "(" + c.ctors[i].ptypes.join(",") + ") is already defined in class " + c.name, "Diesen Konstruktor gibt es schon mit denselben Parametertypen.");
      });
      // 2b. implements: nur bekannte Interfaces (Version 12)
      Object.keys(this.classes).forEach(function (n) {
        var c = self.classes[n]; self.cur = c; if (c.iface) return;
        (c.impls || []).forEach(function (i) {
          if (self.classes[i]) { if (!self.classes[i].iface) self.err(c, "interface expected here", "Mit implements bindet man ein Interface ein. " + i + " ist eine Klasse – dafür schreibt man extends."); return; }
          var L = LIB[i];
          if (!L) { var sg = suggest(i, Object.keys(LIB).filter(function (k) { return LIB[k].iface; }).concat(Object.keys(self.classes))); self.err(c, "cannot find symbol\n  symbol: class " + i, "Das Interface „" + i + "“ gibt es nicht." + (sg ? " Meinten Sie „" + sg + "“?" : " Prüfen Sie die Schreibweise.")); return; }
          if (!L.iface) { self.err(c, "interface expected here", "Mit implements bindet man ein Interface ein. " + i + " ist eine Klasse."); return; }
          if (!self.imported(i, c.file)) self.err(c, "cannot find symbol\n  symbol: class " + i, "Für „" + i + "“ fehlt ganz oben in der Datei: import " + L.imp + "." + i + ";");
          (L.abs || []).forEach(function (sx) {
            var g = sig(sx, i);
            (c.methodMap[g.name] || []).forEach(function (m) {
              if (m.params.length === g.ptypes.length && !m.mods.public) self.err(m, g.name + "(" + g.ptypes.join(",") + ") in " + c.name + " cannot implement " + g.name + "(" + g.ptypes.join(",") + ") in " + i + "\n  attempting to assign weaker access privileges; was public", "Die Methode " + g.name + " muss public sein: public void " + g.name + "(" + g.ptypes.join(", ") + " e)");
            });
          });
        });
      });
      // 3. Vererbung: abstrakte Methoden, @Override
      Object.keys(this.classes).forEach(function (n) {
        var c = self.classes[n]; self.cur = c;
        c.methods.forEach(function (m) {
          if (m.mods.abstract && !c.abstract) self.err(m, c.name + " is not abstract and does not override abstract method " + m.name + "(" + m.ptypes.join(",") + ") in " + c.name, "Eine Klasse mit abstrakter Methode muss selbst abstract sein: public abstract class " + c.name + ".");
          if (m.mods.override && !self.findInSupers(c, m)) self.err(m, "method does not override or implement a method from a supertype", "@Override steht hier, aber keine Oberklasse hat eine Methode " + m.name + "(" + m.ptypes.join(", ") + "). Prüfen Sie Name, Groß-/Kleinschreibung und Parameter (z. B. toString, nicht tostring).");
          if (m.name === "main" && m.mods.static && m.mods.public && m.rt === "void") c.hasMain = m.ptypes.length === 1 && m.ptypes[0] === "String[]";
        });
        if (!c.abstract) {
          var miss = self.missingAbstract(c);
          if (miss) self.err(c, c.name + " is not abstract and does not override abstract method " + miss.name + "(" + miss.ptypes.join(",") + ") in " + miss.cls, miss.lib ? "Wer " + miss.cls + " mit implements einbindet, braucht die Methode public void " + miss.name + "(" + miss.ptypes.join(", ") + (miss.ptypes.length === 1 && miss.ptypes[0] === "ActionEvent" ? " e" : "") + ") – genau so geschrieben. Dort steht, was beim Klick passiert." : "Die Klasse " + c.name + " erbt die abstrakte Methode " + miss.name + "() von " + miss.cls + " und muss sie überschreiben (gleicher Name, gleiche Parameter).");
        }
      });
      // 4. Rümpfe prüfen
      Object.keys(this.classes).forEach(function (n) {
        var c = self.classes[n]; self.cur = c;
        c.fields.forEach(function (f) {
          if (!f.init) return;
          var ctx = self.ctx(c, null, !!f.mods.static);
          self.checkInit(f.init, f.t, ctx, f);
        });
        c.ctors.forEach(function (k) { self.checkBody(c, k, true); });
        if (!c.ctors.length && !c.iface) self.implicitSuper(c, { line: c.line, col: 1 });
        c.methods.forEach(function (m) { if (m.body) self.checkBody(c, m, false); });
      });
      return this;
    },
    findInSupers: function (c, m) {
      var n = c.sup || "Object", seen = 0;
      var names = [n].concat(c.impls || []);
      while (names.length && seen++ < 40) {
        var x = names.shift(), cc = this.classes[x];
        if (cc) {
          var l = cc.methodMap[m.name] || [];
          for (var i = 0; i < l.length; i++) if (l[i].ptypes.join(",") === m.ptypes.join(",")) return l[i];
          names.push(cc.sup || "Object"); (cc.impls || []).forEach(function (q) { names.push(q); });
        } else if (LIB[x]) {
          var ll = LIB[x].methods[m.name] || [];
          for (var j = 0; j < ll.length; j++) if (!ll[j].static && ll[j].ptypes.join(",") === m.ptypes.join(",")) return ll[j];
          if (LIB[x].sup) names.push(LIB[x].sup);
        }
      }
      return null;
    },
    missingAbstract: function (c) {
      // alle abstrakten Methoden der Oberklassen/Interfaces, die nirgends implementiert sind
      var chain = [], x = c, self = this, guard = 0;
      while (x && guard++ < 40) { chain.push(x); x = x.sup ? this.classes[x.sup] : null; }
      var impl = {};
      chain.forEach(function (k) { k.methods.forEach(function (m) { if (!m.mods.abstract && m.body) impl[m.name + "(" + m.ptypes.join(",") + ")"] = 1; }); });
      var abs = [];
      function collect(k, seen) {
        if (!k || seen[k.name]) return; seen[k.name] = 1;
        k.methods.forEach(function (m) { if (m.mods.abstract) abs.push(m); });
        if (k.sup) collect(self.classes[k.sup], seen);
        (k.impls || []).forEach(function (i) {
          if (self.classes[i]) { collect(self.classes[i], seen); return; }
          var L = LIB[i]; if (L && L.abs && !seen[i]) { seen[i] = 1; L.abs.forEach(function (sx) { var g = sig(sx, i); abs.push({ name: g.name, ptypes: g.ptypes, cls: i, lib: true }); }); }
        });
      }
      collect(c, {});
      for (var i = 0; i < abs.length; i++) if (!impl[abs[i].name + "(" + abs[i].ptypes.join(",") + ")"]) return abs[i];
      return null;
    },
    implicitSuper: function (c, node) {
      var sup = c.sup ? this.classes[c.sup] : null;
      if (!sup || !sup.ctors.length) return;
      var ok = sup.ctors.some(function (k) { return k.params.length === 0; });
      if (!ok) this.err(node, "constructor " + sup.name + " in class " + sup.name + " cannot be applied to given types;\n  required: " + sup.ctors[0].ptypes.join(",") + "\n  found:    no arguments",
        "Die Oberklasse " + sup.name + " hat keinen Konstruktor ohne Parameter. Rufen Sie in der ersten Zeile des Konstruktors super(…) mit passenden Werten auf.");
    },
    ctx: function (c, m, st) { return { cls: c, m: m, st: st, scopes: [D()], loops: 0, sw: 0, handled: [], da: D() }; },
    lookupLocal: function (ctx, n) { for (var i = ctx.scopes.length - 1; i >= 0; i--) if (ctx.scopes[i][n]) return ctx.scopes[i][n]; return null; },
    declare: function (ctx, n, t, node, init) {
      if (this.lookupLocal(ctx, n)) { this.err(node, "variable " + n + " is already defined in " + (ctx.m ? (ctx.m.kind === "ctor" ? "constructor " : "method ") + ctx.m.name + "(" + (ctx.m.ptypes || []).join(",") + ")" : "class " + ctx.cls.name), "Die Variable " + n + " gibt es hier schon. Wenn Sie nur einen neuen Wert speichern wollen, lassen Sie den Datentyp weg: " + n + " = …;"); return; }
      ctx.scopes[ctx.scopes.length - 1][n] = { t: t, line: node.line };
      if (init) ctx.da[n] = true; else delete ctx.da[n];
    },
    findField: function (cn, n) {
      var guard = 0;
      while (cn && guard++ < 40) {
        var c = this.classes[cn];
        if (c) { if (c.fieldMap[n]) return { f: c.fieldMap[n], owner: c }; for (var i = 0; i < (c.impls || []).length; i++) { var ic = this.classes[c.impls[i]]; if (ic && ic.fieldMap[n]) return { f: ic.fieldMap[n], owner: ic }; } cn = c.sup || "Object"; }
        else { var L = LIB[cn]; if (L && L.fieldT[n]) return { lib: true, t: L.fieldT[n], owner: L }; cn = L ? L.sup : null; }
      }
      return null;
    },
    methodsNamed: function (cn, n) {
      var out = [], guard = 0, seen = {}, q = [cn];
      while (q.length && guard++ < 60) {
        var x = q.shift(); if (!x || seen[x]) continue; seen[x] = 1;
        var c = this.classes[x];
        if (c) { (c.methodMap[n] || []).forEach(function (m) { out.push(m); }); q.push(c.sup || "Object"); (c.impls || []).forEach(function (i) { q.push(i); }); }
        else if (LIB[x]) { (LIB[x].methods[n] || []).forEach(function (m) { out.push(m); }); if (LIB[x].sup) q.push(LIB[x].sup); }
      }
      return out;
    },
    allMethodNames: function (cn) {
      var out = [], c, guard = 0;
      while (cn && guard++ < 40) { c = this.classes[cn]; if (c) { out = out.concat(Object.keys(c.methodMap)); cn = c.sup || "Object"; } else { var L = LIB[cn]; if (!L) break; out = out.concat(Object.keys(L.methods)); cn = L.sup; } }
      return out;
    },
    subst: function (t, recvT) {
      if (!recvT) return t;
      var ta = targsOf(recvT);
      if (t === "E") return ta[0] || "Object";
      if (t === "E[]") return (ta[0] || "Object") + "[]";
      return t;
    },
    pick: function (cands, ats, recvT, constVals) {
      var self = this;
      function app(m, phase) {
        var ps = m.ptypes.map(function (p) { return self.subst(p, recvT); });
        if (m.va) {
          if (ats.length < ps.length - 1) return false;
          for (var i = 0; i < ps.length - 1; i++) if (!self.assignable(ats[i], ps[i], phase, constVals[i])) return false;
          if (ats.length === ps.length && self.assignable(ats[ats.length - 1], ps[ps.length - 1], phase)) return true;
          var et = elemOf(ps[ps.length - 1]);
          for (var j = ps.length - 1; j < ats.length; j++) if (!self.assignable(ats[j], et, 2, constVals[j])) return false;
          return true;
        }
        if (ps.length !== ats.length) return false;
        for (var k = 0; k < ps.length; k++) if (!self.assignable(ats[k], ps[k], phase, constVals[k])) return false;
        return true;
      }
      var p1 = cands.filter(function (m) { return !m.va && app(m, 1); });
      if (p1.length) return this.mostSpecific(p1, recvT);
      var p2 = cands.filter(function (m) { return !m.va && app(m, 2); });
      if (p2.length) return this.mostSpecific(p2, recvT);
      var p3 = cands.filter(function (m) { return m.va && app(m, 2); });
      return p3[0] || null;
    },
    mostSpecific: function (l, recvT) {
      var self = this;
      if (l.length === 1) return l[0];
      // die erste, deren Parameter allen anderen zuweisbar sind
      for (var i = 0; i < l.length; i++) {
        var ok = true;
        for (var j = 0; j < l.length; j++) if (i !== j) {
          var a = l[i].ptypes, b = l[j].ptypes;
          for (var k = 0; k < a.length; k++) if (!self.assignable(self.subst(a[k], recvT), self.subst(b[k], recvT), 1)) { ok = false; break; }
          if (!ok) break;
        }
        if (ok) return l[i];
      }
      return l[0];
    },
    canAccess: function (ctx, mods, ownerName) {
      if (!mods || !mods.private) return true;
      return ctx.cls && ctx.cls.name === ownerName;
    },

    checkBody: function (c, m, isCtor) {
      var ctx = this.ctx(c, m, !!m.mods.static), self = this;
      ctx.ret = isCtor ? "void" : m.rt; ctx.ctor = isCtor;
      ctx.handled = (m.throws || []).slice();
      m.params.forEach(function (p, i) { self.declare(ctx, p.name, m.ptypes[i], p, true); });
      if (isCtor) {
        var first = m.body.body[0];
        var explicit = first && first.k === "expr" && first.e.k === "ctorcall";
        if (!explicit) self.implicitSuper(c, m);
        m.body.body.forEach(function (s, i) { if (i > 0 && s.k === "expr" && s.e.k === "ctorcall") self.err(s, "call to " + (s.e.sup ? "super" : "this") + " must be first statement in constructor", "super(…) bzw. this(…) muss die erste Anweisung im Konstruktor sein."); });
      }
      var can = this.block(m.body, ctx, true);
      if (!isCtor && m.rt !== "void" && can) this.err({ line: m.body.endLine, col: 1 }, "missing return statement", "Die Methode " + m.name + " verspricht einen Rückgabewert vom Typ " + m.rt + ", aber nicht jeder Weg endet mit return. Prüfen Sie, ob auch nach if/else oder nach der Schleife ein return steht.");
    },
    // liefert true, wenn der Block normal enden kann
    block: function (b, ctx, noScope) {
      if (!noScope) ctx.scopes.push(D());
      var can = true, reported = false;
      for (var i = 0; i < b.body.length; i++) {
        if (!can && !reported) { this.err(b.body[i], "unreachable statement", "Diese Zeile wird nie erreicht, weil vorher return, break, continue oder throw steht."); reported = true; }
        var r = this.stmt(b.body[i], ctx);
        if (!r) can = false;
      }
      if (!noScope) ctx.scopes.pop();
      return can;
    },
    daCopy: function (d) { var o = D(); for (var k in d) o[k] = d[k]; return o; },
    daMeet: function (a, b) { if (a === "ALL") return b; if (b === "ALL") return a; var o = D(); for (var k in a) if (b[k]) o[k] = true; return o; },
    sub: function (s, ctx) { ctx.scopes.push(D()); var r = this.stmt(s, ctx); ctx.scopes.pop(); return r; },
    cond: function (e, ctx, what) {
      var t = this.expr(e, ctx);
      if (t !== "?" && unbox(t) !== "boolean") {
        if (e.k === "assign" && e.op === "=") this.err(e, "incompatible types: " + t + " cannot be converted to boolean", "In der Bedingung steht = (Zuweisung). Zum Vergleichen schreibt man == (zwei Gleichheitszeichen).");
        else this.err(e, "incompatible types: " + t + " cannot be converted to boolean", "Die Bedingung " + (what || "") + "muss wahr oder falsch ergeben (boolean), z. B. gewicht <= 2.");
      }
    },
    stmt: function (s, ctx) {
      var self = this, can = true, d0, d1, d2;
      switch (s.k) {
        case "block": return this.block(s, ctx);
        case "empty": return true;
        case "local": {
          var t = s.type.n === "var" ? null : this.typeOk(s.type, s);
          s.decls.forEach(function (d) {
            var dt = t === null ? null : tstr(d.type);
            if (dt !== null && t === "?") dt = "?";
            if (d.init) {
              if (dt === null) { dt = self.expr(d.init, ctx); if (dt === "null") self.err(d, "cannot infer type for local variable " + d.name, "Bei var braucht Java einen Startwert mit erkennbarem Typ."); }
              else self.checkInit(d.init, dt, ctx, d);
            } else if (dt === null) self.err(d, "cannot infer type for local variable " + d.name, "Bei var braucht Java einen Startwert.");
            d.t = dt; self.declare(ctx, d.name, dt, d, !!d.init);
          });
          return true;
        }
        case "expr": {
          this.expr(s.e, ctx, true);
          return true;
        }
        case "if": {
          this.cond(s.cond, ctx, "bei if ");
          if (s.semi) this.warn({ line: s.semi }, "Direkt nach if (…) steht ein Semikolon. Dann gehört die nächste Anweisung nicht mehr zum if und wird immer ausgeführt.");
          d0 = this.daCopy(ctx.da);
          var c1 = this.sub(s.then, ctx); d1 = c1 ? ctx.da : "ALL";
          ctx.da = this.daCopy(d0);
          var c2 = true; d2 = ctx.da;
          if (s.els) { c2 = this.sub(s.els, ctx); d2 = c2 ? ctx.da : "ALL"; }
          var meet = this.daMeet(d1, d2); ctx.da = meet === "ALL" ? d0 : meet;
          return c1 || c2;
        }
        case "while": {
          this.cond(s.cond, ctx, "der Schleife ");
          if (s.semi) this.warn({ line: s.semi }, "Direkt nach while (…) steht ein Semikolon. Dann ist die Schleife leer und läuft womöglich endlos.");
          d0 = this.daCopy(ctx.da); ctx.loops++; var brk0 = ctx.brk; ctx.brk = false;
          this.sub(s.body, ctx); ctx.loops--; ctx.da = d0;
          var inf = this.isTrue(s.cond), hadBrk = ctx.brk; ctx.brk = brk0;
          return !(inf && !hadBrk);
        }
        case "do": {
          ctx.loops++; var brk1 = ctx.brk; ctx.brk = false;
          var cb = this.sub(s.body, ctx); ctx.loops--;
          this.cond(s.cond, ctx, "der Schleife ");
          var inf2 = this.isTrue(s.cond), hb2 = ctx.brk; ctx.brk = brk1;
          return !(inf2 && !hb2) && (cb || hb2 || true);
        }
        case "for": {
          ctx.scopes.push(D());
          s.init.forEach(function (x) { self.stmt(x, ctx); });
          if (s.cond) this.cond(s.cond, ctx, "der Schleife ");
          if (s.semi) this.warn({ line: s.semi }, "Direkt nach for (…) steht ein Semikolon. Dann ist die Schleife leer, und der Block darunter läuft nur einmal.");
          d0 = this.daCopy(ctx.da); ctx.loops++; var brk2 = ctx.brk; ctx.brk = false;
          this.sub(s.body, ctx);
          s.upd.forEach(function (x) { self.expr(x.e, ctx, true); });
          ctx.loops--; ctx.da = d0; ctx.scopes.pop();
          var inf3 = !s.cond || this.isTrue(s.cond), hb3 = ctx.brk; ctx.brk = brk2;
          return !(inf3 && !hb3);
        }
        case "foreach": {
          var et = this.expr(s.expr, ctx), it = "?";
          if (et !== "?") {
            if (isArr(et)) it = elemOf(et);
            else if (baseOf(et) === "ArrayList") it = targsOf(et)[0] || "Object";
            else this.err(s.expr, "for-each not applicable to expression type\n  required: array or java.lang.Iterable\n  found:    " + et, "Mit for (… : …) kann man nur Arrays und Listen durchlaufen.");
          }
          ctx.scopes.push(D());
          var vt = s.type.n === "var" ? it : this.typeOk(s.type, s);
          if (it !== "?" && vt !== "?" && !this.assignable(it, vt)) this.err(s, "incompatible types: " + it + " cannot be converted to " + vt, "Die Elemente sind vom Typ " + it + ". Die Schleifenvariable muss denselben Typ haben: for (" + it + " " + s.name + " : …).");
          s.vt = vt;
          this.declare(ctx, s.name, vt, s, true);
          d0 = this.daCopy(ctx.da); ctx.loops++; var brk3 = ctx.brk;
          this.sub(s.body, ctx); ctx.loops--; ctx.da = d0; ctx.brk = brk3;
          ctx.scopes.pop(); return true;
        }
        case "switch": {
          var st = this.expr(s.e, ctx), ust = unbox(st);
          if (st !== "?" && !(ust === "int" || ust === "char" || ust === "short" || ust === "byte" || st === "String")) this.err(s.e, "incompatible types: " + st + " cannot be converted to int", "switch geht mit int, char und String, nicht mit " + st + ". Für Bereiche (z. B. bis 2 kg) nehmen Sie if/else if.");
          var seen = {}, hasDef = false, anyCan = false, lastCan = true;
          d0 = this.daCopy(ctx.da); ctx.sw++; var brk4 = ctx.brk; ctx.brk = false;
          ctx.scopes.push(D());
          s.cases.forEach(function (c) {
            if (!c.labels) { if (hasDef) self.err(c, "duplicate default label", "default darf nur einmal vorkommen."); hasDef = true; }
            else c.labels.forEach(function (l) {
              var lt = self.expr(l, ctx);
              if (l.k !== "lit" && !(l.k === "un" && l.e.k === "lit") && !(l.k === "name" && l.ref === "field" && l.fin)) self.err(l, "constant expression required", "Nach case steht ein fester Wert (z. B. case 1: oder case \"S\":), keine Variable und keine Bedingung wie gewicht > 2.");
              else if (lt !== "?" && st !== "?" && !self.assignable(lt, ust === "char" ? "char" : st, 2, l.v)) self.err(l, "incompatible types: " + lt + " cannot be converted to " + st, "Der case-Wert passt nicht zum Typ im switch (" + st + ").");
              var key = JSON.stringify(l.v); if (l.k === "lit") { if (seen[key]) self.err(l, "duplicate case label", "Diesen case-Wert gibt es schon."); seen[key] = 1; }
            });
            ctx.da = self.daCopy(d0);
            var cc = true;
            if (s.arrow) { ctx.scopes.push(D()); c.body.forEach(function (b) { if (!self.stmt(b, ctx)) cc = false; }); ctx.scopes.pop(); if (cc) anyCan = true; }
            else { c.body.forEach(function (b) { if (!self.stmt(b, ctx)) cc = false; }); lastCan = cc; }
          });
          ctx.scopes.pop();
          ctx.sw--; var hb4 = ctx.brk; ctx.brk = brk4; ctx.da = d0;
          if (s.arrow) return !hasDef || anyCan || hb4;
          return !hasDef || lastCan || hb4;
        }
        case "return": {
          if (ctx.ret === undefined) { this.err(s, "return outside method", ""); return false; }
          if (s.e) {
            var rt = this.expr(s.e, ctx);
            if (ctx.ret === "void") this.err(s.e, "incompatible types: unexpected return value", ctx.ctor ? "Ein Konstruktor gibt nichts zurück. Lassen Sie return weg." : "Die Methode ist void und gibt nichts zurück. Entweder return weglassen oder den Rückgabetyp ändern (z. B. double statt void).");
            else if (!this.assignable(rt, ctx.ret, 2, s.e.v)) this.err(s.e, this.incompat(rt, ctx.ret), this.incompatDe(rt, ctx.ret, "Die Methode gibt " + ctx.ret + " zurück."));
          } else if (ctx.ret !== "void") this.err(s, "incompatible types: missing return value", "Die Methode muss einen Wert vom Typ " + ctx.ret + " zurückgeben: return …;");
          this.allDa(ctx);
          return false;
        }
        case "break":
          if (!ctx.loops && !ctx.sw) this.err(s, "break outside switch or loop", "break steht hier außerhalb einer Schleife oder eines switch.");
          ctx.brk = true; this.allDa(ctx); return false;
        case "continue":
          if (!ctx.loops) this.err(s, "continue outside of loop", "continue geht nur in Schleifen.");
          this.allDa(ctx); return false;
        case "throw": {
          var tt = this.expr(s.e, ctx);
          if (tt !== "?" && !this.isSub(baseOf(tt), "Throwable")) this.err(s.e, "incompatible types: " + tt + " cannot be converted to Throwable", "Nach throw steht eine Ausnahme, z. B. throw new IllegalArgumentException(\"…\");");
          else if (tt !== "?") this.checkThrown(tt, s, ctx);
          this.allDa(ctx); return false;
        }
        case "try": {
          var catchTypes = [];
          s.catches.forEach(function (c, i) {
            c.types.forEach(function (ty) {
              if (!self.known(ty)) self.err(c, "cannot find symbol\n  symbol:   class " + ty, "Die Ausnahme „" + ty + "“ gibt es nicht." + (suggest(ty, Object.keys(LIB)) ? " Meinten Sie „" + suggest(ty, Object.keys(LIB)) + "“?" : ""));
              else {
                if (!self.imported(ty, self.cur.file)) self.err(c, "cannot find symbol\n  symbol:   class " + ty, "Für " + ty + " fehlt oben: import " + LIB[ty].imp + "." + ty + ";");
                for (var q = 0; q < catchTypes.length; q++) if (self.isSub(ty, catchTypes[q])) self.err(c, "exception " + ty + " has already been caught", "Ein catch-Block weiter oben fängt " + ty + " schon ab (" + catchTypes[q] + " ist allgemeiner). Allgemeine Ausnahmen gehören nach unten.");
              }
            });
            catchTypes = catchTypes.concat(c.types);
          });
          var h0 = ctx.handled; ctx.handled = h0.concat(catchTypes);
          d0 = this.daCopy(ctx.da);
          var ct = this.block(s.block, ctx); var dTry = ct ? ctx.da : "ALL";
          ctx.handled = h0;
          var anyC = false, dC = dTry;
          s.catches.forEach(function (c) {
            ctx.da = self.daCopy(d0);
            ctx.scopes.push(D()); self.declare(ctx, c.name, c.types.length === 1 ? c.types[0] : "Exception", c, true);
            var cc2 = self.block(c.block, ctx); ctx.scopes.pop();
            if (cc2) { anyC = true; dC = self.daMeet(dC, ctx.da); }
          });
          ctx.da = dC === "ALL" ? d0 : dC;
          var fc = true; if (s.fin) fc = this.block(s.fin, ctx);
          return (ct || anyC) && fc;
        }
      }
      return true;
    },
    allLocals: function (ctx) { var o = D(); ctx.scopes.forEach(function (sc) { for (var k in sc) o[k] = 1; }); return o; },
    allDa: function (ctx) { ctx.da = D(); for (var k in this.allLocals(ctx)) ctx.da[k] = true; },
    isTrue: function (e) { while (e.k === "paren") e = e.e; return e.k === "lit" && e.v === true; },
    isChecked: function (t) { return this.isSub(t, "Throwable") && !this.isSub(t, "RuntimeException") && !this.isSub(t, "Error"); },
    checkThrown: function (t, node, ctx) {
      if (!this.isChecked(t)) return;
      var self = this;
      if (ctx.handled.some(function (h) { return self.isSub(t, h); })) return;
      this.err(node, "unreported exception " + t + "; must be caught or declared to be thrown", "Die Ausnahme " + t + " muss behandelt werden: entweder in try { … } catch (" + t + " e) { … } einschließen oder im Methodenkopf „throws " + t + "“ ergänzen.");
    },
    incompat: function (a, b) {
      if (isNumT(unbox(a)) && isNumT(unbox(b)) && NUMRANK[unbox(a)] > NUMRANK[unbox(b)]) return "incompatible types: possible lossy conversion from " + a + " to " + b;
      return "incompatible types: " + a + " cannot be converted to " + b;
    },
    incompatDe: function (a, b, pre) {
      pre = pre ? pre + " " : "";
      var ua = unbox(a), ub = unbox(b);
      if ((ua === "double" || ua === "float") && isIntT(ub)) return pre + "Eine Kommazahl (" + a + ") passt nicht in " + b + ". Deklarieren Sie die Variable als double, oder wandeln Sie bewusst um: (" + b + ") wert.";
      if (ua === "long" && ub === "int") return pre + "Ein long-Wert (z. B. von Math.round) passt nicht in int. Umwandeln mit (int).";
      if (a === "String" && isNumT(ub)) return pre + "Ein Text (String) ist keine Zahl. Umwandeln: " + (ub === "int" ? "Integer.parseInt(text)" : "Double.parseDouble(text)") + ". Oder ist die Variable falsch deklariert?";
      if (isNumT(ua) && b === "String") return pre + "Eine Zahl ist kein Text. Umwandeln: \"\" + zahl oder String.valueOf(zahl).";
      if (a === "char" && b === "String") return pre + "'x' ist ein einzelnes Zeichen (char). Text steht in doppelten Anführungszeichen: \"x\".";
      if (a === "String" && b === "char") return pre + "\"x\" ist Text (String). Ein einzelnes Zeichen (char) steht in einfachen Anführungszeichen: 'x'.";
      if (a === "boolean" || b === "boolean") return pre + "true/false (boolean) und Zahlen oder Text sind verschiedene Typen.";
      if (a === "void") return pre + "Die Methode gibt nichts zurück (void). Ihr Ergebnis kann man nicht speichern oder ausgeben.";
      return pre + "Ein Wert vom Typ " + a + " passt nicht zum Typ " + b + ".";
    },
    checkInit: function (init, t, ctx, node) {
      if (init.k === "arrinit") { this.arrInit(init, t, ctx); return; }
      var it = this.expr(init, ctx, false, t);
      if (init.k === "new" && init.type.diamond) init.t = t;
      if (!this.assignable(it, t, 2, this.constOf(init))) this.err(init, this.incompat(it, t), this.incompatDe(it, t));
    },
    constOf: function (e) { while (e.k === "paren") e = e.e; if (e.k === "lit") return e.v; if (e.k === "un" && e.op === "-" && e.e.k === "lit") return -e.e.v; return undefined; },
    arrInit: function (e, t, ctx) {
      if (t !== "?" && !isArr(t)) { this.err(e, "illegal initializer for " + t, "Werte in { } gehen nur bei Arrays, z. B. int[] zahlen = {1, 2, 3};"); return; }
      e.t = t; var et = t === "?" ? "?" : elemOf(t), self = this;
      e.els.forEach(function (x) { if (x.k === "arrinit") self.arrInit(x, et, ctx); else { var xt = self.expr(x, ctx); if (!self.assignable(xt, et, 2, self.constOf(x))) self.err(x, self.incompat(xt, et), self.incompatDe(xt, et, "Das Array enthält Werte vom Typ " + et + ".")); } });
    },

    /* ---- Ausdrücke prüfen: liefert den Typ als Text und merkt ihn in e.t ---- */
    expr: function (e, ctx, stmtLevel, expected) { var t = this.expr0(e, ctx, stmtLevel, expected); e.t = t; return t; },
    exprObj: function (e, ctx) {
      // wie expr, aber Klassennamen sind erlaubt (für Klasse.methode() und Klasse.ATTRIBUT)
      if (e.k === "name" && !this.lookupLocal(ctx, e.name) && !this.findFieldCtx(ctx, e.name)) {
        if (this.known(e.name)) {
          if (!this.imported(e.name, this.cur.file)) this.err(e, "cannot find symbol\n  symbol:   variable " + e.name, "Für „" + e.name + "“ fehlt ganz oben: import " + LIB[e.name].imp + "." + e.name + ";");
          e.ref = "class"; e.t = "class:" + e.name; return e.t;
        }
      }
      return this.expr(e, ctx);
    },
    findFieldCtx: function (ctx, n) { return ctx.cls && !ctx.cls.pad ? this.findField(ctx.cls.name, n) : null; },
    nameUnknown: function (e, ctx) {
      var cands = Object.keys(this.allLocals(ctx));
      if (ctx.cls && !ctx.cls.pad) { var cn = ctx.cls.name, g = 0; while (cn && g++ < 20) { var c = this.classes[cn]; if (!c) break; cands = cands.concat(Object.keys(c.fieldMap)); cn = c.sup; } }
      var s = suggest(e.name, cands.concat(Object.keys(this.classes), ["System", "String", "Math", "Scanner", "Integer", "Double"]));
      var de = "Java kennt „" + e.name + "“ hier nicht.";
      if (s) de += " Meinten Sie „" + s + "“? (Groß- und Kleinschreibung zählt.)";
      else if (/^(system|string|math|scanner)$/i.test(e.name)) de += " Klassennamen beginnen mit einem Großbuchstaben.";
      else de += " Ist die Variable deklariert (mit Datentyp)? Gilt sie hier noch? Eine Variable gilt nur in dem Block { }, in dem sie deklariert wurde.";
      this.err(e, "cannot find symbol\n  symbol:   variable " + e.name + (ctx.cls && !ctx.cls.pad ? "\n  location: class " + ctx.cls.name : ""), de);
    },
    expr0: function (e, ctx, stmtLevel, expected) {
      var self = this, t, l, r;
      switch (e.k) {
        case "lit": return e.t;
        case "paren": { var pt = this.expr(e.e, ctx, false, expected); e.v = e.e.v; return pt; }
        case "name": {
          var loc = this.lookupLocal(ctx, e.name);
          if (loc) {
            e.ref = "local";
            if (ctx.da && !ctx.da[e.name] && !e.lhs) this.err(e, "variable " + e.name + " might not have been initialized", "Die Variable " + e.name + " hat hier noch keinen Wert. Geben Sie ihr bei der Deklaration einen Startwert (z. B. " + (loc.t === "String" ? "String " + e.name + " = \"\";" : loc.t + " " + e.name + " = 0;") + ") oder weisen Sie ihr vorher sicher einen Wert zu.");
            return loc.t;
          }
          var f = this.findFieldCtx(ctx, e.name);
          if (f) {
            if (f.lib) { e.ref = "libfield"; e.owner = f.owner.name; return f.t; }
            e.ref = "field"; e.owner = f.owner.name; e.st = !!f.f.mods.static; e.fin = !!f.f.mods.final; e.fdecl = f.f;
            if (f.f.mods.private && f.owner.name !== ctx.cls.name) this.err(e, e.name + " has private access in " + f.owner.name, "Das Attribut " + e.name + " ist in der Oberklasse " + f.owner.name + " private. Die Unterklasse kommt nur über eine Methode (Getter) heran, oder das Attribut wird protected.");
            if (!e.st && ctx.st) this.err(e, "non-static variable " + e.name + " cannot be referenced from a static context", "main ist static und gehört zu keinem Objekt. Auf das Attribut " + e.name + " greifen Sie über ein Objekt zu: objekt." + e.name + " bzw. objekt.get…().");
            return f.f.t;
          }
          if (this.known(e.name)) { this.err(e, "cannot find symbol\n  symbol:   variable " + e.name, "„" + e.name + "“ ist ein Klassenname, keine Variable. Meinten Sie ein Objekt dieser Klasse?"); return "?"; }
          this.nameUnknown(e, ctx); return "?";
        }
        case "this":
          if (ctx.st) { this.err(e, "non-static variable this cannot be referenced from a static context", "In main (static) gibt es kein this. this gibt es nur in Methoden und Konstruktoren eines Objekts."); return "?"; }
          if (!ctx.cls || ctx.cls.pad) { this.err(e, "non-static variable this cannot be referenced from a static context", ""); return "?"; }
          return ctx.cls.name;
        case "super": this.err(e, "'.' expected", "Nach super folgt .methode() oder (…)."); return "?";
        case "field": {
          var ot;
          if (e.obj.k === "super") {
            if (ctx.st) { this.err(e, "non-static variable super cannot be referenced from a static context", ""); return "?"; }
            ot = ctx.cls.sup || "Object";
          } else ot = this.exprObj(e.obj, ctx);
          if (ot === "?") return "?";
          if (/^class:/.test(ot)) {
            var cn = ot.slice(6), sf = this.findField(cn, e.name);
            if (!sf) {
              var ms = this.methodsNamed(cn, e.name);
              this.err(e, "cannot find symbol\n  symbol:   variable " + e.name + "\n  location: class " + cn, ms.length ? "„" + e.name + "“ ist eine Methode. Methoden brauchen runde Klammern: " + e.name + "()." : "Die Klasse " + cn + " hat kein Attribut „" + e.name + "“." + (cn === "System" && /^(Out|OUT)$/.test(e.name) ? " Es heißt System.out (klein)." : ""));
              return "?";
            }
            if (sf.lib) { e.kind = "lib"; e.owner = sf.owner.name; return sf.t; }
            if (!sf.f.mods.static) { this.err(e, "non-static variable " + e.name + " cannot be referenced from a static context", "„" + e.name + "“ gehört zu einem Objekt, nicht zur Klasse. Zugriff über ein Objekt: objekt." + e.name + "."); return "?"; }
            if (!this.canAccess(ctx, sf.f.mods, sf.owner.name) && sf.f.mods.private) this.err(e, e.name + " has private access in " + sf.owner.name, "Das Attribut ist private.");
            e.kind = "static"; e.owner = sf.owner.name; e.fin = !!sf.f.mods.final; e.fdecl = sf.f; return sf.f.t;
          }
          if (isArr(ot)) {
            if (e.name === "length") { e.kind = "len"; return "int"; }
            this.err(e, "cannot find symbol\n  symbol:   variable " + e.name, "Ein Array hat nur das Attribut length.");
            return "?";
          }
          if (isPrimT(ot)) { this.err(e, ot + " cannot be dereferenced", "Bei einfachen Datentypen (" + ot + ") gibt es keine Attribute und Methoden mit Punkt."); return "?"; }
          var b = baseOf(ot), ff = this.findField(b, e.name);
          if (!ff || ff.lib) {
            var hint = "Die Klasse " + b + " hat kein Attribut „" + e.name + "“.";
            if (e.name === "length" && b === "String") hint = "Bei Texten (String) ist length eine Methode: " + "text.length() mit Klammern.";
            else if (e.name === "length" && b === "ArrayList") hint = "Bei einer ArrayList heißt es size(): liste.size().";
            else if (e.name === "size" && b === "ArrayList") hint = "size ist eine Methode: liste.size() mit Klammern.";
            else if (this.methodsNamed(b, e.name).length) hint = "„" + e.name + "“ ist eine Methode. Methoden brauchen runde Klammern: " + e.name + "().";
            else { var s2 = suggest(e.name, this.classes[b] ? Object.keys(this.classes[b].fieldMap) : []); if (s2) hint += " Meinten Sie „" + s2 + "“?"; }
            this.err(e, "cannot find symbol\n  symbol:   variable " + e.name + "\n  location: variable of type " + ot, hint);
            return "?";
          }
          if (!this.canAccess(ctx, ff.f.mods, ff.owner.name)) {
            var cap = e.name.charAt(0).toUpperCase() + e.name.slice(1), self0 = this;
            var gs = (ff.f.t === "boolean" ? ["is" + cap] : []).concat(["get" + cap]);
            var hasG = gs.filter(function (g) { return self0.methodsNamed(ff.owner.name, g).length; })[0], gn = hasG || "get" + cap;
            this.err(e, e.name + " has private access in " + ff.owner.name, "Das Attribut " + e.name + " ist private (Datenkapselung). Von außerhalb der Klasse " + ff.owner.name + " geht der Zugriff nur über öffentliche Methoden" + (hasG ? ", hier: " + gn + "()." : ". Die Klasse " + ff.owner.name + " hat dafür noch keine get-Methode – Sie könnten " + gn + "() ergänzen."));
          }
          e.kind = ff.f.mods.static ? "static" : "inst"; e.owner = ff.owner.name; e.fin = !!ff.f.mods.final; e.fdecl = ff.f;
          return ff.f.t;
        }
        case "index": {
          var at = this.expr(e.a, ctx), it = this.expr(e.i, ctx);
          if (it !== "?" && !this.assignable(it, "int", 2)) this.err(e.i, this.incompat(it, "int"), "Der Index in [ ] ist eine ganze Zahl (int).");
          if (at === "?") return "?";
          if (!isArr(at)) { this.err(e, "array required, but " + at + " found", baseOf(at) === "ArrayList" ? "Bei einer ArrayList greifen Sie mit get(i) zu, nicht mit [i]." : baseOf(at) === "String" ? "Ein einzelnes Zeichen eines Textes holen Sie mit charAt(i)." : "Eckige Klammern [ ] gibt es nur bei Arrays."); return "?"; }
          return elemOf(at);
        }
        case "un": {
          t = this.expr(e.e, ctx); if (t === "?") return "?";
          var ut = unbox(t);
          if (e.op === "!") { if (ut !== "boolean") { this.err(e, "bad operand type " + t + " for unary operator '!'", "! (nicht) geht nur bei true/false."); return "?"; } return "boolean"; }
          if (!isNumT(ut)) { this.err(e, "bad operand type " + t + " for unary operator '" + e.op + "'", "Das Vorzeichen geht nur bei Zahlen."); return "?"; }
          if (e.op === "~" && !isIntT(ut)) { this.err(e, "bad operand type " + t + " for unary operator '~'", ""); return "?"; }
          var pr = binNum(ut, "int"); if (e.e.k === "lit") e.v = e.op === "-" ? -e.e.v : e.e.v; return pr;
        }
        case "preinc": case "inc": {
          t = this.expr(e.e, ctx);
          if (t !== "?" && !isNumT(unbox(t))) { this.err(e, "bad operand type " + t + " for unary operator '" + e.op + "'", "++ und -- gehen nur bei Zahlen."); return "?"; }
          this.checkFinal(e.e, ctx);
          return t;
        }
        case "bin": return this.binary(e, ctx);
        case "cond": {
          this.cond(e.c, ctx, "vor ? ");
          var a = this.expr(e.a, ctx), bb = this.expr(e.b, ctx);
          if (a === "?" || bb === "?") return "?";
          if (a === bb) return a;
          if (isNumT(unbox(a)) && isNumT(unbox(bb))) return binNum(a, bb);
          if (a === "null") return bb; if (bb === "null") return a;
          if (this.assignable(a, bb)) return bb; if (this.assignable(bb, a)) return a;
          return "Object";
        }
        case "cast": {
          var ct = this.typeOk(e.type, e), xt = this.expr(e.e, ctx);
          if (ct === "?" || xt === "?") return ct;
          var uc = unbox(ct), ux = unbox(xt);
          if (isPrimT(ct)) {
            if (ct === "boolean" ? ux !== "boolean" : !isNumT(ux)) this.err(e, "incompatible types: " + xt + " cannot be converted to " + ct, xt === "String" ? "Text lässt sich nicht mit (" + ct + ") umwandeln. Nehmen Sie " + (ct === "int" ? "Integer.parseInt(text)" : "Double.parseDouble(text)") + "." : "Diese Umwandlung ist nicht möglich.");
            return ct;
          }
          if (isPrimT(xt)) { if (BOX[xt] !== ct && ct !== "Object" && ct !== "Number") this.err(e, "incompatible types: " + xt + " cannot be converted to " + ct, "Diese Umwandlung ist nicht möglich."); return ct; }
          if (!this.assignable(xt, ct) && !this.assignable(ct, xt)) this.err(e, "incompatible types: " + xt + " cannot be converted to " + ct, "Zwischen " + xt + " und " + ct + " gibt es keine Vererbungsbeziehung, deshalb geht die Umwandlung nicht.");
          return ct;
        }
        case "instanceof": {
          var vt = this.expr(e.e, ctx), tt = this.typeOk(e.type, e);
          if (vt !== "?" && isPrimT(vt)) this.err(e, "unexpected type\n  required: reference\n  found:    " + vt, "instanceof geht nur bei Objekten.");
          else if (vt !== "?" && tt !== "?" && !this.assignable(vt, tt) && !this.assignable(tt, vt)) this.err(e, "incompatible types: " + vt + " cannot be converted to " + tt, "Ein " + vt + " kann nie ein " + tt + " sein.");
          if (e.bind) this.declare(ctx, e.bind, tt, e, true);
          return "boolean";
        }
        case "assign": return this.assignment(e, ctx, stmtLevel);
        case "new": return this.newObj(e, ctx, expected);
        case "newarr": {
          var nt = this.typeOk(e.type, e);
          e.dims.forEach(function (d) { var dt = self.expr(d, ctx); if (dt !== "?" && !self.assignable(dt, "int", 2)) self.err(d, self.incompat(dt, "int"), "Die Größe eines Arrays ist eine ganze Zahl (int)."); });
          if (e.type.a && e.type.a.length) this.err(e, "generic array creation", "Arrays von generischen Typen gehen nicht. Nehmen Sie eine ArrayList.");
          return nt;
        }
        case "arrinit": { var t2 = this.typeOk(e.type, e); this.arrInit(e, t2, ctx); return t2; }
        case "call": return this.call(e, ctx);
        case "ctorcall": {
          if (!ctx.ctor) { this.err(e, "call to " + (e.sup ? "super" : "this") + " must be first statement in constructor", e.sup ? "super(…) ruft den Konstruktor der Oberklasse auf und steht nur in der ersten Zeile eines Konstruktors." : ""); return "void"; }
          var ats = e.args.map(function (a) { return self.expr(a, ctx); }), consts = e.args.map(function (a) { return self.constOf(a); });
          var target = e.sup ? (ctx.cls.sup || "Object") : ctx.cls.name;
          var tc = this.classes[target];
          if (!tc) { var L = LIB[target]; if (L) { var pk = this.pick(L.ctorSigs, ats, null, consts); if (!pk && L.ctorSigs.length) this.err(e, "constructor " + target + " cannot be applied to given types", "Der Konstruktor von " + target + " passt nicht zu den Argumenten."); e.ctor = pk; e.libCls = target; } return "void"; }
          var cs = tc.ctors.length ? tc.ctors : [{ params: [], ptypes: [], implicit: true }];
          var pick = this.pick(cs, ats, null, consts);
          if (!pick) this.err(e, "constructor " + target + " in class " + target + " cannot be applied to given types;\n  required: " + (cs[0].ptypes.join(",") || "no arguments") + "\n  found:    " + (ats.join(",") || "no arguments"),
            "Der Konstruktor von " + target + " erwartet (" + deArg(cs[0].ptypes) + "), bekommt aber (" + deArg(ats) + "). Prüfen Sie Anzahl, Reihenfolge und Datentypen.");
          e.ctor = pick; e.target = target;
          return "void";
        }
      }
      return "?";
    },
    checkFinal: function (l, ctx) {
      var d = l.fdecl || null;
      if (d && d.mods.final && !(ctx.ctor && !d.mods.static && (l.k === "name" || (l.k === "field" && l.obj.k === "this")))) this.err(l, "cannot assign a value to final variable " + d.name, "Das Attribut " + d.name + " ist final (eine Konstante) und kann nicht geändert werden.");
    },
    assignment: function (e, ctx, stmtLevel) {
      var lt, rt, l = e.l;
      if (e.op === "=") {
        if (l.k === "name") l.lhs = true;
        lt = this.expr(l, ctx);
        rt = this.expr(e.r, ctx, false, lt);
        if (e.r.k === "new" && e.r.type.diamond && lt !== "?") e.r.t = lt;
        if (lt !== "?" && rt !== "?" && !this.assignable(rt, lt, 2, this.constOf(e.r))) this.err(e.r, this.incompat(rt, lt), this.incompatDe(rt, lt));
        if (l.k === "name" && l.ref === "local") ctx.da[l.name] = true;
        this.checkFinal(l, ctx);
        if (!stmtLevel && !e.paren && ctx.inCond) { }
        return lt;
      }
      lt = this.expr(l, ctx); rt = this.expr(e.r, ctx);
      this.checkFinal(l, ctx);
      if (lt === "?" || rt === "?") return lt;
      if (e.op === "+=" && lt === "String") { if (rt === "void") this.err(e.r, "'void' type not allowed here", ""); return lt; }
      var op = e.op.slice(0, -1), ul = unbox(lt), ur = unbox(rt);
      if (/^[-+*\/%]$/.test(op)) { if (!isNumT(ul) || !isNumT(ur)) this.err(e, "bad operand types for binary operator '" + op + "'", "Rechnen geht nur mit Zahlen. Links steht " + lt + ", rechts " + rt + "."); }
      else if (/^[&|^]$/.test(op)) { if (!((ul === "boolean" && ur === "boolean") || (isIntT(ul) && isIntT(ur)))) this.err(e, "bad operand types for binary operator '" + op + "'", ""); }
      else if (!(isIntT(ul) && isIntT(ur))) this.err(e, "bad operand types for binary operator '" + op + "'", "");
      return lt;
    },
    binary: function (e, ctx) {
      var l = this.expr(e.l, ctx), r = this.expr(e.r, ctx), op = e.op;
      if (l === "?" || r === "?") return op === "==" || op === "!=" || op === "<" || op === ">" || op === "<=" || op === ">=" || op === "&&" || op === "||" ? "boolean" : "?";
      var ul = unbox(l), ur = unbox(r);
      if (l === "void" || r === "void") { this.err(l === "void" ? e.l : e.r, "'void' type not allowed here", "Diese Methode gibt nichts zurück (void). Ihr Ergebnis kann man nicht weiterverwenden – rufen Sie sie als eigene Anweisung auf."); return "?"; }
      var bad = function (self, de) { self.err(e, "bad operand types for binary operator '" + op + "'\n  first type:  " + l + "\n  second type: " + r, de || "Der Operator " + op + " passt nicht zu " + l + " und " + r + "."); return "?"; };
      switch (op) {
        case "+":
          if (l === "String" || r === "String") return "String";
          if (isNumT(ul) && isNumT(ur)) return binNum(ul, ur);
          return bad(this, (ul === "boolean" || ur === "boolean") ? "Mit true/false kann man nicht rechnen." : "");
        case "-": case "*": case "/": case "%":
          if (isNumT(ul) && isNumT(ur)) {
            if (op === "/" && isIntT(ul) && isIntT(ur) && e.r.k === "lit" && e.r.v === 0) this.warn(e, "Division durch 0 bei ganzen Zahlen führt zu einer ArithmeticException.");
            return binNum(ul, ur);
          }
          return bad(this, l === "String" || r === "String" ? "Mit Text (String) kann man nicht rechnen. Umwandeln mit Integer.parseInt(…) oder Double.parseDouble(…)." : "Rechnen geht nur mit Zahlen.");
        case "<": case ">": case "<=": case ">=":
          if (isNumT(ul) && isNumT(ur)) return "boolean";
          return bad(this, l === "String" && r === "String" ? "Texte vergleicht man nicht mit " + op + ". Nehmen Sie compareTo(…) bzw. equals(…)." : (ul === "boolean" || ur === "boolean") ? "Zwei Vergleiche verbindet man mit && oder ||, z. B. gewicht > 2 && gewicht <= 10." : "");
        case "==": case "!=":
          if (isNumT(ul) && isNumT(ur)) return "boolean";
          if (ul === "boolean" && ur === "boolean") return "boolean";
          if (l === "null" || r === "null") { if (isPrimT(l) || isPrimT(r)) return bad(this, "Einfache Datentypen können nicht null sein."); return "boolean"; }
          if (!isPrimT(l) && !isPrimT(r)) {
            if (!this.assignable(l, r) && !this.assignable(r, l)) { this.err(e, "incomparable types: " + l + " and " + r, "Werte vom Typ " + l + " und " + r + " kann man nicht vergleichen."); return "boolean"; }
            if (l === "String" && r === "String") this.warn(e, "Texte vergleichen Sie mit equals: text.equals(\"…\"). == prüft nur, ob es genau dasselbe Objekt ist – bei Eingaben über die Tastatur ist das nie der Fall.");
            return "boolean";
          }
          return bad(this, (l === "String" || r === "String") ? "Text und Zahl kann man nicht vergleichen. Ist ein Wert in Anführungszeichen, der keine sein sollte?" : (l === "char" || r === "char") ? "" : "Diese Werte kann man nicht vergleichen.");
        case "&&": case "||":
          if (ul === "boolean" && ur === "boolean") return "boolean";
          return bad(this, op + " verbindet zwei Bedingungen, die jeweils true oder false ergeben, z. B. (gewicht > 2 && gewicht <= 10).");
        case "&": case "|": case "^":
          if (ul === "boolean" && ur === "boolean") return "boolean";
          if (isIntT(ul) && isIntT(ur)) return binNum(ul, ur);
          return bad(this);
        case "<<": case ">>": case ">>>":
          if (isIntT(ul) && isIntT(ur)) return binNum(ul, "int");
          return bad(this);
      }
      return "?";
    },
    newObj: function (e, ctx, expected) {
      var self = this, n = e.type.n;
      var ats = e.args.map(function (a) { return self.expr(a, ctx); }), consts = e.args.map(function (a) { return self.constOf(a); });
      if (!this.known(n)) {
        var s = suggest(n, Object.keys(this.classes).concat(Object.keys(LIB)));
        this.err(e.type, "cannot find symbol\n  symbol:   class " + n, "Die Klasse „" + n + "“ gibt es nicht." + (s ? " Meinten Sie „" + s + "“?" : " Prüfen Sie die Schreibweise (Groß-/Kleinschreibung) und ob die Klasse im Projekt ist."));
        return "?";
      }
      var t = this.typeOk(e.type, e);
      if (e.type.diamond) { if (expected && baseOf(expected) === n) t = expected; else t = n + "<Object>"; }
      var c = this.classes[n];
      if (c) {
        if (c.abstract) { this.err(e, n + " is abstract; cannot be instantiated", c.iface ? "Von einem Interface kann man keine Objekte erzeugen." : "Von der abstrakten Klasse " + n + " kann man keine Objekte erzeugen. Erzeugen Sie ein Objekt einer Unterklasse."); return t; }
        var cs = c.ctors.length ? c.ctors : [{ params: [], ptypes: [], implicit: true, mods: {} }];
        var pk = this.pick(cs, ats, null, consts);
        if (!pk) {
          var bestDe = cs.length === 1 ? "Der Konstruktor von " + n + " erwartet (" + deArg(cs[0].ptypes) + "), bekommt aber (" + deArg(ats) + ")." : "Keiner der Konstruktoren von " + n + " passt zu (" + deArg(ats) + "). Vorhanden: " + cs.map(function (k) { return n + "(" + k.ptypes.join(", ") + ")"; }).join(", ") + ".";
          if (cs.length === 1 && cs[0].ptypes.length === ats.length) {
            for (var i = 0; i < ats.length; i++) if (!this.assignable(ats[i], cs[0].ptypes[i], 2, consts[i])) { bestDe += " Das " + (i + 1) + ". Argument ist " + ats[i] + ", erwartet wird " + cs[0].ptypes[i] + "."; break; }
          } else if (cs.length === 1) bestDe += " Die Anzahl der Argumente stimmt nicht.";
          this.err(e, "constructor " + n + " in class " + n + " cannot be applied to given types;\n  required: " + (cs[0].ptypes.join(",") || "no arguments") + "\n  found:    " + (ats.join(",") || "no arguments"), bestDe);
        } else if (pk.mods && pk.mods.private && ctx.cls.name !== n) this.err(e, n + "(" + pk.ptypes.join(",") + ") has private access in " + n, "Dieser Konstruktor ist private.");
        e.ctor = pk; e.user = true;
        return t;
      }
      var L = LIB[n];
      if (!L.ctorSigs.length) { this.err(e, n + " cannot be instantiated", "Von " + n + " erzeugt man keine Objekte mit new."); return t; }
      var pl = this.pick(L.ctorSigs, ats, t, consts);
      if (!pl) this.err(e, "constructor " + n + " cannot be applied to given types;\n  found:    " + (ats.join(",") || "no arguments"), n === "Scanner" ? "Ein Scanner für die Tastatur entsteht mit new Scanner(System.in)." : "Die Argumente passen nicht zum Konstruktor von " + n + ".");
      e.ctor = pl; e.lib = n;
      return t;
    },
    call: function (e, ctx) {
      var self = this, ats = e.args.map(function (a) { return self.expr(a, ctx); }), consts = e.args.map(function (a) { return self.constOf(a); });
      var cands, recvT = null, where, isStatic = false, sup = false;
      if (e.obj === null) {
        where = ctx.cls && !ctx.cls.pad ? ctx.cls.name : null;
        cands = where ? this.methodsNamed(where, e.name) : [];
        if (!cands.length) {
          var de = "Die Methode " + e.name + "(…) gibt es " + (where ? "in der Klasse " + where : "hier") + " nicht.";
          if (/^(println|print|printf)$/.test(e.name)) de = "Ausgaben schreibt man mit System.out." + e.name + "(…).";
          else {
            var other = Object.keys(this.classes).filter(function (cn) { return self.classes[cn].methodMap[e.name]; });
            if (other.length) de += " Sie gehört zur Klasse " + other[0] + ". Rufen Sie sie über ein Objekt auf: objekt." + e.name + "(…).";
            else if (where) { var s = suggest(e.name, this.allMethodNames(where)); if (s) de += " Meinten Sie „" + s + "“?"; }
          }
          this.err(e, "cannot find symbol\n  symbol:   method " + e.name + "(" + ats.join(",") + ")" + (where ? "\n  location: class " + where : ""), de);
          return "?";
        }
      } else if (e.obj.k === "super") {
        if (ctx.st) { this.err(e, "non-static variable super cannot be referenced from a static context", ""); return "?"; }
        where = ctx.cls.sup || "Object"; cands = this.methodsNamed(where, e.name); sup = true;
        if (!cands.length) { this.err(e, "cannot find symbol\n  symbol: method " + e.name + "(" + ats.join(",") + ")", "Die Oberklasse " + where + " hat keine Methode " + e.name + "."); return "?"; }
      } else {
        var ot = this.exprObj(e.obj, ctx);
        if (ot === "?") return "?";
        if (/^class:/.test(ot)) { where = ot.slice(6); isStatic = true; }
        else if (isPrimT(ot)) {
          this.err(e, ot + " cannot be dereferenced", "Bei einfachen Datentypen (" + ot + ") gibt es keine Methoden." + (e.name === "equals" ? " Zahlen vergleicht man mit ==." : e.name === "length" ? "" : ""));
          return "?";
        } else if (ot === "null") { this.err(e, "<null> cannot be dereferenced", ""); return "?"; }
        else if (isArr(ot)) {
          this.err(e, "cannot find symbol\n  symbol:   method " + e.name + "()", e.name === "length" ? "Bei Arrays ist length ein Attribut ohne Klammern: zahlen.length." : e.name === "size" ? "Bei Arrays heißt es zahlen.length (ohne Klammern)." : "Arrays haben keine Methode " + e.name + ". Hilfen gibt es in der Klasse Arrays, z. B. Arrays.toString(zahlen).");
          return "?";
        } else { where = baseOf(ot); recvT = ot; }
        cands = this.methodsNamed(where, e.name);
        if (!cands.length) {
          var de2 = "Die Klasse " + where + " hat keine Methode „" + e.name + "“.";
          if (where === "ArrayList" && e.name === "length") de2 = "Bei einer ArrayList heißt es size().";
          else if (where === "String" && e.name === "size") de2 = "Bei Texten heißt es length().";
          else if (where === "ArrayList" && /^(length|count)$/.test(e.name)) de2 = "Die Anzahl der Elemente liefert size().";
          else if (where === "Scanner" && /^next(String|Text)$/.test(e.name)) de2 = "Text liest der Scanner mit nextLine() (ganze Zeile) oder next() (ein Wort).";
          else if (where === "Scanner" && /^nextint$/i.test(e.name)) de2 = "Es heißt nextInt() mit großem I.";
          else if (where === "PrintStream" && /^(printLn|Println|printline|printl)$/i.test(e.name)) de2 = "Es heißt println (mit kleinem l und n am Ende).";
          else { var s3 = suggest(e.name, this.allMethodNames(where)); if (s3) de2 += " Meinten Sie „" + s3 + "“?"; else if (this.findField(where, e.name)) de2 = "„" + e.name + "“ ist ein Attribut, keine Methode. Lassen Sie die Klammern weg (oder nutzen Sie einen Getter)."; }
          this.err(e, "cannot find symbol\n  symbol:   method " + e.name + "(" + ats.join(",") + ")\n  location: " + (isStatic ? "class " : "variable of type ") + (recvT || where), de2);
          return "?";
        }
      }
      var pick = this.pick(cands, ats, recvT, consts);
      if (!pick) {
        var c0 = cands[0], ps = c0.ptypes.map(function (p) { return self.subst(p, recvT); });
        var de3 = cands.length === 1 ? "Die Methode " + e.name + " erwartet (" + deArg(ps) + "), bekommt aber (" + deArg(ats) + ")." : "Keine Variante von " + e.name + " passt zu (" + deArg(ats) + "). Möglich: " + cands.map(function (m) { return e.name + "(" + m.ptypes.map(function (p) { return self.subst(p, recvT); }).join(", ") + ")"; }).join(", ") + ".";
        if (cands.length === 1 && ps.length === ats.length) { for (var i = 0; i < ats.length; i++) if (!this.assignable(ats[i], ps[i], 2, consts[i])) { de3 += " Das " + (i + 1) + ". Argument ist " + ats[i] + ", erwartet wird " + ps[i] + "."; if (ats[i] === "String" && isNumT(ps[i])) de3 += " Steht eine Zahl in Anführungszeichen?"; if (ps[i] === "ActionListener" && this.classes[baseOf(ats[i])]) de3 = "Das Objekt " + (e.args[i] && e.args[i].k === "this" ? "this" : "") + " soll auf Klicks hören. Dafür braucht die Klasse " + baseOf(ats[i]) + " im Kopf implements ActionListener und die Methode public void actionPerformed(ActionEvent e)."; break; } }
        else if (cands.length === 1) de3 += ps.length > ats.length ? " Es fehlen Argumente in den Klammern." : " Es sind zu viele Argumente.";
        this.err(e, "method " + e.name + " in " + (cands[0].lib ? "class " : "class ") + (cands[0].cls || where) + " cannot be applied to given types;\n  required: " + (ps.join(",") || "no arguments") + "\n  found:    " + (ats.join(",") || "no arguments"), de3);
        return "?";
      }
      var mst = pick.lib ? pick.static : !!pick.mods.static;
      if (isStatic && !mst) { this.err(e, "non-static method " + e.name + "(" + pick.ptypes.join(",") + ") cannot be referenced from a static context", "Die Methode " + e.name + " gehört zu einem Objekt. Erzeugen Sie zuerst ein Objekt und rufen Sie sie darüber auf: objekt." + e.name + "(…)."); return "?"; }
      if (e.obj === null && !mst && ctx.st) { this.err(e, "non-static method " + e.name + "(" + pick.ptypes.join(",") + ") cannot be referenced from a static context", "main ist static und gehört zu keinem Objekt. Rufen Sie " + e.name + "(…) über ein Objekt auf: objekt." + e.name + "(…)."); return "?"; }
      if (!pick.lib && pick.mods.private && (!ctx.cls || ctx.cls.name !== pick.cls)) { this.err(e, e.name + "(" + pick.ptypes.join(",") + ") has private access in " + pick.cls, "Die Methode " + e.name + " ist private und nur innerhalb der Klasse " + pick.cls + " aufrufbar."); }
      if (!pick.lib && pick.mods.abstract && sup) this.err(e, "abstract method " + e.name + "() in " + pick.cls + " cannot be accessed directly", "Die Methode ist in der Oberklasse abstrakt und hat keinen Rumpf.");
      (pick.throws || []).forEach(function (x) { self.checkThrown(x, e, ctx); });
      e.m = pick; e.st = mst; e.sup = sup; e.recvT = recvT; e.where = where;
      var rt = pick.lib ? this.subst(pick.ret, recvT) : pick.rt;
      if (pick.lib && pick.cls === "Object" && pick.name === "getClass") rt = "Class";
      return rt;
    }
  };
  LIB.Class = { name: "Class", sup: "Object", lib: true, methods: D(), ctorSigs: [], fieldT: D() };
  ["getSimpleName():String", "getName():String"].forEach(function (s) { var g = sig(s, "Class"); (LIB.Class.methods[g.name] = LIB.Class.methods[g.name] || []).push(g); });

  /* ======================= Laufzeit: Werte und Formatierung ======================= */
  // Strings: Literale sind JS-Strings, zur Laufzeit erzeugte Texte sind String-Objekte.
  // So verhält sich == wie in Java (gleiches Objekt), equals vergleicht den Inhalt.
  function isS(v) { return typeof v === "string" || v instanceof String; }
  function sv(v) { return v instanceof String ? v.valueOf() : v; }
  function mkS(s) { return new String(s); }

  function fmtD(x) {
    if (x !== x) return "NaN";
    if (x === Infinity) return "Infinity"; if (x === -Infinity) return "-Infinity";
    if (x === 0) return 1 / x < 0 ? "-0.0" : "0.0";
    var a = Math.abs(x);
    if (a >= 1e-3 && a < 1e7) { var s = String(x); return s.indexOf(".") < 0 && s.indexOf("e") < 0 ? s + ".0" : s; }
    var e = x.toExponential(), m = e.split("e"), mant = m[0], ex = parseInt(m[1], 10);
    if (mant.indexOf(".") < 0) mant += ".0";
    return mant + "E" + ex;
  }
  function fmtF(x) {
    if (x !== x || !isFinite(x) || x === 0) return fmtD(x);
    var f = Math.fround(x);
    for (var p = 1; p <= 9; p++) { var c = Number(f.toPrecision(p)); if (Math.fround(c) === f) return fmtD(c); }
    return fmtD(f);
  }
  function hash(id) { return ((id * 2654435761) >>> 0).toString(16).slice(0, 8).replace(/^0+/, "") || "1"; }
  function excName(cn) { var L = LIB[cn]; return L && L.pkg ? L.pkg + "." + cn : cn; }
  function arrCode(t) {
    var et = elemOf(t);
    var M = { "int": "I", "double": "D", "boolean": "Z", "char": "C", "long": "J", "float": "F", "short": "S", "byte": "B" };
    if (M[et]) return "[" + M[et];
    if (isArr(et)) return "[" + arrCode(et);
    var full = et === "String" ? "java.lang.String" : et;
    return "[L" + full + ";";
  }
  // Dezimal-Runden wie Javas Formatter (HALF_UP auf den kürzesten Dezimalziffern)
  function roundDec(x, prec) {
    if (!isFinite(x)) return x !== x ? "NaN" : (x > 0 ? "Infinity" : "-Infinity");
    var neg = x < 0 || (x === 0 && 1 / x < 0); x = Math.abs(x);
    var s = String(x), digits, exp;
    if (/e/.test(s)) { var m = s.split("e"); s = m[0]; exp = parseInt(m[1], 10); } else exp = 0;
    var dot = s.indexOf("."); if (dot < 0) { digits = s; dot = s.length; } else digits = s.slice(0, dot) + s.slice(dot + 1);
    var intLen = dot + exp;
    while (intLen < 1) { digits = "0" + digits; intLen++; }
    while (digits.length < intLen + prec + 1) digits += "0";
    var keep = digits.slice(0, intLen + prec), next = digits.charAt(intLen + prec);
    var arr = keep.split("").map(Number);
    if (next >= "5") { var i = arr.length - 1; while (i >= 0) { if (arr[i] === 9) { arr[i] = 0; i--; } else { arr[i]++; break; } } if (i < 0) { arr.unshift(1); intLen++; } }
    var ip = arr.slice(0, intLen).join("").replace(/^0+(?=\d)/, "") || "0", fp = arr.slice(intLen).join("");
    var out = ip + (prec > 0 ? "," + fp : "");
    if (neg && /[1-9]/.test(out)) out = "-" + out;
    return out;
  }
  function group(intStr) { return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, "."); }

  /* ======================= Laufzeit: Maschine ======================= */
  function JThrow(obj) { this.obj = obj; }
  function Machine(prog, io) {
    this.p = prog; this.cl = prog.classes; this.io = io || {};
    this.statics = D(); this.inited = D(); this.inbuf = ""; this.inpos = 0; this.eof = false;
    this.stack = []; this.ids = 1; this.steps = 0; this.objs = []; this.vt = D();
    this.outText = "";
  }
  var DEF = function (t) { return isNumT(t) ? 0 : t === "boolean" ? false : null; };

  Machine.prototype = {
    out: function (s, kind) { this.outText += s; if (this.io.out) this.io.out(s, kind || "out"); },
    newObj: function (cn) { var o = { cls: cn, f: D(), id: this.ids++ }; this.track(o); return o; },
    track: function (o) { this.objs.push(o); if (this.objs.length > 400) this.objs.shift(); },
    clsChain: function (cn) { var out = [], g = 0; while (cn && g++ < 40) { out.push(cn); var c = this.cl[cn]; cn = c ? (c.sup || "Object") : (LIB[cn] ? LIB[cn].sup : null); } return out; },
    isInst: function (v, t) {
      if (v === null || v === undefined) return false;
      if (t === "Object") return true;
      if (isS(v)) return t === "String" || t === "Comparable" || t === "CharSequence";
      if (typeof v === "number") return t === "Integer" || t === "Double" || t === "Number" || t === "Long";
      if (typeof v === "boolean") return t === "Boolean";
      if (v.arr) return t === v.t || t === "Object";
      var b = baseOf(t), self = this, ok = false;
      this.clsChain(v.cls).forEach(function (c) { if (c === b) ok = true; var uc = self.cl[c]; if (uc) (uc.impls || []).forEach(function (i) { if (self.ifaceHas(i, b)) ok = true; }); });
      return ok;
    },
    ifaceHas: function (i, b) { if (i === b) return true; var c = this.cl[i]; return !!(c && (c.impls || []).some(function (x) { return this.ifaceHas(x, b); }, this)); },
    // virtuelle Methode suchen
    vfind: function (cn, m) {
      var key = cn + "#" + m.name + "(" + (m.ptypes || []).join(",") + ")";
      if (key in this.vt) return this.vt[key];
      var chain = this.clsChain(cn), found = null;
      for (var i = 0; i < chain.length && !found; i++) {
        var c = this.cl[chain[i]];
        if (!c) break;
        (c.methodMap[m.name] || []).forEach(function (x) { if (!found && x.body && x.ptypes.join(",") === (m.ptypes || []).join(",")) found = x; });
      }
      this.vt[key] = found; return found;
    },
    exc: function (cn, msg, extra) {
      var o = { cls: cn, f: D(), id: this.ids++, msg: msg === undefined ? null : msg };
      o.trace = this.trace(); if (extra) o.hint = extra;
      return new JThrow(o);
    },
    trace: function () { return this.stack.slice().reverse().map(function (fr) { return { cls: fr.cls, name: fr.name, line: fr.line, file: fr.file }; }); },
    // ---- Eingabe ----
    giveInput: function (text) { this.inbuf += text; },
    *token(sc) {
      var b = sc && sc.own ? sc : this;
      while (true) {
        var buf = b === this ? this.inbuf : b.buf, pos = b === this ? this.inpos : b.pos;
        while (pos < buf.length && /\s/.test(buf[pos])) pos++;
        if (b === this) this.inpos = pos; else b.pos = pos;
        if (pos < buf.length) {
          var e = pos; while (e < buf.length && !/\s/.test(buf[e])) e++;
          if (e === buf.length && b === this && !this.eof && buf[buf.length - 1] !== "\n") { yield "in"; continue; }
          return { tok: buf.slice(pos, e), end: e, b: b };
        }
        if (b !== this || this.eof) return null;
        yield "in";
      }
    },
    consume: function (t) { if (t.b === this) this.inpos = t.end; else t.b.pos = t.end; },
    *line(sc) {
      var b = sc && sc.own ? sc : this;
      while (true) {
        var buf = b === this ? this.inbuf : b.buf, pos = b === this ? this.inpos : b.pos;
        var i = buf.indexOf("\n", pos);
        if (i >= 0) { if (b === this) this.inpos = i + 1; else b.pos = i + 1; return buf.slice(pos, i).replace(/\r$/, ""); }
        if (b !== this || this.eof) { if (pos < buf.length) { if (b === this) this.inpos = buf.length; else b.pos = buf.length; return buf.slice(pos); } return null; }
        yield "in";
      }
    },

    // ---- Klassen initialisieren (statische Attribute) ----
    *clinit(cn) {
      if (this.inited[cn] || !this.cl[cn]) return;
      this.inited[cn] = true;
      var c = this.cl[cn]; if (c.sup) yield* this.clinit(c.sup);
      var st = this.statics[cn] = this.statics[cn] || D();
      c.fields.forEach(function (f) { if (f.mods.static) st[f.name] = DEF(f.t); });
      var fr = { cls: cn, name: "<clinit>", file: c.file, line: c.line, scopes: [{ v: D(), t: D() }], self: null };
      this.stack.push(fr);
      try { for (var i = 0; i < c.fields.length; i++) { var f = c.fields[i]; if (f.mods.static && f.init) { fr.line = f.line; st[f.name] = yield* this.initVal(f.init, f.t, fr); } } }
      finally { this.stack.pop(); }
    },
    *initVal(init, t, fr) {
      if (init.k === "arrinit") return yield* this.arrLit(init, t, fr);
      var v = yield* this.ev(init, fr);
      return this.conv(v, init.t, t);
    },
    *arrLit(e, t, fr) {
      var et = elemOf(t), a = [];
      for (var i = 0; i < e.els.length; i++) {
        var x = e.els[i];
        a.push(x.k === "arrinit" ? yield* this.arrLit(x, et, fr) : this.conv(yield* this.ev(x, fr), x.t, et));
      }
      var o = { arr: true, t: t, a: a, id: this.ids++ }; this.track(o); return o;
    },
    newArr: function (t, dims) {
      var n = dims[0];
      if (n < 0) throw this.exc("NegativeArraySizeException", String(n));
      var et = elemOf(t), a = new Array(n);
      for (var i = 0; i < n; i++) a[i] = dims.length > 1 ? this.newArr(et, dims.slice(1)) : (isArr(et) ? null : DEF(et));
      var o = { arr: true, t: t, a: a, id: this.ids++ }; this.track(o); return o;
    },
    // Umwandlung bei Zuweisung (Erweiterung, Boxing)
    conv: function (v, from, to) {
      if (to === "float" && typeof v === "number") return Math.fround(v);
      if ((to === "int" || to === "long" || to === "short" || to === "byte") && from === "char") return v;
      if (to === "char" && typeof v === "number") return v & 0xffff;
      return v;
    },
    cast: function (v, from, to) {
      var uf = unbox(from);
      if (isNumT(to)) {
        if (v === null) throw this.exc("NullPointerException", null);
        switch (to) {
          case "int": if (uf === "double" || uf === "float") { if (v !== v) return 0; if (v >= 2147483647) return 2147483647; if (v <= -2147483648) return -2147483648; return Math.trunc(v) | 0; } return v | 0;
          case "long": if (v !== v) return 0; return Math.trunc(v);
          case "char": return (Math.trunc(v) | 0) & 0xffff;
          case "short": return ((Math.trunc(v) | 0) << 16) >> 16;
          case "byte": return ((Math.trunc(v) | 0) << 24) >> 24;
          case "float": return Math.fround(v);
          case "double": return v;
        }
      }
      if (to === "boolean") return v;
      if (v === null || isPrimT(from)) return v;
      if (!this.isInst(v, to)) throw this.exc("ClassCastException", "class " + this.rtName(v) + " cannot be cast to class " + baseOf(to));
      return v;
    },
    rtName: function (v) { if (isS(v)) return "java.lang.String"; if (v && v.arr) return arrCode(v.t); if (v && v.cls) return LIB[v.cls] && LIB[v.cls].pkg ? excName(v.cls) : v.cls === "ArrayList" ? "java.util.ArrayList" : v.cls; return "?"; },

    // ---- Text aus Wert (wie String.valueOf / Verkettung) ----
    *str(v, t) {
      if (v === null || v === undefined) return "null";
      if (isS(v)) return sv(v);
      var ut = unbox(t || "");
      if (typeof v === "number") {
        if (ut === "char") return String.fromCharCode(v);
        if (ut === "double") return fmtD(v);
        if (ut === "float") return fmtF(v);
        if (isIntT(ut)) return String(v === 0 ? 0 : v);
        return Number.isInteger(v) ? String(v) : fmtD(v);
      }
      if (typeof v === "boolean") return v ? "true" : "false";
      if (v.arr) return arrCode(v.t) + "@" + hash(v.id);
      if (v.cls === "ArrayList") {
        var parts = [];
        for (var i = 0; i < v.list.length; i++) parts.push(v.list[i] === v ? "(this Collection)" : yield* this.str(v.list[i], v.et));
        return "[" + parts.join(", ") + "]";
      }
      var um = this.cl[v.cls] ? this.vfind(v.cls, { name: "toString", ptypes: [] }) : null;
      if (um) { var r = yield* this.invoke(um, v, [], v.cls); return r === null ? "null" : sv(r); }
      if (LIB[v.cls] && this.isInst(v, "Throwable")) return excName(this.libRoot(v.cls)) === excName(v.cls) ? excName(v.cls) + (v.msg !== null && v.msg !== undefined ? ": " + sv(v.msg) : "") : v.cls + (v.msg != null ? ": " + sv(v.msg) : "");
      if (this.isInst(v, "Throwable")) return v.cls + (v.msg != null ? ": " + sv(v.msg) : "");
      if (v.cls === "Scanner") return "java.util.Scanner[delimiters=\\p{javaWhitespace}+]";
      if (v.cls === "PrintStream") return "java.io.PrintStream@" + hash(v.id || 7);
      return (LIB[v.cls] && LIB[v.cls].pkg ? excName(v.cls) : v.cls === "Random" ? "java.util.Random" : v.cls) + "@" + hash(v.id);
    },
    libRoot: function (cn) { return cn; },

    // ---- printf / String.format (Gebietsschema deutsch wie in BlueJ auf deutschen Rechnern) ----
    *format(fmt, args, types) {
      fmt = sv(fmt); var out = "", ai = 0, re = /%([-#+ 0,(]*)(\d+)?(?:\.(\d+))?([a-zA-Z%])/g, last = 0, m;
      while ((m = re.exec(fmt))) {
        out += fmt.slice(last, m.index); last = re.lastIndex;
        var flags = m[1] || "", width = m[2] ? +m[2] : 0, prec = m[3] !== undefined ? +m[3] : -1, conv = m[4], s;
        if (conv === "n") { out += "\n"; continue; }
        if (conv === "%") { s = "%"; }
        else {
          if (ai >= args.length) throw this.exc("MissingFormatArgumentException", "Format specifier '" + m[0] + "'", "Im Formattext steht " + m[0] + ", aber dafür fehlt ein Wert nach dem Komma.");
          var v = args[ai], t = unbox(types[ai] || ""); ai++;
          var jt = v === null ? null : isS(v) ? "java.lang.String" : typeof v === "boolean" ? "java.lang.Boolean" : typeof v === "number" ? (t === "double" || t === "float" ? "java.lang.Double" : t === "char" ? "java.lang.Character" : t === "long" ? "java.lang.Long" : "java.lang.Integer") : this.rtName(v);
          switch (conv.toLowerCase()) {
            case "d":
              if (v !== null && !(typeof v === "number" && isIntT(t) && t !== "char")) throw this.exc("IllegalFormatConversionException", "d != " + jt, "%d ist für ganze Zahlen. Für Kommazahlen (double) nehmen Sie %.2f.");
              s = v === null ? "null" : String(Math.abs(v)); if (flags.indexOf(",") >= 0) s = group(s);
              if (v < 0) s = "-" + s; else if (flags.indexOf("+") >= 0) s = "+" + s;
              break;
            case "f":
              if (v !== null && !(typeof v === "number" && (t === "double" || t === "float"))) throw this.exc("IllegalFormatConversionException", "f != " + jt, "%f ist für Kommazahlen (double). Für ganze Zahlen nehmen Sie %d.");
              if (v === null) { s = "null"; break; }
              s = roundDec(v, prec < 0 ? 6 : prec);
              if (flags.indexOf(",") >= 0) { var neg = s.charAt(0) === "-", body = neg ? s.slice(1) : s, parts = body.split(","); s = (neg ? "-" : "") + group(parts[0]) + (parts.length > 1 ? "," + parts[1] : ""); }
              if (flags.indexOf("+") >= 0 && v >= 0) s = "+" + s;
              break;
            case "e": s = typeof v === "number" ? v.toExponential(prec < 0 ? 6 : prec).replace(".", ",").replace(/e([+-])(\d)$/, "e$10$2") : "null"; break;
            case "s": s = yield* this.str(v, types[ai - 1]); if (prec >= 0) s = s.slice(0, prec); break;
            case "c": s = v === null ? "null" : typeof v === "number" ? String.fromCharCode(v) : sv(v); break;
            case "b": s = v === null ? "false" : typeof v === "boolean" ? String(v) : "true"; break;
            case "x": s = (v >>> 0).toString(16); break;
            default: throw this.exc("UnknownFormatConversionException", "Conversion = '" + conv + "'", "Das Formatzeichen %" + conv + " gibt es nicht. Üblich sind %d, %.2f, %s und %n.");
          }
          if (conv === "S") s = s.toUpperCase();
        }
        if (width && s.length < width) {
          var pad = width - s.length;
          if (flags.indexOf("-") >= 0) s = s + " ".repeat(pad);
          else if (flags.indexOf("0") >= 0 && /[df]/.test(conv)) { var sg = /^[-+]/.test(s) ? s[0] : ""; s = sg + "0".repeat(pad) + s.slice(sg.length); }
          else s = " ".repeat(pad) + s;
        }
        out += s;
      }
      return out + fmt.slice(last);
    },

    /* ---- Anweisungen ausführen. Rückgabe: undefined oder { k: "break" | "continue" | "return", v } ---- */
    *block(b, fr) {
      fr.scopes.push({ v: D(), t: D() });
      try {
        for (var i = 0; i < b.body.length; i++) { var r = yield* this.exec(b.body[i], fr); if (r) return r; }
      } finally {
        // Version 12: Variablen von main am Ende merken (für die Objektansicht nach dem Ausführen)
        if (fr.keepMain && fr.scopes.length === 2) this.kept = fr.scopes[1];
        fr.scopes.pop();
      }
    },
    *sub(s, fr) { if (s.k === "block") return yield* this.block(s, fr); fr.scopes.push({ v: D(), t: D() }); try { return yield* this.exec(s, fr); } finally { fr.scopes.pop(); } },
    setLocal: function (fr, n, v) { for (var i = fr.scopes.length - 1; i >= 0; i--) if (n in fr.scopes[i].v) { fr.scopes[i].v[n] = v; return; } fr.scopes[fr.scopes.length - 1].v[n] = v; },
    getLocal: function (fr, n) { for (var i = fr.scopes.length - 1; i >= 0; i--) if (n in fr.scopes[i].v) return fr.scopes[i].v[n]; return undefined; },
    *step(fr, line) { fr.line = line; this.steps++; yield "s"; },
    *exec(s, fr) {
      switch (s.k) {
        case "block": return yield* this.block(s, fr);
        case "empty": return;
        case "local": {
          yield* this.step(fr, s.line);
          var sc = fr.scopes[fr.scopes.length - 1];
          for (var i = 0; i < s.decls.length; i++) {
            var d = s.decls[i];
            sc.t[d.name] = d.t;
            sc.v[d.name] = d.init ? yield* this.initVal(d.init, d.t, fr) : undefined;
          }
          return;
        }
        case "expr": {
          yield* this.step(fr, s.line);
          yield* this.ev(s.e, fr);
          return;
        }
        case "if": {
          yield* this.step(fr, s.line);
          if (yield* this.ev(s.cond, fr)) return yield* this.sub(s.then, fr);
          if (s.els) return yield* this.sub(s.els, fr);
          return;
        }
        case "while": {
          while (true) {
            yield* this.step(fr, s.line);
            if (!(yield* this.ev(s.cond, fr))) return;
            var r = yield* this.sub(s.body, fr);
            if (r) { if (r.k === "break") return; if (r.k === "return") return r; }
          }
        }
        case "do": {
          while (true) {
            var r2 = yield* this.sub(s.body, fr);
            if (r2) { if (r2.k === "break") return; if (r2.k === "return") return r2; }
            yield* this.step(fr, s.condLine || s.line);
            if (!(yield* this.ev(s.cond, fr))) return;
          }
        }
        case "for": {
          fr.scopes.push({ v: D(), t: D() });
          try {
            yield* this.step(fr, s.line);
            for (var j = 0; j < s.init.length; j++) { var x = s.init[j]; if (x.k === "local") { var sc2 = fr.scopes[fr.scopes.length - 1]; for (var q = 0; q < x.decls.length; q++) { var dd = x.decls[q]; sc2.t[dd.name] = dd.t; sc2.v[dd.name] = dd.init ? yield* this.initVal(dd.init, dd.t, fr) : undefined; } } else yield* this.ev(x.e, fr); }
            var first = true;
            while (true) {
              if (!first) yield* this.step(fr, s.line);
              first = false;
              if (s.cond && !(yield* this.ev(s.cond, fr))) return;
              var r3 = yield* this.sub(s.body, fr);
              if (r3) { if (r3.k === "break") return; if (r3.k === "return") return r3; }
              for (var u = 0; u < s.upd.length; u++) yield* this.ev(s.upd[u].e, fr);
            }
          } finally { fr.scopes.pop(); }
        }
        case "foreach": {
          yield* this.step(fr, s.line);
          var coll = yield* this.ev(s.expr, fr);
          if (coll === null) throw this.exc("NullPointerException", "Cannot read the array length because \"" + this.src(s.expr) + "\" is null");
          var isList = !coll.arr, n0 = isList ? coll.list.length : coll.a.length, ix = 0, mod0 = coll.mod || 0;
          while (true) {
            var len = isList ? coll.list.length : coll.a.length;
            if (isList && (coll.mod || 0) !== mod0) throw this.exc("ConcurrentModificationException", null, "Während eine for-each-Schleife eine Liste durchläuft, darf man nichts hinzufügen oder entfernen. Nehmen Sie eine normale for-Schleife mit Index.");
            if (ix >= len) return;
            if (ix > 0) yield* this.step(fr, s.line);
            var el = isList ? coll.list[ix] : coll.a[ix]; ix++;
            fr.scopes.push({ v: D(), t: D() });
            fr.scopes[fr.scopes.length - 1].v[s.name] = isPrimT(s.vt) && el === null ? (function (m) { throw m.exc("NullPointerException", null); })(this) : el;
            fr.scopes[fr.scopes.length - 1].t[s.name] = s.vt;
            var r4;
            try { r4 = yield* this.sub(s.body, fr); } finally { fr.scopes.pop(); }
            if (r4) { if (r4.k === "break") return; if (r4.k === "return") return r4; }
          }
        }
        case "switch": {
          yield* this.step(fr, s.line);
          var v = yield* this.ev(s.e, fr);
          if (v === null) throw this.exc("NullPointerException", null);
          var key = isS(v) ? sv(v) : v, start = -1, defI = -1;
          for (var ci = 0; ci < s.cases.length && start < 0; ci++) {
            var c = s.cases[ci];
            if (!c.labels) { defI = ci; continue; }
            for (var li = 0; li < c.labels.length; li++) { var lv = c.labels[li].v; if ((isS(lv) ? sv(lv) : lv) === key) { start = ci; break; } }
          }
          if (start < 0) start = defI;
          if (start < 0) return;
          fr.scopes.push({ v: D(), t: D() });
          try {
            if (s.arrow) {
              for (var bi = 0; bi < s.cases[start].body.length; bi++) { var ra = yield* this.exec(s.cases[start].body[bi], fr); if (ra) { if (ra.k === "break") return; return ra; } }
              return;
            }
            for (var k = start; k < s.cases.length; k++) {
              for (var bj = 0; bj < s.cases[k].body.length; bj++) { var rb = yield* this.exec(s.cases[k].body[bj], fr); if (rb) { if (rb.k === "break") return; return rb; } }
            }
          } finally { fr.scopes.pop(); }
          return;
        }
        case "return": {
          yield* this.step(fr, s.line);
          var rv = s.e ? yield* this.ev(s.e, fr) : undefined;
          if (s.e && fr.rt) rv = this.conv(rv, s.e.t, fr.rt);
          return { k: "return", v: rv };
        }
        case "break": yield* this.step(fr, s.line); return { k: "break" };
        case "continue": yield* this.step(fr, s.line); return { k: "continue" };
        case "throw": {
          yield* this.step(fr, s.line);
          var ex = yield* this.ev(s.e, fr);
          if (ex === null) throw this.exc("NullPointerException", null);
          ex.trace = this.trace();
          throw new JThrow(ex);
        }
        case "try": {
          yield* this.step(fr, s.line);
          var depth = this.stack.length, scDepth = fr.scopes.length, res, pend = null;
          try {
            res = yield* this.block(s.block, fr);
          } catch (e) {
            if (!(e instanceof JThrow)) throw e;
            this.stack.length = depth; fr.scopes.length = scDepth;
            var handled = false;
            for (var cc = 0; cc < s.catches.length && !handled; cc++) {
              var cat = s.catches[cc];
              if (cat.types.some(function (ty) { return this.isInst(e.obj, ty); }, this)) {
                handled = true;
                fr.scopes.push({ v: D(), t: D() }); fr.scopes[fr.scopes.length - 1].v[cat.name] = e.obj; fr.scopes[fr.scopes.length - 1].t[cat.name] = cat.types[0];
                try { res = yield* this.block(cat.block, fr); }
                catch (e2) { if (s.fin) pend = e2; else throw e2; }
                finally { fr.scopes.pop(); }
              }
            }
            if (!handled) { if (s.fin) pend = e; else throw e; }
          }
          if (s.fin) {
            var rf = yield* this.block(s.fin, fr);
            if (rf) return rf;
            if (pend) throw pend;
          }
          return res;
        }
      }
    },
    src: function (e) {
      if (!e) return "";
      switch (e.k) {
        case "name": return e.name;
        case "this": return "this";
        case "field": return (e.obj.k === "super" ? "super" : this.src(e.obj)) + "." + e.name;
        case "index": return this.src(e.a) + "[" + this.src(e.i) + "]";
        case "call": return (e.obj ? this.src(e.obj) + "." : "") + e.name + "(…)";
        case "paren": return this.src(e.e);
        case "lit": return String(e.v);
      }
      return "…";
    },

    /* ---- Ausdrücke auswerten ---- */
    arith: function (op, a, b, t) {
      var isInt = t === "int" || t === "short" || t === "byte" || t === "char", isLong = t === "long";
      switch (op) {
        case "+": return isInt ? (a + b) | 0 : isLong ? a + b : t === "float" ? Math.fround(a + b) : a + b;
        case "-": return isInt ? (a - b) | 0 : isLong ? a - b : t === "float" ? Math.fround(a - b) : a - b;
        case "*": return isInt ? Math.imul(a, b) : isLong ? a * b : t === "float" ? Math.fround(a * b) : a * b;
        case "/":
          if (isInt || isLong) { if (b === 0) throw this.exc("ArithmeticException", "/ by zero", "Durch 0 teilen geht bei ganzen Zahlen nicht. Prüfen Sie vorher, ob der Teiler 0 ist."); return isInt ? (a / b) | 0 : Math.trunc(a / b); }
          return t === "float" ? Math.fround(a / b) : a / b;
        case "%":
          if ((isInt || isLong) && b === 0) throw this.exc("ArithmeticException", "/ by zero", "Rest bei Division durch 0 geht bei ganzen Zahlen nicht.");
          var r = a % b; return isInt ? r | 0 : r;
        case "&": return typeof a === "boolean" ? a && b : a & b;
        case "|": return typeof a === "boolean" ? a || b : a | b;
        case "^": return typeof a === "boolean" ? a !== b : a ^ b;
        case "<<": return a << b; case ">>": return a >> b; case ">>>": return a >>> b;
      }
    },
    *ev(e, fr) {
      var v, a, b, o;
      switch (e.k) {
        case "lit": return e.v;
        case "paren": return yield* this.ev(e.e, fr);
        case "name":
          if (e.ref === "local") { v = this.getLocal(fr, e.name); return v; }
          if (e.ref === "field") {
            if (e.st) { yield* this.clinit(e.owner); return this.statics[e.owner][e.name]; }
            return fr.self.f[e.owner + "." + e.name];
          }
          if (e.ref === "libfield") return this.libStatic(e.owner, e.name);
          return null;
        case "this": return fr.self;
        case "field": {
          if (e.kind === "lib") return this.libStatic(e.owner, e.name);
          if (e.kind === "static") { if (e.obj.k !== "name" || e.obj.ref !== "class") yield* this.ev(e.obj, fr); yield* this.clinit(e.owner); return this.statics[e.owner][e.name]; }
          o = e.obj.k === "super" ? fr.self : yield* this.ev(e.obj, fr);
          if (o === null) throw this.exc("NullPointerException", (e.kind === "len" ? "Cannot read the array length" : "Cannot read field \"" + e.name + "\"") + " because \"" + this.src(e.obj) + "\" is null", "Die Variable " + this.src(e.obj) + " zeigt auf kein Objekt (null). Wurde das Objekt mit new erzeugt?");
          if (e.kind === "len") return o.a.length;
          return o.f[e.owner + "." + e.name];
        }
        case "index": {
          a = yield* this.ev(e.a, fr); var i = yield* this.ev(e.i, fr);
          if (a === null) throw this.exc("NullPointerException", "Cannot load from array because \"" + this.src(e.a) + "\" is null");
          if (i < 0 || i >= a.a.length) throw this.exc("ArrayIndexOutOfBoundsException", "Index " + i + " out of bounds for length " + a.a.length, "Das Array hat " + a.a.length + " Plätze mit den Indizes 0 bis " + (a.a.length - 1) + ". Der Index " + i + " liegt außerhalb.");
          v = a.a[i];
          if (v === undefined) v = DEF(e.t);
          return v;
        }
        case "un": {
          v = yield* this.ev(e.e, fr);
          if (v === null) throw this.exc("NullPointerException", null);
          switch (e.op) { case "!": return !v; case "-": return e.t === "int" ? (-v) | 0 : -v; case "+": return v; case "~": return ~v; }
          return v;
        }
        case "preinc": case "inc": {
          var old = yield* this.ev(e.e, fr);
          if (old === null) throw this.exc("NullPointerException", null);
          var nv = this.cast(this.arith(e.op === "++" ? "+" : "-", old, 1, binNum(unbox(e.t), "int")), binNum(unbox(e.t), "int"), unbox(e.t));
          yield* this.store(e.e, nv, fr);
          return e.k === "preinc" ? nv : old;
        }
        case "bin": return yield* this.binEv(e, fr);
        case "cond": return (yield* this.ev(e.c, fr)) ? this.conv(yield* this.ev(e.a, fr), e.a.t, e.t) : this.conv(yield* this.ev(e.b, fr), e.b.t, e.t);
        case "cast": v = yield* this.ev(e.e, fr); return this.cast(v, e.e.t, e.t);
        case "instanceof": {
          v = yield* this.ev(e.e, fr);
          var ok = v !== null && this.isInst(v, e.t === "boolean" ? tstr(e.type) : tstr(e.type));
          if (ok && e.bind) { var sc = fr.scopes[fr.scopes.length - 1]; sc.v[e.bind] = v; sc.t[e.bind] = tstr(e.type); }
          return ok;
        }
        case "assign": return yield* this.assignEv(e, fr);
        case "new": return yield* this.newEv(e, fr);
        case "newarr": {
          var dims = [];
          for (var d = 0; d < e.dims.length; d++) dims.push(yield* this.ev(e.dims[d], fr));
          return this.newArr(e.t, dims);
        }
        case "arrinit": return yield* this.arrLit(e, e.t, fr);
        case "call": return yield* this.callEv(e, fr);
        case "ctorcall": return yield* this.ctorCallEv(e, fr);
      }
      throw new Error("Unbekannter Ausdruck " + e.k);
    },
    *binEv(e, fr) {
      var op = e.op, a, b;
      if (op === "&&") return (yield* this.ev(e.l, fr)) ? !!(yield* this.ev(e.r, fr)) : false;
      if (op === "||") return (yield* this.ev(e.l, fr)) ? true : !!(yield* this.ev(e.r, fr));
      a = yield* this.ev(e.l, fr); b = yield* this.ev(e.r, fr);
      var lt = e.l.t, rt = e.r.t;
      if (op === "+" && e.t === "String") {
        var sa = yield* this.str(a, lt), sb = yield* this.str(b, rt);
        var lit = (e.l.k === "lit" || (e.l.k === "bin" && e.l.cst)) && e.r.k === "lit";
        if (lit) { e.cst = true; return sa + sb; }
        return mkS(sa + sb);
      }
      if (op === "==" || op === "!=") {
        var eq;
        if (isPrimT(unbox(lt)) && isPrimT(unbox(rt)) && (isPrimT(lt) || isPrimT(rt))) { if (a === null || b === null) throw this.exc("NullPointerException", null); eq = a === b; }
        else if (typeof a === "number" && typeof b === "number") eq = a === b;
        else eq = a === b;
        return op === "==" ? eq : !eq;
      }
      if ((a === null || b === null)) throw this.exc("NullPointerException", null, "Ein Wert ist null (Wrapper-Typ ohne Wert).");
      switch (op) {
        case "<": return a < b; case ">": return a > b; case "<=": return a <= b; case ">=": return a >= b;
      }
      var t = e.t === "boolean" ? "boolean" : unbox(e.t);
      return this.arith(op, a, b, t);
    },
    *store(l, v, fr) {
      if (l.k === "paren") return yield* this.store(l.e, v, fr);
      if (l.k === "name") {
        if (l.ref === "local") { this.setLocal(fr, l.name, v); return; }
        if (l.ref === "field") { if (l.st) { yield* this.clinit(l.owner); this.statics[l.owner][l.name] = v; } else fr.self.f[l.owner + "." + l.name] = v; return; }
      }
      if (l.k === "field") {
        if (l.kind === "static") { yield* this.clinit(l.owner); this.statics[l.owner][l.name] = v; return; }
        var o = l.obj.k === "super" ? fr.self : (l._o !== undefined ? l._o : yield* this.ev(l.obj, fr));
        if (o === null) throw this.exc("NullPointerException", "Cannot assign field \"" + l.name + "\" because \"" + this.src(l.obj) + "\" is null", "Die Variable " + this.src(l.obj) + " zeigt auf kein Objekt (null).");
        o.f[l.owner + "." + l.name] = v; return;
      }
      if (l.k === "index") {
        var arr = yield* this.ev(l.a, fr), i = yield* this.ev(l.i, fr);
        if (arr === null) throw this.exc("NullPointerException", "Cannot store to array because \"" + this.src(l.a) + "\" is null");
        if (i < 0 || i >= arr.a.length) throw this.exc("ArrayIndexOutOfBoundsException", "Index " + i + " out of bounds for length " + arr.a.length, "Das Array hat " + arr.a.length + " Plätze mit den Indizes 0 bis " + (arr.a.length - 1) + ".");
        arr.a[i] = v; return;
      }
    },
    *assignEv(e, fr) {
      var l = e.l, lt = l.t, v;
      if (e.op === "=") {
        // Ziel vorher auswerten (Objekt bzw. Array/Index), dann rechte Seite
        if (l.k === "index") {
          var arr = yield* this.ev(l.a, fr), i = yield* this.ev(l.i, fr);
          v = this.conv(yield* this.ev(e.r, fr), e.r.t, lt);
          if (arr === null) throw this.exc("NullPointerException", "Cannot store to array because \"" + this.src(l.a) + "\" is null", "Das Array " + this.src(l.a) + " wurde noch nicht mit new erzeugt.");
          if (i < 0 || i >= arr.a.length) throw this.exc("ArrayIndexOutOfBoundsException", "Index " + i + " out of bounds for length " + arr.a.length, "Das Array hat " + arr.a.length + " Plätze mit den Indizes 0 bis " + (arr.a.length - 1) + ".");
          if (v !== null && arr.t && !isPrimT(elemOf(arr.t)) && !this.isInst(v, elemOf(arr.t))) throw this.exc("ArrayStoreException", this.rtName(v));
          arr.a[i] = v; return v;
        }
        if (l.k === "field" && l.kind !== "static") {
          var o = l.obj.k === "super" ? fr.self : yield* this.ev(l.obj, fr);
          v = this.conv(yield* this.ev(e.r, fr), e.r.t, lt);
          if (o === null) throw this.exc("NullPointerException", "Cannot assign field \"" + l.name + "\" because \"" + this.src(l.obj) + "\" is null", "Die Variable " + this.src(l.obj) + " zeigt auf kein Objekt (null).");
          o.f[l.owner + "." + l.name] = v; return v;
        }
        v = this.conv(yield* this.ev(e.r, fr), e.r.t, lt);
        yield* this.store(l, v, fr); return v;
      }
      var cur = yield* this.ev(l, fr), r = yield* this.ev(e.r, fr), op = e.op.slice(0, -1);
      if (lt === "String" && op === "+") v = mkS((yield* this.str(cur, lt)) + (yield* this.str(r, e.r.t)));
      else {
        if (cur === null || r === null) throw this.exc("NullPointerException", null);
        var ct = lt === "boolean" ? "boolean" : binNum(unbox(lt), unbox(e.r.t));
        if (/^(<<|>>|>>>)$/.test(op)) ct = binNum(unbox(lt), "int");
        v = this.cast(this.arith(op, cur, r, ct), ct, unbox(lt));
      }
      yield* this.store(l, v, fr); return v;
    },

    /* ---- Objekte erzeugen und Methoden aufrufen ---- */
    *newEv(e, fr) {
      var args = [];
      for (var i = 0; i < e.args.length; i++) args.push(yield* this.ev(e.args[i], fr));
      if (e.user) return yield* this.construct(e.type.n, e.ctor, args, e.args.map(function (x) { return x.t; }));
      return this.libNew(e.lib, args, e.t, e.ctor);
    },
    argConv: function (m, args, ats) { var self = this; return args.map(function (v, i) { return self.conv(v, ats ? ats[i] : null, m.ptypes[i]); }); },
    *construct(cn, ctor, args, ats) {
      yield* this.clinit(cn);
      var o = { cls: cn, f: D(), id: this.ids++ }, self = this;
      this.clsChain(cn).forEach(function (c) { var uc = self.cl[c]; if (uc) uc.fields.forEach(function (f) { if (!f.mods.static) o.f[c + "." + f.name] = DEF(f.t); }); });
      this.track(o);
      yield* this.runCtor(cn, ctor, o, args, ats);
      return o;
    },
    *fieldInits(cn, o) {
      var c = this.cl[cn]; if (!c) return;
      var fr = { cls: cn, name: "<init>", file: c.file, line: c.line, scopes: [{ v: D(), t: D() }], self: o };
      var any = c.fields.some(function (f) { return !f.mods.static && f.init; });
      if (!any) return;
      this.stack.push(fr);
      try { for (var i = 0; i < c.fields.length; i++) { var f = c.fields[i]; if (!f.mods.static && f.init) { yield* this.step(fr, f.line); o.f[cn + "." + f.name] = yield* this.initVal(f.init, f.t, fr); } } }
      finally { this.stack.pop(); }
    },
    *runCtor(cn, ctor, o, args, ats) {
      var c = this.cl[cn];
      if (!c) { if (LIB[cn] && args.length) o.msg = args[0]; return; }
      if (!ctor || ctor.implicit || !ctor.body) {
        if (c.sup && this.cl[c.sup]) yield* this.runCtor(c.sup, this.defaultCtor(c.sup), o, [], []);
        yield* this.fieldInits(cn, o);
        return;
      }
      if (this.stack.length > 900) throw this.exc("StackOverflowError", null, "Zu viele verschachtelte Aufrufe. Ruft sich ein Konstruktor oder eine Methode immer wieder selbst auf?");
      var fr = { cls: cn, name: cn, m: ctor, file: c.file, line: ctor.line, scopes: [{ v: D(), t: D() }], self: o, rt: null, ctor: true };
      var self = this;
      ctor.params.forEach(function (p, i) { fr.scopes[0].v[p.name] = self.conv(args[i], ats ? ats[i] : null, ctor.ptypes[i]); fr.scopes[0].t[p.name] = ctor.ptypes[i]; });
      this.stack.push(fr);
      try {
        yield* this.step(fr, ctor.line);
        var body = ctor.body.body, start = 0;
        var first = body[0];
        if (first && first.k === "expr" && first.e.k === "ctorcall") {
          start = 1;
          yield* this.step(fr, first.line);
          var ce = first.e, cargs = [];
          for (var i = 0; i < ce.args.length; i++) cargs.push(yield* this.ev(ce.args[i], fr));
          var cats = ce.args.map(function (x) { return x.t; });
          if (ce.sup) { if (this.cl[ce.target]) yield* this.runCtor(ce.target, ce.ctor, o, cargs, cats); else if (cargs.length) o.msg = cargs[0]; yield* this.fieldInits(cn, o); }
          else yield* this.runCtor(cn, ce.ctor, o, cargs, cats);
        } else {
          if (c.sup && this.cl[c.sup]) yield* this.runCtor(c.sup, this.defaultCtor(c.sup), o, [], []);
          yield* this.fieldInits(cn, o);
        }
        fr.scopes.push({ v: D(), t: D() });
        for (var k = start; k < body.length; k++) { var r = yield* this.exec(body[k], fr); if (r && r.k === "return") break; }
        fr.line = ctor.body.endLine || fr.line;
        yield "s";
      } finally { this.stack.pop(); }
    },
    defaultCtor: function (cn) { var c = this.cl[cn]; if (!c || !c.ctors.length) return { implicit: true }; for (var i = 0; i < c.ctors.length; i++) if (!c.ctors[i].params.length) return c.ctors[i]; return { implicit: true }; },
    *invoke(m, self, args, cn, ats) {
      if (this.stack.length > 900) throw this.exc("StackOverflowError", null, "Zu viele verschachtelte Aufrufe. Ruft sich eine Methode immer wieder selbst auf (Rekursion ohne Ende)?");
      var c = this.cl[m.cls];
      var fr = { cls: m.cls, name: m.name, m: m, file: c.file, line: m.line, scopes: [{ v: D(), t: D() }], self: self, rt: m.rt };
      if (!this.stack.length && m.name === "main" && m.mods && m.mods.static) fr.keepMain = true;
      var mc = this;
      m.params.forEach(function (p, i) {
        var v;
        if (p.va) {
          var direct = args.length === m.params.length && ats && ats[i] === m.ptypes[i];
          v = direct ? args[i] : { arr: true, t: m.ptypes[i], a: args.slice(i), id: mc.ids++ };
        } else v = mc.conv(args[i], ats ? ats[i] : null, m.ptypes[i]);
        fr.scopes[0].v[p.name] = v; fr.scopes[0].t[p.name] = m.ptypes[i];
      });
      this.stack.push(fr);
      try {
        yield* this.step(fr, m.line);
        var r = yield* this.block(m.body, fr);
        if (r && r.k === "return") { fr.line = r.line || fr.line; return r.v; }
        fr.line = m.body.endLine || fr.line;
        yield "s";
        return undefined;
      } finally { this.stack.pop(); }
    },
    *callEv(e, fr) {
      var m = e.m, recv = null, args = [], i;
      if (!m.lib) {
        if (m.mods.static) {
          if (e.obj && !(e.obj.k === "name" && e.obj.ref === "class")) yield* this.ev(e.obj, fr);
          for (i = 0; i < e.args.length; i++) args.push(yield* this.ev(e.args[i], fr));
          yield* this.clinit(m.cls);
          return yield* this.invoke(m, null, args, m.cls, e.args.map(function (x) { return x.t; }));
        }
        if (e.obj === null || e.obj.k === "super") recv = fr.self;
        else recv = yield* this.ev(e.obj, fr);
        for (i = 0; i < e.args.length; i++) args.push(yield* this.ev(e.args[i], fr));
        if (recv === null) throw this.exc("NullPointerException", "Cannot invoke \"" + m.cls + "." + m.name + "()\" because \"" + this.src(e.obj) + "\" is null", "Die Variable " + this.src(e.obj) + " zeigt auf kein Objekt (null). Wurde das Objekt mit new erzeugt und gespeichert?");
        var target = e.sup ? m : (this.vfind(recv.cls, m) || m);
        if (!target.body) throw new Error("abstrakte Methode ohne Rumpf");
        return yield* this.invoke(target, recv, args, recv.cls, e.args.map(function (x) { return x.t; }));
      }
      // Bibliotheksmethode
      if (!m.static) {
        recv = (e.obj === null || e.obj.k === "super") ? fr.self : yield* this.ev(e.obj, fr);
      }
      for (i = 0; i < e.args.length; i++) args.push(yield* this.ev(e.args[i], fr));
      var ats = e.args.map(function (x) { return x.t; });
      if (!m.static) {
        if (recv === null || recv === undefined) throw this.exc("NullPointerException", "Cannot invoke \"" + (e.where === "String" ? "String" : e.where) + "." + m.name + "()\" because \"" + this.src(e.obj) + "\" is null", "Die Variable " + this.src(e.obj) + " ist null und zeigt auf kein Objekt.");
        // vom Benutzer überschriebene Object-Methoden (toString, equals)
        if (recv.cls && this.cl[recv.cls] && !e.sup) { var ov = this.vfind(recv.cls, m); if (ov) return yield* this.invoke(ov, recv, args, recv.cls, ats); }
      }
      return yield* this.lib(m, recv, args, ats, e);
    },
    *ctorCallEv(e, fr) { return; },
    /* ---- Version 12: Fenster ---- */
    guiNew: function (o, cn, args) {
      var g = o.g = { kind: cn, text: "", items: [], sel: -1, kids: [], ls: [], vis: cn !== "JFrame", en: true, edit: true, cols: 0, title: "", w: 0, h: 0, lay: null, parent: null };
      if (cn === "JFrame" && args.length) g.title = args[0] === null ? "" : sv(args[0]);
      if (cn === "JLabel" || cn === "JButton") g.text = args.length && args[0] !== null ? sv(args[0]) : "";
      if (cn === "JTextField") { if (args.length && isS(args[0])) g.text = sv(args[0]); if (args.length && typeof args[args.length - 1] === "number") g.cols = args[args.length - 1]; }
      if (cn === "JComboBox" && args.length && args[0] && args[0].arr) { g.items = args[0].a.slice(); g.sel = g.items.length ? 0 : -1; }
      if (cn === "JPanel" && args.length) g.lay = args[0];
      if (cn === "GridLayout") {
        if (args.length >= 2 && args[0] === 0 && args[1] === 0) throw this.exc("IllegalArgumentException", "rows and cols cannot both be zero", "Bei new GridLayout(zeilen, spalten) dürfen nicht beide Zahlen 0 sein.");
        o.lay = { k: "grid", rows: args.length ? args[0] : 1, cols: args.length ? args[1] : 0, hg: args[2] || 0, vg: args[3] || 0 }; delete o.g;
      }
      if (cn === "FlowLayout") { o.lay = { k: "flow" }; delete o.g; }
      this.guiObjs = this.guiObjs || D(); if (o.g) this.guiObjs[o.id] = o;
    },
    // Fensterzustand auch für eigene Klassen, die von JFrame oder JPanel erben
    gst: function (r) {
      if (r.g) return r.g;
      var kind = null; this.clsChain(r.cls).some(function (c) { if (GUI[c] && LIB[c]) { kind = c; return true; } return false; });
      this.guiNew(r, kind || "JPanel", r.msg !== undefined && r.msg !== null ? [r.msg] : []);
      return r.g;
    },
    frameOf: function (r) { var g = 0; while (r && r.g && r.g.parent && g++ < 50) r = r.g.parent; return r; },
    guiUp: function (r) { if (this.io.gui) { var f = this.frameOf(r); if (f && f.g && f.g.kind === "JFrame") this.io.gui(f, this); } },
    gui: function (m, r, a) {
      if (m.cls === "ActionEvent") { if (m.name === "getSource") return r.src; if (m.name === "getActionCommand") return mkS(r.cmd || ""); }
      var g = this.gst(r), n = m.name, self = this;
      switch (n) {
        case "setVisible":
          g.vis = !!a[0];
          if (g.kind === "JFrame") { this.frames = this.frames || []; var ix = this.frames.indexOf(r); if (g.vis && ix < 0) this.frames.push(r); if (!g.vis && ix >= 0) this.frames.splice(ix, 1); if (this.io.gui) this.io.gui(r, this); return; }
          this.guiUp(r); return;
        case "isVisible": return g.vis;
        case "setEnabled": g.en = !!a[0]; this.guiUp(r); return;
        case "isEnabled": return g.en;
        case "setSize": g.w = a[0]; g.h = a[1]; this.guiUp(r); return;
        case "setPreferredSize": case "setToolTipText": case "setLocationRelativeTo": case "setLocation": case "setResizable": case "requestFocus": return;
        case "pack": g.packed = true; this.guiUp(r); return;
        case "add": {
          var c = a[0]; this.nn(c);
          var cg = this.gst(c);
          if (cg.kind === "JFrame") throw this.exc("IllegalArgumentException", "adding a window to a container", "Ein JFrame ist selbst ein Fenster und kann nicht in ein anderes Fenster gelegt werden.");
          for (var p = r; p; p = p.g && p.g.parent) if (p === c) throw this.exc("IllegalArgumentException", "adding container's parent to itself", "Ein Bereich kann nicht in sich selbst gelegt werden.");
          if (cg.parent) { var pk = cg.parent.g.kids, j = pk.indexOf(c); if (j >= 0) pk.splice(j, 1); }
          g.kids.push(c); cg.parent = r; this.guiUp(r); return c;
        }
        case "remove": { var k = g.kids.indexOf(a[0]); if (k >= 0) { g.kids.splice(k, 1); a[0].g.parent = null; } this.guiUp(r); return; }
        case "removeAll": g.kids.forEach(function (x) { x.g.parent = null; }); g.kids = []; this.guiUp(r); return;
        case "getComponentCount": return g.kids.length;
        case "setLayout": g.lay = a[0]; this.guiUp(r); return;
        case "getContentPane": return r;
        case "setTitle": g.title = a[0] === null ? "" : sv(a[0]); this.guiUp(r); return;
        case "getTitle": return mkS(g.title);
        case "setDefaultCloseOperation": g.close = a[0]; return;
        case "dispose": g.vis = false; if (this.frames) { var fi = this.frames.indexOf(r); if (fi >= 0) this.frames.splice(fi, 1); } if (this.io.gui) this.io.gui(r, this); return;
        case "setText": g.text = a[0] === null ? "" : sv(a[0]); this.guiUp(r); return;
        case "getText": return mkS(g.text);
        case "setEditable": g.edit = !!a[0]; this.guiUp(r); return;
        case "isEditable": return g.edit;
        case "addActionListener": if (a[0] !== null) g.ls.push(a[0]); return;
        case "setActionCommand": g.cmd = a[0] === null ? null : sv(a[0]); return;
        case "getActionCommand": return mkS(g.cmd || g.text);
        case "addItem": g.items.push(a[0]); if (g.sel < 0) g.sel = 0; this.guiUp(r); return;
        case "getSelectedItem": return g.sel >= 0 ? g.items[g.sel] : null;
        case "getSelectedIndex": return g.sel;
        case "setSelectedIndex":
          if (a[0] < -1 || a[0] >= g.items.length) throw this.exc("IllegalArgumentException", "setSelectedIndex: " + a[0] + " out of bounds", "Die Auswahlliste hat " + g.items.length + " Einträge mit den Nummern 0 bis " + (g.items.length - 1) + ".");
          g.sel = a[0]; this.guiUp(r); return;
        case "setSelectedItem": { var si = -1; g.items.forEach(function (x, i) { if (si < 0 && (x === a[0] || (isS(x) && isS(a[0]) && sv(x) === sv(a[0])))) si = i; }); if (si >= 0) g.sel = si; this.guiUp(r); return; }
        case "getItemCount": return g.items.length;
        case "getItemAt": return a[0] >= 0 && a[0] < g.items.length ? g.items[a[0]] : null;
        case "removeAllItems": g.items = []; g.sel = -1; this.guiUp(r); return;
      }
      throw new Error("Nicht unterstützt: " + m.cls + "." + n);
    },
    libStatic: function (cn, n) {
      switch (cn + "." + n) {
        case "System.out": return this.sysout || (this.sysout = { cls: "PrintStream", which: "out", id: this.ids++ });
        case "System.err": return this.syserr || (this.syserr = { cls: "PrintStream", which: "err", id: this.ids++ });
        case "System.in": return this.sysin || (this.sysin = { cls: "InputStream", id: this.ids++ });
        case "Math.PI": return Math.PI; case "Math.E": return Math.E;
        case "Integer.MAX_VALUE": return 2147483647; case "Integer.MIN_VALUE": return -2147483648;
        case "Double.MAX_VALUE": return Number.MAX_VALUE; case "Double.MIN_VALUE": return 5e-324;
        case "Long.MAX_VALUE": return 9223372036854775807; case "Long.MIN_VALUE": return -9223372036854775808;
      }
      var J = { YES_OPTION: 0, NO_OPTION: 1, CANCEL_OPTION: 2, OK_OPTION: 0, CLOSED_OPTION: -1, DEFAULT_OPTION: -1, YES_NO_OPTION: 0, YES_NO_CANCEL_OPTION: 1, OK_CANCEL_OPTION: 2,
        ERROR_MESSAGE: 0, INFORMATION_MESSAGE: 1, WARNING_MESSAGE: 2, QUESTION_MESSAGE: 3, PLAIN_MESSAGE: -1 };
      if (cn === "JOptionPane" && n in J) return J[n];
      var F = { EXIT_ON_CLOSE: 3, DISPOSE_ON_CLOSE: 2, HIDE_ON_CLOSE: 1, DO_NOTHING_ON_CLOSE: 0 };
      if (cn === "JFrame" && n in F) return F[n];
      return null;
    },
    libNew: function (cn, args, t, sg) {
      var o = { cls: cn, id: this.ids++, f: D() };
      if (cn === "ArrayList") { o.list = []; o.et = targsOf(t)[0] || "Object"; o.mod = 0; }
      else if (cn === "Scanner") { if (isS(args[0])) { o.own = true; o.buf = sv(args[0]); o.pos = 0; } }
      else if (cn === "Random") { o.seed = args.length ? args[0] : null; o.s = args.length ? (args[0] ^ 0x5DEECE66D) : null; }
      else if (LIB[cn] && LIB[cn].exc || cn === "Throwable") { o.msg = args.length ? args[0] : null; o.trace = this.trace(); }
      else if (GUI[cn]) this.guiNew(o, cn, args);
      this.track(o); return o;
    },
    rnd: function (o) {
      if (o.s === null || o.s === undefined) return Math.random();
      o.s = (Math.imul(o.s, 1103515245) + 12345) >>> 0; return o.s / 4294967296;
    },
    numFmt: function (s, kind) {
      var t = sv(s);
      if (kind === "int") { if (!/^[+-]?\d+$/.test(t)) return null; var n = parseInt(t, 10); if (n > 2147483647 || n < -2147483648) return null; return n; }
      if (kind === "double") { if (/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(t) && t.indexOf(".") < 0) return parseFloat(t.replace(",", ".")); return null; }
      return null;
    },

    /* ---- Bibliotheksmethoden ---- */
    *lib(m, r, a, ats, e) {
      var key = m.cls + "." + m.name, s, x, t0 = ats[0];
      switch (m.cls) {
        case "PrintStream": {
          var kind = r.which === "err" ? "err" : "out";
          if (m.name === "println") { this.out((a.length ? yield* this.str(a[0], t0) : "") + "\n", kind); return; }
          if (m.name === "print") { this.out(yield* this.str(a[0], t0), kind); return; }
          if (m.name === "printf" || m.name === "format") { this.out(yield* this.fmtArgs(a, ats, m), kind); return r; }
          break;
        }
        case "String": {
          if (m.static) {
            if (m.name === "valueOf") return mkS(yield* this.str(a[0], t0));
            if (m.name === "format") return mkS(yield* this.fmtArgs(a, ats, m));
            if (m.name === "join") { var parts = [], rest = this.varargs(a, ats, m, 1); for (var j = 0; j < rest.v.length; j++) parts.push(yield* this.str(rest.v[j], rest.t[j])); return mkS(parts.join(sv(a[0]))); }
          }
          s = sv(r);
          switch (m.name) {
            case "length": return s.length;
            case "charAt": if (a[0] < 0 || a[0] >= s.length) throw this.exc("StringIndexOutOfBoundsException", "Index " + a[0] + " out of bounds for length " + s.length, "Der Text „" + s + "“ hat " + s.length + " Zeichen mit den Positionen 0 bis " + (s.length - 1) + "."); return s.charCodeAt(a[0]);
            case "substring": {
              var b0 = a[0], b1 = a.length > 1 ? a[1] : s.length;
              if (b0 < 0 || b1 > s.length || b0 > b1) throw this.exc("StringIndexOutOfBoundsException", "begin " + b0 + ", end " + b1 + ", length " + s.length, "substring(" + b0 + (a.length > 1 ? ", " + b1 : "") + ") passt nicht zum Text mit " + s.length + " Zeichen.");
              return mkS(s.substring(b0, b1));
            }
            case "equals": return a[0] !== null && isS(a[0]) && sv(a[0]) === s;
            case "equalsIgnoreCase": return a[0] !== null && sv(a[0]).toLowerCase() === s.toLowerCase();
            case "compareTo": this.nn(a[0]); return this.cmpStr(s, sv(a[0]));
            case "compareToIgnoreCase": this.nn(a[0]); return this.cmpStr(s.toLowerCase(), sv(a[0]).toLowerCase());
            case "contains": this.nn(a[0]); return s.indexOf(sv(a[0])) >= 0;
            case "startsWith": this.nn(a[0]); return s.indexOf(sv(a[0])) === 0;
            case "endsWith": this.nn(a[0]); x = sv(a[0]); return s.slice(s.length - x.length) === x || x === "";
            case "indexOf": x = typeof a[0] === "number" && t0 === "char" ? String.fromCharCode(a[0]) : sv(a[0]); return s.indexOf(x, a.length > 1 ? a[1] : 0);
            case "lastIndexOf": x = typeof a[0] === "number" && t0 === "char" ? String.fromCharCode(a[0]) : sv(a[0]); return s.lastIndexOf(x);
            case "isEmpty": return s.length === 0;
            case "isBlank": return s.trim().length === 0;
            case "trim": case "strip": return mkS(s.trim());
            case "toUpperCase": return mkS(s.toUpperCase());
            case "toLowerCase": return mkS(s.toLowerCase());
            case "replace": { var f1 = t0 === "char" ? String.fromCharCode(a[0]) : sv(a[0]), f2 = t0 === "char" ? String.fromCharCode(a[1]) : sv(a[1]); return mkS(s.split(f1).join(f2)); }
            case "split": { var re; try { re = new RegExp(sv(a[0])); } catch (er) { re = sv(a[0]); } var sp = s === "" ? [""] : s.split(re); while (sp.length > 1 && sp[sp.length - 1] === "") sp.pop(); var ao = { arr: true, t: "String[]", a: sp.map(mkS), id: this.ids++ }; this.track(ao); return ao; }
            case "concat": return mkS(s + sv(a[0]));
            case "repeat": return mkS(s.repeat(a[0]));
            case "toCharArray": { var ca = { arr: true, t: "char[]", a: s.split("").map(function (c) { return c.charCodeAt(0); }), id: this.ids++ }; this.track(ca); return ca; }
            case "matches": return new RegExp("^(?:" + sv(a[0]) + ")$").test(s);
            case "hashCode": { var h = 0; for (var q = 0; q < s.length; q++) h = (Math.imul(31, h) + s.charCodeAt(q)) | 0; return h; }
            case "toString": return r;
          }
          break;
        }
        case "Math": {
          switch (m.name) {
            case "abs": return m.ret === "int" ? Math.abs(a[0]) | 0 : Math.abs(a[0]);
            case "max": return Math.max(a[0], a[1]); case "min": return Math.min(a[0], a[1]);
            case "pow": return Math.pow(a[0], a[1]); case "sqrt": return Math.sqrt(a[0]); case "cbrt": return Math.cbrt(a[0]);
            case "round": return Math.floor(a[0] + 0.5);
            case "floor": return Math.floor(a[0]); case "ceil": return Math.ceil(a[0]);
            case "random": return Math.random(); case "signum": return Math.sign(a[0]); case "hypot": return Math.hypot(a[0], a[1]);
          }
          break;
        }
        case "Integer": case "Double": case "Long": case "Boolean": case "Character": case "Number": {
          switch (m.name) {
            case "parseInt": case "parseLong": {
              this.nnFmt(a[0]); s = sv(a[0]);
              x = this.numFmt(s, "int");
              if (x === null && m.name === "parseLong" && /^[+-]?\d+$/.test(s)) x = parseInt(s, 10);
              if (x === null) throw this.exc("NumberFormatException", "For input string: \"" + s + "\"", "„" + s + "“ ist keine ganze Zahl. " + (/[.,]/.test(s) ? "Für Kommazahlen nehmen Sie Double.parseDouble." : /^\s|\s$/.test(s) ? "Achtung: Leerzeichen am Anfang oder Ende." : s === "" ? "Die Eingabe ist leer." : "Erlaubt sind nur Ziffern (und ein Minus am Anfang)."));
              return x;
            }
            case "parseDouble": {
              this.nnFmt(a[0]); s = sv(a[0]).trim();
              if (/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?[dDfF]?$/.test(s) || /^[+-]?(Infinity|NaN)$/.test(s)) return parseFloat(s.replace(/[dDfF]$/, ""));
              throw this.exc("NumberFormatException", s === "" ? "empty String" : "For input string: \"" + s + "\"", s.indexOf(",") >= 0 ? "Double.parseDouble erwartet einen Punkt als Dezimaltrennzeichen: „" + s.replace(",", ".") + "“." : "„" + s + "“ ist keine Zahl.");
            }
            case "parseBoolean": return a[0] !== null && sv(a[0]).toLowerCase() === "true";
            case "valueOf": if (isS(a[0])) return m.cls === "Integer" ? yield* this.lib({ cls: "Integer", name: "parseInt", ret: "int", static: true }, null, a, ats, e) : yield* this.lib({ cls: "Double", name: "parseDouble", ret: "double", static: true }, null, a, ats, e); return a[0];
            case "toString": if (m.static) return mkS(yield* this.str(a[0], m.cls === "Integer" ? "int" : "double")); return mkS(yield* this.str(r, unbox(m.cls)));
            case "compare": return a[0] < a[1] ? -1 : a[0] > a[1] ? 1 : 0;
            case "compareTo": this.nn(a[0]); return r < a[0] ? -1 : r > a[0] ? 1 : 0;
            case "sum": return (a[0] + a[1]) | 0; case "max": return Math.max(a[0], a[1]); case "min": return Math.min(a[0], a[1]);
            case "isNaN": return a[0] !== a[0];
            case "intValue": return m.cls === "Double" ? this.cast(r, "double", "int") : r;
            case "doubleValue": case "longValue": case "booleanValue": case "charValue": return r;
            case "equals": return a[0] !== null && r === a[0];
            case "isDigit": return /[0-9]/.test(String.fromCharCode(a[0]));
            case "isLetter": return /\p{L}/u.test(String.fromCharCode(a[0]));
            case "isLetterOrDigit": return /[\p{L}0-9]/u.test(String.fromCharCode(a[0]));
            case "isUpperCase": x = String.fromCharCode(a[0]); return x !== x.toLowerCase() && x === x.toUpperCase();
            case "isLowerCase": x = String.fromCharCode(a[0]); return x !== x.toUpperCase() && x === x.toLowerCase();
            case "isWhitespace": return /\s/.test(String.fromCharCode(a[0]));
            case "toUpperCase": return String.fromCharCode(a[0]).toUpperCase().charCodeAt(0);
            case "toLowerCase": return String.fromCharCode(a[0]).toLowerCase().charCodeAt(0);
            case "getNumericValue": x = String.fromCharCode(a[0]); return /[0-9]/.test(x) ? +x : /[a-z]/i.test(x) ? x.toLowerCase().charCodeAt(0) - 87 : -1;
          }
          break;
        }
        case "System": {
          if (m.name === "currentTimeMillis") return Date.now();
          if (m.name === "nanoTime") return Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) * 1e6);
          if (m.name === "exit") { var ex = new JThrow({ cls: "__exit", code: a[0] }); throw ex; }
          break;
        }
        case "Thread": if (m.name === "sleep") { if (this.io.sleep) yield { k: "sleep", ms: a[0] }; return; } break;
        case "Scanner": return yield* this.scan(m.name, r, e);
        case "ArrayList": return yield* this.list(m, r, a, ats, e);
        case "Random": {
          switch (m.name) {
            case "nextInt":
              if (!a.length) return (this.rnd(r) * 4294967296 | 0);
              if (a.length === 2) { if (a[0] >= a[1]) throw this.exc("IllegalArgumentException", "bound must be greater than origin"); return a[0] + Math.floor(this.rnd(r) * (a[1] - a[0])); }
              if (a[0] <= 0) throw this.exc("IllegalArgumentException", "bound must be positive", "nextInt(n) braucht eine Zahl größer als 0.");
              return Math.floor(this.rnd(r) * a[0]);
            case "nextDouble": return this.rnd(r);
            case "nextBoolean": return this.rnd(r) < 0.5;
          }
          break;
        }
        case "Arrays": {
          var arr = a[0];
          if (m.name === "toString") { if (arr === null) return "null"; var ps = []; for (var k = 0; k < arr.a.length; k++) ps.push(yield* this.str(arr.a[k], elemOf(arr.t))); return mkS("[" + ps.join(", ") + "]"); }
          if (m.name === "sort") { this.nn(arr); var et = elemOf(arr.t); arr.a.sort(et === "String" ? function (p, q) { p = sv(p); q = sv(q); return p < q ? -1 : p > q ? 1 : 0; } : function (p, q) { return p - q; }); return; }
          if (m.name === "fill") { this.nn(arr); for (var k2 = 0; k2 < arr.a.length; k2++) arr.a[k2] = a[1]; return; }
          break;
        }
        case "JOptionPane": return yield* this.dialog(m, a, ats);
        case "Component": case "Container": case "JComponent": case "JFrame": case "JPanel": case "JLabel": case "JTextField": case "JButton": case "JComboBox": case "ActionEvent":
          return this.gui(m, r, a);
        case "Class": return mkS(r.n);
        case "Object": case "Throwable": default: {
          if (m.name === "toString") return mkS(yield* this.str(r, "Object"));
          if (m.name === "equals") return r === a[0];
          if (m.name === "hashCode") return r && r.id ? (r.id * 2654435761) | 0 : 0;
          if (m.name === "getClass") return { cls: "Class", n: isS(r) ? "String" : r.arr ? r.t : r.cls, id: 0 };
          if (m.name === "getMessage") return r.msg === undefined ? null : r.msg;
          if (m.name === "printStackTrace") { this.out(this.stackText(r) + "\n", "err"); return; }
        }
      }
      throw new Error("Nicht unterstützt: " + key);
    },
    cmpStr: function (p, q) { var n = Math.min(p.length, q.length); for (var i = 0; i < n; i++) if (p.charCodeAt(i) !== q.charCodeAt(i)) return p.charCodeAt(i) - q.charCodeAt(i); return p.length - q.length; },
    nn: function (v) { if (v === null || v === undefined) throw this.exc("NullPointerException", null); },
    nnFmt: function (v) { if (v === null) throw this.exc("NumberFormatException", "Cannot parse null string: null"); },
    varargs: function (a, ats, m, from) {
      if (a.length === from + 1 && a[from] && a[from].arr && isArr(ats[from] || "")) return { v: a[from].a, t: a[from].a.map(function () { return elemOf(ats[from]); }) };
      return { v: a.slice(from), t: ats.slice(from) };
    },
    *fmtArgs(a, ats, m) { var va = this.varargs(a, ats, m, 1); if (a[0] === null) throw this.exc("NullPointerException", null); return yield* this.format(a[0], va.v, va.t); },
    stackText: function (o) {
      var head = (LIB[o.cls] ? excName(o.cls) : o.cls) + (o.msg !== null && o.msg !== undefined ? ": " + sv(o.msg) : "");
      return head + (o.trace || []).filter(function (f) { return f.name !== "<pad>"; }).map(function (f) { return "\n\tat " + f.cls + "." + (f.name === f.cls ? "<init>" : f.name) + "(" + f.cls + ".java:" + f.line + ")"; }).join("");
    },
    *scan(n, sc, e) {
      var t, v;
      switch (n) {
        case "nextLine": v = yield* this.line(sc); if (v === null) throw this.exc("NoSuchElementException", "No line found"); return mkS(v);
        case "next": t = yield* this.token(sc); if (!t) throw this.exc("NoSuchElementException", null); this.consume(t); return mkS(t.tok);
        case "nextInt": case "nextLong":
          t = yield* this.token(sc); if (!t) throw this.exc("NoSuchElementException", null);
          v = this.numFmt(t.tok, "int");
          if (v === null && n === "nextLong" && /^[+-]?\d+$/.test(t.tok)) v = parseInt(t.tok, 10);
          if (v === null) throw this.exc("InputMismatchException", /^[+-]?\d+$/.test(t.tok) ? "For input string: \"" + t.tok + "\"" : null, "Die Eingabe „" + t.tok + "“ ist keine ganze Zahl, nextInt() erwartet aber eine." + (/[.,]/.test(t.tok) ? " Für Kommazahlen braucht das Programm nextDouble()." : ""));
          this.consume(t); return v;
        case "nextDouble":
          t = yield* this.token(sc); if (!t) throw this.exc("NoSuchElementException", null);
          v = this.numFmt(t.tok, "double");
          if (v === null) throw this.exc("InputMismatchException", null, /^[+-]?\d+\.\d+$/.test(t.tok) ? "Auf deutschen Rechnern erwartet der Scanner Kommazahlen mit Komma: " + t.tok.replace(".", ",") + " statt " + t.tok + "." : "Die Eingabe „" + t.tok + "“ ist keine Zahl.");
          this.consume(t); return v;
        case "nextBoolean":
          t = yield* this.token(sc); if (!t) throw this.exc("NoSuchElementException", null);
          if (!/^(true|false)$/i.test(t.tok)) throw this.exc("InputMismatchException", null, "Erwartet wird true oder false.");
          this.consume(t); return t.tok.toLowerCase() === "true";
        case "hasNextInt": t = yield* this.token(sc); return !!t && this.numFmt(t.tok, "int") !== null;
        case "hasNextDouble": t = yield* this.token(sc); return !!t && this.numFmt(t.tok, "double") !== null;
        case "hasNext": t = yield* this.token(sc); return !!t;
        case "hasNextLine": {
          var b = sc && sc.own ? sc : this;
          while (true) { var buf = b === this ? this.inbuf : b.buf, pos = b === this ? this.inpos : b.pos; if (pos < buf.length) return true; if (b !== this || this.eof) return false; yield "in"; }
        }
        case "close": return;
      }
    },
    *list(m, L, a, ats, e) {
      var n = L.list.length, self = this;
      function chk(i, len) { if (i < 0 || i >= len) throw self.exc("IndexOutOfBoundsException", "Index " + i + " out of bounds for length " + len, len === 0 ? "Die Liste ist leer. Es gibt noch kein Element mit Index " + i + "." : "Die Liste hat " + len + " Elemente mit den Indizes 0 bis " + (len - 1) + "."); }
      var eq = function (p, q) { if (p === null || q === null) return p === q; if (isS(p) && isS(q)) return sv(p) === sv(q); if (typeof p === "number" || typeof p === "boolean") return p === q; return p === q; };
      var eqU = function* (p, q) { if (p && p.cls && self.cl[p.cls]) { var ov = self.vfind(p.cls, { name: "equals", ptypes: ["Object"] }); if (ov) return !!(yield* self.invoke(ov, p, [q], p.cls, ["Object"])); } return eq(p, q); };
      switch (m.name) {
        case "add":
          if (a.length === 2) { if (a[0] < 0 || a[0] > n) chk(a[0], n); L.list.splice(a[0], 0, a[1]); L.mod++; return; }
          L.list.push(a[0]); L.mod++; return true;
        case "get": chk(a[0], n); return L.list[a[0]];
        case "set": chk(a[0], n); x = L.list[a[0]]; L.list[a[0]] = a[1]; return x;
        case "remove":
          if (m.ptypes[0] === "int") { chk(a[0], n); L.mod++; return L.list.splice(a[0], 1)[0]; }
          for (var i = 0; i < n; i++) if (yield* eqU(L.list[i], a[0])) { L.list.splice(i, 1); L.mod++; return true; }
          return false;
        case "size": return n;
        case "isEmpty": return n === 0;
        case "contains": for (var j = 0; j < n; j++) if (yield* eqU(L.list[j], a[0])) return true; return false;
        case "indexOf": for (var k = 0; k < n; k++) if (yield* eqU(L.list[k], a[0])) return k; return -1;
        case "lastIndexOf": for (var k2 = n - 1; k2 >= 0; k2--) if (yield* eqU(L.list[k2], a[0])) return k2; return -1;
        case "clear": L.list.length = 0; L.mod++; return;
        case "toString": return mkS(yield* this.str(L, "ArrayList"));
        case "equals": return L === a[0];
      }
      var x;
      throw new Error("ArrayList." + m.name);
    },
    *dialog(m, a, ats) {
      var self = this;
      var msg = a.length > 1 ? yield* this.str(a[1], ats[1]) : yield* this.str(a[0], ats[0]);
      var d = { k: "dlg", kind: m.name, msg: msg, title: a.length > 2 ? sv(a[2]) : (m.name === "showInputDialog" ? "Eingabe" : m.name === "showConfirmDialog" ? "Option auswählen" : "Meldung"), type: a.length > 3 ? a[3] : (m.name === "showConfirmDialog" ? 3 : m.name === "showInputDialog" ? 3 : 1) };
      if (m.name === "showConfirmDialog") d.opt = a.length > 3 && m.ptypes.length >= 4 ? (m.ptypes.length === 5 ? a[3] : a[3]) : 1;
      if (m.name === "showConfirmDialog" && m.ptypes.length === 4) { d.opt = a[3]; d.type = 3; }
      if (m.name === "showConfirmDialog" && m.ptypes.length === 5) { d.opt = a[3]; d.type = a[4]; }
      if (m.name === "showInputDialog" && a.length === 7) {
        var opts = a[5]; d.options = opts && opts.arr ? [] : null;
        if (d.options) for (var i = 0; i < opts.a.length; i++) d.options.push(yield* this.str(opts.a[i], elemOf(opts.t)));
        d.optVals = opts && opts.arr ? opts.a : null;
        d.initial = a[6] !== null ? yield* this.str(a[6], ats[6]) : null;
      }
      if (this.io.headless) {
        // Tests ohne Oberfläche: Antworten aus io.answers
        var ans = (this.io.answers || []).shift();
        this.out("[" + d.title + "] " + msg + (ans !== undefined && m.name !== "showMessageDialog" ? " → " + ans : "") + "\n", "dlg");
        if (m.name === "showMessageDialog") return;
        if (m.name === "showConfirmDialog") return typeof ans === "number" ? ans : 0;
        if (ans === null || ans === undefined) return null;
        if (d.optVals) { var ix = d.options.indexOf(String(ans)); return ix >= 0 ? d.optVals[ix] : null; }
        return mkS(String(ans));
      }
      var res = yield d;
      if (m.name === "showMessageDialog") return;
      if (m.name === "showConfirmDialog") return typeof res === "number" ? res : -1;
      if (res === null || res === undefined) return null;
      if (d.optVals) { var ix2 = d.options.indexOf(String(res)); return ix2 >= 0 ? d.optVals[ix2] : null; }
      return mkS(String(res));
    }
  };

  /* ======================= Ablauf (Thread) für Ausführen und Debugger ======================= */
  function Run(machine, gen, opts) {
    this.m = machine; this.g = gen; this.opts = opts || {}; this.state = "ready"; this.pending = undefined;
    this.bps = this.opts.breakpoints || {}; this.limit = this.opts.limit || 3000000; this.result = undefined;
  }
  Run.prototype = {
    // läuft bis zum Ende, bis zur Eingabe, bis zum Haltepunkt oder bis max Schritte (für die Oberfläche in Portionen)
    // mode: "run" | "into" | "over" | "out"
    go: function (mode, max) {
      // 21.12.2026: Nur beim allerersten Aufruf den Methodenkopf von main überspringen. Vorher wurde bei jedem
      // Fortsetzen die nächste Anweisung übersprungen, „Nächste Zeile“ und „Hinein“ ließen also jede zweite Zeile aus.
      var m = this.m, depth0 = m.stack.length, n = 0, first = !this.begun;
      this.begun = true;
      max = max || 20000; mode = mode || "run";
      if (this.state === "done" || this.state === "error" || this.state === "stopped") return this.state;
      this.state = "running";
      while (true) {
        var r;
        try { r = this.g.next(this.pending); }
        catch (e) { return this.fail(e); }
        this.pending = undefined;
        if (r.done) { this.state = "done"; this.result = r.value; return "done"; }
        var y = r.value;
        if (y === "s") {
          n++;
          if (m.steps > this.limit) { this.state = "paused"; this.why = "limit"; this.limit += this.opts.limitStep || 3000000; return "paused"; }
          var fr = m.stack[m.stack.length - 1], d = m.stack.length;
          if (!first || mode === "run") {
            if (mode === "into") { this.state = "paused"; this.why = "step"; return "paused"; }
            if (mode === "over" && d <= depth0) { this.state = "paused"; this.why = "step"; return "paused"; }
            if (mode === "out" && d < depth0) { this.state = "paused"; this.why = "step"; return "paused"; }
            if (fr && this.bps[(fr.file || "") + ":" + fr.line] && fr.name !== "<pad>" && this.lastBp !== fr.line + ":" + d + ":" + m.steps) { this.lastBp = fr.line + ":" + d + ":" + m.steps; this.state = "paused"; this.why = "bp"; return "paused"; }
          }
          first = false;
          if (n >= max) { this.state = "ready"; return "ready"; }
          continue;
        }
        if (y === "in") { this.state = "input"; return "input"; }
        if (y && y.k === "dlg") { this.state = "dialog"; this.dlg = y; return "dialog"; }
        if (y && y.k === "sleep") { this.state = "sleep"; this.sleepMs = y.ms; return "sleep"; }
      }
    },
    answer: function (v) { this.pending = v; this.dlg = null; this.state = "ready"; },
    input: function (text) { this.m.giveInput(text); this.state = "ready"; },
    stop: function () { try { this.g.return(); } catch (e) { } this.state = "stopped"; },
    fail: function (e) {
      if (e instanceof JThrow) {
        if (e.obj.cls === "__exit") { this.state = "done"; this.m.exited = true; return "done"; }
        this.state = "error"; this.exc = e.obj;
        this.text = "Exception in thread \"" + (this.opts.thread || "main") + "\" " + this.m.stackText(e.obj);
        this.hint = e.obj.hint || "";
        var top = (e.obj.trace || [])[0]; this.errLine = top ? top.line : 0; this.errFile = top ? top.file : "";
        this.m.stack.length = 0;
        return "error";
      }
      this.state = "error"; this.internal = true; this.text = "Interner Fehler im Java-Labor: " + (e && e.message ? e.message : e); this.hint = "Das liegt nicht an Ihrem Code. Bitte der Lehrkraft melden.";
      if (typeof console !== "undefined") console.error(e);
      this.m.stack.length = 0;
      return "error";
    },
    // synchron bis zum Ende (Tests, Prüfungen ohne Oberfläche); inputs: Zeilen
    runAll: function (inputs, maxSteps) {
      var lines = (inputs || []).slice(), guard = 0;
      this.limit = maxSteps || this.limit;
      while (guard++ < 100000) {
        var st = this.go("run", 1e9);
        if (st === "input") { if (!lines.length) { this.m.eof = true; this.state = "ready"; continue; } var ln = String(lines.shift()); this.m.out(ln + "\n", "in"); this.input(ln + "\n"); continue; }
        if (st === "dialog") { var ans = lines.length ? lines.shift() : null; this.answer(ans); continue; }
        if (st === "sleep") { this.state = "ready"; continue; }
        if (st === "paused" && this.why === "limit") { this.state = "error"; this.text = "Das Programm läuft sehr lange – vermutlich eine Endlosschleife."; this.hint = "Prüfen Sie, ob sich die Bedingung der Schleife irgendwann ändert."; this.endless = true; return "error"; }
        if (st === "paused") continue;
        return st;
      }
      return this.state;
    },
    // sichtbare Variablen des obersten bzw. eines bestimmten Rahmens (für den Debugger)
    vars: function (fi) {
      var fr = this.m.stack[fi === undefined ? this.m.stack.length - 1 : fi]; if (!fr) return [];
      var out = [], seen = {};
      // innere Blöcke zuerst (verdecken äußere Namen), Anzeige aber in Deklarationsreihenfolge
      for (var i = fr.scopes.length - 1; i >= 0; i--) {
        var sc = fr.scopes[i], part = [];
        Object.keys(sc.v).forEach(function (k) { if (!seen[k]) { seen[k] = 1; part.push({ name: k, t: sc.t[k] || "?", v: sc.v[k] }); } });
        out = part.concat(out);
      }
      return out;
    }
  };

  /* ======================= Öffentliche Schnittstelle ======================= */
  function compile(files) {
    var units = [], errors = [];
    files.forEach(function (f) {
      try { units.push(parse(f.code, f.name)); }
      catch (e) { if (e instanceof CErr) errors.push({ file: f.name, line: e.line, col: e.col, msg: e.msg, de: e.de }); else throw e; }
    });
    if (errors.length) return { ok: false, errors: errors, warnings: [] };
    var ch = new Checker(units).run();
    // Dateiname und Klassenname
    units.forEach(function (u) {
      var want = String(u.file || "").replace(/\.java$/, "");
      if (want && !/^(Direkt|__)/.test(want)) u.classes.forEach(function (c) { if (c.mods.public && c.name !== want && u.classes.length === 1 && files.some(function (f) { return f.name === u.file && f.strictName; })) ch.errors.push({ file: u.file, line: c.line, col: 1, msg: "class " + c.name + " is public, should be declared in a file named " + c.name + ".java", de: "Datei und Klasse müssen gleich heißen." }); });
    });
    var order = files.map(function (f) { return f.name; });
    ch.errors.sort(function (a, b) { return (order.indexOf(a.file) - order.indexOf(b.file)) || (a.line - b.line) || (a.col - b.col); });
    var mains = Object.keys(ch.classes).filter(function (n) { return ch.classes[n].hasMain; });
    var prog = { classes: ch.classes, checker: ch, units: units, mains: mains, files: order };
    return { ok: !ch.errors.length, errors: ch.errors, warnings: ch.warnings, prog: prog };
  }
  function machine(prog, io) { return new Machine(prog, io); }
  function runMain(m, cn, opts) {
    var c = m.cl[cn], mm = (c.methodMap.main || []).filter(function (x) { return x.mods.static; })[0];
    var argv = { arr: true, t: "String[]", a: [], id: m.ids++ };
    var gen = (function* () { yield* m.clinit(cn); return yield* m.invoke(mm, null, [argv], cn, ["String[]"]); })();
    return new Run(m, gen, opts);
  }
  // Direkteingabe (Codepad) und Objekt-Werkbank: Ausdruck oder Anweisungen mit Variablen der Werkbank
  function pad(prog, code, vars, m, opts) {
    vars = vars || {};
    var toks, ast, isExpr = true;
    try {
      toks = lex(code, "Direkteingabe");
      var p = new Parser(toks, "Direkteingabe");
      try { ast = p.expr(); if (p.peek().k !== "eof") { if (p.is(";") && p.peek(1).k === "eof") { } else throw new CErr(0, 0, "x", ""); } }
      catch (e1) {
        if (!(e1 instanceof CErr)) throw e1;
        isExpr = false; p = new Parser(lex(code.trim().replace(/[^;}]$/, "$&;"), "Direkteingabe"), "Direkteingabe");
        var body = []; while (p.peek().k !== "eof") body.push(p.stmt());
        ast = { k: "block", body: body, line: 1 };
      }
    } catch (e) { if (e instanceof CErr) return { ok: false, errors: [{ file: "Direkteingabe", line: e.line, col: e.col, msg: e.msg, de: e.de }] }; throw e; }
    var ch = prog.checker; ch.errors = []; ch.warnings = [];
    var padCls = { name: "__pad", pad: true, file: "Direkteingabe", fieldMap: D(), methodMap: D(), fields: [], methods: [], ctors: [] };
    ch.cur = padCls;
    var ctx = ch.ctx(padCls, null, true); ctx.ret = undefined;
    Object.keys(vars).forEach(function (k) { ctx.scopes[0][k] = { t: vars[k].t, line: 0 }; ctx.da[k] = true; });
    var t = null;
    if (isExpr) t = ch.expr(ast, ctx, true);
    else { ctx.scopes.push(D()); ch.block(ast, ctx, true); }
    if (ch.errors.length) return { ok: false, errors: ch.errors.slice() };
    var newVars = {};
    if (!isExpr) ctx.scopes.forEach(function (sc, i) { if (i === 0) return; Object.keys(sc).forEach(function (k) { newVars[k] = sc[k].t; }); });
    var fr = { cls: "Direkteingabe", name: "<pad>", file: "Direkteingabe", line: 1, scopes: [{ v: D(), t: D() }], self: null };
    Object.keys(vars).forEach(function (k) { fr.scopes[0].v[k] = vars[k].v; fr.scopes[0].t[k] = vars[k].t; });
    var gen = (function* () {
      m.stack.push(fr);
      try {
        if (isExpr) { var v = yield* m.ev(ast, fr); return { v: v, t: t }; }
        fr.scopes.push({ v: D(), t: D() });
        for (var i = 0; i < ast.body.length; i++) yield* m.exec(ast.body[i], fr);
        var nv = {}; Object.keys(newVars).forEach(function (k) { nv[k] = { v: fr.scopes[1].v[k], t: newVars[k] }; });
        return { vars: nv };
      } finally { m.stack.pop(); }
    })();
    return { ok: true, isExpr: isExpr, t: t, run: new Run(m, gen, opts) };
  }
  // Wert lesbar darstellen (Debugger, Werkbank) ohne Methodenaufrufe
  function show(m, v, t) {
    if (v === undefined) return "–";
    if (v === null) return "null";
    if (isS(v)) return "\"" + sv(v) + "\"";
    if (typeof v === "number") { var ut = unbox(t || ""); if (ut === "char") return "'" + String.fromCharCode(v) + "'"; if (ut === "double" || ut === "float") return fmtD(v); return String(v); }
    if (typeof v === "boolean") return String(v);
    if (v.arr) return elemOf(v.t) + "[" + v.a.length + "]";
    if (v.cls === "ArrayList") return "ArrayList (" + v.list.length + ")";
    return v.cls;
  }
  function objName(v) { return v && v.cls ? v.cls.charAt(0).toLowerCase() + v.cls.slice(1) : "obj"; }
  // Attribute eines Objekts (für Objektinspektor)
  function fieldsOf(m, o) {
    if (!o || o.arr || isS(o)) return [];
    if (o.cls === "ArrayList") return o.list.map(function (v, i) { return { name: "[" + i + "]", t: o.et, v: v }; });
    var out = [];
    m.clsChain(o.cls).reverse().forEach(function (cn) { var c = m.cl[cn]; if (c) c.fields.forEach(function (f) { if (!f.mods.static) out.push({ name: f.name, t: f.t, v: o.f[cn + "." + f.name], priv: !!f.mods.private, owner: cn }); }); });
    if (o.msg !== undefined && !m.cl[o.cls]) out.push({ name: "message", t: "String", v: o.msg });
    return out;
  }

  // Version 12: Klick auf einen Knopf (oder Auswahl in einer Liste) als eigener Ablauf
  function fire(m, comp, opts) {
    var ls = comp && comp.g ? comp.g.ls.slice() : [];
    var ev = { cls: "ActionEvent", id: m.ids++, f: D(), src: comp, cmd: comp && comp.g ? (comp.g.kind === "JComboBox" ? "comboBoxChanged" : comp.g.cmd || comp.g.text) : "" };
    m.stack.length = 0;
    var gen = (function* () {
      for (var i = 0; i < ls.length; i++) {
        var l = ls[i], mm = m.vfind(l.cls, { name: "actionPerformed", ptypes: ["ActionEvent"] });
        if (mm) yield* m.invoke(mm, l, [ev], l.cls, ["ActionEvent"]);
      }
    })();
    return new Run(m, gen, Object.assign({ thread: "AWT-EventQueue-0", limit: m.steps + 3000000 }, opts || {}));
  }
  // Fensterteile für Tests und Anzeige: nach Attributname (in eigenen Objekten) oder nach Aufschrift
  function guiFind(m, name) {
    var hit = null;
    for (var i = m.objs.length - 1; i >= 0 && !hit; i--) {
      var o = m.objs[i]; if (!o || !o.f) continue;
      Object.keys(o.f).forEach(function (k) { if (!hit && k.split(".").pop() === name && o.f[k] && o.f[k].g) hit = o.f[k]; });
    }
    return hit;
  }
  function guiAll(m) {
    var out = [];
    function walk(o) { if (!o || !o.g) return; out.push(o); o.g.kids.forEach(walk); }
    (m.frames || []).forEach(walk);
    return out;
  }
  function guiByText(m, text) { return guiAll(m).filter(function (o) { return o.g.kind === "JButton" && o.g.text === text; })[0] || null; }
  var API = { compile: compile, machine: machine, runMain: runMain, pad: pad, fire: fire, guiFind: guiFind, guiAll: guiAll, guiByText: guiByText, show: show, fieldsOf: fieldsOf, objName: objName, fmtD: fmtD, sv: sv, isS: isS, LIB: LIB, version: "1.0" };
  if (typeof window !== "undefined") window.JAVA = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
