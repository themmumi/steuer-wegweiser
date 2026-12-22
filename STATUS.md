# Status

Wird am Ende jeder Sitzung aktualisiert. Hier stehen nur die neueste Übergabe und das Projektbild.
Ältere Übergaben: `STATUS-archiv.md` (bei Bedarf lesen).

## Übergabe 22.12.2026: Familie und Gewerkschaft bei Lohn aus dem Ausland (neuester Stand)

### Stand
- **Online:** alles bis A2, Block 2, seit 22.12.2026.
- **A2, Block 2 fertig** (Commit „Grenzgänger: Absetzbeträge für Familien und Gewerkschaft belegt“). Zwei neue Themen für Arbeit in Liechtenstein und der Schweiz, mit je einer neuen Frage:
  - „Absetzbeträge für Familien“: Alleinverdiener-, Alleinerzieher- und Unterhaltsabsetzbetrag.
  - „Gewerkschaft bei Arbeit im Ausland“: Beilage L 1i, Kennzahl 154 (als „Stand 2025“ markiert).
- **Quelle berichtigt:** Der Link zu § 16 EStG zeigte die Fassung ab 2027, jetzt die für 2026.
- Damit sind die Lücken 1 bis 5 aus `AUDIT.md`, Abschnitt 2, geschlossen.
- Geprüft: 249 Tests, Typprüfung und Lint fehlerfrei; Themenseiten, Frage, Ergebnis und Formular-Zettel im Browser mit einem erfundenen Fall. PDF nicht angesehen.

### Offen und ungeprüft
- **Zwölf Fachfragen** (`docs/pruefung-fachlich.md`), neu Nr. 11 (Gewerkschaft im Arbeitsland) und Nr. 12 (Punkt 5.1.3 bei Kinderzulage nur aus dem Ausland). Die Zuordnung zur Kennzahl 154 ist aus der Feldbezeichnung abgeleitet.
- **L 1i für 2026:** sobald erschienen, Punkte abgleichen, `STAND_L1I` umstellen (Adresse: `formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfs/2026/L1i.pdf?open=download`). Im Jänner erneut versuchen.
- **Ab 1.1.2027** gelten neue Fassungen von § 16 und § 33 EStG; für das Steuerjahr 2027 neu lesen.
- **Steueramt St. Gallen:** Der Nutzer prüft https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html am Handy (Nummer +41 58 229 48 22).
- Zettel bei Arbeit in zwei Ländern im selben Jahr und für Einpendler aus der Schweiz (E 9) nur über Tests geprüft. PDF auf dem Handy nicht getestet.
- Weiter offen: Vorwahlen der Anlaufstellen, Gerätetests (Vorlesen, PDF, Erinnerungen, Dunkelmodus), `npm audit`, Web-Build ohne Tests, kleine Schwächen beim Speichern und Löschen, `/weiter` mit `HANDOFF.md`.

### Wartet auf den Nutzer
1. Geldfrage klären (Fahrplan B1), dann Name, Kontakt, Fachperson und Anwalt.
2. St. Gallen am Handy prüfen.
3. Weiter offen: Web-Fassung am Handy, `docs/intern/` sichern, Verschlüsselung.

### Nächste Schritte (Empfehlung)
1. A3: Fehler beim Speichern und Löschen melden, „Alles löschen“ immer zeigen, Zwischendateien aufräumen (`AUDIT.md`, Nr. 5).
2. Ab Mitte Jänner: L 1i für 2026 und Kurstabelle L 17b suchen und einarbeiten.

### Kniff
- BMF-Formulare: Formulare unter `.../pdfs/<Jahr>/<Name>.pdf?open=download`, Ausfüllhilfen unter `.../pdfd/<Jahr>/<Name>.pdf`. Die Kennzahlenlisten stehen auf der BMF-Seite „Datenstrom Arbeitnehmer/innenveranlagung“.
- `pypdf` liegt im Python 3.11 von pyenv; den Shim nicht mit `-c` aufrufen, sondern ein Skript an `python3.exe` übergeben.
- RIS: Bei Paragrafen auf das Inkrafttretensdatum achten; die neueste Fassung kann erst im nächsten Jahr gelten.
- Die Kennzahlenliste des BMF gilt als Beleg für Kennzahlen und Feldnamen, nicht für Punktnummern.

## Projektbild
- **Ziel:** App, die verständlich erklärt, was Arbeitnehmer von der Steuer absetzen könnten, und durch die Arbeitnehmerveranlagung führt. Nur Information, keine Beratung, kein Einreichen, keine Rechner.
- **Zielgruppe:** Arbeitnehmer in Österreich, zuerst Vorarlberg, vom Berufsanfang bis kurz vor der Pension. Deshalb große Schrift, einfache Sprache, eine Frage pro Bildschirm.
- **Ausbaustufen:** (A) wohnen und arbeiten in Österreich → (B-LI) Arbeit in Liechtenstein → (B-CH) Arbeit in der Schweiz → (C-LI, C-CH) Einpendler nach Österreich, nur österreichische Seite.
- **Online:** alle Stufen (A, B, C), Stand 22.12.2026: https://themmumi.github.io/steuer-wegweiser/
- **Nur lokal:** die rechtliche Durchsicht (`docs/intern/`) und die Aufträge.
- **Das GitHub-Repo `themmumi/steuer-wegweiser` ist öffentlich** (geprüft 21.12.2026), ganz, auch diese Datei und `docs/`, außer `docs/intern/`.
- **Daten:** Antworten bleiben auf dem Gerät, kein Server, kein Konto. Alle Inhalte sind Entwurf, keine Fachperson hat sie geprüft.
