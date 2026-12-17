/* Kleiner QR-Code-Generator (Byte-Modus, Fehlerkorrektur M, Version 1–20).
   Ohne externe Dienste, damit QR-Codes auch offline und in Moodle funktionieren.
   Nutzung: QR.svg("https://…", {size: 160}) liefert ein SVG als Text. */
(function (global) {
  "use strict";

  // Fehlerkorrektur-Stufe M: [Codewörter je Block für EC, Blöcke Gruppe 1, Datencodewörter G1, Blöcke G2, Daten G2]
  var EC_M = [null,
    [10, 1, 16, 0, 0], [16, 1, 28, 0, 0], [26, 1, 44, 0, 0], [18, 2, 32, 0, 0], [24, 2, 43, 0, 0],
    [16, 4, 27, 0, 0], [18, 4, 31, 0, 0], [22, 2, 38, 2, 39], [22, 3, 36, 2, 37], [26, 4, 43, 1, 44],
    [30, 1, 50, 4, 51], [22, 6, 36, 2, 37], [22, 8, 37, 1, 38], [24, 4, 40, 5, 41], [24, 5, 41, 5, 42],
    [28, 7, 45, 3, 46], [28, 10, 46, 1, 47], [26, 9, 43, 4, 44], [26, 3, 44, 11, 45], [26, 3, 41, 13, 42]];

  var ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46],
    [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74],
    [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90]];

  function dataCapacity(v) { var e = EC_M[v]; return e[1] * e[2] + e[3] * e[4]; }

  // Galois-Feld GF(256)
  var EXP = new Array(512), LOG = new Array(256);
  (function () { var x = 1; for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; } for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; })();
  function gmul(a, b) { return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]]; }

  function rsGenerator(deg) {
    var g = [1];
    for (var i = 0; i < deg; i++) {
      var n = new Array(g.length + 1).fill(0);
      for (var j = 0; j < g.length; j++) { n[j] ^= g[j]; n[j + 1] ^= gmul(g[j], EXP[i]); }
      g = n;
    }
    return g;
  }
  function rsRemainder(data, deg) {
    var gen = rsGenerator(deg), res = data.slice().concat(new Array(deg).fill(0));
    for (var i = 0; i < data.length; i++) {
      var c = res[i]; if (c === 0) continue;
      for (var j = 0; j < gen.length; j++) res[i + j] ^= gmul(gen[j], c);
    }
    return res.slice(data.length);
  }

  function utf8(str) {
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) { c = 0x10000 + ((c - 0xd800) << 10) + (str.charCodeAt(++i) - 0xdc00); }
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return out;
  }

  function encode(text) {
    var bytes = utf8(text), v;
    for (v = 1; v <= 20; v++) {
      var bitsNeeded = 4 + (v < 10 ? 8 : 16) + 8 * bytes.length;
      if (bitsNeeded <= dataCapacity(v) * 8) break;
    }
    if (v > 20) throw new Error("Text zu lang für QR-Code");
    var cap = dataCapacity(v) * 8, bits = [];
    function put(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16);
    bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, cap - bits.length));
    while (bits.length % 8) bits.push(0);
    for (var pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) put(pad, 8);
    var data = [];
    for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; data.push(b); }

    // Blöcke bilden und verschränken
    var e = EC_M[v], blocks = [], ecs = [], k = 0;
    for (i = 0; i < e[1] + e[3]; i++) {
      var len = i < e[1] ? e[2] : e[4];
      var blk = data.slice(k, k + len); k += len;
      blocks.push(blk); ecs.push(rsRemainder(blk, e[0]));
    }
    var final = [], maxLen = Math.max(e[2], e[4]);
    for (i = 0; i < maxLen; i++) blocks.forEach(function (b) { if (i < b.length) final.push(b[i]); });
    for (i = 0; i < e[0]; i++) ecs.forEach(function (c) { final.push(c[i]); });

    var size = v * 4 + 17;
    var m = [], fn = [];
    for (i = 0; i < size; i++) { m.push(new Array(size).fill(false)); fn.push(new Array(size).fill(false)); }
    function set(x, y, d) { m[y][x] = d; fn[y][x] = true; }

    function finder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var x = cx + dx, y = cy + dy; if (x < 0 || y < 0 || x >= size || y >= size) continue;
        var d = Math.max(Math.abs(dx), Math.abs(dy));
        set(x, y, d !== 2 && d !== 4);
      }
    }
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    for (i = 0; i < size; i++) { if (!fn[6][i]) set(i, 6, i % 2 === 0); if (!fn[i][6]) set(6, i, i % 2 === 0); }
    var al = ALIGN[v];
    for (var a = 0; a < al.length; a++) for (var c = 0; c < al.length; c++) {
      if ((a === 0 && c === 0) || (a === 0 && c === al.length - 1) || (a === al.length - 1 && c === 0)) continue;
      for (var dy2 = -2; dy2 <= 2; dy2++) for (var dx2 = -2; dx2 <= 2; dx2++)
        set(al[a] + dx2, al[c] + dy2, Math.max(Math.abs(dx2), Math.abs(dy2)) !== 1);
    }
    // Platz für Format- und Versionsinformation reservieren
    drawFormat(0);
    if (v >= 7) drawVersion();

    function drawFormat(mask) {
      var d = (0 << 3) | mask; // Stufe M = 00
      var r = d; for (var i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var b = ((d << 10) | r) ^ 0x5412;
      for (i = 0; i <= 5; i++) set(8, i, ((b >>> i) & 1) === 1);
      set(8, 7, ((b >>> 6) & 1) === 1); set(8, 8, ((b >>> 7) & 1) === 1); set(7, 8, ((b >>> 8) & 1) === 1);
      for (i = 9; i < 15; i++) set(14 - i, 8, ((b >>> i) & 1) === 1);
      for (i = 0; i < 8; i++) set(size - 1 - i, 8, ((b >>> i) & 1) === 1);
      for (i = 8; i < 15; i++) set(8, size - 15 + i, ((b >>> i) & 1) === 1);
      set(8, size - 8, true);
    }
    function drawVersion() {
      var r = v; for (var i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25);
      var b = (v << 12) | r;
      for (i = 0; i < 18; i++) {
        var bit = ((b >>> i) & 1) === 1, aa = size - 11 + (i % 3), bb = Math.floor(i / 3);
        set(aa, bb, bit); set(bb, aa, bit);
      }
    }

    // Daten im Zickzack platzieren
    var allBits = [];
    final.forEach(function (byte) { for (var i = 7; i >= 0; i--) allBits.push((byte >>> i) & 1); });
    var idx = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) for (var j2 = 0; j2 < 2; j2++) {
        var x = right - j2, upward = ((right + 1) & 2) === 0, y = upward ? size - 1 - vert : vert;
        if (!fn[y][x] && idx < allBits.length) { m[y][x] = allBits[idx] === 1; idx++; }
      }
    }

    function maskFn(mk, x, y) {
      switch (mk) {
        case 0: return (x + y) % 2 === 0; case 1: return y % 2 === 0; case 2: return x % 3 === 0;
        case 3: return (x + y) % 3 === 0; case 4: return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0;
        case 5: return x * y % 2 + x * y % 3 === 0; case 6: return (x * y % 2 + x * y % 3) % 2 === 0;
        default: return ((x + y) % 2 + x * y % 3) % 2 === 0;
      }
    }
    function applyMask(mk) { for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (!fn[y][x] && maskFn(mk, x, y)) m[y][x] = !m[y][x]; }
    function penalty() {
      var p = 0, x, y, run, col;
      for (y = 0; y < size; y++) { run = 1; for (x = 1; x < size; x++) { if (m[y][x] === m[y][x - 1]) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } }
      for (x = 0; x < size; x++) { run = 1; for (y = 1; y < size; y++) { if (m[y][x] === m[y - 1][x]) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } }
      for (y = 0; y < size - 1; y++) for (x = 0; x < size - 1; x++) { col = m[y][x]; if (col === m[y][x + 1] && col === m[y + 1][x] && col === m[y + 1][x + 1]) p += 3; }
      function pat(get) { for (var a = 0; a < size; a++) for (var b = 0; b + 10 < size; b++) {
        var s = ""; for (var t = 0; t < 11; t++) s += get(a, b + t) ? "1" : "0";
        if (s === "10111010000" || s === "00001011101") p += 40; } }
      pat(function (a, b) { return m[a][b]; }); pat(function (a, b) { return m[b][a]; });
      var dark = 0; for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (m[y][x]) dark++;
      p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
      return p;
    }
    var best = 0, bestP = Infinity;
    for (var mk = 0; mk < 8; mk++) {
      applyMask(mk); drawFormat(mk); var pp = penalty(); if (pp < bestP) { bestP = pp; best = mk; } applyMask(mk);
    }
    applyMask(best); drawFormat(best);
    return m;
  }

  function svg(text, opts) {
    opts = opts || {};
    var m = encode(text), n = m.length, q = 4, total = n + 2 * q, path = "";
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (m[y][x]) path += "M" + (x + q) + "," + (y + q) + "h1v1h-1z";
    var size = opts.size || 160;
    return '<svg xmlns="http://www.w3.org/2000/svg" class="qr" width="' + size + '" height="' + size + '" viewBox="0 0 ' + total + " " + total +
      '" shape-rendering="crispEdges" role="img" aria-label="QR-Code: ' + text.replace(/"/g, "&quot;") + '"><rect width="100%" height="100%" fill="#fff"/><path d="' + path + '" fill="#000"/></svg>';
  }

  global.QR = { encode: encode, svg: svg };
  if (typeof module !== "undefined") module.exports = global.QR;
})(typeof window !== "undefined" ? window : globalThis);
