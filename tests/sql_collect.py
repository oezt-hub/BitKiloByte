# Sammelt alle SQL-Anweisungen aus den übernommenen 12.2-Blättern (je Blatt in Reihenfolge)
import json, re, glob
SQL_RE = re.compile(r"^\s*(PRAGMA|SELECT|INSERT|UPDATE|DELETE|CREATE|DROP|ALTER)\b", re.I)
def walk(x, out):
    if isinstance(x, dict):
        if x.get("t") == "code" and SQL_RE.match(x.get("code", "")): out.append(x["code"])
        if x.get("type") == "sql" and x.get("solution"): out.append(x["solution"])
        for v in x.values(): walk(v, out)
    elif isinstance(x, list):
        for v in x: walk(v, out)
    elif isinstance(x, str):
        for m in re.findall(r"`([^`]*\b(?:SELECT|INSERT INTO|UPDATE|DELETE FROM)\b[^`]*;)`", x): out.append(m)
sheets = {}
for f in sorted(glob.glob("src/data/auto/12.2-*.js")):
    if f.endswith(".lk.js"): continue
    s = open(f).read(); d = json.loads(s[s.index("] = ") + 4:].rstrip().rstrip(";"))
    out = []; walk(d, out)
    stmts = []
    for block in out:
        for st in re.split(r";\s*(?:\n|$)", block):
            st = st.strip()
            if st and SQL_RE.match(re.sub(r"^\s*--[^\n]*\n", "", st)): stmts.append(st + ";")
    sheets[f.split("/")[-1][:-3]] = stmts
extra = [
 "SELECT kategorie, COUNT(*) AS anzahl, ROUND(AVG(preis), 2) AS schnitt FROM artikel GROUP BY kategorie HAVING COUNT(*) > 2 ORDER BY anzahl DESC;",
 "SELECT * FROM kunde WHERE plz = 50667;", "SELECT * FROM kunde WHERE kundennr = '101';", "SELECT firma FROM kunde WHERE ort LIKE 'k%';",
 "SELECT firma FROM kunde WHERE ort = \"Köln\";", "SELECT 7/2, 7.0/2, 7%3, -7/2, 1/0;", "SELECT preis * 1.19 FROM artikel ORDER BY 1 DESC LIMIT 3;",
 "SELECT r.rechnungsnr, SUM(rp.menge * a.preis) AS summe FROM rechnung r INNER JOIN rechnungsposition rp ON r.rechnungsnr = rp.rechnungsnr INNER JOIN artikel a ON rp.artikelnr = a.artikelnr GROUP BY r.rechnungsnr ORDER BY summe DESC;",
 "SELECT k.firma FROM kunde k LEFT JOIN rechnung r ON k.kundennr = r.kundennr WHERE r.rechnungsnr IS NULL;",
 "SELECT firma FROM kunde k WHERE EXISTS (SELECT * FROM rechnung r WHERE r.kundennr = k.kundennr AND r.status = 'offen') ORDER BY firma;",
 "SELECT bezeichnung FROM artikel WHERE artikelnr NOT IN (SELECT artikelnr FROM rechnungsposition);",
 "SELECT bezeichnung, preis FROM artikel WHERE preis > (SELECT AVG(preis) FROM artikel) ORDER BY preis;",
 "SELECT COUNT(DISTINCT kundennr), COUNT(*), MIN(datum), MAX(datum) FROM rechnung;",
 "SELECT status, COUNT(*) FROM rechnung GROUP BY status;", "SELECT DISTINCT ort FROM kunde ORDER BY ort;",
 "SELECT UPPER(firma), LOWER(ort), LENGTH(firma), SUBSTR(firma, 1, 5) FROM kunde WHERE kundennr < 103;",
 "SELECT kundennr FROM rechnung GROUP BY kundennr HAVING COUNT(*) >= 2 ORDER BY kundennr;",
 "SELECT bezeichnung, CASE WHEN preis >= 300 THEN 'teuer' ELSE 'günstig' END AS klasse FROM artikel ORDER BY artikelnr;",
 "SELECT SUM(menge), AVG(menge), TOTAL(menge) FROM rechnungsposition WHERE artikelnr = 99;",
 "SELECT ROUND(129.5), ROUND(2.5), ROUND(79.9 * 3, 1), ABS(-3), ABS(-2.5);",
 "SELECT firma || ' (' || ort || ')' FROM kunde ORDER BY firma LIMIT 2 OFFSET 1;",
 "SELECT a.kategorie, SUM(rp.menge) AS stueck FROM artikel a JOIN rechnungsposition rp ON a.artikelnr = rp.artikelnr GROUP BY a.kategorie ORDER BY stueck DESC;",
 "INSERT INTO kunde VALUES (108, 'Reisebüro Fernweh', '48143', 'Münster');",
 "INSERT INTO kunde (kundennr, firma, plz, ort) VALUES (101, 'Doppelt', '1', 'x');",
 "INSERT INTO kunde (kundennr, plz) VALUES (120, '1');",
 "PRAGMA foreign_keys = ON;", "INSERT INTO rechnung VALUES (1011, '2027-04-01', 'offen', 999);",
 "DELETE FROM kunde WHERE kundennr = 101;", "UPDATE artikel SET preis = preis * 1.1 WHERE kategorie = 'Hardware';",
 "SELECT bezeichnung, preis FROM artikel ORDER BY preis DESC;", "DELETE FROM rechnungsposition WHERE rechnungsnr = 1010;",
 "DELETE FROM rechnung WHERE rechnungsnr = 1010;", "SELECT COUNT(*) FROM rechnung;",
 "SELECT kundennr, firma FROM kunde WHERE firma LIKE '%e_' ORDER BY kundennr;", "SELECT * FROM artikel WHERE preis BETWEEN 59 AND 189 ORDER BY preis;",
 "SELECT kundennr FROM kunde WHERE ort IN ('Köln', 'Bonn') ORDER BY kundennr;", "SELECT nme FROM kunde;", "SELECT * FROM kunden;",
 "SELECT kundennr FROM kunde, rechnung;", "SELECT firma FROM kunde WHERE COUNT(*) > 1;", "SELECT firma FROM kunde ORDER BY ort WHERE ort = 'Köln';",
 "CREATE TABLE test (id INTEGER PRIMARY KEY, name TEXT NOT NULL, wert DECIMAL(5,2) DEFAULT 0);", "INSERT INTO test (name) VALUES ('a'), ('b');",
 "INSERT INTO test (name, wert) VALUES ('c', '12.50');", "SELECT * FROM test;", "SELECT typeof(wert), wert FROM test;", "DROP TABLE test;",
]
sheets["extra"] = extra
json.dump(sheets, open("tests/sql_cases.json", "w"), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in sheets.items()}, sum(len(v) for v in sheets.values()))
