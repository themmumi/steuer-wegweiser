# Status

Wird am Ende jeder Sitzung aktualisiert. Stand: 11.12.2026

## Was läuft
- Seit 05.12.2026 neuer Aufbau nach Rückmeldung des Nutzers:
  - Hauptmenü als Startseite mit Fragebogen-Kasten (Stand, Weitermachen) und den Bereichen „Mein Stand“, „Nachlesen“, „Unterstützung“ und „Einstellungen“.
  - „Menü“ oben rechts auf jedem Bildschirm.
  - Fragen: Antworten als Auswahl unter der Frage, dann „Weiter“. Nichts ist mehr fest am unteren Rand.
  - Neue Seite „Alle Themen“. „Begriffe erklärt“ ist eine aufklappbare Liste.
  - Einheitliches Konzept für alle Kästen: `Block` (weiße Karte, farbige Kopfzeile mit Symbol, Titel und Anzahl), `Liste` (zusammenhängend mit Trennlinien) und `Abschnitt` (ruhige Beschriftung über einer Gruppe). Die Farbe der Kopfzeile steht in `src/design/toene.ts`.
  - Knöpfe und Schrift etwas kleiner: Tipphöhe 56 statt 64.
- Seit 05.12.2026: Web-Fassung zum Vorzeigen unter https://themmumi.github.io/steuer-wegweiser/ (öffentliches Repo `themmumi/steuer-wegweiser`). Jeder Push auf `main` baut sie neu. Auf GitHub liegt nur der aktuelle Stand, nicht der lokale Verlauf.
- Fragebogen von Anfang bis Ende: Willkommen → Hinweis → Erfahrung → Kurz-Check → Fragen → Ergebnis → Themenseite. Dazu „Meine Antworten“ und die Unterlagen-Checkliste.
- 11 Themen, 5 Grundwissen-Texte und 6 Grundbegriffe, alle als Entwurf. Zu jedem Thema gibt es den Satz „Auf gut Deutsch“ und, wo belegt, den Wegweiser zum Formular L 1 (Stand Formular 2025).
- Seit 24.11.2026 neu: PDF „Meine Übersicht“, Fotos von Belegen, Lexikon „Begriffe erklärt“, Vorlesen, Erinnerungen und die Hilfe-Abfrage mit Anlaufstellen.
- Sicherheit: Die Fotoablage ist gegen Pfade außerhalb der Ablage gesperrt. Der Skill `vibesec` ist eingerichtet.
- Web-Fassung abgesichert (11.12.2026): `noindex,nofollow` in `public/index.html` und der Streifen `VorschauHinweis` über jeder Seite, nur im Web. Der Web-Build bricht ab, wenn `noindex` fehlt.
- Prüfungen: 108 Tests, Typprüfung und Lint laufen fehlerfrei (Stand 11.12.2026).
- Der neue Aufbau ist seit 05.12.2026 auf GitHub und in der Web-Fassung online.

## Geprüft
- 17.11.2026, iPhone mit Expo Go: Speicherung, Löschen, große Schrift, Dunkelmodus, Quellen-Links.
- 17.11.2026: Claude hat die Texte mit den amtlichen Quellen abgeglichen. Die Ergebnisse stehen in `docs/pruefung-fachlich.md` und `docs/pruefung-rechtlich.md`.
- 11.12.2026, Browser in Handygröße: Fragebogen einmal ganz mit „Ja“ durchgespielt, Ergebnis, Unterlagen, Hilfe, Erinnerungen, „Über diese App“ und „Alles löschen“. Nicht geprüft: PDF und Vorlesen.
- Die neuen Funktionen vom 24.11. sind nur im Browser geprüft.

## Offen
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
   - eigene Fassung für Grenzgänger;
   - Name der App (Favorit „Steuer-Kompass“). Die Recherche zur Verfügbarkeit erst, wenn der Name feststeht.
