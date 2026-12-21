# Status – Archiv

Ältere Übergaben, unverändert aus `STATUS.md` verschoben, neueste zuerst. Wird nicht beim Start geladen.
Bei Widerspruch gilt `STATUS.md`.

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
