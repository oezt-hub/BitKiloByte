#!/usr/bin/env python3
"""Teilt die Gesamtdatei der Unterrichtsmaterialien in einzelne Word-Dateien pro Blatt.

Jedes Blatt ist in der Gesamtdatei ein eigener Abschnitt (Überschrift 1 bis Abschnittswechsel).
Das Skript kopiert diesen Abschnitt 1:1 in eine neue Datei: Formatierung, Kopf- und Fußzeile,
Seitenzahlen, Tabellen und Bilder bleiben erhalten. Nicht mehr benötigte Bilder werden entfernt.
Einzige inhaltliche Änderung: Der Hinweis „· Bezug: Wiki …“ in der Kopfzeile des Blatts entfällt.

Aufruf: python3 tools/split_docx.py GESAMT.docx [GESAMT2.docx ...] --ziel src/downloads
"""
import argparse, copy, json, re, sys
from pathlib import Path
import docx
from docx.oxml.ns import qn

IMG = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image"
HDR = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header"
FTR = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer"


def text(el):
    return "".join(t.text or "" for t in el.iter(qn("w:t")))


def is_h1(el):
    if el.tag != qn("w:p"):
        return False
    ppr = el.find(qn("w:pPr"))
    st = ppr.find(qn("w:pStyle")) if ppr is not None else None
    return st is not None and st.get(qn("w:val")) == "Heading1"


def has_sect(el):
    ppr = el.find(qn("w:pPr")) if el.tag == qn("w:p") else None
    return ppr is not None and ppr.find(qn("w:sectPr")) is not None


def sections(path):
    """Liefert (Start, Ende, Überschrift, ID) für jeden Abschnitt."""
    d = docx.Document(path)
    kids = list(d.element.body)
    out, start = [], 0
    for i, el in enumerate(kids):
        if has_sect(el) or i == len(kids) - 2 and kids[-1].tag == qn("w:sectPr"):
            title = text(kids[start])
            sid = None
            for el2 in kids[start:start + 4]:
                m = re.search(r"Material (1[23]\.[12]-[A-Z]\d*b?)\b", text(el2))
                if m:
                    sid = m.group(1)
                    break
            out.append((start, i, title, sid))
            start = i + 1
    return out


def strip_wiki(par):
    """Entfernt „ · Bezug: Wiki …“ aus der Material-Zeile, auch wenn der Text über mehrere Runs verteilt ist."""
    ts = list(par.iter(qn("w:t")))
    full = "".join(t.text or "" for t in ts)
    m = re.search(r"\s*·\s*Bezug:\s*Wiki.*$", full)
    if not m:
        return False
    cut, pos = m.start(), 0
    for t in ts:
        s = t.text or ""
        if pos + len(s) <= cut:
            pos += len(s)
            continue
        keep = max(0, cut - pos)
        t.text = s[:keep]
        pos += len(s)
    return True


def extract(path, start, end, dst):
    d = docx.Document(path)
    body = d.element.body
    kids = list(body)
    final_sect = kids[-1] if kids[-1].tag == qn("w:sectPr") else None
    last = kids[end]
    inner = last.find(qn("w:pPr")).find(qn("w:sectPr")) if has_sect(last) else None
    for i, el in enumerate(kids):
        if el is final_sect:
            continue
        if i < start or i > end:
            body.remove(el)
    if inner is not None:  # Abschnittseigenschaften des Blatts werden zu denen des Dokuments
        new_sect = copy.deepcopy(inner)
        last.find(qn("w:pPr")).remove(inner)
        if final_sect is not None:
            body.replace(final_sect, new_sect)
        else:
            body.append(new_sect)
    for el in list(body)[:4]:
        if "Bezug: Wiki" in text(el):
            strip_wiki(el)
    # Bilder, Kopf- und Fußzeilen ohne Verwendung entfernen
    xml = body.xml
    for rid, rel in list(d.part.rels.items()):
        if rel.reltype in (IMG, HDR, FTR) and f'"{rid}"' not in xml:
            d.part.drop_rel(rid)
    d.save(dst)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("dateien", nargs="+")
    ap.add_argument("--ziel", required=True)
    a = ap.parse_args()
    ziel = Path(a.ziel)
    ziel.mkdir(parents=True, exist_ok=True)
    liste = {}
    for f in a.dateien:
        secs = sections(f)
        half = re.search(r"(1[23]\.[12])", Path(f).name).group(1)
        for n, (s, e, title, sid) in enumerate(secs):
            if sid is None:  # Abschnitte ohne Material-ID: Übersicht und Datenblatt
                sid = f"{half}-Uebersicht" if n == 0 else f"{half}-D" if "Datenblatt" in title else f"{half}-X{n}"
            name = f"{sid}.docx"
            extract(f, s, e, ziel / name)
            liste[sid] = {"datei": name, "titel": title}
            print(f"{sid:16} {title[:60]}  ({(ziel / name).stat().st_size // 1024} KB)")
    (ziel / "liste.json").write_text(json.dumps(liste, ensure_ascii=False, indent=1), encoding="utf-8")
    (ziel / "liste.js").write_text("window.DOWNLOADS = " + json.dumps(liste, ensure_ascii=False) + ";\n", encoding="utf-8")


if __name__ == "__main__":
    main()
