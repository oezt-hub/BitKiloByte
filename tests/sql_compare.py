# Vergleicht MiniSQL (Node) mit echtem SQLite (Python) für alle gesammelten Anweisungen
import json, sqlite3, subprocess, re
cases = json.load(open("tests/sql_cases.json"))
start = open("src/data/wheresoft_start.sql").read()
node = r'''
const M=require('./src/js/sql.js'),fs=require('fs');
const cases=JSON.parse(fs.readFileSync('tests/sql_cases.json','utf8')),start=fs.readFileSync('src/data/wheresoft_start.sql','utf8');
const out={};
for (const k in cases){ const db=M.DB.fromScript(start); out[k]=cases[k].map(st=>{ try{ const r=db.exec(st); const last=r[r.length-1]||{};
  return {ok:true, cols: last.columns||null, rows:(last.rows||null)&&last.rows.map(row=>row.map(v=>v===null?['n']:v instanceof M.Real?['r',v.v]:typeof v==='number'?(Number.isInteger(v)?['i',v]:['r',v]):['s',v])), changes:last.changes}; }
  catch(e){ return {ok:false, err:e.message}; } }); }
console.log(JSON.stringify(out));'''
js = json.loads(subprocess.run(["node", "-e", node], capture_output=True, text=True).stdout)
def norm(v):
    if v is None: return ['n']
    if isinstance(v, int): return ['i', v]
    if isinstance(v, float): return ['r', v]
    return ['s', v]
def same(a, b):
    if a[0] != b[0]: return False
    if a[0] == 'r': return abs(a[1] - b[1]) < 1e-9 * max(1, abs(a[1]))
    return a[:2] == b[:2]
fails = 0; total = 0
for k, stmts in cases.items():
    con = sqlite3.connect(":memory:", isolation_level=None); con.executescript(start)
    for st, mine in zip(stmts, js[k]):
        total += 1
        try:
            cur = con.execute(st) if st.count(";") <= 1 else None
            if cur is None:
                con.executescript(st); rows = None; cols = None
            else:
                rows = [[norm(v) for v in r] for r in cur.fetchall()] if cur.description else None
                cols = [d[0] for d in cur.description] if cur.description else None
            ref = {"ok": True, "cols": cols, "rows": rows}
        except Exception as e:
            ref = {"ok": False, "err": str(e)}
        problem = None
        if ref["ok"] != mine["ok"]:
            problem = f"Fehlerstatus: sqlite={ref.get('err','ok')} | mini={mine.get('err','ok')}"
        elif not ref["ok"]:
            a, b = ref["err"], mine["err"]
            if a.split(":")[0] != b.split(":")[0] and not (a.startswith("near") and b.startswith("near")): problem = f"Fehlertext: sqlite={a} | mini={b}"
        elif ref["rows"] is not None:
            if mine["cols"] != ref["cols"]: problem = f"Spalten: {ref['cols']} | {mine['cols']}"
            else:
                r1, r2 = ref["rows"], mine["rows"] or []
                if not re.search(r"ORDER BY", st, re.I):
                    key = lambda r: json.dumps(r, sort_keys=True); r1 = sorted(r1, key=key); r2 = sorted(r2, key=key)
                if len(r1) != len(r2) or not all(all(same(x, y) for x, y in zip(a, b)) and len(a) == len(b) for a, b in zip(r1, r2)):
                    problem = f"Zeilen: sqlite={r1[:3]} | mini={r2[:3]}"
        if problem:
            fails += 1; print(f"[{k}] {st[:110]!r}\n     → {problem[:300]}")
print(f"\n{total - fails} von {total} Anweisungen identisch")
