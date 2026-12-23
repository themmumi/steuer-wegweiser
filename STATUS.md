# Status

Wird am Ende jeder Sitzung aktualisiert. Hier stehen nur die neueste Übergabe und das Projektbild.
Ältere Übergaben: `STATUS-archiv.md` (bei Bedarf lesen).

## Übergabe 22.12.2026, abends: Fünf Blöcke am Stück (neuester Stand)

### Stand
- **Sicherheitsnetz:** Die Web-Fassung geht nur noch online, wenn Typprüfung, Lint und Tests grün sind. `npm run quellen` sucht tote Links, auf GitHub läuft das am 3. jedes Monats. Ein Test spielt den ganzen Weg durch.
- **Angaben besser geschützt:** Meldung, wenn Speichern oder Löschen scheitert, mit „Noch einmal“. „Alles löschen“ ist immer da. Zwischendateien von PDF und Kamera werden aufgeräumt.
- **Fragebogen verständlicher:** „Warum fragen wir das?“ bei jeder Frage, ein durchgehender Fortschritt, keine doppelten Fragen zu Unterhalt und Kindern bei zwei Ländern.
- **„So geht es weiter“** nach dem Ergebnis, im Hauptmenü und im PDF, passend zur Lage.
- Geprüft: 264 Tests, Typprüfung und Lint fehlerfrei. Sieben Kombinationen von Wohn- und Arbeitsland im Browser in Handygröße bis zum Ergebnis gespielt, danach jeweils gelöscht. PDF für Arbeit in Österreich und für einen Grenzgänger-Fall angesehen. 78 Quellen-Adressen: keine tot, drei von St. Gallen von diesem PC aus nicht erreichbar.

### Offen und ungeprüft
- **Veröffentlichung:** Der erste Lauf mit Tests (22.12.2026) hing und wurde abgebrochen, die Web-Fassung blieb beim vorigen Stand. Ursache behoben, mit Node 22 und 26 geprüft. Nach dem nächsten Push nachsehen, ob der Lauf grün ist und die Seite „So geht es weiter“ zeigt.
- **Aufräumen der Zwischendateien und Foto-Meldungen** nur über Tests geprüft, nicht auf einem Handy.
- **`npm audit`:** Die kritische Warnung ist behoben. 17 hohe bleiben, sie hängen an Bauwerkzeugen von Expo und wären nur mit einer alten Expo-Version zu beheben. Mit dem nächsten Expo-Update neu ansehen.
- **Zwölf Fachfragen** (`docs/pruefung-fachlich.md`), dazu der Ablauf bei Arbeit in zwei Ländern (Nachtrag 22.12.2026).
- **L 1i für 2026:** sobald erschienen, Punkte abgleichen, `STAND_L1I` umstellen (Adresse: `formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfs/2026/L1i.pdf?open=download`).
- **Ab 1.1.2027** gelten neue Fassungen von § 16 und § 33 EStG; für das Steuerjahr 2027 neu lesen.
- **Steueramt St. Gallen:** Der Nutzer prüft https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html am Handy (Nummer +41 58 229 48 22).
- Weiter offen: Vorwahlen der Anlaufstellen, Gerätetests (Vorlesen, PDF, Erinnerungen, Dunkelmodus), `/weiter` mit `HANDOFF.md`.

### Wartet auf den Nutzer
1. Geldfrage klären (Fahrplan B1), dann Name, Kontakt, Fachperson und Anwalt.
2. St. Gallen am Handy prüfen.
3. Web-Fassung am Handy durchspielen; `docs/intern/` sichern; Verschlüsselung (erst vor den Stores).

### Nächste Schritte (Empfehlung)
1. Ab Mitte Jänner: L 1i für 2026 und Kurstabelle L 17b suchen und einarbeiten (Fahrplan A1).
2. Sonst hängt der Fahrplan an B1 bis B3. Damit ist Spur A bis auf A1 fertig.

### Kniff
- BMF-Formulare: Formulare unter `.../pdfs/<Jahr>/<Name>.pdf?open=download`, Ausfüllhilfen unter `.../pdfd/<Jahr>/<Name>.pdf`. Die Kennzahlenlisten stehen auf der BMF-Seite „Datenstrom Arbeitnehmer/innenveranlagung“.
- `pypdf` liegt im Python 3.11 von pyenv; den Shim nicht mit `-c` aufrufen, sondern ein Skript an `python3.exe` übergeben.
- RIS: Bei Paragrafen auf das Inkrafttretensdatum achten; die neueste Fassung kann erst im nächsten Jahr gelten.
- Die Kennzahlenliste des BMF gilt als Beleg für Kennzahlen und Feldnamen, nicht für Punktnummern.
- Der Bauserver nutzt Node 22. Hängt dort ein Test, der hier läuft: mit `npm i node@22` in einem Wegwerf-Ordner nachstellen.
- PDF ansehen: HTML aus `ausdruckHtml` in einem Wegwerf-Test schreiben und mit Edge `--headless --print-to-pdf` drucken.

## Projektbild
- **Ziel:** App, die verständlich erklärt, was Arbeitnehmer von der Steuer absetzen könnten, und durch die Arbeitnehmerveranlagung führt. Nur Information, keine Beratung, kein Einreichen, keine Rechner.
- **Zielgruppe:** Arbeitnehmer in Österreich, zuerst Vorarlberg, vom Berufsanfang bis kurz vor der Pension. Deshalb große Schrift, einfache Sprache, eine Frage pro Bildschirm.
- **Ausbaustufen:** (A) wohnen und arbeiten in Österreich → (B-LI) Arbeit in Liechtenstein → (B-CH) Arbeit in der Schweiz → (C-LI, C-CH) Einpendler nach Österreich, nur österreichische Seite.
- **Online:** alle Stufen (A, B, C), Stand 22.12.2026: https://themmumi.github.io/steuer-wegweiser/
- **Nur lokal:** die rechtliche Durchsicht (`docs/intern/`) und die Aufträge.
- **Das GitHub-Repo `themmumi/steuer-wegweiser` ist öffentlich** (geprüft 21.12.2026), ganz, auch diese Datei und `docs/`, außer `docs/intern/`.
- **Daten:** Antworten bleiben auf dem Gerät, kein Server, kein Konto. Alle Inhalte sind Entwurf, keine Fachperson hat sie geprüft.
