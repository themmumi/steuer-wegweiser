# Status

Wird am Ende jeder Sitzung aktualisiert. Hier stehen nur die neueste Übergabe und das Projektbild.
Ältere Übergaben: `STATUS-archiv.md` (bei Bedarf lesen).

## Übergabe 21.12.2026, 23:45 Uhr (neuester Stand)

### Stand
- **Nr. 1 der Top 5 aus `AUDIT.md` ist fertig** (drei Blöcke), nur lokal, nicht hochgeladen. Online ist weiter der Stand `3c4d49f`.
  - Block 1: Formularangaben auf L 1 und L 17 für 2026, Ungeprüftes markiert, Spenden-Link ersetzt, FinanzOnline-Versprechen entfernt.
  - Block 2: Bildschirm „Mein Formular-Zettel“ (`/zettel`) aus Ergebnis und Hauptmenü.
  - Block 3: Der Zettel steht auch im PDF „Meine Übersicht“, auf eigener Seite; PDF-Knopf auch auf dem Zettel.
- **Prüfunterlagen nachgeführt:** `docs/pruefung-fachlich.md` hat einen Nachtrag zum Abgleich 2026 und zum Zettel. In der rechtlichen Durchsicht (`docs/intern/`, nur lokal) stehen Abschnitt 5a und Frage 9: Ist der Zettel noch Bedienhilfe? Dazu zwei Beispiel-PDFs mit erfundenen Antworten (Österreich, Liechtenstein).
- Geprüft: 249 Tests, Typprüfung und Lint fehlerfrei. PDFs für Österreich, Liechtenstein und die Schweiz mit Edge im Hintergrund gedruckt und gelesen; der Zettel-Bildschirm im Browser ohne Fehler.

### Commits
- `03d9449` Formulare 2026 · `57e3c0b` Formular-Zettel · `9705856` Zettel im PDF und Prüfunterlagen

### Entscheidungen
- FinanzOnline-Weg nicht versprechen, solange er nicht belegt ist.
- Was für 2026 nicht belegt ist, bleibt mit Stand 2025 in der App, aber sichtbar markiert.
- Unterlagen stehen nicht doppelt auf dem Zettel; der Zettel führt zu „Meine Unterlagen“.
- Im PDF beginnt der Zettel auf einer neuen Seite, damit man ihn neben das Formular legen kann.

### Offen und ungeprüft
- **L 1i, L 1ab, L 1k, L 1d für 2026** erneut suchen; dann die Markierungen entfernen und `docs/pruefung-fachlich.md` ergänzen.
- **Steueramt St. Gallen:** Der Nutzer prüft https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html am Handy (Nummer +41 58 229 48 22).
- Zettel bei Arbeit in zwei Ländern im selben Jahr und für Einpendler aus der Schweiz (E 9) nur über Tests geprüft. PDF auf dem Handy nicht getestet.
- Weiter offen: Vorwahlen der Anlaufstellen, Gerätetests (Vorlesen, PDF, Erinnerungen, Dunkelmodus), zehn Fachfragen, `npm audit`, Web-Build ohne Tests, kleine Schwächen beim Speichern und Löschen, `/weiter` mit `HANDOFF.md`.

### Wartet auf den Nutzer
1. **Hochladen freigeben:** Nur lokal liegen `AUDIT.md`, die drei Blöcke und die Übergaben. Mit dem Push werden `AUDIT.md` und `docs/pruefung-fachlich.md` öffentlich.
2. St. Gallen am Handy prüfen.
3. Fachperson sowie Anwältin oder Anwalt finden; vorher klären, ob die App Geld einbringen soll (Name und Kontakt).
4. Weiter offen: Web-Fassung am Handy, `docs/intern/` sichern (jetzt mit Beispiel-PDFs), Verschlüsselung.

### Nächste Schritte (Empfehlung)
1. Nach der Freigabe hochladen und die Web-Fassung einmal am Handy öffnen, Zettel und PDF eingeschlossen.
2. Danach Nr. 3 aus `AUDIT.md` (Lücken bei Grenzgängern) oder Nr. 2 (Prüfung) anstoßen.

### Kniff
- PDF ohne Handy ansehen: HTML aus `ausdruckHtml` in eine Datei schreiben (kurzer Jest-Test, danach löschen), dann `msedge --headless=new --print-to-pdf=… file:///…` mit eigenem `--user-data-dir` je Datei, nacheinander, nicht parallel.
- Zum Durchspielen im Browser: `localStorage` mit `antworten-2026` und `lage-2026` setzen, neu laden, danach entfernen.

### Im Archiv nachlesen
Blöcke 1 und 2 im Detail, frühere Entscheidungen, Fundstellen, Liste des Geprüften.

## Projektbild
- **Ziel:** App, die verständlich erklärt, was Arbeitnehmer von der Steuer absetzen könnten, und durch die Arbeitnehmerveranlagung führt. Nur Information, keine Beratung, kein Einreichen, keine Rechner.
- **Zielgruppe:** Arbeitnehmer in Österreich, zuerst Vorarlberg, vom Berufsanfang bis kurz vor der Pension. Deshalb große Schrift, einfache Sprache, eine Frage pro Bildschirm.
- **Ausbaustufen:** (A) wohnen und arbeiten in Österreich → (B-LI) Arbeit in Liechtenstein → (B-CH) Arbeit in der Schweiz → (C-LI, C-CH) Einpendler nach Österreich, nur österreichische Seite.
- **Online:** alle Stufen (A, B, C), Stand 21.12.2026: https://themmumi.github.io/steuer-wegweiser/
- **Nur lokal:** die rechtliche Durchsicht (`docs/intern/`) und die Aufträge.
- **Das GitHub-Repo `themmumi/steuer-wegweiser` ist öffentlich** (geprüft 21.12.2026), ganz, auch diese Datei und `docs/`, außer `docs/intern/`.
- **Daten:** Antworten bleiben auf dem Gerät, kein Server, kein Konto. Alle Inhalte sind Entwurf, keine Fachperson hat sie geprüft.
