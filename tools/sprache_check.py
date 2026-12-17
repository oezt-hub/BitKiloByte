#!/usr/bin/env python3
"""Prüft die Sprachfassungen: Gibt es jeden Schlüssel im Blatt? Stehen alle Zahlen, Code-Stellen,
Bezeichner und Zitate des Originals auch in der einfachen und der fachlichen Fassung?"""
import json, re, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from sprache_quelle import load, keys  # noqa: E402

JS = "global.window={};for(const f of process.argv.slice(1)) require(f); console.log(JSON.stringify(window.SPRACHE||{}));"


def tokens(t):
    toks = set(re.findall(r"`[^`]+`", t))
    plain = re.sub(r"`[^`]+`", " ", t)
    toks |= set(re.findall(r"(?<![\w.])\d+(?:[.,]\d+)?(?![\w])", plain))
    toks |= set(re.findall(r"„[^“]{1,60}“", plain))
    toks |= set(re.findall(r"\b[a-z]+[A-Z]\w*\(?\)?", plain))      # camelCase-Bezeichner
    toks |= set(re.findall(r"\b\w+\(\)", plain))                   # Methoden
    toks |= set(re.findall(r"\"[^\"]{1,40}\"", plain))
    return toks


def norm(s):
    return s.replace("`", "")


def main(only=None):
    files = sorted(str(p) for p in (ROOT / "src" / "data" / "sprache").glob("*.js"))
    sp = json.loads(subprocess.run(["node", "-e", JS, *files], capture_output=True, text=True, check=True).stdout)
    problems = 0
    for sid, entries in sp.items():
        if only and sid not in only:
            continue
        if not (ROOT / "src" / "data" / "auto" / f"{sid}.js").exists():
            continue
        src = dict(keys(load(sid)))
        missing = [k for k in src if k not in entries]
        extra = [k for k in entries if k not in src]
        if missing or extra:
            print(f"{sid}: fehlende Schlüssel {missing} · unbekannte {extra}"); problems += 1
        for k, (e, f) in entries.items():
            if k not in src:
                continue
            for name, txt in (("einfach", e), ("fachlich", f)):
                lost = [x for x in tokens(src[k]) if x not in txt and norm(x) not in norm(txt)]
                if lost:
                    print(f"{sid} [{k}] {name}: fehlt {lost}"); problems += 1
    print("Blätter mit Fassungen:", len(sp), "· Hinweise:", problems)


if __name__ == "__main__":
    main(set(sys.argv[1:]) or None)
