# Status

Wird am Ende jeder Sitzung aktualisiert. Hier stehen nur die neueste Übergabe und das Projektbild.
Ältere Übergaben: `STATUS-archiv.md` (bei Bedarf lesen).

## Übergabe 21.12.2026, 17:34 Uhr (neuester Stand)

### Stand
- Alle fünf Grenzgänger-Phasen sind fertig und online. Die Texte bleiben Entwurf, bis eine Fachperson sie geprüft hat.
- **Anlaufstellen neu abgeglichen:** 13 von 14 Stellen am 21.12.2026 auf ihren eigenen Seiten bestätigt, keine Nummer war falsch. Ergänzt: Finanzamt und FinanzOnline-Hotline mit Vorwahl für Anrufe aus dem Ausland (+43), wichtig für Einpendler.
- **Beta-Hinweis:** Der Streifen über jeder Seite der Web-Fassung sagt jetzt auch „noch nicht fachlich geprüft“. Vorher fehlte das auf der Übersicht der Grenzgänger, den vier Art-Seiten und den Fristen.
- **Ältere Übergaben** liegen in `STATUS-archiv.md`, damit jeder Chat schlanker startet.
- Geprüft: 235 Tests, Typprüfung und Lint fehlerfrei. Hinweis im Browser in Handygröße auf der Übersicht, allen vier Arten, deren Fristen und Stellen sowie zwei Themen sichtbar.
- **Hochgeladen** am 21.12.2026 mit Freigabe des Nutzers, als ein Commit auf `origin/main`.

### Offen und ungeprüft
- **Steueramt St. Gallen: nicht neu geprüft, Stand 13.12.** Die Seite war am 21.12.2026 von diesem PC aus nicht erreichbar. Die Angaben bleiben unverändert in der App (Entscheidung des Nutzers). **Offener Punkt:** Nummer +41 58 229 48 22 auf der Seite des Kantons prüfen, danach `abgleichAm` in `anlaufstellen.ts` setzen.
- **Vorwahl aus dem Ausland** für die Terminnummer 050 233 700 und den Familienservice 0800 240 262: auf den Seiten nicht angegeben, deshalb nicht ergänzt.
- **Gesundheitskasse:** Die Nummer für Grenzgänger steht auf der Seite weiter nur unter Burgenland, deshalb nicht in der App.
- Hörbarer Ton beim Vorlesen, PDF und Erinnerungen auf dem Handy; PDFs für die Schweiz ansehen; ganzer Fragebogen bei Arbeit in zwei Ländern; Grenzgänger-Seiten im Dunkelmodus.
- **Zehn Fachfragen:** `docs/pruefung-fachlich.md`, Nachtrag 21.12.2026.
- **Formulare für 2026** (L 1, L 1i) neu abgleichen, sobald sie erschienen sind; der Menüweg in FinanzOnline ist nicht belegt.
- **Abhängigkeiten:** `npm audit` mit dem nächsten Expo-Update erneut prüfen, nie `npm audit fix --force`.
- **Bekannte Fehler:** keine.

### Wartet auf den Nutzer
1. Web-Fassung am Handy ansehen und einmal „Vorlesen“ antippen.
2. `docs/intern/` an einem privaten Ort sichern (nicht über Git gesichert).
3. Fachperson sowie Anwältin oder Anwalt finden.
4. Vor der echten Veröffentlichung: voller Name und Kontakt (bisher „M. K., Feldkirch“), und ob die App Geld einbringen soll.
5. Sollen Antworten verschlüsselt gespeichert und aus der Gerätesicherung ausgenommen werden?

### Nächste Schritte (Empfehlung)
1. Steueramt St. Gallen nachprüfen, sobald die Seite wieder erreichbar ist.
2. Rückmeldungen vom Handy sammeln und am Stück umsetzen, dabei die ungeprüften Punkte nachholen.
3. Prüfunterlagen an Fachperson und Anwalt geben.
4. Ganz am Ende: Gerätetest mit `docs/geraetetest.md`, Test mit echten Menschen, App-Name.

### Im Archiv nachlesen
Frühere Entscheidungen und Gründe, Ideen, Fundstellen in den Lohnsteuerrichtlinien, Kniffe zum Durchspielen im Browser, Liste des Geprüften.

## Projektbild
- **Ziel:** App, die verständlich erklärt, was Arbeitnehmer von der Steuer absetzen könnten, und durch die Arbeitnehmerveranlagung führt. Nur Information, keine Beratung, kein Einreichen, keine Rechner.
- **Zielgruppe:** Arbeitnehmer in Österreich, zuerst Vorarlberg, vom Berufsanfang bis kurz vor der Pension. Deshalb große Schrift, einfache Sprache, eine Frage pro Bildschirm.
- **Ausbaustufen:** (A) wohnen und arbeiten in Österreich → (B-LI) Arbeit in Liechtenstein → (B-CH) Arbeit in der Schweiz → (C-LI, C-CH) Einpendler nach Österreich, nur österreichische Seite.
- **Online:** alle Stufen (A, B, C), Stand 21.12.2026: https://themmumi.github.io/steuer-wegweiser/
- **Nur lokal:** die rechtliche Durchsicht (`docs/intern/`) und die Aufträge.
- **Das GitHub-Repo `themmumi/steuer-wegweiser` ist öffentlich** (geprüft 21.12.2026), ganz, auch diese Datei und `docs/`, außer `docs/intern/`.
- **Daten:** Antworten bleiben auf dem Gerät, kein Server, kein Konto. Alle Inhalte sind Entwurf, keine Fachperson hat sie geprüft.
