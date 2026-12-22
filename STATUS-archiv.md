# Status – Archiv

Ältere Übergaben, unverändert aus `STATUS.md` verschoben, neueste zuerst. Wird nicht beim Start geladen.
Bei Widerspruch gilt `STATUS.md`.

## Übergabe 22.12.2026: Familie und Gewerkschaft bei Lohn aus dem Ausland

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

## Übergabe 21.12.2026, nach 23:45 Uhr: Projektplan und Beilagen 2026

### Stand
- **Projektplan nachgeführt** (`docs/plan.md`): neuer Abschnitt 0 „Stand“, Ausbaustufen mit Stand, Fahrplan in Abschnitt 8 mit drei Spuren (A Entwicklung, B Entscheidungen und Kontakte, C Veröffentlichung). Persönliche Anrede entfernt.
- **A1 aus dem Fahrplan teilweise erledigt:** Die Beilagen L 1i, L 1ab, L 1k und L 1d für 2026 sind beim BMF noch nicht erschienen (404, die Fassungen für 2025 sind abrufbar). Stattdessen die Kennzahlenliste des BMF für 2026 (Stand 07.10.2026) gelesen.
  - L 1ab (Krankheit): alle drei Felder für 2026 belegt, Markierung entfernt.
  - L 1i: Kennzahlen 544, 187, 154, 377 gleich, die Punkte des Formulars aber nicht belegt; bleibt als „Stand 2025“ markiert.
  - Nachtrag in `docs/pruefung-fachlich.md`.
- **A2, Block 1 fertig** (nur lokal): Bei Arbeit über die Grenze stehen jetzt Lohn ohne L 17 (L 1i, Punkt 2.1.1, Kennzahl 359, markiert), Gratifikation, Mitarbeiterprämie 2026 (L 17, Punkt 4.12) und die Umrechnung in Euro (Kurstabelle L 17b). Belegt mit L 17 und L 17a für 2026 und L 1i für 2025; Nachtrag in `docs/pruefung-fachlich.md`.
- Geprüft: 249 Tests, Typprüfung und Lint fehlerfrei. **Online** seit 21.12.2026 als `fb1841f` auf `origin/main`; der Web-Neubau lief durch.

### Commits
- `f448c0e` Projektplan · `8593554` L 1ab über Kennzahlenliste 2026 · `72da057` A2 Block 1 (nicht gepusht)

### Entscheidungen
- Die Kennzahlenliste des BMF (Unterlage für Software-Hersteller) gilt als Beleg für Kennzahlen und Feldnamen, nicht für Punktnummern des Papierformulars.

### Offen und ungeprüft
- **L 1i für 2026:** sobald erschienen, Punkte abgleichen, `STAND_L1I` umstellen (Adresse: `formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfs/2026/L1i.pdf?open=download`). Im Jänner erneut versuchen.
- **Steueramt St. Gallen:** Der Nutzer prüft https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html am Handy (Nummer +41 58 229 48 22).
- Zettel bei Arbeit in zwei Ländern im selben Jahr und für Einpendler aus der Schweiz (E 9) nur über Tests geprüft. PDF auf dem Handy nicht getestet.
- Weiter offen: Vorwahlen der Anlaufstellen, Gerätetests (Vorlesen, PDF, Erinnerungen, Dunkelmodus), zehn Fachfragen, `npm audit`, Web-Build ohne Tests, kleine Schwächen beim Speichern und Löschen, `/weiter` mit `HANDOFF.md`.

### Wartet auf den Nutzer
1. St. Gallen am Handy prüfen.
2. Geldfrage klären (Fahrplan B1), dann Name, Kontakt, Fachperson und Anwalt.
3. Weiter offen: Web-Fassung am Handy, `docs/intern/` sichern, Verschlüsselung.

### Nächste Schritte (Empfehlung)
1. A2, Block 2: Familie und Gewerkschaft bei Lohn aus dem Ausland belegen (`AUDIT.md`, Abschnitt 2, Lücke 2). Braucht eigene Recherche (Lohnsteuerrichtlinien, Steuerbuch); was nicht belegbar ist, als Fachfrage festhalten.
2. Oder A3: Fehler beim Speichern und Löschen melden (klein, `AUDIT.md`, Nr. 5).
3. Ab Mitte Jänner: Kurstabelle L 17b für 2026 suchen und als Quelle beim Thema „13. Lohn, 14. Lohn und Bonus“ ergänzen.

### Kniff
- BMF-Formulare: Formulare unter `.../pdfs/<Jahr>/<Name>.pdf?open=download`, Ausfüllhilfen unter `.../pdfd/<Jahr>/<Name>.pdf`. Die Kennzahlenlisten stehen auf der BMF-Seite „Datenstrom Arbeitnehmer/innenveranlagung“.
- `pypdf` liegt im Python 3.11 von pyenv; den Shim nicht mit `-c` aufrufen, sondern ein Skript an `python3.exe` übergeben.
- PDF ohne Handy ansehen und Durchspielen im Browser: siehe Archiv, Übergabe 23:45 Uhr.

### Im Archiv nachlesen
Formular-Zettel (drei Blöcke), frühere Entscheidungen, Fundstellen, Liste des Geprüften.

## Übergabe 21.12.2026, 23:45 Uhr

### Stand
- **Nr. 1 der Top 5 aus `AUDIT.md` ist fertig** (drei Blöcke) und **online** seit 21.12.2026: lokaler Stand `7b8a90d`, auf `origin/main` als `81c9275`. Der Web-Neubau lief durch; Zettel und Hinweis-Bildschirm auf der Web-Fassung geprüft.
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
1. St. Gallen am Handy prüfen.
2. Fachperson sowie Anwältin oder Anwalt finden; vorher klären, ob die App Geld einbringen soll (Name und Kontakt).
3. Weiter offen: Web-Fassung am Handy, `docs/intern/` sichern (jetzt mit Beispiel-PDFs), Verschlüsselung.

### Nächste Schritte (Empfehlung)
1. Die Web-Fassung einmal am Handy öffnen, Zettel und PDF eingeschlossen.
2. Danach Nr. 3 aus `AUDIT.md` (Lücken bei Grenzgängern) oder Nr. 2 (Prüfung) anstoßen.

### Kniff
- PDF ohne Handy ansehen: HTML aus `ausdruckHtml` in eine Datei schreiben (kurzer Jest-Test, danach löschen), dann `msedge --headless=new --print-to-pdf=… file:///…` mit eigenem `--user-data-dir` je Datei, nacheinander, nicht parallel.
- Zum Durchspielen im Browser: `localStorage` mit `antworten-2026` und `lage-2026` setzen, neu laden, danach entfernen.

### Im Archiv nachlesen
Blöcke 1 und 2 im Detail, frühere Entscheidungen, Fundstellen, Liste des Geprüften.

## Übergabe 21.12.2026, 23:15 Uhr

### Stand
- **Block 2 von 3 zum Formular-Zettel fertig,** nur lokal, nicht hochgeladen. Block 1 (Formulare 2026) steht in der Übergabe davor im Archiv.
- **Neuer Bildschirm „Mein Formular-Zettel“** (`/zettel`), erreichbar aus dem Ergebnis und dem Hauptmenü (nach dem Fragebogen). Er zeigt die Themen aus dem Ergebnis nach Formular geordnet (L 1, L 1i, L 17, E 9), mit Kennzahl, Punkt und Beilagen. „Bitte selbst prüfen“ steht getrennt, Pflicht-Themen tragen „Das sollten Sie beachten“, Themen ohne Formularangabe stehen am Ende mit Link zur Erklärung.
- Der Zettel sagt ausdrücklich, dass die App nicht sagt, was man einträgt. Was für 2026 nicht belegt ist (L 1i, L 1ab), steht dort genauso markiert wie auf den Themenseiten.
- Auf den Themenseiten steht statt „wird noch ergänzt“ jetzt „Zu diesem Thema nennt die App keine Stelle im Formular.“
- Geprüft: 247 Tests, Typprüfung und Lint fehlerfrei. Im Browser in Handygröße mit leerem Stand und einem erfundenen Grenzgänger-Fall (Liechtenstein) durchgesehen; Knopf im Ergebnis führt hin, keine Fehler in der Konsole. Testdaten danach wieder aus dem Browser entfernt.

### Commits
- `03d9449` Formularangaben auf L 1 und L 17 für 2026, Ungeprüftes markiert (Block 1)
- `57e3c0b` „Mein Formular-Zettel“ (Block 2)

### Entscheidungen
- Unterlagen stehen nicht noch einmal auf dem Zettel; der Hauptknopf führt zu „Meine Unterlagen“. So gibt es keine doppelte Liste.
- Hinweise eines Formulars stehen auf dem Zettel nur, wenn ein Thema keine Felder hat (z. B. Spenden: „wird automatisch berücksichtigt“).

### Offen und ungeprüft
- **L 1i, L 1ab, L 1k, L 1d für 2026** erneut suchen; dann die Markierungen entfernen.
- **Steueramt St. Gallen:** Der Nutzer prüft https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html am Handy (Nummer +41 58 229 48 22).
- Zettel bei Arbeit in zwei Ländern im selben Jahr und für Einpendler aus der Schweiz (E 9) nicht im Browser angesehen, nur über Tests.
- Weiter offen: Vorwahlen der Anlaufstellen, Gerätetests (Vorlesen, PDF, Erinnerungen, Dunkelmodus), zehn Fachfragen (`docs/pruefung-fachlich.md`), `npm audit`, Web-Build ohne Tests, kleine Schwächen beim Speichern und Löschen, `/weiter` mit `HANDOFF.md`.

### Wartet auf den Nutzer
1. Block 3 freigeben: Zettel ins PDF, Prüfunterlagen nachführen.
2. St. Gallen am Handy prüfen.
3. Hochladen freigeben (nur lokal: `AUDIT.md`, Blöcke 1 und 2, Übergaben).
4. Weiter offen: Geld und Kontakt, Fachperson und Anwalt, Web-Fassung am Handy, `docs/intern/` sichern, Verschlüsselung.

### Nächste Schritte (Empfehlung)
1. **Block 3:** Zettel ins PDF „Meine Übersicht“ (gleiche Funktion `formularZettel`), PDFs für Österreich, Liechtenstein und Schweiz ansehen; Prüfunterlagen für Fachperson und Anwalt um Zettel und Stand 2026 ergänzen. Den Zettel anwaltlich mitprüfen lassen.
2. Danach Prüfunterlagen weitergeben.

### Kniff
- Zum Durchspielen im Browser: `localStorage` mit `antworten-2026` (Frage-ID → `ja`/`nein`/`weissNicht`) und `lage-2026` setzen, neu laden, danach wieder entfernen. Unbeantwortete Fragen zählen als „bitte selbst prüfen“.
- Formulare 2026: `.../pdfs/2026/<Name>.pdf?open=download` (L 1, L 17) oder `.../pdfd/2026/<Name>.pdf` (L 2, L 17a).

### Im Archiv nachlesen
Block 1 im Detail, frühere Entscheidungen und Gründe, Fundstellen, Liste des Geprüften.

## Übergabe 21.12.2026, 22:30 Uhr

### Stand
- **Block 1 von 3 zum Formular-Zettel fertig** (Nr. 1 der Top 5 in `AUDIT.md`), nur lokal, nicht hochgeladen.
- Formularangaben auf 2026 umgestellt: abgeglichen mit dem Formular L 1 (Version vom 15.04.2026), der Ausfüllhilfe L 2 (06.05.2026), dem L 17 (06.07.2026) und der Ausfüllhilfe L 17a (30.09.2026). Die Kennzahlen sind gleich geblieben, die Punkte bei den Werbungskosten haben neue Nummern (z. B. Fachliteratur 10.2.4 statt 10.7).
- **Neu belegt:** Die Betriebsratsumlage steht laut L 1 für 2026 unter Kennzahl 724 (Punkt 10.2.10). Die Kennzahl 187 nur im L 1i bestätigt jetzt auch das L 17 für 2026.
- **Sichtbar „für 2026 noch nicht geprüft“:** alle Angaben zum L 1i (Kennzahlen 154, 377, 544 und die Punkte) und die Felder der Beilage L 1ab bei Krankheit (730, 439, Grad der Behinderung). Beide Beilagen waren für 2026 noch nicht zu finden. Tests erzwingen jetzt bei jeder Kennzahl entweder eine Quelle 2026 oder diese Markierung.
- Toter Spenden-Link ersetzt (Inhalt der neuen Seite verglichen). Das FinanzOnline-Versprechen ist aus der App genommen: Der Hinweis-Bildschirm sagt jetzt „zeigt, wo das in der Erklärung steht“, und „Der Weg durch FinanzOnline wird noch ergänzt“ fällt weg.
- Geprüft: 240 Tests, Typprüfung und Lint fehlerfrei; zwei Themenseiten im Browser in Handygröße angesehen.

### Commits
- `03d9449` Formularangaben auf L 1 und L 17 für 2026, Ungeprüftes markiert

### Entscheidungen
- FinanzOnline: Versprechen herausnehmen statt Wege ergänzen; ohne echten Zugang ist der Weg nicht belegbar. Das Feld `finanzOnline` bleibt im Datenmodell, falls er später belegt wird.
- Was für 2026 nicht belegt ist, bleibt mit Stand 2025 in der App, aber sichtbar markiert.

### Offen und ungeprüft
- **L 1i, L 1ab, L 1k, L 1d für 2026** erneut suchen (bisher nur eine Webseite statt des PDFs); dann Markierungen entfernen.
- **Steueramt St. Gallen:** weiterhin nicht erreichbar, Stand 13.12.2026. Der Nutzer prüft https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html am Handy (Nummer +41 58 229 48 22).
- Bei elf Themen steht noch „Wo das im Formular steht, wird noch ergänzt“, auch wo es keine Formularstelle gibt; das gehört in Block 2.
- Weiter offen aus der vorigen Übergabe: Vorwahlen der Anlaufstellen, Gerätetests (Vorlesen, PDF, Erinnerungen, Dunkelmodus), zehn Fachfragen (`docs/pruefung-fachlich.md`), `npm audit`, Web-Build ohne Tests, kleine Schwächen beim Speichern und Löschen, `/weiter` mit `HANDOFF.md`.

### Wartet auf den Nutzer
1. Block 2 freigeben: den Formular-Zettel als Bildschirm ab dem Ergebnis.
2. St. Gallen am Handy prüfen und Ergebnis melden.
3. Hochladen freigeben (nur lokal: `AUDIT.md`, `STATUS.md` mit Archiv und dieser Block).
4. Weiter offen: Geld und Kontakt, Fachperson und Anwalt, Web-Fassung am Handy, `docs/intern/` sichern, Verschlüsselung.

### Nächste Schritte (Empfehlung)
1. **Block 2:** „Mein Formular-Zettel“ als Bildschirm: passende Themen nach Formular geordnet, mit Kennzahl, Beilage und Unterlagen; „bitte selbst prüfen“ getrennt; Ungeprüftes markiert. Sagt nur, wo etwas steht.
2. **Block 3:** Zettel ins PDF, Prüfunterlagen nachführen.
3. Danach Prüfunterlagen an Fachperson und Anwalt.

### Kniff
- Formulare 2026 liegen als PDF unter `.../pdfs/2026/<Name>.pdf?open=download` (L 1, L 17) oder `.../pdfd/2026/<Name>.pdf` (L 2, L 17a). Ohne `?open=download` kommt nur eine Webseite. `pdftotext -layout` und `-raw` aus Git Bash lesen sie.

### Im Archiv nachlesen
Frühere Entscheidungen und Gründe, Ideen, Fundstellen in den Lohnsteuerrichtlinien, Kniffe zum Durchspielen im Browser, Liste des Geprüften.

## Übergabe 21.12.2026, 20:21 Uhr

### Stand
- **Bestandsaufnahme fertig:** `AUDIT.md` bewertet sechs Bereiche, nennt die Top 5 und was noch zu belegen ist. Fünfmal gelb; rot ist das Ergebnis für den Nutzer, weil Kennzahlen nur auf den Themenseiten stehen und der Weg in FinanzOnline bei allen 34 Themen fehlt.
- **Nur Analyse, an der App wurde nichts geändert.** Online ist weiter der Stand `3c4d49f` (auf `origin/main` als `754993f`).
- Geprüft: 235 Tests, Typprüfung und Lint fehlerfrei; alle 67 Quellen-Adressen der Inhalte aufgerufen; zwei Seiten im Browser in Handygröße geöffnet. Dass eine Quelle erreichbar ist, sagt nichts darüber, ob ihr Inhalt gleich blieb.
- **Neu gefunden:**
  - Ausfüllhilfen L 2 und L 17a für 2026 sind erschienen, die App nennt noch 2025. Verglichen und gleich: Kennzahlen 718, 916, 720, 721, 350, 351, 347, 357, 358 und die Punkte 5.1.1 bis 5.1.3. Die übrigen und das L 1i sind offen.
  - Der Quellen-Link beim Thema „Spenden und Kirchenbeitrag“ ist tot; die neue Adresse steht in `AUDIT.md`.
  - `hinweis.tsx` verspricht den Weg in FinanzOnline, den es noch nicht gibt.
  - Der Prüfbericht sagt, die App nenne die strittige Einkommensgrenze nicht; im Grenzgänger-Thema steht sie aber.

### Commits
- `212bea5` `AUDIT.md`: Bestandsaufnahme mit Top 5 und Empfehlung

### Entscheidungen
- Keine neuen. **Die Auswahl aus den Top 5 steht aus;** vorher nichts davon umsetzen.
- Früher entschieden und weiter gültig: Der Beta-Hinweis steht nur in der Web-Fassung im Streifen; vor einem Gerätetest mit anderen Menschen neu entscheiden.

### Offen und ungeprüft
- **Steueramt St. Gallen:** Die Seite war wieder nicht erreichbar, Stand bleibt 13.12.2026. Betroffen sind die Nummer +41 58 229 48 22 und drei Quellen zur Schweiz. Vorschlag: einmal über Mobilfunk öffnen, danach `abgleichAm` in `anlaufstellen.ts` setzen.
- **Formulare für 2026:** L 1, L 1i und L 17 selbst suchen; die geratenen Adressen liefern nur eine Webseite statt des PDFs.
- **Anlaufstellen:** Vorwahl aus dem Ausland für 050 233 700 und 0800 240 262 nicht belegt; Nummer der Gesundheitskasse für Grenzgänger steht dort nur unter Burgenland. Beides deshalb nicht in der App.
- Hörbarer Ton beim Vorlesen, PDF und Erinnerungen auf dem Handy; PDFs für die Schweiz ansehen; ganzer Fragebogen bei Arbeit in zwei Ländern; Grenzgänger-Seiten im Dunkelmodus.
- **Zehn Fachfragen:** `docs/pruefung-fachlich.md`, Nachtrag 21.12.2026.
- **Abhängigkeiten:** `npm audit` meldet 23 Warnungen, eine kritisch (`cross-spawn`, Entwicklungswerkzeuge). Mit dem nächsten Expo-Update erneut prüfen, nie `npm audit fix --force`.
- **Web-Build:** läuft ohne Tests, Typprüfung und Lint; die GitHub-Actions-Versionen sind noch für Node 20 gebaut.
- **Kleine Schwächen, nicht behoben:** Fehler beim Speichern und Löschen werden nicht gemeldet; „Alles löschen“ erscheint erst nach der ersten Antwort.
- `/weiter` und `/abschliessen` sind in einem Projekt mit `HANDOFF.md` noch nicht getestet.

### Wartet auf den Nutzer
1. **Aus den Top 5 in `AUDIT.md` auswählen,** womit es weitergeht.
2. Soll die App Geld einbringen? Danach voller Name und Kontakt (bisher „M. K., Feldkirch“).
3. Fachperson sowie Anwältin oder Anwalt finden.
4. Web-Fassung am Handy ansehen und einmal „Vorlesen“ antippen.
5. `docs/intern/` an einem privaten Ort sichern (nicht über Git gesichert).
6. Sollen Antworten verschlüsselt gespeichert und aus der Gerätesicherung ausgenommen werden? Empfehlung: erst vor den App-Stores.
7. Hochladen freigeben: nur lokal sind `AUDIT.md` und `STATUS.md` mit Archiv. `AUDIT.md` würde damit öffentlich.

### Nächste Schritte (Empfehlung, noch nicht freigegeben)
1. Formularangaben auf 2026 umstellen, toten Link ersetzen, Text auf dem Hinweis-Bildschirm anpassen.
2. „Mein Formular-Zettel“ für Ergebnis und PDF bauen (Nr. 1 der Top 5). Er sagt nur, wo etwas steht, nie was man einträgt.
3. Danach Prüfunterlagen an Fachperson und Anwalt geben.
4. Ganz am Ende: Gerätetest mit `docs/geraetetest.md`, Test mit echten Menschen, App-Name.

### Kniff
- Auf diesem PC fehlt `pypdf`. `pdftotext -layout` aus Git Bash liest die amtlichen PDFs auch.

### Im Archiv nachlesen
Frühere Entscheidungen und Gründe, Ideen, Fundstellen in den Lohnsteuerrichtlinien, Kniffe zum Durchspielen im Browser, Liste des Geprüften.

## Übergabe 21.12.2026, 20:03 Uhr

### Stand
- Alle fünf Grenzgänger-Phasen sind fertig und online. Die Texte bleiben Entwurf, bis eine Fachperson sie geprüft hat.
- **Anlaufstellen neu abgeglichen:** 13 von 14 Stellen am 21.12.2026 auf ihren eigenen Seiten bestätigt, keine Nummer war falsch. Ergänzt: Finanzamt und FinanzOnline-Hotline mit Vorwahl für Anrufe aus dem Ausland (+43), wichtig für Einpendler.
- **Beta-Hinweis:** Der Streifen über jeder Seite der Web-Fassung sagt jetzt auch „noch nicht fachlich geprüft“. Vorher fehlte das auf der Übersicht der Grenzgänger, den vier Art-Seiten und den Fristen.
- **Ältere Übergaben** liegen in `STATUS-archiv.md`, damit jeder Chat schlanker startet.
- Geprüft: 235 Tests, Typprüfung und Lint fehlerfrei. Hinweis im Browser in Handygröße auf der Übersicht, allen vier Arten, deren Fristen und Stellen sowie zwei Themen sichtbar.
- **Hochgeladen** am 21.12.2026 mit Freigabe des Nutzers, als ein Commit `754993f` auf `origin/main`, inhaltlich gleich `3c4d49f`. Der Web-Build lief durch; online geöffnet wurde nur die Grenzgänger-Übersicht, der Hinweis ist dort zu sehen. Nur lokal ist danach allein der Commit mit dieser Übergabe.
- `/weiter` und `/abschliessen` in diesem Projekt benutzt, beide funktionieren. In einem Projekt mit `HANDOFF.md` noch nicht getestet.

### Commits
- `9cb002a` Anlaufstellen, Beta-Hinweis, Archiv
- `3c4d49f` St. Gallen als offener Punkt, Stand für das Hochladen

### Entscheidungen
- **Beta-Hinweis im Streifen statt als Kasten je Seite:** So steht er automatisch auf jeder Seite, auch auf neuen. Er erscheint nur im Web. In der Handy-App haben nur Themen und Grundwissen-Texte den Kasten „Entwurf“; vor einem Gerätetest mit anderen Menschen neu entscheiden.
- **Archiv ist öffentlich,** wie vorher `STATUS.md`.
- **`STATUS.md` behält nur die neueste Übergabe,** die vorige kommt ins Archiv (Regel in `CLAUDE.md`). Sie geht vor der Vorgabe in `/abschliessen`, ältere Abschnitte stehen zu lassen.

### Offen und ungeprüft
- **Steueramt St. Gallen: nicht neu geprüft, Stand 13.12.** Die Seite war am 21.12.2026 von diesem PC aus nicht erreichbar. Die Angaben bleiben unverändert in der App (Entscheidung des Nutzers). **Offener Punkt:** Nummer +41 58 229 48 22 auf der Seite des Kantons prüfen, danach `abgleichAm` in `anlaufstellen.ts` setzen.
- **Vorwahl aus dem Ausland** für die Terminnummer 050 233 700 und den Familienservice 0800 240 262: auf den Seiten nicht angegeben, deshalb nicht ergänzt.
- **Gesundheitskasse:** Die Nummer für Grenzgänger steht auf der Seite weiter nur unter Burgenland, deshalb nicht in der App.
- Hörbarer Ton beim Vorlesen, PDF und Erinnerungen auf dem Handy; PDFs für die Schweiz ansehen; ganzer Fragebogen bei Arbeit in zwei Ländern; Grenzgänger-Seiten im Dunkelmodus.
- **Zehn Fachfragen:** `docs/pruefung-fachlich.md`, Nachtrag 21.12.2026.
- **Formulare für 2026** (L 1, L 1i) neu abgleichen, sobald sie erschienen sind; der Menüweg in FinanzOnline ist nicht belegt.
- **Abhängigkeiten:** `npm audit` mit dem nächsten Expo-Update erneut prüfen, nie `npm audit fix --force`.
- **Web-Build:** Die GitHub-Actions-Versionen sind noch für Node 20 gebaut, nur eine Warnung.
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

## Übergabe 21.12.2026, 17:01 Uhr

Nur Arbeitsweise, an der App selbst wurde nichts geändert. Stand der App, offene Punkte und was auf den Nutzer wartet: weiter wie in der Übergabe von 15:06 Uhr.

### Stand
- Zwei persönliche Skills des Nutzers, global auf seinem PC und nicht im Repo: `/weiter` (Einstieg in einen neuen Chat, wartet auf das OK) und `/abschliessen` (Übergabe, Gegencheck, Commit ohne Push).
- `6618697` `CLAUDE.md` lädt diese Datei beim Start über `@STATUS.md` mit. Geprüft: Nach dem Neustart stand sie vollständig im Kontext.
- `/abschliessen` lief hier zum ersten Mal, diese Übergabe ist das Ergebnis. `/weiter` ist noch nicht getestet.
- Tests, Typprüfung und Lint nicht neu ausgeführt, weil kein Code geändert wurde.
- Nicht hochgeladen: `6618697` und die Commits mit den Übergaben von 15:06 und 17:01 Uhr, nur `CLAUDE.md` und `STATUS.md`.

### Entscheidungen
- **Beide Skills starten nur auf Eingabe,** nie von selbst, weil `/abschliessen` schreibt und committet.

### Idee, nicht beschlossen
- Ältere Abschnitte dieser Datei in eine Archivdatei verschieben, weil sie jetzt in jeden Chat geladen wird.

### Nächste Schritte
1. `/weiter` in einem neuen Chat testen, auch in einem Projekt mit `HANDOFF.md`.
2. **Empfohlen für die App:** Anlaufstellen neu abgleichen, danach weiter wie in der Übergabe von 15:06 Uhr.

## Übergabe 21.12.2026, 15:06 Uhr

### Seit der letzten Übergabe (`77ae6f5`)
- `0fcc15d` Einpendler aus Liechtenstein: Das Abkommen erlaubt Österreich einen Abzug bis 4 Prozent (Art. 15 Abs. 4). Die App nennt das jetzt überall, auch im Kurztext. Lohnsteuerrichtlinien auf die Fassung vom 18.12.2025 umgestellt.
- `f0953a7` Phase 5 abgeschlossen: Nachtrag im fachlichen Prüfbericht und in der rechtlichen Durchsicht.
- `7db14ef` Vier Arten von Grenzgängern im Menü, jede mit eigener Seite. „Fristen und Wegweiser“ ist darin aufgegangen.
- `55c3382` PDF: passender Titel, Wohn- und Arbeitsland, Überschriften bleiben beim Text. PDF, Vorlesen und Checkliste für Grenzgänger geprüft (Umfang unter „Geprüft“).
- `8a5c948` Rechtliche Durchsicht aus dem Repo genommen, sie liegt nur noch lokal in `docs/intern/`.
- **Hochgeladen** mit Freigabe des Nutzers als ein Commit `72a38cb` auf `origin/main`, inhaltlich gleich `8a5c948`. Die Web-Fassung ist gebaut; Übersicht der vier Arten und „Einpendler aus Liechtenstein“ online geöffnet, beide laden.
- Nur lokal ist danach allein der Commit mit dieser Übergabe.

### Stand von Phase 5
Fertig, alle fünf Phasen sind abgeschlossen. Prüfungen am 21.12.2026: 235 Tests, Typprüfung und Lint fehlerfrei. Die Texte bleiben Entwurf, bis eine Fachperson sie geprüft hat.

### Entscheidungen
- **Vier Arten statt „Alle Themen“:** Der Nutzer fand die Einpendler-Seiten nicht. Alle vier Arten lassen sich lesen, ohne die eigene Lage zu ändern; Fragebogen und Ergebnis folgen weiter der Lage. Vom Nutzer bestätigt.
- **Rechtliche Durchsicht bleibt lokal** (Entscheidung des Nutzers). `docs/intern/` steht in der `.gitignore` und ist deshalb nicht über Git gesichert.
- **Fachlicher Prüfbericht und Plan bleiben öffentlich.**

### Offen und ungeprüft
- **Versäumt:** Die Anlaufstellen (Telefon, Adressen) wurden vor dem Hochladen am 21.12.2026 nicht neu abgeglichen, obwohl die Projektregeln das verlangen. Es gilt das jeweilige `abgleichAm`.
- Hörbarer Ton beim Vorlesen, PDF und Erinnerungen auf dem Handy.
- Neue Grenzgänger-Seiten in Handygröße und im Dunkelmodus; der Knopf zur eigenen Art im Ergebnis wurde nicht angeklickt.
- PDFs für die Schweiz sind erzeugt, aber nicht angesehen.
- Ganzer Fragebogen bei Arbeit in zwei Ländern im Browser; berechnet sind nur Checkliste und PDF.
- Die zehn Fachfragen und die Ideen stehen unverändert in der älteren Übergabe unten.

### Wartet auf den Nutzer
1. Web-Fassung am Handy ansehen und einmal „Vorlesen“ antippen.
2. `docs/intern/` an einem privaten Ort sichern.
3. Fachperson sowie Anwältin oder Anwalt finden.
4. Vor der echten Veröffentlichung: voller Name und Kontakt, und ob die App Geld einbringen soll.
5. Sollen Antworten verschlüsselt gespeichert und aus der Gerätesicherung ausgenommen werden?

### Nächste Schritte (Empfehlung, in dieser Reihenfolge)
1. **Empfohlen zuerst:** Anlaufstellen neu abgleichen.
2. Rückmeldungen vom Handy sammeln und am Stück umsetzen, dabei die ungeprüften Punkte oben nachholen.
3. Prüfunterlagen an Fachperson und Anwalt geben.
4. Vor jedem weiteren Hochladen: Freigabe einholen und Anlaufstellen abgleichen.

## Übergabe davor, 21.12.2026 (Projektbild, ältere Entscheidungen, Fachfragen)

(Das Projektbild steht in `STATUS.md`.)

### Phasenplan Grenzgänger
| Phase | Status |
|---|---|
| 1 Fundament: Lage-Abfrage, Pfade, Fristen-Typ | fertig |
| 2 Arbeit in Liechtenstein, Bereich „Fristen und Wegweiser“ | fertig |
| 3 Arbeit in der Schweiz | fertig |
| 4 Einpendler aus Liechtenstein und der Schweiz | fertig, Nachtrag am 21.12. |
| 5 Prüfung und Pflege | fertig (21.12.2026) |

Phase 5 im Einzelnen:
- [x] Jährlicher Prüftermin: `docs/plan.md`, Abschnitt 9
- [x] `docs/grenzgaenger-grundlagen.md` an die gelesenen Quellen angepasst („Beleg 13.12.“)
- [x] `docs/pruefung-fachlich.md`: Nachtrag 21.12.2026 mit Vorgehen, Ergebnis, zehn offenen Fachfragen und Bedarf der Fachperson
- [x] Rechtliche Durchsicht: fertig, liegt nur lokal in `docs/intern/`.

Keine Phase ist mehr offen.

### Commits dieser Sitzung (11.12. bis 21.12.2026)
- `ce26db6` Web-Fassung abgesichert, Audit abgeschlossen (online)
- `28cb180` Web-Fassung als Hauptweg, Anbieterangaben, Trennung langer Titel (online)
- `68883b8` Phase 1 · `1e1a4d2` Phase 2 · `6c070a3` Phase 3 · `94d9d78` Phase 4
- `3da6431` Phase 4, Nachtrag · `7b4eadd` Phase 5, Teil 1
- dazu der Commit mit dieser Übergabe

### Entscheidungen und warum
- **Repo und Web-Fassung bleiben öffentlich,** aber mit `noindex` und Vorschau-Hinweis. Verworfen: abschalten oder Repo privat stellen, weil die App unterwegs gezeigt und getestet werden soll.
- **Aufträge bleiben nur lokal,** weil sie Persönliches enthalten.
- **Web-Fassung ist der Hauptweg,** Expo Go kommt ganz am Ende.
- **Mehrere Arbeitsländer sind möglich,** weil man im Jahr wechseln kann.
- **Ein Pfad wird erst mit fertigen Inhalten freigeschaltet,** sonst stünde man vor einem leeren Fragebogen.
- **Bei „drei Monate ab Arbeitsbeginn“ zeigt die App den Tag davor,** damit die Orientierung nie zu spät liegt.
- **Einpendler: nur die österreichische Seite.** Für das Wohnland verweist die App auf die Behörden dort.
- **Keine Rechner, kein Versicherungsvergleich,** nichts zu Deutschland und Italien.
- **Weggelassen:** Grenzgängerverband Vorarlberg (keine amtliche Stelle), eine Telefonnummer der Gesundheitskasse für Grenzgänger (+43 5 0766-503440, stand auf der Seite unter Burgenland; ob sie für Vorarlberg gilt, ist unklar) und die Grenzgängerbestätigung für Einpendler (nur über die WKO belegt).
- **Eine Phase nach der anderen:** nach jeder Phase committen, Stand festhalten, anhalten.

### Ideen, noch nicht umgesetzt
- Design-Runde: Der Nutzer klickt sich durch, Rückmeldungen werden am Stück umgesetzt.
- `abdeckung.tsx`, `hinweis.tsx` und `info.tsx` nennen die Arbeiterkammer. Sie macht laut eigener Angabe keine Veranlagung für Grenzgänger; der Text könnte sich nach dem Pfad richten.
- Einpendler aus der Schweiz mit Antrag auf unbeschränkte Steuerpflicht: „Krankheit“ und „Kinder“ werden nur kurz erwähnt, eigene Themen fehlen.
- Vor dem Start: Sicherheitscheck mit einem Prüfwerkzeug, Test mit echten Menschen, App-Name (Favorit „Steuer-Kompass“).

### Offen und ungeprüft
- **Bekannte Fehler:** keine.
- **Nicht getestet für Grenzgänger:** hörbarer Ton beim Vorlesen und das PDF auf dem Handy, der ganze Fragebogen bei Arbeit in zwei Ländern (nur die Themenliste angesehen), „Alles löschen“ mit gespeichertem Arbeitsbeginn im Browser, Erinnerungen aus Fristen auf einem Gerät.
- **Fachfragen für die Fachperson** (in der App vorsichtig formuliert oder ausgelassen):
  1. Steuer bei Homeoffice-Tagen in Österreich bei Arbeit in Liechtenstein (laut WKO, nur Zweitquelle, gelten solche Tage seit 30.6.2022 wieder als schädlich für die Grenzgängerregel); auch: was „nahe der Grenze“ heißt und wie viele Tage ohne Rückkehr schaden
  2. Steuer bei Homeoffice in Österreich bei Arbeit in der Schweiz (die Quelle, das KMU-Portal, nennt den Stand 2023) und bei Einpendlern im Wohnland
  3. Private Krankenversicherung als Werbungskosten (Lohnsteuerrichtlinien Rz 244: nein; das Formular L 1i hat aber Kennzahl 187 für private Beiträge auf Grund ausländischer Versicherungspflicht)
  4. Auszahlung oder Übertragung des Pensionskassen-Guthabens
  5. Wirkung der nachträglichen ordentlichen Veranlagung in der Schweiz auf die Anrechnung in Österreich
  6. Befreiung von der Krankenversicherung in der Schweiz ohne EU-Staatsangehörigkeit
  7. Versicherungspflicht im Wohnland bei Einpendlern
  8. Abkommen Österreich–Liechtenstein zur Arbeitslosenversicherung (BGBl. 1982/76) mit Sonderregel für Grenzgänger: Ablauf beim AMS
  9. Vom Arbeitgeber in Liechtenstein einbehaltene Steueranzahlung für das österreichische Finanzamt: Ablauf
  10. Einpendler aus Liechtenstein: Laut WKO darf der österreichische Arbeitgeber bis 4 Prozent abziehen, laut Lohnsteuerrichtlinien Rz 6 gibt es keine Besteuerung in Österreich. Das Abkommen erlaubt den Abzug (Art. 15 Abs. 4, neu gelesen am 21.12.2026). Die App nennt seit 21.12.2026 beides, auch im Kurztext und im Überblick.
- **Formulare für 2026** waren am 13.12.2026 noch nicht erschienen, belegt ist der Stand 2025.
- **Ältere offene Punkte** (FinanzOnline-Menüweg, Gerätetest, Abhängigkeiten) stehen unten unter „Offen“.

### Gut zu wissen
- **Quellen:** Alle Adressen stehen in `src/inhalte/2026/grenzgaenger/quellen.ts`. Die gelesenen Volltexte lagen nur in einem Zwischenordner und sind nicht aufgehoben; bei Bedarf neu laden. Fundstellen in den Lohnsteuerrichtlinien (Fassung 18.12.2025, am 21.12.2026 mit der Fassung 31.1.2025 verglichen: genutzte Randzahlen inhaltlich gleich): Rz 6 und 12 Einpendler aus Liechtenstein, Rz 7 bis 8 Antrag auf unbeschränkte Steuerpflicht, Rz 244 bis 245a Kranken- und Pensionskassenbeiträge, Rz 252 Pendlerpauschale über die Grenze.
- **Belegt, aber nicht in der App:** Die Ausnahme für Homeoffice bei der Sozialversicherung gilt höchstens drei Jahre je Antrag und höchstens drei Monate rückwirkend; auch unter 25 Prozent ist eine Bescheinigung A1 vorgesehen. Für Bescheide nach dem 30. September des Folgejahres können Zinsen anfallen, eine Anzahlung vermeidet sie.
- **Durchspielen im Browser:** Die Lage lässt sich direkt setzen, etwa `localStorage.setItem('lage-2026', JSON.stringify({ wohnland: 'schweiz', arbeitslaender: ['oesterreich'], phase: 'laufend' }))`, dazu `erfahrung` = `etwas` und `stichtage-2026` = `{"arbeitsbeginn":"2026-06-01"}`. Danach neu laden.
- **Leere Seite in der Vorschau:** Der Entwicklungsserver hängt gelegentlich nach vielen Änderungen. Server neu starten und etwa zehn Sekunden warten.
- **Auftrag mit allen Einzelheiten:** `auftraege/2026-12-12-grenzgaenger.md` (nur lokal).

## Was läuft
- Seit 21.12.2026: **Vier Arten von Grenzgängern im Menü** (Rückmeldung des Nutzers). Unter „Grenzgänger“ stehen Auspendler nach Liechtenstein und in die Schweiz sowie Einpendler aus beiden Ländern, jede mit eigener Seite: Themen, Fristen, Texte, Stellen. Alle vier lassen sich ohne Änderung der Lage lesen. „Fristen und Wegweiser“ ist darin aufgegangen.
- Seit 13.12.2026: **Grenzgänger Phase 4 (wohnen in Liechtenstein oder der Schweiz, arbeiten in Österreich)**. Erklärt wird nur die österreichische Seite. Damit sind alle fünf Pfade freigeschaltet.
  - Als „klären“ bezeichnet: ob Österreich bei Wohnsitz in Liechtenstein einen kleinen Steuerabzug vornehmen darf (amtliche Quellen widersprechen sich), der Antrag auf unbeschränkte Steuerpflicht mit Schweizer Staatsangehörigkeit, die Versicherungspflicht im Wohnland und die Steuer bei Homeoffice.
- Seit 13.12.2026: **Grenzgänger Phase 3 (wohnen in Österreich, arbeiten in der Schweiz)**. Pfad B-CH ist freigeschaltet. Offen und als „klären“ bezeichnet: dieselben Punkte wie bei Liechtenstein, dazu die Wahl der Krankenversicherung ohne EU-Staatsangehörigkeit.
- Seit 13.12.2026: **Grenzgänger Phase 2 (wohnen in Österreich, arbeiten in Liechtenstein)**.
  - Pfad B-LI ist freigeschaltet: 12 eigene Themen, dazu „Spenden“ und „Krankheit“, eigene Grundwissen-Texte, Begriffe und Anlaufstellen.
  - Neuer Bereich „Fristen und Wegweiser“ im Hauptmenü: Arbeitsbeginn eingeben, Fristen mit Datum, zuständige Stellen, Erinnerungen (nur in der App).
  - Bewusst offen gelassen und in der App als „klären“ bezeichnet: Steuer bei Homeoffice, private Krankenversicherung, Auszahlung der Pensionskasse.
- Seit 12.12.2026: **Fundament für Grenzgänger (Phase 1)**.
  - Neue Lage-Abfrage vor dem Kurz-Check: Wohnland, Arbeitsland (mehrere möglich), bei Bedarf öffentlicher Arbeitgeber und Phase. Änderbar im Hauptmenü und unter „Meine Antworten“.
  - Die App leitet daraus Pfade ab und filtert die Inhalte. Nicht freigeschaltete Pfade sehen die allgemeinen Themen mit dem Hinweis „erklärt diese App noch nicht“.
  - Quellen-Regel erweitert (`src/inhalte/quellen.ts`). Fachliche Grundlage: `docs/grenzgaenger-grundlagen.md`.
- Seit 05.12.2026 neuer Aufbau nach Rückmeldung des Nutzers:
  - Hauptmenü als Startseite mit Fragebogen-Kasten (Stand, Weitermachen) und den Bereichen „Mein Stand“, „Nachlesen“, „Unterstützung“ und „Einstellungen“.
  - „Menü“ oben rechts auf jedem Bildschirm.
  - Fragen: Antworten als Auswahl unter der Frage, dann „Weiter“. Nichts ist mehr fest am unteren Rand.
  - Neue Seite „Alle Themen“. „Begriffe erklärt“ ist eine aufklappbare Liste.
  - Einheitliches Konzept für alle Kästen: `Block` (weiße Karte, farbige Kopfzeile mit Symbol, Titel und Anzahl), `Liste` (zusammenhängend mit Trennlinien) und `Abschnitt` (ruhige Beschriftung über einer Gruppe). Die Farbe der Kopfzeile steht in `src/design/toene.ts`.
  - Knöpfe und Schrift etwas kleiner: Tipphöhe 56 statt 64.
- Seit 05.12.2026: Web-Fassung zum Vorzeigen unter https://themmumi.github.io/steuer-wegweiser/ (öffentliches Repo `themmumi/steuer-wegweiser`). Jeder Push auf `main` baut sie neu. Auf GitHub liegt nur der aktuelle Stand, nicht der lokale Verlauf.
- Fragebogen von Anfang bis Ende: Willkommen → Hinweis → Erfahrung → Lage → Kurz-Check → Fragen → Ergebnis → Themenseite. Dazu „Meine Antworten“ und die Unterlagen-Checkliste.
- 11 Themen, 5 Grundwissen-Texte und 6 Grundbegriffe, alle als Entwurf. Zu jedem Thema gibt es den Satz „Auf gut Deutsch“ und, wo belegt, den Wegweiser zum Formular L 1 (Stand Formular 2025).
- Seit 24.11.2026 neu: PDF „Meine Übersicht“, Fotos von Belegen, Lexikon „Begriffe erklärt“, Vorlesen, Erinnerungen und die Hilfe-Abfrage mit Anlaufstellen.
- Sicherheit: Die Fotoablage ist gegen Pfade außerhalb der Ablage gesperrt. Der Skill `vibesec` ist eingerichtet.
- Web-Fassung abgesichert (11.12.2026): `noindex,nofollow` in `public/index.html` und der Streifen `VorschauHinweis` über jeder Seite, nur im Web. Der Web-Build bricht ab, wenn `noindex` fehlt.
- Prüfungen: 235 Tests, Typprüfung und Lint laufen fehlerfrei (Stand 21.12.2026).
- Der neue Aufbau ist seit 05.12.2026 auf GitHub und in der Web-Fassung online.

## Geprüft
- 21.12.2026, Grenzgänger: Checkliste für alle vier Arten und für Arbeit in beiden Ländern durchgerechnet; Haken bleiben nach dem Neuladen und stehen im PDF. PDF für Liechtenstein (Auspendler und Einpendler) als Datei angesehen; Titel an die Arbeit über die Grenze angepasst, Wohn- und Arbeitsland ergänzt, Überschriften bleiben beim Text. Vorlesen: Reihenfolge, Sprache und Knopf an einer Themen- und der Fristenseite geprüft, nicht der hörbare Ton.
- 17.11.2026, iPhone mit Expo Go: Speicherung, Löschen, große Schrift, Dunkelmodus, Quellen-Links.
- 17.11.2026: Claude hat die Texte mit den amtlichen Quellen abgeglichen. Die Ergebnisse stehen in `docs/pruefung-fachlich.md`; die rechtliche Durchsicht liegt nur lokal in `docs/intern/`.
- 11.12.2026, Browser in Handygröße: Fragebogen einmal ganz mit „Ja“ durchgespielt, Ergebnis, Unterlagen, Hilfe, Erinnerungen, „Über diese App“ und „Alles löschen“. Nicht geprüft: PDF und Vorlesen.
- 12.12.2026, Browser in Handygröße: Lage-Abfrage mit Österreich/Österreich, Österreich/Liechtenstein und Österreich, Österreich/Deutschland und Liechtenstein/Österreich, nachträglich geändert, neu geladen, „Alles löschen“. Nicht geprüft: PDF mit Lage-Hinweis und Vorlesen.
- 13.12.2026, Browser in Handygröße: Liechtenstein ganz mit „Ja“ durchgespielt, Fristen mit falschem und richtigem Datum, Hilfe, Formular-Wegweiser. Nicht geprüft: Erinnerungen aus Fristen auf einem Gerät, PDF und Vorlesen.
- 13.12.2026, Browser in Handygröße: Schweiz ganz mit „Weiß ich nicht“ durchgespielt, Fristen mit vergangenem Termin. Nicht geprüft: PDF und Vorlesen.
- 13.12.2026, Browser in Handygröße: beide Einpendler-Wege ganz mit „Ja“ durchgespielt, Fristen und Wegweiser angesehen. Nicht geprüft: PDF und Vorlesen.
- Die neuen Funktionen vom 24.11. sind nur im Browser geprüft.

## Offen
- **Grenzgänger:** Alle fünf Phasen sind fertig (21.12.2026). Offen ist die Prüfung durch Fachleute.
- **Audit vom 10.12.2026 ist abgearbeitet** (11.12.2026). Entschieden: Web-Fassung und Repo bleiben öffentlich, Aufträge und private Pfade bleiben nur lokal.
- **Abhängigkeiten** (`npm audit`, nur Bericht, 11.12.2026): 25 Meldungen, davon 1 kritisch (`cross-spawn`), 23 mittel, 1 niedrig. Mit dem nächsten Expo-Update erneut prüfen, nie `npm audit fix --force` (würde Expo auf 52 zurücksetzen).

0. **Rückmeldung zum neuen Aufbau:** Der Nutzer wollte die übrigen Seiten noch ansehen und
   weiteres Feedback geben. Bisher umgesetzt: Hauptmenü, „Vorherige Frage“, Antworten als
   Auswahl, Hinweise im Ergebnis als ein Block, „Alle Themen“ als Liste wie „Begriffe erklärt“,
   einheitliches Block-Konzept. Neue Wünsche mit `Block`, `Liste` und `Abschnitt` umsetzen.
   Nebenbei: Der Web-Build meldet, dass die GitHub-Actions-Versionen noch Node 20 nutzen
   (nur Warnung, Build läuft).
1. **Entwickelt, gezeigt und getestet wird in der Web-Fassung** (Entscheidung des Nutzers, 11.12.2026). Expo Go kommt erst ganz am Ende.
2. **Ganz am Ende: Gerätetest** auf iPhone, Android und Tablet mit `docs/geraetetest.md`. Fotos von Belegen und Erinnerungen gibt es nur dort, nicht im Web.
3. **Menüweg in FinanzOnline:** noch nicht belegt.
4. **Formular L 1 für 2026:** Punkte und Kennzahlen neu abgleichen, sobald es veröffentlicht ist.
5. **Fachliche Prüfung** aller Texte durch eine Fachperson und rechtliche Prüfung durch eine Anwältin oder einen Anwalt.
6. **Angaben zum Anbieter:** vorerst „M. K., Feldkirch“ (Entscheidung des Nutzers, 11.12.2026). Vor der echten Veröffentlichung voller Name und Kontakt.
7. **Später:**
   - Test mit echten Menschen vor der Veröffentlichung;
   - Name der App (Favorit „Steuer-Kompass“). Die Recherche zur Verfügbarkeit erst, wenn der Name feststeht.
