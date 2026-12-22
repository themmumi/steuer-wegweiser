# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Zweck

Smartphone-App (Expo SDK 58, React Native, TypeScript) für Arbeitnehmer in Österreich, zuerst Vorarlberg. Sie erklärt, was man absetzen könnte, und führt durch die Arbeitnehmerveranlagung. Erste Version: Steuerjahr 2026.

Die Zielgruppe reicht von jungen Arbeitnehmern bis kurz vor der Pension. Deshalb gilt überall: einfache Bedienung, große Schrift, verständliche Sprache.

Der aktuelle Stand und die offenen Punkte stehen in `STATUS.md` (wird beim Start mitgeladen, siehe unten). Der Plan steht in `docs/plan.md`; vor größeren Entscheidungen dort die rechtliche Grenze (Abschnitt 3) und den Datenschutz (Abschnitt 4) nachlesen.

## Übergabe

Der neueste Abschnitt gilt vor allen älteren:

@STATUS.md

## Kundendaten – absolute Sperre

- Den Ordner `../Kundendaten` **nie lesen, auflisten, durchsuchen oder ändern**, auch nicht über Shell-Befehle.
- **Nie etwas daraus ins Repository übernehmen.**
- Die Sperre steht zusätzlich in `.claude/settings.json` und `.gitignore`. Diese Regeln nie lockern oder umgehen.
- Code erreicht den Ordner nur über `KUNDENDATEN_PFAD` aus der `.env`; die `.env` wird nicht committet.
- Zum Testen nur erfundene Daten aus `testdaten/` verwenden.
- Den Kundendaten-Ordner gibt es bewusst nicht; die Sperre bleibt als Schutz.

## Befehle

```bash
npm run typecheck && npm run lint && npm test   # vor „fertig“ immer alle drei
npx jest tests/Knopf.test.tsx                   # eine Testdatei
npx jest -t "ruft onPress"                      # ein Test nach Name
npm run quellen                                 # tote Quellen-Links suchen (auch monatlich auf GitHub)
npx expo install <paket>                        # Pakete immer so; Entwicklungswerkzeuge danach nach devDependencies verschieben
```

- **Hauptweg ist die Web-Fassung:** Dort wird entwickelt, gezeigt und getestet. Expo Go und Gerätetests kommen erst ganz am Ende; vorher nicht vorschlagen.
- **Vorschau:** Die Server stehen in `.claude/launch.json`: `expo-web` auf Port 8081 und `expo-handy` für Expo Go auf Port 8082 (`exp://<IP des PCs>:8082`). Expo Go braucht auf Handy und PC dasselbe Expo-Konto; die Zugangsdaten gibt der Nutzer selbst ein.
- **Nichts zu Expo hochladen** (EAS Build, EAS Update), außer auf ausdrückliche Bitte.
- **Nie `npx prettier --write` laufen lassen.** Es gibt keine Prettier-Konfiguration, deshalb würden viele Dateien umformatiert. Maßstab ist der Stil der Datei: einfache Anführungszeichen, Zeilen bis etwa 100 Zeichen.
- **Expo-Doku zur installierten Version lesen,** nicht aus dem Gedächtnis arbeiten: https://docs.expo.dev/versions/v58.0.0/. In `@testing-library/react-native` 14 sind `render` und `fireEvent` asynchron.
- **Leere Seite in der Vorschau?** Der Entwicklungsserver hängt manchmal; neu starten und etwa zehn Sekunden warten.
- **Neue Route unbekannt?** Meldet die Typprüfung eine neue Route als unbekannt, den Entwicklungsserver neu starten. Er erzeugt die Typen in `.expo/types/`.

## Aufbau

- **`src/app/`:** nur Bildschirme (Expo Router). Bildschirme enthalten keine Steuerinhalte und speichern nie selbst.
- **`src/komponenten/`:**
  - Jeder Bildschirm steckt in `Bildschirm`.
  - Text läuft über `Schrifttext`, Aktionen über `Knopf`.
  - `Knopf` hat die Arten `haupt` (höchstens einer pro Bildschirm), `neben` und `link`.
  - Bildschirme mit einer Frage nutzen `FrageAnsicht`: Frage lesen, unten mit `Auswahl` wählen,
    mit „Weiter“ bestätigen. Für andere Antworten als Ja/Nein gibt es dort `AuswahlFrage` und
    `MehrfachFrage`; den gemeinsamen Aufbau macht `FrageRahmen`. Antwortknöpfe sind nie fest am Bildschirmrand.
  - Das Hauptmenü (`index.tsx`) ist der Ausgangspunkt; „Menü“ oben rechts führt von überall hin.
  - Kästen sind immer ein `Block` (Art über `ton`), antippbare Listen immer eine `Liste`,
    Zwischenüberschriften einer Seite ein `Abschnitt`. Keine eigenen Kästen bauen.
  - `VorleseKnopf` gehört auf jeden Lese-Bildschirm.
  - `SpeicherHinweis` meldet über jeder Seite, wenn sich etwas nicht speichern ließ.
- **`src/design/`:** alle Farben, Größen und Abstände. Keine solchen Werte direkt in Bildschirme schreiben.
- **`src/fragebogen/`:**
  - `typen.ts` ist das Datenmodell.
  - `logik.ts`, `pruefung.ts`, `ausdruck.ts`, `begriffe.ts`, `hilfe.ts`, `pfade.ts`, `fristen.ts` und `zettel.ts` (Formular-Zettel) sind reine Funktionen ohne React.
  - `zustand.tsx` ist die einzige Stelle, die Nutzerangaben speichert. Gespeichert wird immer über
    `lege` (`src/speicher/ablage.ts`), nie mit verschlucktem Fehler.
  - Der Fortschritt läuft über Lage, Kurz-Check und Fragen durch (`gesamtFortschritt` in `pfade.ts`).
  - `uebernimmt` bei einer Frage übernimmt die Antwort einer früheren, wenn beide dasselbe bedeuten.
    Fragen zu zwei verschiedenen Stellen (Weg, Homeoffice, Ausgaben) bleiben getrennt; dort sagt
    `nurArbeitInOesterreich`, welche gemeint ist.
  - **Lage und Pfade:** Aus der Lage (Wohnland, Arbeitsland) leitet `pfade.ts` die Pfade ab:
    `A` (wohnen und arbeiten in Österreich), `B-LI`, `B-CH` (Grenzgänger), `C-LI`, `C-CH` (Einpendler).
  - Inhalte tragen optional `pfade`; ohne Angabe gelten sie nur für `A`.
  - Ein Pfad wird erst mit `fertigePfade` in `src/inhalte/<Jahr>/index.ts` freigeschaltet, wenn seine
    Inhalte vollständig und belegt sind. Bis dahin sieht man die Inhalte von `A` und einen Hinweis.
  - Bildschirme nutzen `fragebogen` (gefiltert). Geladen, bereinigt und gespeichert wird immer mit dem
    ganzen Fragebogen, sonst gehen beim Ändern der Lage Antworten verloren.
  - Die vier Arten von Grenzgängern im Menü stehen in `src/inhalte/grenzgaengerArten.ts`, eine pro Pfad. Ihre Seiten
    (`src/app/grenzgaenger/`) kann man auch lesen, wenn sie nicht zur eigenen Lage passen; Fragebogen und Ergebnis
    folgen immer der Lage. Themen- und Hilfeseite nutzen deshalb `gesamterFragebogen`.
- **`src/speicher/`:** Ablage auf dem Gerät.
  - Antworten, Lage, Stichtage (Arbeitsbeginn), Einstellungen und Erinnerungen liegen in AsyncStorage, Belegfotos in `expo-file-system`.
  - Was nicht mehr zum Fragebogen passt, wird beim Lesen verworfen.
  - „Alles löschen“ entfernt alles.
- **`src/inhalte/<Jahr>/`:** alle Steuerinhalte als Daten, zusammengestellt in `index.ts`.
  - `grenzgaenger/`: alle Inhalte für Arbeit über die Grenze, mit eigenen Quellen-Konstanten in `quellen.ts`.
  - Themen (eine Datei pro Thema), Kurz-Check, Grundwissen, Grundbegriffe und Erinnerungen.
  - Die Belege zum Formular L 1 stehen in `formular.ts`.
  - `ablauf.ts`: „So geht es weiter“ nach dem Ergebnis, ein Ablauf pro Lage, jeder Schritt mit `belegtIn`.
  - `src/inhalte/anlaufstellen.ts` enthält die Stellen für die Hilfe-Abfrage; `themenStellen` legt fest,
    welche Stellen bei einem bestimmten Thema statt der allgemeinen erscheinen.
  - `src/inhalte/lage.ts` enthält die Texte der Lage-Abfrage, `src/inhalte/quellen.ts` die erlaubten Quellen.
- **`tests/`:**
  - `@/` verweist auf `src/`.
  - `tests/ablauf.test.tsx` spielt den ganzen Weg auf den echten Bildschirmen durch, samt „Alles löschen“.
  - `tests/inhalte2026.test.ts` prüft die Inhaltsregeln unten und spielt die erfundenen Fälle aus `testdaten/faelle2026.ts` durch.
- **`ios/` und `android/`:** werden erzeugt, nie von Hand bearbeiten.

**Neues Thema:**
1. Datei in `src/inhalte/2026/` anlegen.
2. In `index.ts` eintragen.
3. Fälle in `testdaten/faelle2026.ts` ergänzen.
4. Folgefragen dürfen nur auf frühere Fragen verweisen, Themen nie auf Kurz-Check-Fragen.

## Regeln für Inhalte

- **Nie den Einzelfall beurteilen.**
  - Es heißt „könnte in Frage kommen“, nie „Sie können absetzen“.
  - Erklärtexte sagen „man“, nicht „Sie“, und empfehlen nichts.
  - Kein freies Fragefeld, kein KI-Chat zu Steuerfragen, kein Einreichen bei FinanzOnline.
- **Nur belegte Aussagen.**
  - Jede Aussage braucht eine amtliche Quelle. Welche Seiten gelten, steht nur in `src/inhalte/quellen.ts`
    (Österreich, Liechtenstein, Schweiz mit Kantonen, EU).
  - Arbeiterkammer und WKO sind nur Zweitquellen, nie die einzige.
  - Beträge und Voraussetzungen nie aus dem Gedächtnis eintragen.
  - Nach einer inhaltlichen Änderung gilt der Abgleich erst wieder, wenn die neue Aussage mit Zitat belegt ist.
- **Jährlicher Prüftermin** im Jänner und Anlässe für sofortiges Prüfen: `docs/plan.md`, Abschnitt 9.
- **Prüfdaten:**
  - `geprueftAm` setzt nur eine Fachperson, Claude nie.
  - Der eigene Quellenabgleich steht in `quellenAbgleichAm`.
  - Für `finanzOnline` gilt dasselbe: Es bleibt `null`, solange der Weg nicht belegt ist.
- **Ohne Betrag:** `kurzGesagt`, Grundbegriffe und Erinnerungen nennen keinen Betrag.
  - `kurzGesagt` fasst nur den Erklärtext zusammen.
  - `imFormular` sagt nur, wo etwas steht, nie, was man einträgt.
  - Ein Grundbegriff doppelt keinen Begriff einer Frage.
- **Kein Versicherungsvergleich,** keine Produktnamen von Versicherungen, keine Vermittlung. Nur: welche Wege es gibt, welche Frist gilt, welche Stelle zuständig ist.
- **Keine Rechner** für Steuer, Quellensteuer, Nachzahlung oder Prämien.
- **„Warum fragen wir das?“:** Jede Frage hat `warum`: ein Satz ohne Betrag und ohne Anrede, der nichts sagt, was nicht im Thema steht.
- **Lage-Abfrage:** Sie fragt nur und sagt nichts zur Steuer.
- **Fristen:** Jede Frist braucht `belegtIn` auf einen Grundwissen-Text, der im selben Pfad gezeigt wird. Angezeigt wird sie in
  `grenzgaenger/fristen.tsx` als Orientierung mit zuständiger Stelle, nie als verbindlicher Termin. Ihre Erinnerung
  heißt `frist-<id>`.
- **Kurz-Check:** Seine Hinweise sagen nur, was die App nicht abdeckt. Er schließt niemanden aus.
- **Ergebnis:**
  - Drei Stufen: „könnte in Frage kommen“, „bitte selbst prüfen“ und „eher nicht“. Auch „eher nicht“ bleibt lesbar.
  - Themen mit `pflicht: true` stehen unter „Das sollten Sie beachten“.
- **Erfahrung** (`neu`, `etwas`, `profi`) ändert nur die Darstellung, nie Fragen oder Ergebnis.
- **Erinnerungen:**
  - Nur lokal, keine Push-Nachrichten.
  - Jede ist aus, bis man sie selbst einschaltet, und kommt genau einmal.
  - Steueraussagen nur mit `belegtIn` auf einen Grundwissen-Text.
- **Anlaufstellen:**
  - Nur amtliche Seiten laut `src/inhalte/quellen.ts`, dazu arbeiterkammer.at und ksw.or.at.
  - Jede Angabe trägt `abgleichAm`, Öffnungszeiten stehen nicht in der App.
  - Vor jeder Veröffentlichung neu abgleichen.
- **Formular L 1:**
  - Belegt ist bisher das Formular für 2025. Erscheint ein neues, Punkte und Kennzahlen neu abgleichen.
  - Die amtlichen PDFs mit `pypdf` in Text umwandeln.
- **Bedienung:**
  - eine Entscheidung pro Bildschirm;
  - Schrift folgt der Geräteeinstellung (nie `allowFontScaling={false}`);
  - Tippflächen mindestens `MindestTippHoehe`;
  - „Weiß ich nicht“ ist immer erlaubt.

## Datenschutz und Sicherheit

- **Nutzerangaben bleiben auf dem Gerät:** kein Server, kein Konto, keine Analyse- oder Absturzdienste.
- **Fotos:** Thema-IDs werden Ordnernamen und dürfen nur Buchstaben, Ziffern und Bindestrich enthalten. Gelöscht wird nur innerhalb der Foto-Ablage.
- **Skill `vibesec`** (`.claude/skills/vibesec/`) für Sicherheitsprüfungen. Für diese App passen daraus nur drei Punkte: eingeschleuster Code (HTML fürs PDF), Pfade und Geheimnisse.

## Arbeitsweise

- **Antworten auf Deutsch und kurz:** Ergebnis zuerst, wenige Punkte, dann ein Vorschlag für den nächsten Schritt. Keine Dateilisten oder Prüfprotokolle, außer auf Wunsch. Nach Werkzeug-Arbeit kurz zusammenfassen.
- **Selbstständig arbeiten:** Kleine und technische Entscheidungen selbst treffen. Nur Wichtiges fragen. Muss der Nutzer selbst etwas tun, deutlich sagen und Schritt für Schritt hinführen.
- **Ein Plan, ein OK, dann durchbauen:** Für größere Schritte einen kurzen Gesamtplan zeigen und einmal freigeben lassen. Danach jeden Block testen und committen, ohne Zwischenfragen. Zwischendurch nur melden, was Recht, Geld, Daten oder die Richtung betrifft.
- **Ein Ansatz statt mehrerer.** Subagenten nur für Paralleles.
- **Commit, wenn ein vereinbarter Block fertig und getestet ist,** ohne Rückfrage und nicht nach jedem Einzelschritt. Nachrichten auf Deutsch.
  - Remote ist das öffentliche Repo `themmumi/steuer-wegweiser`. Pushen nur nach Rückfrage.
  - Auf GitHub liegt nur der aktuelle Stand ohne lokalen Verlauf, weil ältere Commits den
    Windows-Benutzernamen enthalten. Deshalb nie `git push` mit dem lokalen `main`,
    sondern den Stand als einen Commit auf `origin/main` setzen:
    `git commit-tree "HEAD^{tree}" -p origin/main -m "…"`, dann `git push origin <hash>:main`.
  - `STATUS.md`, `CLAUDE.md` und `docs/` werden mit dem Push öffentlich: nichts Persönliches über den Nutzer hineinschreiben.
  - Die rechtliche Durchsicht liegt nur lokal in `docs/intern/` und wird nie committet.
  - Private Pfade gehören nach `CLAUDE.local.md` und `.claude/settings.local.json`, nie ins Repo.
  - Jeder Push auf `main` baut die Web-Fassung neu, wenn Typprüfung, Lint und Tests dort grün sind (`.github/workflows/web.yml`):
    https://themmumi.github.io/steuer-wegweiser/
  - Den Commit-Autor nicht ändern, keine globale Git-Identität setzen.
- **`STATUS.md` am Ende jeder Sitzung aktualisieren:** Stand, Geprüftes und offene Punkte.
  Dort bleiben nur die neueste Übergabe und das Projektbild; die vorige kommt oben in `STATUS-archiv.md`.
  Noch offene Punkte dabei in die neue Übergabe mitnehmen.
