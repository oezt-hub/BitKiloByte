  /* ---------- Version 4: Zeitplan mit Code des Tages; Abnahme-Stunden ---------- */
  function sheetKind(id) { return /-A\d$/.test(id) ? "A" : "K"; }
  function ablauf(id, sh) {
    var T = { K: { 90: [8, 10, 17, 35, 10, 5, 5], 45: [4, 5, 8, 17, 5, 3, 3] }, A: { 90: [5, 5, 10, 50, 10, 5, 5], 45: [3, 4, 5, 23, 5, 3, 2] } };
    var keys = ["S", "E", "I", "A", "V", "K", "R"], m = T[sheetKind(id)][S.p.d].slice(), d = dk(id);
    var has = { S: true, E: !!((sh.einstieg || []).length || (sh.ichkann || []).length || d.cdt), I: !!(sh.info || []).length, A: !!(sh.aufgaben || []).length,
      V: !!(d.praes || d.fehler), K: !!((sh.quiz || []).length || d.kern), R: true };
    var out = [], spare = 0;
    keys.forEach(function (k, i) { if (!m[i]) return; if (!has[k]) { spare += m[i]; return; } out.push({ k: k, l: PH_LABEL[k], m: m[i] }); });
    var a = out.filter(function (x) { return x.k === "A"; })[0] || out.filter(function (x) { return x.k === "I"; })[0];
    if (a) a.m += spare;
    return out;
  }
