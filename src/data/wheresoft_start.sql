-- Startskript der Datenbank wheresoft (wie auf dem Datenblatt)
DROP TABLE IF EXISTS rechnungsposition;
DROP TABLE IF EXISTS rechnung;
DROP TABLE IF EXISTS artikel;
DROP TABLE IF EXISTS kunde;

CREATE TABLE kunde (
  kundennr INTEGER PRIMARY KEY,
  firma VARCHAR(60) NOT NULL,
  plz CHAR(5),
  ort VARCHAR(40)
);

CREATE TABLE artikel (
  artikelnr INTEGER PRIMARY KEY,
  bezeichnung VARCHAR(60) NOT NULL,
  kategorie VARCHAR(20),
  preis DECIMAL(8,2)
);

CREATE TABLE rechnung (
  rechnungsnr INTEGER PRIMARY KEY,
  datum DATE,
  status VARCHAR(10),
  kundennr INTEGER NOT NULL,
  FOREIGN KEY (kundennr) REFERENCES kunde(kundennr)
);

CREATE TABLE rechnungsposition (
  rechnungsnr INTEGER,
  artikelnr INTEGER,
  menge INTEGER NOT NULL,
  PRIMARY KEY (rechnungsnr, artikelnr),
  FOREIGN KEY (rechnungsnr) REFERENCES rechnung(rechnungsnr),
  FOREIGN KEY (artikelnr) REFERENCES artikel(artikelnr)
);

INSERT INTO kunde (kundennr, firma, plz, ort) VALUES
  (101, 'Bäckerei Sonnenschein', '50667', 'Köln'),
  (102, 'Zweirad Kettenblatt', '44135', 'Dortmund'),
  (103, 'Blumenhaus Tulpe', '53111', 'Bonn'),
  (104, 'Getränke Quelle', '45127', 'Essen'),
  (105, 'Stadtwerke Rheinaue', '50679', 'Köln'),
  (106, 'Buchhandlung Lesezeichen', '40213', 'Düsseldorf'),
  (107, 'Fitnessstudio Kraftwerk', '44787', 'Bochum');

INSERT INTO artikel (artikelnr, bezeichnung, kategorie, preis) VALUES
  (1, 'Lagerverwaltung Basic', 'Software', 490.00),
  (2, 'Rechnungsprogramm Pro', 'Software', 790.00),
  (3, 'Kassensystem Start', 'Software', 350.00),
  (4, 'Schulung (1 Tag)', 'Dienstleistung', 680.00),
  (5, 'Wartungsvertrag (1 Monat)', 'Dienstleistung', 59.00),
  (6, 'Barcode-Scanner', 'Hardware', 129.50),
  (7, 'Etikettendrucker', 'Hardware', 249.00),
  (8, 'Bondrucker', 'Hardware', 189.00),
  (9, 'Kassenlade', 'Hardware', 79.90);

INSERT INTO rechnung (rechnungsnr, datum, status, kundennr) VALUES
  (1001, '2027-01-12', 'bezahlt', 101),
  (1002, '2027-01-15', 'bezahlt', 102),
  (1003, '2027-01-28', 'bezahlt', 101),
  (1004, '2027-02-03', 'bezahlt', 103),
  (1005, '2027-02-10', 'offen', 104),
  (1006, '2027-02-17', 'offen', 101),
  (1007, '2027-03-02', 'bezahlt', 105),
  (1008, '2027-03-09', 'offen', 102),
  (1009, '2027-03-16', 'offen', 103),
  (1010, '2027-03-18', 'offen', 105);

INSERT INTO rechnungsposition (rechnungsnr, artikelnr, menge) VALUES
  (1001, 3, 1), (1001, 4, 2), (1001, 5, 12),
  (1002, 6, 3), (1002, 7, 1),
  (1003, 5, 12),
  (1004, 3, 1), (1004, 6, 1), (1004, 8, 1),
  (1005, 1, 1), (1005, 4, 1),
  (1006, 6, 2),
  (1007, 1, 2), (1007, 4, 3), (1007, 5, 24),
  (1008, 7, 2), (1008, 8, 1),
  (1009, 4, 1),
  (1010, 3, 2), (1010, 6, 4), (1010, 7, 2);
