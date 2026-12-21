/* MiniSQL – eine kleine SQL-Datenbank im Browser, die sich wie SQLite verhält.
   Unterstützt: CREATE/DROP TABLE, ALTER TABLE ADD COLUMN, INSERT, UPDATE, DELETE, SELECT mit
   DISTINCT, WHERE, INNER/LEFT JOIN, GROUP BY, HAVING, ORDER BY, LIMIT, Aggregatfunktionen,
   Unterabfragen (auch EXISTS), CASE, LIKE, BETWEEN, IN, IS NULL, PRAGMA foreign_keys / table_info.
   Typen und Vergleiche folgen den SQLite-Regeln (Typ-Affinität). Fehlermeldungen wie in SQLite. */
(function (global) {
  "use strict";

  /* ---------------- Werte ---------------- */
  function Real(v) { this.v = v; }                 // nur für ganzzahlige Kommazahlen wie 20.0
  function isNum(x) { return typeof x === "number" || x instanceof Real; }
  function nv(x) { return x instanceof Real ? x.v : x; }
  function isReal(x) { return x instanceof Real || (typeof x === "number" && !Number.isInteger(x)); }
  function mkReal(v) { return Number.isInteger(v) ? new Real(v) : v; }
  function SQLError(msg, hint) { this.message = msg; this.hint = hint || ""; }
  SQLError.prototype = Object.create(Error.prototype);

  function fmt(x) {
    if (x === null || x === undefined) return "NULL";
    if (x instanceof Real) return x.v.toFixed(1);
    if (typeof x === "number") {
      if (Number.isInteger(x)) return String(x);
      var s = String(Number(x.toPrecision(15)));
      return s;
    }
    return String(x);
  }
  var NUMRE = /^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?\s*$/;
  function textToNum(s) {
    if (!NUMRE.test(s)) return null;
    var t = s.trim(), v = Number(t);
    if (/[.eE]/.test(t)) return mkReal(v);
    return v;
  }
  function toNumeric(x) { // für Rechnungen: Text wird möglichst zur Zahl, sonst 0
    if (x === null) return null;
    if (isNum(x)) return x;
    var m = String(x).match(/^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?/);
    if (!m) return 0;
    return /[.eE]/.test(m[0]) ? mkReal(Number(m[0])) : Number(m[0]);
  }
  function truthy(x) { if (x === null) return null; var n = nv(toNumeric(x)); return n !== 0; }
  function b2i(b) { return b === null ? null : (b ? 1 : 0); }

  function affinityOf(type) {
    var t = String(type || "").toUpperCase();
    if (t.indexOf("INT") >= 0) return "INTEGER";
    if (/CHAR|CLOB|TEXT/.test(t)) return "TEXT";
    if (t === "" || t.indexOf("BLOB") >= 0) return "BLOB";
    if (/REAL|FLOA|DOUB/.test(t)) return "REAL";
    return "NUMERIC";
  }
  function applyAff(aff, v) {
    if (v === null) return null;
    if (aff === "TEXT") return isNum(v) ? fmt(v) : v;
    if (aff === "INTEGER" || aff === "NUMERIC") {
      if (typeof v === "string") { var n = textToNum(v); if (n === null) return v; v = n; }
      if (v instanceof Real) return v.v;
      return v;
    }
    if (aff === "REAL") {
      if (typeof v === "string") { var r = textToNum(v); if (r === null) return v; v = r; }
      return mkReal(nv(v));
    }
    return v;
  }
  function typeRank(x) { return x === null ? 0 : isNum(x) ? 1 : 2; }
  function cmp(a, b) { // SQLite-Sortierung: NULL < Zahlen < Text (binär)
    var ra = typeRank(a), rb = typeRank(b);
    if (ra !== rb) return ra - rb;
    if (ra === 0) return 0;
    if (ra === 1) { var x = nv(a), y = nv(b); return x < y ? -1 : x > y ? 1 : 0; }
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function asciiLower(s) { return s.replace(/[A-Z]/g, function (c) { return c.toLowerCase(); }); }
  function asciiUpper(s) { return s.replace(/[a-z]/g, function (c) { return c.toUpperCase(); }); }

  /* ---------------- Zerlegen in Wörter ---------------- */
  var KEYWORDS = ("SELECT FROM WHERE AND OR NOT IN IS NULL LIKE GLOB BETWEEN AS ON JOIN INNER LEFT RIGHT FULL OUTER CROSS NATURAL USING GROUP BY HAVING ORDER ASC DESC LIMIT OFFSET " +
    "DISTINCT ALL INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE DROP IF EXISTS PRIMARY KEY FOREIGN REFERENCES UNIQUE DEFAULT CHECK CONSTRAINT " +
    "AUTOINCREMENT PRAGMA CASE WHEN THEN ELSE END ALTER ADD COLUMN RENAME TO UNION EXCEPT INTERSECT CAST COLLATE TRUE FALSE ESCAPE DATABASE USE").split(" ");
  var KW = {}; KEYWORDS.forEach(function (k) { KW[k] = true; });

  function tokenize(src) {
    var toks = [], i = 0, n = src.length;
    while (i < n) {
      var c = src[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === "-" && src[i + 1] === "-") { while (i < n && src[i] !== "\n") i++; continue; }
      if (c === "/" && src[i + 1] === "*") { var e = src.indexOf("*/", i + 2); i = e < 0 ? n : e + 2; continue; }
      var start = i;
      if (c === "'") {
        var s = ""; i++;
        while (true) {
          if (i >= n) throw new SQLError("unrecognized token: \"" + src.slice(start, start + 20) + "\"", "Ein Text in einfachen Anführungszeichen wird nicht geschlossen. Prüfen Sie, ob jedes ' ein Gegenstück hat.");
          if (src[i] === "'") { if (src[i + 1] === "'") { s += "'"; i += 2; continue; } i++; break; }
          s += src[i++];
        }
        toks.push({ t: "str", v: s, s: start, e: i }); continue;
      }
      if (c === '"' || c === "`" || c === "[") {
        var close = c === "[" ? "]" : c, j = src.indexOf(close, i + 1);
        if (j < 0) throw new SQLError("unrecognized token: \"" + src.slice(start, start + 20) + "\"");
        toks.push({ t: "id", v: src.slice(i + 1, j), s: start, e: j + 1, q: true, dq: c === '"' }); i = j + 1; continue;
      }
      if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(src[i + 1] || ""))) {
        var m = src.slice(i).match(/^(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?/);
        i += m[0].length;
        if (/[A-Za-z_]/.test(src[i] || "")) throw new SQLError("unrecognized token: \"" + src.slice(start, i + 1) + "\"");
        toks.push({ t: "num", v: m[0], s: start, e: i }); continue;
      }
      if (/[A-Za-z_À-ɏ]/.test(c)) {
        var w = src.slice(i).match(/^[A-Za-z_À-ɏ0-9$]+/)[0]; i += w.length;
        var up = w.toUpperCase();
        toks.push(KW[up] ? { t: "kw", v: up, s: start, e: i, raw: w } : { t: "id", v: w, s: start, e: i }); continue;
      }
      var two = src.substr(i, 2);
      if (["<=", ">=", "<>", "!=", "==", "||"].indexOf(two) >= 0) { toks.push({ t: "op", v: two, s: i, e: i + 2 }); i += 2; continue; }
      if ("=<>+-*/%(),;.".indexOf(c) >= 0) { toks.push({ t: "op", v: c, s: i, e: i + 1 }); i++; continue; }
      if (c === "…") throw new SQLError("unrecognized token: \"…\"", "Das ist ein Platzhalter aus dem Material. Ersetzen Sie … durch echte Spalten-, Tabellen- oder Bedingungsangaben.");
      throw new SQLError("unrecognized token: \"" + c + "\"", "Dieses Zeichen gehört nicht zu SQL. Texte gehören in einfache Anführungszeichen: 'Köln'.");
    }
    toks.push({ t: "eof", v: "", s: n, e: n });
    return toks;
  }

  /* ---------------- Parser ---------------- */
  function Parser(src) { this.src = src; this.toks = tokenize(src); this.p = 0; }
  Parser.prototype = {
    peek: function (o) { return this.toks[this.p + (o || 0)]; },
    next: function () { return this.toks[this.p++]; },
    isKw: function (k, o) { var t = this.peek(o); return t.t === "kw" && t.v === k; },
    isOp: function (v, o) { var t = this.peek(o); return t.t === "op" && t.v === v; },
    acceptKw: function (k) { if (this.isKw(k)) { this.p++; return true; } return false; },
    acceptOp: function (v) { if (this.isOp(v)) { this.p++; return true; } return false; },
    fail: function (t) {
      t = t || this.peek();
      if (t.t === "eof") throw new SQLError("incomplete input", "Die Anweisung ist unvollständig. Fehlt am Ende etwas, zum Beispiel ein Tabellenname oder eine schließende Klammer?");
      throw new SQLError("near \"" + (t.raw || this.src.slice(t.s, t.e)) + "\": syntax error", syntaxHint(this, t));
    },
    kw: function (k) { if (!this.acceptKw(k)) this.fail(); },
    op: function (v) { if (!this.acceptOp(v)) this.fail(); },
    ident: function () {
      var t = this.peek();
      if (t.t === "id") { this.p++; return t.v; }
      if (t.t === "kw" && ["KEY", "ROWID", "TEXT", "DATE"].indexOf(t.v) >= 0) { this.p++; return t.raw; }
      this.fail();
    },
    statements: function () {
      var out = [];
      while (this.peek().t !== "eof") {
        if (this.acceptOp(";")) continue;
        var st = this.p, s = this.statement();
        s.text = this.src.slice(this.toks[st].s, this.peek().s).trim();
        out.push(s);
        if (!this.acceptOp(";") && this.peek().t !== "eof") this.fail();
      }
      return out;
    },
    statement: function () {
      var t = this.peek();
      if (t.t === "kw") {
        switch (t.v) {
          case "SELECT": return this.select();
          case "INSERT": return this.insert();
          case "UPDATE": return this.update();
          case "DELETE": return this.del();
          case "CREATE": return this.create();
          case "DROP": return this.drop();
          case "PRAGMA": return this.pragma();
          case "ALTER": return this.alter();
          case "USE": this.kw("USE"); return { type: "db", use: true, name: this.ident() };
        }
      }
      this.fail();
    },
    select: function () {
      this.kw("SELECT");
      var q = { type: "select", distinct: false, cols: [], from: null, where: null, group: null, having: null, order: null, limit: null, offset: null };
      if (this.acceptKw("DISTINCT")) q.distinct = true; else this.acceptKw("ALL");
      do {
        var st = this.peek();
        if (this.isOp("*")) { this.p++; q.cols.push({ star: true }); continue; }
        if ((st.t === "id") && this.isOp(".", 1) && this.isOp("*", 2)) { this.p += 3; q.cols.push({ star: true, table: st.v }); continue; }
        var e = this.expr(), endTok = this.toks[this.p - 1], alias = null;
        if (this.acceptKw("AS")) alias = this.peek().t === "str" ? this.next().v : this.ident();
        else if (this.peek().t === "id") alias = this.next().v;
        else if (this.peek().t === "str") alias = this.next().v;
        q.cols.push({ expr: e, alias: alias, text: this.src.slice(st.s, endTok.e) });
      } while (this.acceptOp(","));
      if (this.acceptKw("FROM")) q.from = this.from();
      if (this.acceptKw("WHERE")) q.where = this.expr();
      if (this.acceptKw("GROUP")) { this.kw("BY"); q.group = this.exprList(); }
      if (this.acceptKw("HAVING")) q.having = this.expr();
      if (this.isKw("UNION") || this.isKw("EXCEPT") || this.isKw("INTERSECT")) throw new SQLError(this.peek().v + " wird hier nicht unterstützt.", "Mengenoperationen wie UNION sind im Unterricht nicht vorgesehen.");
      if (this.acceptKw("ORDER")) {
        this.kw("BY"); q.order = [];
        do { var oe = this.expr(), desc = false; if (this.acceptKw("DESC")) desc = true; else this.acceptKw("ASC"); q.order.push({ expr: oe, desc: desc }); } while (this.acceptOp(","));
      }
      if (this.acceptKw("LIMIT")) {
        q.limit = this.expr();
        if (this.acceptKw("OFFSET")) q.offset = this.expr();
        else if (this.acceptOp(",")) { q.offset = q.limit; q.limit = this.expr(); }
      }
      return q;
    },
    from: function () {
      var srcs = [this.tableRef(null)];
      while (true) {
        var kind = null;
        if (this.acceptOp(",")) kind = "cross";
        else if (this.acceptKw("CROSS")) { this.kw("JOIN"); kind = "cross"; }
        else if (this.acceptKw("INNER")) { this.kw("JOIN"); kind = "inner"; }
        else if (this.acceptKw("LEFT")) { this.acceptKw("OUTER"); this.kw("JOIN"); kind = "left"; }
        else if (this.isKw("RIGHT") || this.isKw("FULL")) throw new SQLError(this.peek().v + " JOIN wird hier nicht unterstützt.", "Verwenden Sie LEFT JOIN und vertauschen Sie die Tabellen.");
        else if (this.isKw("NATURAL")) throw new SQLError("NATURAL JOIN wird hier nicht unterstützt.", "Schreiben Sie die Verknüpfung mit ON aus.");
        else if (this.acceptKw("JOIN")) kind = "inner";
        if (!kind) break;
        var r = this.tableRef(kind);
        if (kind !== "cross") {
          if (this.acceptKw("ON")) r.on = this.expr();
          else if (this.acceptKw("USING")) { this.op("("); r.using = []; do { r.using.push(this.ident()); } while (this.acceptOp(",")); this.op(")"); }
        }
        srcs.push(r);
      }
      return srcs;
    },
    tableRef: function (kind) {
      var r = { kind: kind };
      if (this.isOp("(")) { this.p++; r.sub = this.select(); this.op(")"); }
      else r.name = this.ident();
      if (this.acceptKw("AS")) r.alias = this.ident();
      else if (this.peek().t === "id") r.alias = this.next().v;
      return r;
    },
    exprList: function () { var l = []; do { l.push(this.expr()); } while (this.acceptOp(",")); return l; },
    expr: function () { return this.orExpr(); },
    orExpr: function () { var l = this.andExpr(); while (this.acceptKw("OR")) l = { k: "or", a: l, b: this.andExpr() }; return l; },
    andExpr: function () { var l = this.notExpr(); while (this.acceptKw("AND")) l = { k: "and", a: l, b: this.notExpr() }; return l; },
    notExpr: function () { if (this.acceptKw("NOT")) return { k: "not", a: this.notExpr() }; return this.eqExpr(); },
    eqExpr: function () {
      var l = this.relExpr();
      while (true) {
        var t = this.peek();
        if (t.t === "op" && ["=", "==", "!=", "<>"].indexOf(t.v) >= 0) { this.p++; l = { k: "cmp", op: t.v === "==" ? "=" : t.v === "<>" ? "!=" : t.v, a: l, b: this.relExpr() }; continue; }
        if (this.isKw("IS")) {
          this.p++; var neg = this.acceptKw("NOT");
          if (this.acceptKw("NULL")) { l = { k: "isnull", a: l, neg: neg }; continue; }
          l = { k: "is", a: l, b: this.relExpr(), neg: neg }; continue;
        }
        var negp = false, save = this.p;
        if (this.isKw("NOT") && (this.isKw("IN", 1) || this.isKw("LIKE", 1) || this.isKw("BETWEEN", 1) || this.isKw("GLOB", 1))) { this.p++; negp = true; }
        if (this.acceptKw("IN")) {
          this.op("(");
          if (this.isKw("SELECT")) { var sq = this.select(); this.op(")"); l = { k: "insub", a: l, q: sq, neg: negp }; continue; }
          var list = this.isOp(")") ? [] : this.exprList(); this.op(")");
          l = { k: "in", a: l, list: list, neg: negp }; continue;
        }
        if (this.acceptKw("LIKE")) { var pat = this.relExpr(), esc = null; if (this.acceptKw("ESCAPE")) esc = this.relExpr(); l = { k: "like", a: l, b: pat, esc: esc, neg: negp }; continue; }
        if (this.acceptKw("GLOB")) { l = { k: "glob", a: l, b: this.relExpr(), neg: negp }; continue; }
        if (this.acceptKw("BETWEEN")) { var lo = this.relExpr(); this.kw("AND"); var hi = this.relExpr(); l = { k: "between", a: l, lo: lo, hi: hi, neg: negp }; continue; }
        this.p = save;
        return l;
      }
    },
    relExpr: function () {
      var l = this.addExpr();
      while (true) {
        var t = this.peek();
        if (t.t === "op" && ["<", "<=", ">", ">="].indexOf(t.v) >= 0) { this.p++; l = { k: "cmp", op: t.v, a: l, b: this.addExpr() }; continue; }
        return l;
      }
    },
    addExpr: function () {
      var l = this.mulExpr();
      while (this.isOp("+") || this.isOp("-")) { var o = this.next().v; l = { k: "arith", op: o, a: l, b: this.mulExpr() }; }
      return l;
    },
    mulExpr: function () {
      var l = this.catExpr();
      while (this.isOp("*") || this.isOp("/") || this.isOp("%")) { var o = this.next().v; l = { k: "arith", op: o, a: l, b: this.catExpr() }; }
      return l;
    },
    catExpr: function () { var l = this.unary(); while (this.acceptOp("||")) l = { k: "concat", a: l, b: this.unary() }; return l; },
    unary: function () {
      if (this.acceptOp("-")) return { k: "neg", a: this.unary() };
      if (this.acceptOp("+")) return this.unary();
      var e = this.primary();
      if (this.acceptKw("COLLATE")) this.ident();
      return e;
    },
    primary: function () {
      var t = this.peek();
      if (t.t === "num") { this.p++; return { k: "lit", v: /[.eE]/.test(t.v) ? mkReal(Number(t.v)) : Number(t.v) }; }
      if (t.t === "str") { this.p++; return { k: "lit", v: t.v }; }
      if (t.t === "kw") {
        if (t.v === "NULL") { this.p++; return { k: "lit", v: null }; }
        if (t.v === "TRUE") { this.p++; return { k: "lit", v: 1 }; }
        if (t.v === "FALSE") { this.p++; return { k: "lit", v: 0 }; }
        if (t.v === "EXISTS") { this.p++; this.op("("); var q = this.select(); this.op(")"); return { k: "exists", q: q }; }
        if (t.v === "NOT" && this.isKw("EXISTS", 1)) { this.p += 2; this.op("("); var q2 = this.select(); this.op(")"); return { k: "not", a: { k: "exists", q: q2 } }; }
        if (t.v === "CASE") return this.caseExpr();
        if (t.v === "CAST") {
          this.p++; this.op("("); var ce = this.expr(); this.kw("AS"); var ty = this.typeName(); this.op(")");
          return { k: "cast", a: ce, type: ty };
        }
        if (t.v === "SELECT") this.fail();
      }
      if (this.isOp("(")) {
        this.p++;
        if (this.isKw("SELECT")) { var sq = this.select(); this.op(")"); return { k: "sub", q: sq }; }
        var e = this.expr(); this.op(")"); return e;
      }
      if (t.t === "id" || (t.t === "kw" && ["LEFT", "REPLACE", "KEY", "DATE", "TEXT"].indexOf(t.v) >= 0 && (this.isOp("(", 1) || t.v === "KEY" || t.v === "DATE" || t.v === "TEXT"))) {
        this.p++;
        var name = t.t === "id" ? t.v : t.raw;
        if (this.isOp("(")) {
          this.p++;
          var fn = { k: "fn", name: name.toUpperCase(), args: [], distinct: false, star: false, raw: name };
          if (this.acceptOp("*")) fn.star = true;
          else if (!this.isOp(")")) { if (this.acceptKw("DISTINCT")) fn.distinct = true; fn.args = this.exprList(); }
          this.op(")"); return fn;
        }
        if (this.isOp(".")) { this.p++; var col = this.ident(); return { k: "col", table: name, name: col }; }
        return t.dq ? { k: "col", name: name, dq: true } : { k: "col", name: name };
      }
      this.fail();
    },
    caseExpr: function () {
      this.kw("CASE"); var c = { k: "case", base: null, whens: [], els: null };
      if (!this.isKw("WHEN")) c.base = this.expr();
      while (this.acceptKw("WHEN")) { var w = this.expr(); this.kw("THEN"); c.whens.push([w, this.expr()]); }
      if (this.acceptKw("ELSE")) c.els = this.expr();
      this.kw("END"); return c;
    },
    typeName: function () {
      var parts = [];
      while (this.peek().t === "id" || (this.peek().t === "kw" && ["KEY", "DATE", "TEXT"].indexOf(this.peek().v) >= 0)) parts.push(this.next().v);
      if (this.acceptOp("(")) { var a = [this.next().v]; if (this.acceptOp(",")) a.push(this.next().v); this.op(")"); parts[parts.length - 1] += "(" + a.join(",") + ")"; }
      return parts.join(" ");
    },
    insert: function () {
      this.kw("INSERT"); this.kw("INTO");
      var s = { type: "insert", table: this.ident(), cols: null, rows: null, select: null };
      if (this.isOp("(")) { this.p++; s.cols = []; do { s.cols.push(this.ident()); } while (this.acceptOp(",")); this.op(")"); }
      if (this.acceptKw("VALUES")) {
        s.rows = [];
        do { this.op("("); s.rows.push(this.exprList()); this.op(")"); } while (this.acceptOp(","));
      } else if (this.isKw("SELECT")) s.select = this.select();
      else this.fail();
      return s;
    },
    update: function () {
      this.kw("UPDATE");
      var s = { type: "update", table: this.ident(), sets: [], where: null };
      this.kw("SET");
      do { var c = this.ident(); this.op("="); s.sets.push([c, this.expr()]); } while (this.acceptOp(","));
      if (this.acceptKw("WHERE")) s.where = this.expr();
      return s;
    },
    del: function () {
      this.kw("DELETE"); this.kw("FROM");
      var s = { type: "delete", table: this.ident(), where: null };
      if (this.acceptKw("WHERE")) s.where = this.expr();
      return s;
    },
    drop: function () {
      this.kw("DROP"); this.kw("TABLE");
      var ifx = false; if (this.acceptKw("IF")) { this.kw("EXISTS"); ifx = true; }
      return { type: "drop", table: this.ident(), ifExists: ifx };
    },
    pragma: function () {
      this.kw("PRAGMA"); var name = this.ident().toLowerCase(), val = null, arg = null;
      if (this.acceptOp("=")) { var t = this.next(); val = (t.raw || t.v); }
      else if (this.acceptOp("(")) { arg = this.ident(); this.op(")"); }
      return { type: "pragma", name: name, val: val, arg: arg };
    },
    alter: function () {
      this.kw("ALTER"); this.kw("TABLE"); var tname = this.ident();
      if (this.acceptKw("ADD")) { this.acceptKw("COLUMN"); return { type: "addcol", table: tname, col: this.columnDef() }; }
      if (this.acceptKw("RENAME")) { this.kw("TO"); return { type: "rename", table: tname, to: this.ident() }; }
      this.fail();
    },
    create: function () {
      this.kw("CREATE");
      if (this.acceptKw("DATABASE")) { var ifn = false; if (this.acceptKw("IF")) { this.kw("NOT"); this.kw("EXISTS"); ifn = true; } return { type: "db", name: this.ident() }; }
      this.kw("TABLE");
      var ifne = false; if (this.acceptKw("IF")) { this.kw("NOT"); this.kw("EXISTS"); ifne = true; }
      var s = { type: "create", table: this.ident(), cols: [], pk: null, fks: [], uniques: [], checks: [], ifNotExists: ifne };
      this.op("(");
      do {
        if (this.acceptKw("CONSTRAINT")) this.ident();
        if (this.acceptKw("PRIMARY")) { this.kw("KEY"); s.pk = this.nameList(); continue; }
        if (this.acceptKw("FOREIGN")) { this.kw("KEY"); var fc = this.nameList(); this.kw("REFERENCES"); var rt = this.ident(), rc = this.isOp("(") ? this.nameList() : null; s.fks.push({ cols: fc, table: rt, refcols: rc }); continue; }
        if (this.acceptKw("UNIQUE")) { s.uniques.push(this.nameList()); continue; }
        if (this.acceptKw("CHECK")) { this.op("("); s.checks.push(this.expr()); this.op(")"); continue; }
        s.cols.push(this.columnDef(s));
      } while (this.acceptOp(","));
      this.op(")");
      return s;
    },
    nameList: function () { this.op("("); var l = []; do { l.push(this.ident()); } while (this.acceptOp(",")); this.op(")"); return l; },
    columnDef: function (s) {
      var c = { name: this.ident(), type: "", pk: false, notnull: false, unique: false, dflt: null, auto: false, ref: null, check: null };
      c.type = this.typeName();
      while (true) {
        if (this.acceptKw("CONSTRAINT")) { this.ident(); continue; }
        if (this.acceptKw("PRIMARY")) { this.kw("KEY"); c.pk = true; if (this.acceptKw("DESC")) { /* */ } else this.acceptKw("ASC"); if (this.acceptKw("AUTOINCREMENT")) c.auto = true; continue; }
        if (this.acceptKw("NOT")) { this.kw("NULL"); c.notnull = true; continue; }
        if (this.acceptKw("NULL")) continue;
        if (this.acceptKw("UNIQUE")) { c.unique = true; continue; }
        if (this.acceptKw("DEFAULT")) { if (this.acceptOp("(")) { c.dflt = this.expr(); this.op(")"); } else c.dflt = this.unary(); continue; }
        if (this.acceptKw("REFERENCES")) { var rt = this.ident(), rc = this.isOp("(") ? this.nameList() : null; c.ref = { table: rt, refcols: rc }; continue; }
        if (this.acceptKw("CHECK")) { this.op("("); c.check = this.expr(); this.op(")"); continue; }
        if (this.peek().t === "id" && /^auto_increment$/i.test(this.peek().v)) { this.p++; c.auto = true; continue; }
        break;
      }
      return c;
    }
  };

  function syntaxHint(p, t) {
    var v = (t.raw || t.v || "").toUpperCase(), prev = p.toks[p.p - 1];
    if (["WHERE", "GROUP", "HAVING"].indexOf(v) >= 0 && prev) return "Die Reihenfolge stimmt nicht. In SQL gilt: SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT. ORDER BY steht immer am Ende.";
    if (v === "FROM" && prev && prev.t === "op" && prev.v === ",") return "Vor FROM steht ein Komma zu viel. Hinter der letzten Spalte kommt kein Komma.";
    if (t.t === "id" && prev && (prev.t === "id" || prev.t === "num" || prev.t === "str")) return "Hier fehlt vermutlich ein Komma zwischen zwei Spalten, oder ein Text steht ohne Anführungszeichen.";
    if (t.t === "num" && prev && prev.t === "kw" && prev.v === "BETWEEN") return "BETWEEN wird mit AND geschrieben: BETWEEN 100 AND 300.";
    if (t.t === "op" && t.v === ",") return "Ein Komma steht an einer Stelle, an der SQL es nicht erwartet. Bei BETWEEN steht AND statt Komma.";
    if (t.t === "op" && t.v === "%") return "Ein Muster mit % ist ein Text und braucht einfache Anführungszeichen: LIKE 'B%'.";
    return "Hier stimmt der Satzbau nicht. Prüfen Sie Kommas, Klammern, Anführungszeichen und die Reihenfolge der Bausteine.";
  }

  /* ---------------- Datenbank ---------------- */
  function DB() { this.tables = {}; this.order = []; this.fk = false; }

  function lev(a, b) {
    a = a.toLowerCase(); b = b.toLowerCase();
    var d = []; for (var i = 0; i <= a.length; i++) { d[i] = [i]; } for (var j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  function suggest(word, list) {
    var best = null, bd = 99;
    list.forEach(function (x) { var dd = lev(word, x); if (dd < bd) { bd = dd; best = x; } });
    return bd <= Math.max(2, Math.floor(word.length / 3)) ? best : null;
  }

  DB.prototype = {
    table: function (name) {
      if (/^sqlite_(master|schema)$/i.test(name)) {
        var self0 = this;
        return { name: name, cols: ["type", "name", "tbl_name", "rootpage", "sql"].map(function (c) { return { name: c, aff: "TEXT" }; }),
          rows: this.order.map(function (k, i) { var t0 = self0.tables[k]; return ["table", t0.name, t0.name, i + 2, t0.sql || null]; }), pk: [], fks: [], uniques: [], checks: [] };
      }
      var t = this.tables[name.toLowerCase()];
      if (!t) {
        var s = suggest(name, this.order.map(function (k) { return this.tables[k].name; }, this));
        throw new SQLError("no such table: " + name, "Die Tabelle „" + name + "“ gibt es nicht." + (s ? " Meinten Sie „" + s + "“?" : "") + (this.order.length ? " Vorhanden: " + this.order.map(function (k) { return this.tables[k].name; }, this).join(", ") + "." : " Die Datenbank hat noch keine Tabellen – legen Sie sie zuerst mit CREATE TABLE an."));
      }
      return t;
    },
    clone: function () {
      var d = new DB(); d.fk = this.fk; d.order = this.order.slice();
      for (var k in this.tables) { var t = this.tables[k]; d.tables[k] = Object.assign({}, t, { rows: t.rows.map(function (r) { return r.slice(); }) }); }
      return d;
    },
    exec: function (sql) {
      var stmts = new Parser(sql).statements(), out = [];
      for (var i = 0; i < stmts.length; i++) {
        try { var r = this.run(stmts[i]); r.text = stmts[i].text; out.push(r); }
        catch (e) { if (e instanceof SQLError) { e.statement = stmts[i].text; e.results = out; } throw e; }
      }
      return out;
    },
    run: function (s) {
      switch (s.type) {
        case "select": var r = this.select(s, null); r.type = "select"; r.text = s.text; return r;
        case "db": return { type: "ok", message: s.use ? "Datenbank " + s.name + " ausgewählt. (Dieses Übungswerkzeug arbeitet immer mit einer einzigen Datenbank.)" : "Datenbank " + s.name + " angelegt. (Dieses Übungswerkzeug arbeitet immer mit einer einzigen Datenbank; die Tabellen legen Sie jetzt mit CREATE TABLE an.)" };
        case "create": return this.create(s);
        case "drop": return this.drop(s);
        case "insert": return this.insert(s);
        case "update": return this.update(s);
        case "delete": return this.del(s);
        case "pragma": return this.pragma(s);
        case "addcol": return this.addcol(s);
        case "rename": return this.rename(s);
      }
    },

    /* ----- Tabellen anlegen ----- */
    create: function (s) {
      var key = s.table.toLowerCase();
      if (this.tables[key]) { if (s.ifNotExists) return { type: "ok", message: "Tabelle " + s.table + " gibt es schon." }; throw new SQLError("table " + s.table + " already exists", "Die Tabelle gibt es schon. Löschen Sie sie vorher mit DROP TABLE " + s.table + "; oder setzen Sie die Datenbank zurück."); }
      var cols = s.cols.map(function (c) { return { name: c.name, type: c.type, aff: affinityOf(c.type), notnull: c.notnull, unique: c.unique, dflt: c.dflt, check: c.check, pk: c.pk }; });
      var pk = s.pk || s.cols.filter(function (c) { return c.pk; }).map(function (c) { return c.name; });
      var fks = s.fks.slice();
      s.cols.forEach(function (c) { if (c.ref) fks.push({ cols: [c.name], table: c.ref.table, refcols: c.ref.refcols }); });
      var idx = function (n) {
        for (var i = 0; i < cols.length; i++) if (cols[i].name.toLowerCase() === n.toLowerCase()) return i;
        throw new SQLError("no such column: " + n);
      };
      var t = { name: s.table, cols: cols, rows: [], pk: pk.map(idx), fks: fks.map(function (f) { return { cols: f.cols.map(idx), table: f.table, refcols: f.refcols }; }), uniques: s.uniques.map(function (u) { return u.map(idx); }), checks: s.checks };
      t.rowidPk = t.pk.length === 1 && /^INTEGER$/i.test(cols[t.pk[0]].type.trim());
      t.sql = s.text;
      this.tables[key] = t; this.order.push(key);
      return { type: "ok", message: "Tabelle " + s.table + " angelegt." };
    },
    drop: function (s) {
      var key = s.table.toLowerCase();
      if (!this.tables[key]) { if (s.ifExists) return { type: "ok", message: "Tabelle " + s.table + " gab es nicht." }; this.table(s.table); }
      delete this.tables[key]; this.order = this.order.filter(function (k) { return k !== key; });
      return { type: "ok", message: "Tabelle " + s.table + " gelöscht." };
    },
    addcol: function (s) {
      var t = this.table(s.table), c = s.col;
      t.cols.push({ name: c.name, type: c.type, aff: affinityOf(c.type), notnull: c.notnull, unique: c.unique, dflt: c.dflt, check: c.check });
      var dv = c.dflt ? applyAff(affinityOf(c.type), this.eval(c.dflt, null)) : null;
      t.rows.forEach(function (r) { r.push(dv); });
      return { type: "ok", message: "Spalte " + c.name + " ergänzt." };
    },
    rename: function (s) {
      var t = this.table(s.table), old = s.table.toLowerCase(), key = s.to.toLowerCase();
      delete this.tables[old]; t.name = s.to; this.tables[key] = t; this.order = this.order.map(function (k) { return k === old ? key : k; });
      return { type: "ok", message: "Tabelle umbenannt in " + s.to + "." };
    },
    pragma: function (s) {
      if (s.name === "foreign_keys") {
        if (s.val !== null) { this.fk = /^(on|1|true|yes)$/i.test(s.val); return { type: "ok", message: "Prüfung der Fremdschlüssel " + (this.fk ? "eingeschaltet." : "ausgeschaltet.") }; }
        return { type: "select", columns: ["foreign_keys"], rows: [[this.fk ? 1 : 0]] };
      }
      if (s.name === "table_info") {
        var t = this.table(s.arg);
        return { type: "select", columns: ["cid", "name", "type", "notnull", "dflt_value", "pk"], rows: t.cols.map(function (c, i) { return [i, c.name, c.type, c.notnull ? 1 : 0, null, t.pk.indexOf(i) >= 0 ? t.pk.indexOf(i) + 1 : 0]; }) };
      }
      return { type: "ok", message: "PRAGMA " + s.name + " wird hier nicht ausgewertet." };
    },

    /* ----- Prüfungen ----- */
    checkRow: function (t, row, skip) {
      var self = this;
      t.cols.forEach(function (c, i) {
        if (c.notnull && row[i] === null) throw new SQLError("NOT NULL constraint failed: " + t.name + "." + c.name, "Die Spalte „" + c.name + "“ darf nicht leer sein (NOT NULL).");
      });
      var keys = [];
      if (t.pk.length) keys.push(t.pk);
      t.cols.forEach(function (c, i) { if (c.unique) keys.push([i]); });
      t.uniques.forEach(function (u) { keys.push(u); });
      keys.forEach(function (k) {
        if (k.some(function (i) { return row[i] === null; })) return;
        t.rows.forEach(function (r) {
          if (r === skip) return;
          if (k.every(function (i) { return cmp(r[i], row[i]) === 0; })) {
            var isPk = k === t.pk;
            throw new SQLError("UNIQUE constraint failed: " + k.map(function (i) { return t.name + "." + t.cols[i].name; }).join(", "),
              isPk ? "Den Primärschlüssel (" + k.map(function (i) { return t.cols[i].name + " = " + fmt(row[i]); }).join(", ") + ") gibt es schon. Er muss eindeutig sein." : "Dieser Wert muss eindeutig sein und kommt schon vor.");
          }
        });
      });
      var checks = t.checks.concat(t.cols.filter(function (c) { return c.check; }).map(function (c) { return c.check; }));
      checks.forEach(function (ch) {
        var ctx = { sources: [{ alias: t.name, table: t }], row: [row], parent: null };
        if (truthy(self.eval(ch, ctx)) === false) throw new SQLError("CHECK constraint failed: " + t.name, "Ein Wert verletzt die Prüfregel (CHECK) der Tabelle.");
      });
      if (this.fk) this.checkFkOut(t, row);
    },
    checkFkOut: function (t, row) {
      var self = this;
      t.fks.forEach(function (f) {
        var vals = f.cols.map(function (i) { return row[i]; });
        if (vals.some(function (v) { return v === null; })) return;
        var pt = self.tables[f.table.toLowerCase()];
        if (!pt) throw new SQLError("no such table: main." + f.table);
        var pcols = f.refcols ? f.refcols.map(function (n) { return pt.cols.findIndex(function (c) { return c.name.toLowerCase() === n.toLowerCase(); }); }) : pt.pk;
        var ok = pt.rows.some(function (r) { return pcols.every(function (pi, j) { return cmp(r[pi], applyAff(pt.cols[pi].aff, vals[j])) === 0; }); });
        if (!ok) throw new SQLError("FOREIGN KEY constraint failed", "Der Fremdschlüssel " + f.cols.map(function (i) { return t.cols[i].name + " = " + fmt(row[i]); }).join(", ") + " verweist auf einen Datensatz in „" + pt.name + "“, den es nicht gibt.");
      });
    },
    checkFkIn: function (t, oldRows, newRows) {
      // Wird auf Zeilen verwiesen, die gelöscht oder deren Schlüssel geändert werden?
      if (!this.fk) return;
      var self = this;
      this.order.forEach(function (k) {
        var ct = self.tables[k];
        ct.fks.forEach(function (f) {
          if (f.table.toLowerCase() !== t.name.toLowerCase()) return;
          var pcols = f.refcols ? f.refcols.map(function (n) { return t.cols.findIndex(function (c) { return c.name.toLowerCase() === n.toLowerCase(); }); }) : t.pk;
          var rows = ct === t ? newRows : ct.rows;
          rows.forEach(function (cr) {
            var vals = f.cols.map(function (i) { return cr[i]; });
            if (vals.some(function (v) { return v === null; })) return;
            var match = function (r) { return pcols.every(function (pi, j) { return cmp(r[pi], vals[j]) === 0; }); };
            if (oldRows.some(match) && !newRows.some(match)) throw new SQLError("FOREIGN KEY constraint failed", "Auf diesen Datensatz verweist noch ein Fremdschlüssel in der Tabelle „" + ct.name + "“. Löschen oder ändern Sie zuerst die abhängigen Datensätze.");
          });
        });
      });
    },

    /* ----- Daten ändern ----- */
    insert: function (s) {
      var t = this.table(s.table), self = this;
      var idx = s.cols ? s.cols.map(function (n) {
        var i = t.cols.findIndex(function (c) { return c.name.toLowerCase() === n.toLowerCase(); });
        if (i < 0) throw new SQLError("table " + t.name + " has no column named " + n, "Die Tabelle „" + t.name + "“ hat keine Spalte „" + n + "“. Spalten: " + t.cols.map(function (c) { return c.name; }).join(", ") + ".");
        return i;
      }) : t.cols.map(function (_, i) { return i; });
      var srcRows = s.rows ? s.rows.map(function (r) { return r.map(function (e) { return self.eval(e, null); }); }) : this.select(s.select, null).rows;
      var work = t.rows.slice(), added = [];
      srcRows.forEach(function (vals) {
        if (vals.length !== idx.length) {
          if (!s.cols) throw new SQLError("table " + t.name + " has " + t.cols.length + " columns but " + vals.length + " values were supplied", "Die Tabelle hat " + t.cols.length + " Spalten. Geben Sie für jede Spalte einen Wert an oder nennen Sie die Spalten in Klammern.");
          throw new SQLError(vals.length + " values for " + idx.length + " columns", "Die Anzahl der Werte passt nicht zur Anzahl der Spalten.");
        }
        var row = t.cols.map(function (c) { return c.dflt ? self.eval(c.dflt, null) : null; });
        idx.forEach(function (ci, j) { row[ci] = vals[j]; });
        row = row.map(function (v, i) { return applyAff(t.cols[i].aff, v); });
        if (t.rowidPk && row[t.pk[0]] === null) {
          var mx = 0; work.forEach(function (r) { if (isNum(r[t.pk[0]]) && nv(r[t.pk[0]]) > mx) mx = nv(r[t.pk[0]]); }); row[t.pk[0]] = mx + 1;
        }
        if (t.rowidPk && row[t.pk[0]] !== null && !(typeof row[t.pk[0]] === "number" && Number.isInteger(row[t.pk[0]]))) throw new SQLError("datatype mismatch", "Der Primärschlüssel vom Typ INTEGER muss eine ganze Zahl sein.");
        var saved = t.rows; t.rows = work; try { self.checkRow(t, row, null); } finally { t.rows = saved; }
        work.push(row); added.push(row);
      });
      t.rows = work;
      return { type: "change", changes: added.length, message: added.length + " Zeile" + (added.length === 1 ? "" : "n") + " eingefügt." };
    },
    update: function (s) {
      var t = this.table(s.table), self = this, src = [{ alias: t.name, table: t }];
      var sets = s.sets.map(function (p) {
        var i = t.cols.findIndex(function (c) { return c.name.toLowerCase() === p[0].toLowerCase(); });
        if (i < 0) throw new SQLError("no such column: " + p[0], "Die Tabelle „" + t.name + "“ hat keine Spalte „" + p[0] + "“.");
        return [i, p[1]];
      });
      var n = 0, newRows = t.rows.map(function (r) {
        var ctx = { sources: src, row: [r], parent: null };
        if (s.where && truthy(self.eval(s.where, ctx)) !== true) return r;
        var nr = r.slice(); sets.forEach(function (p) { nr[p[0]] = applyAff(t.cols[p[0]].aff, self.eval(p[1], ctx)); }); n++;
        return nr;
      });
      var old = t.rows;
      t.rows = newRows;
      try {
        newRows.forEach(function (r, i) { if (r !== old[i]) self.checkRow(t, r, r); });
        this.checkFkIn(t, old, newRows);
      } catch (e) { t.rows = old; throw e; }
      return { type: "change", changes: n, message: n + " Zeile" + (n === 1 ? "" : "n") + " geändert." };
    },
    del: function (s) {
      var t = this.table(s.table), self = this, src = [{ alias: t.name, table: t }];
      var keep = t.rows.filter(function (r) { return s.where ? truthy(self.eval(s.where, { sources: src, row: [r], parent: null })) !== true : false; });
      var n = t.rows.length - keep.length;
      this.checkFkIn(t, t.rows, keep);
      t.rows = keep;
      return { type: "change", changes: n, message: n + " Zeile" + (n === 1 ? "" : "n") + " gelöscht." };
    },

    /* ----- Abfragen ----- */
    sources: function (q, parent) {
      var self = this;
      return (q.from || []).map(function (r) {
        if (r.sub) {
          var res = self.select(r.sub, parent);
          var tt = { name: r.alias || "(Unterabfrage)", cols: res.columns.map(function (c) { return { name: c, aff: "BLOB" }; }), rows: res.rows };
          return { alias: r.alias || "", table: tt, ref: r };
        }
        return { alias: r.alias || self.table(r.name).name, table: self.table(r.name), ref: r };
      });
    },
    joinRows: function (srcs, parent) {
      var self = this, rows = [[]], T = this._tr && this._trD === 1 ? this._tr : null;
      srcs.forEach(function (s, si) {
        var next = [];
        rows.forEach(function (left) {
          var matched = false;
          s.table.rows.forEach(function (r) {
            var cand = left.concat([r]);
            if (si > 0 && s.ref.on) {
              var ctx = { sources: srcs.slice(0, si + 1), row: cand, parent: parent };
              if (truthy(self.eval(s.ref.on, ctx)) !== true) return;
            }
            if (si > 0 && s.ref.using) {
              var ok = s.ref.using.every(function (n) {
                var ctx = { sources: srcs.slice(0, si), row: left, parent: parent };
                var lv = self.eval({ k: "col", name: n }, ctx), ci = s.table.cols.findIndex(function (c) { return c.name.toLowerCase() === n.toLowerCase(); });
                return cmp(lv, r[ci]) === 0;
              });
              if (!ok) return;
            }
            matched = true; next.push(cand);
          });
          if (!matched && s.ref && s.ref.kind === "left") next.push(left.concat([null]));
        });
        rows = next;
        if (T && si > 0) T.push({ ph: "join", si: si, rows: next.slice(), kind: s.ref.kind || "inner", on: s.ref.on || null });
      });
      return rows;
    },
    select: function (q, parent) {
      var self = this, srcs = this.sources(q, parent), T = this._tr && this._trD === 1 ? this._tr : null;
      if (T) T.push({ ph: "from", srcs: srcs });
      var rows = q.from ? this.joinRows(srcs, parent) : [[]];
      var mk = function (row, group) { return { sources: srcs, row: row, group: group || null, parent: parent, aliases: null }; };
      // Spaltenliste auflösen
      var outCols = [];
      q.cols.forEach(function (c) {
        if (c.star) {
          var any = false;
          srcs.forEach(function (s, si) {
            if (c.table && s.alias.toLowerCase() !== c.table.toLowerCase() && s.table.name.toLowerCase() !== c.table.toLowerCase()) return;
            any = true;
            s.table.cols.forEach(function (col, ci) { outCols.push({ name: col.name, expr: { k: "slot", si: si, ci: ci } }); });
          });
          if (!any) throw new SQLError(c.table ? "no such table: " + c.table : "no tables specified", c.table ? "" : "SELECT * braucht ein FROM mit einer Tabelle.");
        } else {
          var nm = c.alias || (c.expr.k === "col" ? c.expr.name : c.text);
          outCols.push({ name: nm, expr: c.expr, alias: c.alias });
        }
      });
      if (q.where) {
        if (hasAgg(q.where)) throw new SQLError("misuse of aggregate function " + aggName(q.where) + "()", "Aggregatfunktionen wie COUNT, SUM oder AVG gehören nicht ins WHERE. Bedingungen auf Gruppen stehen im HAVING.");
        var before = rows;
        rows = rows.filter(function (r) { return truthy(self.eval(q.where, withAliases(mk(r), outCols, self))) === true; });
        if (T) T.push({ ph: "where", before: before, after: rows });
      }
      var aggregate = !!q.group || outCols.some(function (c) { return hasAgg(c.expr); }) || (q.having && hasAgg(q.having));
      if (q.having && !q.group && !aggregate) throw new SQLError("a GROUP BY clause is required before HAVING", "HAVING gehört zu GROUP BY. Ohne Gruppen verwenden Sie WHERE.");
      var units;
      if (aggregate) {
        var groups = [], map = {};
        if (q.group) {
          q.group.forEach(function (g) { if (hasAgg(g)) throw new SQLError("aggregate functions are not allowed in the GROUP BY clause", "Im GROUP BY stehen Spalten, keine Aggregatfunktionen."); });
          rows.forEach(function (r) {
            var key = JSON.stringify(q.group.map(function (g) { var v = self.eval(resolveAlias(g, outCols), mk(r)); return [typeRank(v), v instanceof Real ? v.v : v]; }));
            if (!map[key]) { map[key] = []; groups.push(map[key]); }
            map[key].push(r);
          });
        } else groups = [rows];
        var aggs = []; outCols.forEach(function (c) { collectAggs(c.expr, aggs); });
        var mm = aggs.length === 1 && (aggs[0].name === "MIN" || aggs[0].name === "MAX") && aggs[0].args.length === 1 ? aggs[0] : null;
        units = groups.map(function (g) {
          var pickRow = g[0] || nullRow(srcs);
          if (mm && g.length) {
            var best = null;
            g.forEach(function (r) {
              var v = self.eval(mm.args[0], { sources: srcs, row: r, parent: parent });
              if (v === null) return;
              if (best === null || (mm.name === "MAX" ? cmp(v, best) > 0 : cmp(v, best) < 0)) { best = v; pickRow = r; }
            });
          }
          return mk(pickRow, g);
        });
        if (T) T.push({ ph: "group", groups: groups.slice(), by: !!q.group });
        if (q.having) units = units.filter(function (u) { return truthy(self.eval(resolveAlias(q.having, outCols), u)) === true; });
      } else units = rows.map(function (r) { return mk(r); });
      var out = units.map(function (u) { return { vals: outCols.map(function (c) { return self.eval(c.expr, u); }), ctx: u }; });
      if (T) T.push({ ph: "out", out: out.slice(), agg: !!aggregate });
      if (q.distinct) {
        var seen = {};
        out = out.filter(function (o) { var k = JSON.stringify(o.vals.map(function (v) { return [typeRank(v), v instanceof Real ? v.v : v]; })); if (seen[k]) return false; seen[k] = 1; return true; });
        if (T) T.push({ ph: "distinct", out: out.slice() });
      }
      if (q.order) {
        var keys = out.map(function (o) {
          return q.order.map(function (ob) {
            var e = ob.expr;
            if (e.k === "lit" && typeof e.v === "number") {
              if (e.v < 1 || e.v > outCols.length) throw new SQLError((e.v) + "st ORDER BY term out of range - should be between 1 and " + outCols.length);
              return o.vals[e.v - 1];
            }
            if (e.k === "col" && !e.table) { var ai = outCols.findIndex(function (c) { return c.alias && c.alias.toLowerCase() === e.name.toLowerCase(); }); if (ai >= 0) return o.vals[ai]; }
            return self.eval(e, o.ctx);
          });
        });
        var idx = out.map(function (_, i) { return i; });
        idx.sort(function (a, b) {
          for (var i = 0; i < q.order.length; i++) { var c = cmp(keys[a][i], keys[b][i]); if (c) return q.order[i].desc ? -c : c; }
          return a - b;
        });
        out = idx.map(function (i) { return out[i]; });
        if (T) T.push({ ph: "order", out: out.slice() });
      }
      if (q.limit) {
        var lim = nv(self.eval(q.limit, null)), off = q.offset ? nv(self.eval(q.offset, null)) : 0;
        out = out.slice(off, lim < 0 ? undefined : off + lim);
        if (T) T.push({ ph: "limit", out: out.slice(), n: lim });
      }
      return { columns: outCols.map(function (c) { return c.name; }), rows: out.map(function (o) { return o.vals; }) };
    },

    /* ----- Ausdrücke ----- */
    lookup: function (e, ctx) {
      var c = ctx, depth = 0;
      while (c) {
        var hits = [];
        (c.sources || []).forEach(function (s, si) {
          if (e.table && s.alias.toLowerCase() !== e.table.toLowerCase() && s.table.name.toLowerCase() !== e.table.toLowerCase()) return;
          s.table.cols.forEach(function (col, ci) { if (col.name.toLowerCase() === e.name.toLowerCase()) hits.push({ si: si, ci: ci, aff: col.aff }); });
        });
        if (hits.length > 1 && !e.table) throw new SQLError("ambiguous column name: " + e.name, "Die Spalte „" + e.name + "“ gibt es in mehreren Tabellen. Schreiben Sie die Tabelle davor, zum Beispiel " + (c.sources[hits[0].si].alias) + "." + e.name + ".");
        if (hits.length) return { ctx: c, hit: hits[0] };
        if (c.aliases && !e.table) { var a = c.aliases[e.name.toLowerCase()]; if (a) return { alias: a, ctx: c }; }
        c = c.parent; depth++;
      }
      var all = [];
      (ctx && ctx.sources || []).forEach(function (s) { s.table.cols.forEach(function (col) { all.push(col.name); }); });
      var sg = suggest(e.name, all);
      throw new SQLError("no such column: " + (e.table ? e.table + "." : "") + e.name,
        "Die Spalte „" + (e.table ? e.table + "." : "") + e.name + "“ gibt es hier nicht." + (sg ? " Meinten Sie „" + sg + "“?" : " Ist „" + e.name + "“ ein Text? Dann gehört er in einfache Anführungszeichen: '" + e.name + "'.") + (all.length ? " Verfügbar: " + all.filter(function (x, i) { return all.indexOf(x) === i; }).join(", ") + "." : " Steht ein Text ohne Anführungszeichen da?"));
    },
    affOf: function (e, ctx) {
      if (e.k === "col") { try { var l = this.lookup(e, ctx); return l.hit ? l.hit.aff : null; } catch (x) { return null; } }
      if (e.k === "slot") return ctx.sources[e.si].table.cols[e.ci].aff;
      if (e.k === "cast") return affinityOf(e.type);
      return null;
    },
    cmpWithAff: function (a, b, ea, eb, ctx) {
      var fa = this.affOf(ea, ctx), fb = this.affOf(eb, ctx), num = { INTEGER: 1, REAL: 1, NUMERIC: 1 };
      if (num[fa] && !num[fb]) b = applyAff("NUMERIC", b);
      else if (num[fb] && !num[fa]) a = applyAff("NUMERIC", a);
      else if (fa === "TEXT" && !fb) b = applyAff("TEXT", b);
      else if (fb === "TEXT" && !fa) a = applyAff("TEXT", a);
      return [a, b];
    },
    eval: function (e, ctx) {
      var self = this, a, b;
      switch (e.k) {
        case "lit": return e.v;
        case "slot": var rr = ctx.row[e.si]; return rr ? rr[e.ci] : null;
        case "col":
          var l;
          if (e.dq) { try { l = this.lookup(e, ctx); } catch (x) { return e.name; } } else l = this.lookup(e, ctx);
          if (l.alias) return this.eval(l.alias, ctx);
          var row = l.ctx.row[l.hit.si]; return row ? row[l.hit.ci] : null;
        case "neg": a = this.eval(e.a, ctx); if (a === null) return null; a = toNumeric(a); return a instanceof Real ? new Real(-a.v) : -a;
        case "not": a = truthy(this.eval(e.a, ctx)); return a === null ? null : b2i(!a);
        case "and":
          a = truthy(this.eval(e.a, ctx)); if (a === false) return 0;
          b = truthy(this.eval(e.b, ctx)); if (b === false) return 0;
          return a === null || b === null ? null : 1;
        case "or":
          a = truthy(this.eval(e.a, ctx)); if (a === true) return 1;
          b = truthy(this.eval(e.b, ctx)); if (b === true) return 1;
          return a === null || b === null ? null : 0;
        case "cmp":
          a = this.eval(e.a, ctx); b = this.eval(e.b, ctx);
          if (a === null || b === null) return null;
          var ab = this.cmpWithAff(a, b, e.a, e.b, ctx), c = cmp(ab[0], ab[1]);
          return b2i(e.op === "=" ? c === 0 : e.op === "!=" ? c !== 0 : e.op === "<" ? c < 0 : e.op === "<=" ? c <= 0 : e.op === ">" ? c > 0 : c >= 0);
        case "isnull": a = this.eval(e.a, ctx); return b2i(e.neg ? a !== null : a === null);
        case "is": a = this.eval(e.a, ctx); b = this.eval(e.b, ctx); var same = (a === null && b === null) || (a !== null && b !== null && cmp(a, b) === 0); return b2i(e.neg ? !same : same);
        case "between":
          a = this.eval(e.a, ctx); var lo = this.eval(e.lo, ctx), hi = this.eval(e.hi, ctx);
          if (a === null || lo === null || hi === null) return null;
          var p1 = this.cmpWithAff(a, lo, e.a, e.lo, ctx), p2 = this.cmpWithAff(a, hi, e.a, e.hi, ctx);
          var r = cmp(p1[0], p1[1]) >= 0 && cmp(p2[0], p2[1]) <= 0; return b2i(e.neg ? !r : r);
        case "in": case "insub":
          a = this.eval(e.a, ctx); if (a === null) return null;
          var vals, exprs = null;
          if (e.k === "in") { exprs = e.list; vals = e.list.map(function (x) { return self.eval(x, ctx); }); }
          else { var sr = this.select(e.q, ctx); if (sr.columns.length !== 1) throw new SQLError("sub-select returns " + sr.columns.length + " columns - expected 1", "Die Unterabfrage hinter IN darf nur eine Spalte liefern."); vals = sr.rows.map(function (r) { return r[0]; }); }
          var found = false, hasNull = false;
          vals.forEach(function (v, i) {
            if (v === null) { hasNull = true; return; }
            var pr = exprs ? self.cmpWithAff(a, v, e.a, exprs[i], ctx) : [applyAff(self.affOf(e.a, ctx) || "BLOB", v), a].reverse();
            if (cmp(pr[0], pr[1]) === 0) found = true;
          });
          if (found) return b2i(!e.neg);
          if (hasNull) return null;
          return b2i(!!e.neg);
        case "like": case "glob":
          a = this.eval(e.a, ctx); b = this.eval(e.b, ctx); if (a === null || b === null) return null;
          var re = e.k === "like" ? likeRe(fmt(b), e.esc ? fmt(this.eval(e.esc, ctx)) : null) : globRe(fmt(b));
          var m = re.test(e.k === "like" ? asciiLower(fmt(a)) : fmt(a)); return b2i(e.neg ? !m : m);
        case "arith":
          a = this.eval(e.a, ctx); b = this.eval(e.b, ctx);
          if (a === null || b === null) return null;
          a = toNumeric(a); b = toNumeric(b);
          var real = isReal(a) || isReal(b), x = nv(a), y = nv(b), v;
          if (e.op === "+") v = x + y; else if (e.op === "-") v = x - y; else if (e.op === "*") v = x * y;
          else if (e.op === "/") { if (y === 0) return null; v = real ? x / y : Math.trunc(x / y); }
          else { if (Math.trunc(y) === 0) return null; v = Math.trunc(x) % Math.trunc(y); real = isReal(a) || isReal(b); return real ? mkReal(v) : v; }
          return real ? mkReal(v) : v;
        case "concat": a = this.eval(e.a, ctx); b = this.eval(e.b, ctx); return a === null || b === null ? null : fmt(a) + fmt(b);
        case "case":
          var base = e.base ? this.eval(e.base, ctx) : undefined;
          for (var i = 0; i < e.whens.length; i++) {
            var w = this.eval(e.whens[i][0], ctx);
            if (base !== undefined ? (base !== null && w !== null && cmp(base, w) === 0) : truthy(w) === true) return this.eval(e.whens[i][1], ctx);
          }
          return e.els ? this.eval(e.els, ctx) : null;
        case "cast": a = this.eval(e.a, ctx); var af = affinityOf(e.type); if (af === "INTEGER") { var n = toNumeric(a); return n === null ? null : Math.trunc(nv(n)); } return applyAff(af, a);
        case "sub": var s = this.select(e.q, ctx); if (s.columns.length > 1) throw new SQLError("sub-select returns " + s.columns.length + " columns - expected 1"); return s.rows.length ? s.rows[0][0] : null;
        case "exists": return b2i(this.select(e.q, ctx).rows.length > 0);
        case "fn": return this.fn(e, ctx);
      }
      throw new SQLError("Ausdruck nicht unterstützt");
    },
    fn: function (e, ctx) {
      var self = this, A = e.args;
      var aggs = { COUNT: 1, SUM: 1, AVG: 1, MIN: 1, MAX: 1, TOTAL: 1, GROUP_CONCAT: 1 };
      if (aggs[e.name] && !(A.length > 1 && (e.name === "MIN" || e.name === "MAX"))) {
        if (!ctx || !ctx.group) {
          if (ctx && ctx.groupFromParent) return null;
          throw new SQLError("misuse of aggregate function " + e.name + "()", "Aggregatfunktionen stehen in der Spaltenliste oder im HAVING, nicht im WHERE.");
        }
        var rows = ctx.group, vals;
        if (e.star) { if (e.name !== "COUNT") throw new SQLError("near \"*\": syntax error"); return rows.length; }
        if (A.length !== 1 && e.name !== "GROUP_CONCAT") throw new SQLError("wrong number of arguments to function " + e.raw + "()");
        vals = rows.map(function (r) { return self.eval(A[0], { sources: ctx.sources, row: r, parent: ctx.parent }); }).filter(function (v) { return v !== null; });
        if (e.distinct) { var seen = {}; vals = vals.filter(function (v) { var k = JSON.stringify([typeRank(v), nv(v)]); if (seen[k]) return false; seen[k] = 1; return true; }); }
        switch (e.name) {
          case "COUNT": return vals.length;
          case "SUM": if (!vals.length) return null; var real = vals.some(function (v) { return isReal(v) || typeof v === "string"; }); var s = vals.reduce(function (t, v) { return t + nv(toNumeric(v)); }, 0); return real ? mkReal(s) : s;
          case "TOTAL": return mkReal(vals.reduce(function (t, v) { return t + nv(toNumeric(v)); }, 0));
          case "AVG": if (!vals.length) return null; return mkReal(vals.reduce(function (t, v) { return t + nv(toNumeric(v)); }, 0) / vals.length);
          case "MIN": if (!vals.length) return null; return vals.reduce(function (m, v) { return cmp(v, m) < 0 ? v : m; });
          case "MAX": if (!vals.length) return null; return vals.reduce(function (m, v) { return cmp(v, m) > 0 ? v : m; });
          case "GROUP_CONCAT": return vals.length ? vals.map(fmt).join(A[1] ? fmt(self.eval(A[1], ctx)) : ",") : null;
        }
      }
      var v = A.map(function (x) { return self.eval(x, ctx); });
      function need(n, m) { if (v.length < n || v.length > (m || n)) throw new SQLError("wrong number of arguments to function " + e.raw + "()", "Die Funktion " + e.raw + " hat eine andere Anzahl an Argumenten."); }
      switch (e.name) {
        case "ROUND": need(1, 2); if (v[0] === null) return null; var d = v[1] ? Math.trunc(nv(toNumeric(v[1]))) : 0, f = Math.pow(10, d), x = nv(toNumeric(v[0]));
          var rr = Math.sign(x) * Math.round(Math.abs(x) * f + 1e-9) / f; return mkReal(Number(rr.toFixed(Math.max(0, d))));
        case "ABS": need(1); if (v[0] === null) return null; var n = toNumeric(v[0]); return n instanceof Real ? new Real(Math.abs(n.v)) : Math.abs(n);
        case "UPPER": need(1); return v[0] === null ? null : asciiUpper(fmt(v[0]));
        case "LOWER": need(1); return v[0] === null ? null : asciiLower(fmt(v[0]));
        case "LENGTH": need(1); return v[0] === null ? null : Array.from(fmt(v[0])).length;
        case "SUBSTR": case "SUBSTRING": need(2, 3); if (v[0] === null) return null; var str = Array.from(fmt(v[0])), st = Math.trunc(nv(toNumeric(v[1]))), ln = v[2] === undefined ? str.length : Math.trunc(nv(toNumeric(v[2])));
          var from = st > 0 ? st - 1 : st < 0 ? Math.max(0, str.length + st) : 0; if (st === 0) ln = Math.max(0, ln - 1); return str.slice(from, from + ln).join("");
        case "TRIM": need(1, 2); return v[0] === null ? null : fmt(v[0]).trim();
        case "REPLACE": need(3); return v[0] === null ? null : fmt(v[0]).split(fmt(v[1])).join(fmt(v[2]));
        case "INSTR": need(2); return v[0] === null || v[1] === null ? null : fmt(v[0]).indexOf(fmt(v[1])) + 1;
        case "COALESCE": case "IFNULL": for (var i = 0; i < v.length; i++) if (v[i] !== null) return v[i]; return null;
        case "NULLIF": need(2); return v[0] !== null && v[1] !== null && cmp(v[0], v[1]) === 0 ? null : v[0];
        case "MIN": return v.some(function (x) { return x === null; }) ? null : v.reduce(function (m, x) { return cmp(x, m) < 0 ? x : m; });
        case "MAX": return v.some(function (x) { return x === null; }) ? null : v.reduce(function (m, x) { return cmp(x, m) > 0 ? x : m; });
        case "TYPEOF": need(1); return v[0] === null ? "null" : v[0] instanceof Real || isReal(v[0]) ? "real" : typeof v[0] === "number" ? "integer" : "text";
        case "DATE": need(1, 2); if (v[0] === null) return null; var dt = String(v[0]) === "now" ? new Date() : new Date(String(v[0]) + "T00:00:00Z"); return isNaN(dt) ? null : dt.toISOString().slice(0, 10);
      }
      throw new SQLError("no such function: " + e.raw, "Die Funktion „" + e.raw + "“ gibt es hier nicht. Üblich sind COUNT, SUM, AVG, MIN, MAX und ROUND.");
    }
  };

  function nullRow(srcs) { return srcs.map(function () { return null; }); }
  function hasAgg(e) {
    if (!e || typeof e !== "object") return false;
    if (e.k === "fn" && ["COUNT", "SUM", "AVG", "MIN", "MAX", "TOTAL", "GROUP_CONCAT"].indexOf(e.name) >= 0 && !(e.args.length > 1 && (e.name === "MIN" || e.name === "MAX"))) return true;
    if (e.k === "sub" || e.k === "exists" || e.k === "insub") return e.k === "insub" ? hasAgg(e.a) : false;
    for (var k in e) if (k !== "q" && e[k] && typeof e[k] === "object") { if (Array.isArray(e[k]) ? e[k].some(function (x) { return Array.isArray(x) ? x.some(hasAgg) : hasAgg(x); }) : hasAgg(e[k])) return true; }
    return false;
  }
  function collectAggs(e, out) {
    if (!e || typeof e !== "object") return;
    if (e.k === "fn" && hasAgg(e) && !e.args.some(hasAgg)) { out.push(e); return; }
    for (var k in e) if (k !== "q" && e[k] && typeof e[k] === "object") { if (Array.isArray(e[k])) e[k].forEach(function (x) { if (Array.isArray(x)) x.forEach(function (y) { collectAggs(y, out); }); else collectAggs(x, out); }); else collectAggs(e[k], out); }
  }
  function aggName(e) {
    if (!e || typeof e !== "object") return "";
    if (e.k === "fn" && hasAgg(e)) return e.name;
    for (var k in e) if (e[k] && typeof e[k] === "object") { var r = Array.isArray(e[k]) ? e[k].map(aggName).join("") : aggName(e[k]); if (r) return r; }
    return "";
  }
  function resolveAlias(e, outCols) {
    if (e.k === "col" && !e.table) { var c = outCols.filter(function (o) { return o.alias && o.alias.toLowerCase() === e.name.toLowerCase(); })[0]; if (c) return { k: "aliasref", e: c.expr, name: e.name, orig: e }; }
    return e;
  }
  function withAliases(ctx, outCols, db) {
    var a = {}; outCols.forEach(function (c) { if (c.alias && !hasAgg(c.expr)) a[c.alias.toLowerCase()] = c.expr; }); ctx.aliases = a; return ctx;
  }
  var origEval = DB.prototype.eval;
  DB.prototype.eval = function (e, ctx) {
    if (e && e.k === "aliasref") { try { return origEval.call(this, e.orig, ctx); } catch (x) { return origEval.call(this, e.e, ctx); } }
    return origEval.call(this, e, ctx);
  };
  function likeRe(p, esc) {
    var s = "^", lp = asciiLower(p);
    for (var i = 0; i < lp.length; i++) {
      var c = lp[i];
      if (esc && c === esc) { s += lp[++i].replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); continue; }
      s += c === "%" ? "[\\s\\S]*" : c === "_" ? "[\\s\\S]" : c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    return new RegExp(s + "$");
  }
  function globRe(p) { return new RegExp("^" + p.replace(/[.+^${}()|\\]/g, "\\$&").replace(/\*/g, "[\\s\\S]*").replace(/\?/g, "[\\s\\S]") + "$"); }

  // Schritt-für-Schritt-Ansicht (21.12.2026): eine SELECT-Abfrage ausführen und dabei die Zwischenstände festhalten
  var origSelect = DB.prototype.select;
  DB.prototype.select = function (q, parent) {
    if (!this._tr) return origSelect.call(this, q, parent);
    this._trD = (this._trD || 0) + 1;
    try { return origSelect.call(this, q, parent); } finally { this._trD--; }
  };
  DB.prototype.trace = function (sql) {
    var st = new Parser(sql).statements();
    if (st.length !== 1 || st[0].type !== "select") return null;
    this._tr = []; this._trD = 0;
    try { var r = this.select(st[0], null); return { q: st[0], tr: this._tr, res: r }; }
    finally { this._tr = null; this._trD = 0; }
  };

  DB.fromScript = function (script) { var d = new DB(); d.exec(script); return d; };

  global.MiniSQL = { DB: DB, SQLError: SQLError, fmt: fmt, Real: Real, isReal: isReal, nv: nv, tokenize: tokenize };
  if (typeof module !== "undefined") module.exports = global.MiniSQL;
})(typeof window !== "undefined" ? window : globalThis);
