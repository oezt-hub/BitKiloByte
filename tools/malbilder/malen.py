"""Bausteine, um ein fertig gemaltes Bild in bewegliche Teile zu zerlegen (30.12.2026).
Bild(id): .teil(name, Vieleck) schneidet entlang der dunklen Außenlinie aus, .fuelle/.male bessern die Stelle dahinter aus,
.sichern() schreibt nur die geänderten Stellen als kleine Flicken. Das Originalbild wird nie verändert."""
import json, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageDraw

HIER = Path(__file__).resolve().parent
IMG = HIER.parent.parent / "src" / "img"
N = (43, 54, 128)   # Konturfarbe


def kurve(*p, n=24):
    """Bezierkurve (3 oder 4 Punkte) als Punktliste"""
    t = np.linspace(0, 1, n)[:, None]; p = [np.array(q, float) for q in p]
    if len(p) == 3: q = (1-t)**2*p[0] + 2*t*(1-t)*p[1] + t*t*p[2]
    else: q = (1-t)**3*p[0] + 3*t*(1-t)**2*p[1] + 3*t*t*(1-t)*p[2] + t**3*p[3]
    return [tuple(x) for x in q]


class Bild:
    def __init__(s, id):
        s.id = id; s.im = np.array(Image.open(IMG / f"{id}.webp").convert("RGB")); s.H, s.W = s.im.shape[:2]; s.out = s.im.copy(); s.teile = {}
        f = s.im.astype(int); s.dunkel = ((f[..., 2] - f[..., 0]) > 28) & (f[..., 0] < 135) & (f[..., 1] < 130)
        k = s.im[(f.sum(2) < 300) & (f[..., 2] - f[..., 0] > 45)]; s.N = tuple(int(v) for v in np.median(k, 0)) if len(k) else N  # Konturfarbe dieses Bildes

    def poly(s, p):
        m = np.zeros((s.H, s.W), np.uint8); cv2.fillPoly(m, [np.array(p, float).round().astype(np.int32)], 255); return m > 0

    def farbe(s, x, y, r=2, von=None):
        a = (s.im if von is None else von)[y-r:y+r+1, x-r:x+r+1].reshape(-1, 3); return tuple(int(v) for v in np.median(a, 0))

    def teil(s, name, p, loecher=(), ohne=None, exakt=False, glatt=3):
        """Alles innerhalb des Vielecks, was vom Rand aus nicht erreichbar ist (die Kontur hält auf). exakt: das Vieleck selbst ist die Kante."""
        P = s.poly(p)
        if exakt: al = P
        else:
            frei = (P & ~s.dunkel).astype(np.uint8); rand = P & ~(cv2.erode(P.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0)
            n, lab = cv2.connectedComponents(frei, connectivity=4); weg = set(np.unique(lab[rand & (frei > 0)])) - {0}
            for x, y in loecher: weg.add(int(lab[y, x]))
            al = P & ~np.isin(lab, list(weg - {0}))
            mo = cv2.morphologyEx(al.astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (glatt, glatt))); n, lab, st, _ = cv2.connectedComponentsWithStats(mo)
            al = al & (cv2.dilate((lab == 1 + np.argmax(st[1:, 4])).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0)
        if ohne is not None: al = al & ~ohne
        s.teile[name] = al; return al

    def speicher_teil(s, name, quelle=None, q=82, massstab=1.0, datei=None):
        al = s.teile[name]; A = cv2.GaussianBlur(al.astype(np.float32), (3, 3), .7) * 255; yy, xx = np.where(A > 8)
        a, b, c, d = int(xx.min()), int(yy.min()), int(xx.max()) + 1, int(yy.max()) + 1
        g = Image.fromarray(np.dstack([s.im if quelle is None else quelle, A.astype(np.uint8)])[b:d, a:c].astype(np.uint8), "RGBA")
        if massstab != 1: g = g.resize((round(g.width*massstab), round(g.height*massstab)), Image.LANCZOS)
        g.save(IMG / "mal" / f"{s.id[4:-3]}-{datei or name}.webp", quality=q, method=6); s.info[name] = [a, b, c-a, d-b]

    def fuelle(s, m, art="telea", weit=5, seite=None):
        """Stelle ausbessern: telea (kleine Reste), v / h (senkrecht / waagerecht verlaufen lassen; seite a oder b = nur von dort)"""
        g = cv2.dilate(m.astype(np.uint8), np.ones((weit, weit), np.uint8))
        if art == "telea": s.out = cv2.inpaint(s.out, g, 5, cv2.INPAINT_TELEA); return
        O = s.out if art == "v" else s.out.transpose(1, 0, 2).copy(); G = g if art == "v" else g.T; Q = O.copy()
        for x in np.where(G.any(0))[0]:
            ys = np.where(G[:, x])[0]
            for r in np.split(ys, np.where(np.diff(ys) > 1)[0] + 1):
                a0 = Q[max(0, r[0]-5):r[0], x]; b0 = Q[r[-1]+1:r[-1]+6, x]; A = np.median(a0, 0) if len(a0) else np.median(b0, 0); B = np.median(b0, 0) if len(b0) else A
                if seite == "a": B = A
                if seite == "b": A = B
                t = np.linspace(0, 1, len(r))[:, None]; O[r, x] = A*(1-t) + B*t
        s.out = O if art == "v" else O.transpose(1, 0, 2).copy()

    def male(s, flaechen=(), linien=(), nur=None, K=4):
        """Flächen [(Punkte, Farbe)] und Linien [(Punkte, Farbe, Breite)] glatt aufmalen; nur = Maske, in der gemalt wird"""
        P = np.array([q for f in list(flaechen) + list(linien) for q in f[0]]); x, y = np.maximum(np.floor(P.min(0)).astype(int) - 8, 0); X, Y = np.ceil(P.max(0)).astype(int) + 8; X = min(X, s.W); Y = min(Y, s.H)
        g = Image.fromarray(s.out[y:Y, x:X].copy()).resize(((X-x)*K, (Y-y)*K), Image.BICUBIC); ma = Image.new("L", g.size, 0); d, dm = ImageDraw.Draw(g), ImageDraw.Draw(ma); q = lambda p: [((u-x)*K, (v-y)*K) for u, v in p]
        for p, c in flaechen: d.polygon(q(p), fill=c); dm.polygon(q(p), fill=255)
        for p, c, w in linien:
            for D, cc in ((d, c), (dm, 255)):
                D.line(q(p), fill=cc, width=max(1, round(w*K)), joint="curve"); r = w*K/2
                for u, v in (q(p)[0], q(p)[-1]): D.ellipse((u-r, v-r, u+r, v+r), fill=cc)
        n = np.array(g.resize((X-x, Y-y), Image.LANCZOS)).astype(float); A = np.array(ma.resize((X-x, Y-y), Image.LANCZOS)).astype(float)[..., None] / 255
        if nur is not None: A = A * cv2.GaussianBlur(nur[y:Y, x:X].astype(np.float32), (3, 3), .7)[..., None]
        s.out[y:Y, x:X] = np.clip(s.out[y:Y, x:X]*(1-A) + n*A, 0, 255).astype(np.uint8)

    info = None

    def beginn(s): s.info = {}; (IMG / "mal").mkdir(exist_ok=True); return s

    def flicken(s, name="flicken", q=84, minimal=60, rand=5, nah=25):
        """Nur die Stellen speichern, an denen sich das ausgebesserte Bild vom Original unterscheidet"""
        d = (np.abs(s.out.astype(int) - s.im.astype(int)).max(2) > 3).astype(np.uint8); d = cv2.morphologyEx(d, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
        n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(d, np.ones((nah, nah), np.uint8))); s.info["flicken"] = []; k = 0
        for i in range(1, n):
            t = (d > 0) & (lab == i)
            if t.sum() < minimal: continue
            A = cv2.dilate(t.astype(np.uint8), np.ones((rand, rand), np.uint8)).astype(np.float32); A = cv2.GaussianBlur(A, (5, 5), 1.2)*255; yy, xx = np.where(A > 4); a, b, c, e = int(xx.min()), int(yy.min()), int(xx.max())+1, int(yy.max())+1
            Image.fromarray(np.dstack([s.out, A.astype(np.uint8)])[b:e, a:c].astype(np.uint8), "RGBA").save(IMG / "mal" / f"{s.id[4:-3]}-{name}{k}.webp", quality=q, method=6)
            s.info["flicken"].append([f"{name}{k}", a, b, c-a, e-b]); k += 1

    def fertig(s):
        p = HIER / "info.json"; a = json.loads(p.read_text()) if p.exists() else {}; a[s.id[4:-3]] = s.info; p.write_text(json.dumps(dict(sorted(a.items())), indent=1))
        g = sum(f.stat().st_size for f in (IMG / "mal").glob(f"{s.id[4:-3]}-*")); print(s.id, round(g/1024, 1), "KB", s.info)
        if len(sys.argv) > 1: Image.fromarray(s.out).save(f"{sys.argv[1]}/{s.id}-leer.png")
