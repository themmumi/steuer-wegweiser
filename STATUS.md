# Status

Wird am Ende jeder Sitzung aktualisiert. Hier stehen nur die neueste Übergabe und das Projektbild.
Ältere Übergaben: `STATUS-archiv.md` (bei Bedarf lesen).

## Übergabe 21.12.2026, nach 23:45 Uhr: Projektplan und Beilagen 2026 (neuester Stand)

### Stand
- **Projektplan nachgeführt** (`docs/plan.md`): neuer Abschnitt 0 „Stand“, Ausbaustufen mit Stand, Fahrplan in Abschnitt 8 mit drei Spuren (A Entwicklung, B Entscheidungen und Kontakte, C Veröffentlichung). Persönliche Anrede entfernt.
- **A1 aus dem Fahrplan teilweise erledigt:** Die Beilagen L 1i, L 1ab, L 1k und L 1d für 2026 sind beim BMF noch nicht erschienen (404, die Fassungen für 2025 sind abrufbar). Stattdessen die Kennzahlenliste des BMF für 2026 (Stand 07.10.2026) gelesen.
  - L 1ab (Krankheit): alle drei Felder für 2026 belegt, Markierung entfernt.
  - L 1i: Kennzahlen 544, 187, 154, 377 gleich, die Punkte des Formulars aber nicht belegt; bleibt als „Stand 2025“ markiert.
  - Nachtrag in `docs/pruefung-fachlich.md`.
- Geprüft: 249 Tests, Typprüfung und Lint fehlerfrei. Nur lokal, nicht gepusht.

### Commits
- `f448c0e` Projektplan · `8593554` L 1ab über Kennzahlenliste 2026

### Entscheidungen
- Die Kennzahlenliste des BMF (Unterlage für Software-Hersteller) gilt als Beleg für Kennzahlen und Feldnamen, nicht für Punktnummern des Papierformulars.

### Offen und ungeprüft
- **L 1i für 2026:** sobald erschienen, Punkte abgleichen, `STAND_L1I` umstellen (Adresse: `formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfs/2026/L1i.pdf?open=download`). Im Jänner erneut versuchen.
- **Steueramt St. Gallen:** Der Nutzer prüft https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html am Handy (Nummer +41 58 229 48 22).
- Zettel bei Arbeit in zwei Ländern im selben Jahr und für Einpendler aus der Schweiz (E 9) nur über Tests geprüft. PDF auf dem Handy nicht getestet.
- Weiter offen: Vorwahlen der Anlaufstellen, Gerätetests (Vorlesen, PDF, Erinnerungen, Dunkelmodus), zehn Fachfragen, `npm audit`, Web-Build ohne Tests, kleine Schwächen beim Speichern und Löschen, `/weiter` mit `HANDOFF.md`.

### Wartet auf den Nutzer
1. Push der beiden Commits freigeben.
2. St. Gallen am Handy prüfen.
3. Geldfrage klären (Fahrplan B1), dann Name, Kontakt, Fachperson und Anwalt.
4. Weiter offen: Web-Fassung am Handy, `docs/intern/` sichern, Verschlüsselung.

### Nächste Schritte (Empfehlung)
1. Fahrplan A2: Lücken bei Grenzgängern schließen (`AUDIT.md`, Nr. 3).
2. Oder A3: Fehler beim Speichern und Löschen melden (klein, `AUDIT.md`, Nr. 5).

### Kniff
- BMF-Formulare: Formulare unter `.../pdfs/<Jahr>/<Name>.pdf?open=download`, Ausfüllhilfen unter `.../pdfd/<Jahr>/<Name>.pdf`. Die Kennzahlenlisten stehen auf der BMF-Seite „Datenstrom Arbeitnehmer/innenveranlagung“.
- `pypdf` liegt im Python 3.11 von pyenv; den Shim nicht mit `-c` aufrufen, sondern ein Skript an `python3.exe` übergeben.
- PDF ohne Handy ansehen und Durchspielen im Browser: siehe Archiv, Übergabe 23:45 Uhr.

### Im Archiv nachlesen
Formular-Zettel (drei Blöcke), frühere Entscheidungen, Fundstellen, Liste des Geprüften.

## Projektbild
- **Ziel:** App, die verständlich erklärt, was Arbeitnehmer von der Steuer absetzen könnten, und durch die Arbeitnehmerveranlagung führt. Nur Information, keine Beratung, kein Einreichen, keine Rechner.
- **Zielgruppe:** Arbeitnehmer in Österreich, zuerst Vorarlberg, vom Berufsanfang bis kurz vor der Pension. Deshalb große Schrift, einfache Sprache, eine Frage pro Bildschirm.
- **Ausbaustufen:** (A) wohnen und arbeiten in Österreich → (B-LI) Arbeit in Liechtenstein → (B-CH) Arbeit in der Schweiz → (C-LI, C-CH) Einpendler nach Österreich, nur österreichische Seite.
- **Online:** alle Stufen (A, B, C), Stand 21.12.2026: https://themmumi.github.io/steuer-wegweiser/
- **Nur lokal:** die rechtliche Durchsicht (`docs/intern/`) und die Aufträge.
- **Das GitHub-Repo `themmumi/steuer-wegweiser` ist öffentlich** (geprüft 21.12.2026), ganz, auch diese Datei und `docs/`, außer `docs/intern/`.
- **Daten:** Antworten bleiben auf dem Gerät, kein Server, kein Konto. Alle Inhalte sind Entwurf, keine Fachperson hat sie geprüft.
