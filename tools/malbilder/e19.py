from malen import *
b = Bild("IMG-12.1-E19-01").beginn()
ecken = [(658.5, 558), (781.5, 604)] + kurve((781.5, 604), (752, 692), (692, 774.5)) + [(692, 774.5)] + [(569.5, 715.5)] + kurve((569.5, 715.5), (628, 655), (658.5, 558))
karte = b.teil("karte", ecken, exakt=True)
# Fallstriche auf der Karte entfernen, Oberkante nachziehen
q = b.im.copy(); st = b.poly([(736, 582), (762, 582), (762, 620), (736, 620)]); rosa = b.farbe(722, 606)
b.out = q; b.male([([(730, 588), (768, 602), (766, 622), (732, 620)], rosa)], [([(722, 583.5), (781, 604.5)], b.N, 3.4)]); sprite = b.out.copy(); b.out = b.im.copy()
b.speicher_teil("karte", quelle=sprite)
gross = cv2.dilate(karte.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
hell = b.farbe(560, 705); beige = b.farbe(575, 595); boden = b.farbe(800, 700)
striche = b.poly([(600, 510), (690, 495), (690, 560), (640, 585), (600, 575)]) | b.poly([(730, 505), (766, 505), (766, 600), (730, 600)])
b.fuelle(striche & b.dunkel & ~karte & b.poly([(598, 500), (632, 500), (632, 600), (598, 600)]), "h", 11)
b.fuelle(striche & b.dunkel & ~karte & ~b.poly([(598, 500), (632, 500), (632, 600), (598, 600)]) & (np.abs(np.arange(b.W) - 676) < 6)[None, :], "h", 19)
b.fuelle(striche & b.dunkel & ~karte & ((np.abs(np.arange(b.W) - 742) < 6) | (np.abs(np.arange(b.W) - 755) < 5))[None, :], "h", 15)
b.male([([(540, 540), (800, 540), (800, 790), (540, 790)], boden)], nur=gross)
b.male([([(560, 560), (632, 560), (632, 681), (606, 668), (560, 655)], beige), ([(633, 560), (645, 560), (645, 686), (633, 682)], b.farbe(638, 560, 1)), ([(712, 570), (724, 570), (724, 612), (712, 612)], b.farbe(718, 566, 1))],
       [([(632, 560), (632, 682)], (165, 150, 165), 1.8), ([(646, 560), (646, 688)], (165, 150, 165), 1.8), ([(711, 570), (711, 612), (725, 612), (725, 570)], (150, 160, 185), 1.8)], nur=gross)
SE, FA = (47, 58, 118), (176, 196, 218)
A = [[(618, 629), (690, 661), (764, 682)], [(602, 661), (670, 693), (750, 712)], [(582, 696), (650, 730), (726, 750)]]
B = [[(587, 732), (640, 680), (686, 632)], [(634, 753), (690, 700), (735, 646)], [(674, 773), (712, 748), (748, 704)]]
netz = [(kurve(*p), SE, 8.4) for p in A + B] + [(kurve(*p), FA, 4.8) for p in A + B]
seil = kurve((628, 604), (690, 631), (780, 650))
b.male([], netz + [(seil, SE, 13), (seil, FA, 9), ([(x, y-1.5) for x, y in seil], (200, 222, 238), 3)], nur=gross)
b.flicken(); b.fertig()
