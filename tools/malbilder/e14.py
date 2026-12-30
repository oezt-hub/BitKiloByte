from malen import *
b = Bild("IMG-12.1-E14-01").beginn()
import shutil
leer = np.array(Image.open(HIER / "e14-leer.webp").convert("RGB")); b.out = leer.copy()
g = (np.abs(leer.astype(int) - b.im.astype(int)).max(2) > 6).astype(np.uint8); g = cv2.dilate(cv2.morphologyEx(g, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)), np.ones((13, 13), np.uint8)) > 0
z = np.zeros_like(g)
for x, y, w, h in [(465, 300, 412, 185), (1030, 325, 432, 165), (985, 625, 540, 186), (455, 750, 482, 150)]: z[y:y+h, x:x+w] = True
b.out = np.where((g & z)[..., None], leer, b.im)
b.flicken(minimal=80)
for n in "1234":   # Briefe und Flügel, einmal ausgeschnitten (tools/malbilder/e14/)
    for t in "bf": shutil.copy(HIER / "e14" / f"{t}{n}.webp", IMG / "mal" / f"12.1-E14-{t}{n}.webp"); b.info[t+n] = json.loads((HIER / "e14" / "info.json").read_text())[t+n]
b.fertig()
