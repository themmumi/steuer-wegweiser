# Plan: App zur Arbeitnehmerveranlagung

Stand: 16.11.2026. Noch kein Code. Dieser Plan ist eine technische und organisatorische Einschätzung, **keine Rechtsberatung** – die rechtlichen Teile (Abschnitte 3 und 4) sollten vor der Veröffentlichung einmal von einer Anwältin oder einem Anwalt geprüft werden.

Ausgangslage laut deinen Antworten: Du bist Privatperson bzw. Entwickler ohne Steuerberater im Projekt, die Finanzierung ist offen, der Ordner `Kundendaten` ist nur vorsorglich angelegt.

## 1. Erste Version (MVP)

**Kernidee:** Ein geführter Fragebogen findet heraus, welche Absetzmöglichkeiten für jemanden *in Frage kommen könnten*, erklärt sie in einfacher Sprache und zeigt, wo man sie in FinanzOnline selbst einträgt. Die App füllt nichts aus, reicht nichts ein und rechnet keinen Erstattungsbetrag aus.

### Gehört rein

- **Ein Steuerjahr: 2026**, weil die App frühestens 2027 erscheint und die Veranlagung für 2026 dann möglich ist.
- **Kurz-Check am Anfang:** erkennt Fälle, die die App noch nicht abdeckt (siehe „Kommt später“), und sagt das ehrlich, mit Verweis auf Finanzamt, Arbeiterkammer oder Steuerberatung.
- **Fragebogen zu den typischen Themen von Arbeitnehmern:**
  - Weg zur Arbeit (Pendlerpauschale, Pendlereuro)
  - Homeoffice
  - Arbeitsmittel, Fachliteratur, Arbeitskleidung
  - Aus- und Fortbildung, Umschulung
  - Gewerkschaft und Berufsverbände
  - Kinder und Familie (Familienbonus Plus, Alleinverdiener/Alleinerzieher, Unterhalt)
  - Spenden und Kirchenbeitrag (werden automatisch gemeldet – die App erklärt, wie man das kontrolliert)
  - Krankheitskosten, Behinderung
  - geringes Einkommen, Lehre, Teilzeit, nicht ganzjährig beschäftigt (Rückerstattung von Sozialversicherung, „Negativsteuer“)
  - mehrere Arbeitgeber im Jahr (Hinweis auf Pflichtveranlagung)
- **Ergebnis:** eine persönliche Liste „Das könnte für Sie in Frage kommen“ – pro Punkt: Erklärung, welche Belege man braucht, und der Weg in FinanzOnline (Menü, Abschnitt, Feld).
- **Grundwissen:** Was ist die Arbeitnehmerveranlagung, bis wann geht sie (fünf Jahre rückwirkend), was ist die automatische („antragslose“) Veranlagung, was ist ID Austria.
- **Speichern nur auf dem Gerät**, Fortsetzen jederzeit, „Alles löschen“-Knopf.
- **Bedienung:** eine Frage pro Bildschirm, große Schrift, „Was heißt das?“ bei jedem Fachbegriff.

### Kommt später

| Ausbaustufe | Warum nicht im MVP |
|---|---|
| Grober Schätzwert der Erstattung | Fehleranfällig, rückt näher an individuelle Beratung (Abschnitt 3) |
| Belege sammeln (Fotos, lokal) | Nützlich, aber nicht nötig für den Kernnutzen |
| Liste als PDF exportieren | Kleiner Aufwand, direkt nach dem MVP |
| Lohnabrechnung auslesen | Siehe Abschnitt 2 – Nutzen kleiner als gedacht |
| FinanzOnline-Anbindung | Siehe Abschnitt 2 – derzeit nicht planbar |
| Grenzgänger (Schweiz, Liechtenstein, Deutschland) – Liechtenstein und Schweiz seit 13.12.2026 umgesetzt, Deutschland nicht | In Vorarlberg häufig, aber fachlich schwierig (eigene Formulare, Doppelbesteuerungsabkommen) |
| Nebeneinkünfte, Vermietung, Pension, Auslandseinkünfte | Andere Formulare, andere Regeln |
| Frühere Steuerjahre, weitere Sprachen | Reine Fleißarbeit, sobald das Gerüst steht |

**Zu „zuerst Vorarlberg“:** Das Einkommensteuerrecht gilt bundesweit gleich. „Vorarlberg“ bedeutet inhaltlich nur zwei Dinge: das Grenzgänger-Thema und regionale Anlaufstellen (z. B. AK Vorarlberg). Die App funktioniert von Anfang an in ganz Österreich; die Beschränkung ist eine Frage der Bewerbung, nicht der Technik.

## 2. Spätere Ausbaustufen – geprüft, nicht einfach eingeplant

### FinanzOnline-Anbindung

**Was es gibt (laut BMF-Seiten für Softwarehersteller):**

- Die Arbeitnehmerveranlagung kann als XML-Datei im „Datenstromverfahren“ übermittelt werden. Das BMF veröffentlicht dafür Strukturen, Schemata und Prüfregeln für die Jahre 2021 bis 2026.
- Es gibt eine Testübermittlung, die Dateien prüft, ohne dass sie als eingereicht gelten.
- Voraussetzung ist ein aufrechter FinanzOnline-Zugang des Übermittlers. Für den automatischen Weg (Webservice) muss ein eigener Webservice-Benutzer in der Benutzerverwaltung von FinanzOnline angelegt werden.

**Was es nicht gibt bzw. was ich nicht gefunden habe:**

- Keine Anmeldung „Mit ID Austria bei einer fremden App anmelden und ihr Zugriff auf FinanzOnline geben“. Die Schnittstelle ist für Unternehmen, Steuerberater und deren Software gedacht, nicht für Verbraucher-Apps.
- Keine Schnittstelle, mit der eine fremde App die Daten eines Bürgers (Lohnzettel, Bescheide) abrufen dürfte.
- **Nicht geprüft:** ob ein normaler Bürger-Zugang die XML-Datei überhaupt hochladen oder einen Webservice-Benutzer anlegen kann. Die BMF-Seite verweist auf „FinanzOnline für Unternehmer“. Das lässt sich nur durch Nachfrage beim BMF oder einen Versuch im eigenen Zugang klären.

**Was der Fall Taxefy zeigt:** Das Wiener Start-up reichte Veranlagungen für Nutzer über FinanzOnline-Zugänge von Steuerberatern ein. Die Kammer der Steuerberater (KSW) warnte ihre Mitglieder davor und klagte, das Finanzministerium prüfte, der Betrieb stand rund neun Monate still, über 50.000 Anträge blieben liegen. Weitergemacht hat Taxefy erst über eine eigens gegründete Steuerberatungsgesellschaft. Wie die Klage ausgegangen ist, habe ich nicht gefunden.

**Bewertung der Wege:**

| Weg | Technisch | Rechtlich | Empfehlung |
|---|---|---|---|
| A. Wegweiser: App erklärt, Nutzer tippt selbst in FinanzOnline | Einfach | Unkritisch | **MVP** |
| B. App erzeugt XML-Datei, Nutzer lädt sie selbst hoch | Machbar, falls Bürger-Zugänge das erlauben (ungeprüft) | Grauzone: die App „erstellt“ dann die Erklärung | Nach dem MVP beim BMF anfragen, dann entscheiden |
| C. App reicht im Namen des Nutzers ein | Nur über Steuerberater-Zugang | Vertretung ist Steuerberatern vorbehalten | Nicht ohne Steuerberater als Träger – ändert das ganze Projekt |
| D. Nutzer gibt der App seine FinanzOnline-Zugangsdaten | Scheitert an ID Austria und Zwei-Faktor-Anmeldung | Sicherheits- und Haftungsrisiko | **Nicht machen** |

Dazu kommt: Das BMF hat mit „FinanzOnline [+]“ eine eigene App. Der Nutzen dieses Projekts liegt deshalb nicht im Einreichen, sondern im **Verstehen und Finden** der Absetzmöglichkeiten davor.

### Lohnzettel hochladen und auslesen

Der Jahreslohnzettel wird vom Arbeitgeber direkt ans Finanzamt gemeldet; Arbeitnehmer müssen ihn nicht eintragen. Was Leute in der Hand haben, ist die monatliche Lohn- oder Gehaltsabrechnung. Sie auszulesen hilft nur für einen Schätzwert der Erstattung, nicht fürs Ausfüllen. Deshalb: erst sinnvoll, wenn der Schätzwert kommt – und dann ausschließlich mit Texterkennung auf dem Gerät, ohne Upload.

## 3. Rechtliche Grenze: Information ja, Beratung nein

**Grundsatz:** „Beratung und Hilfeleistung auf dem Gebiet des Abgabenrechts“ und die Vertretung vor dem Finanzamt sind in Österreich Steuerberatern vorbehalten (Wirtschaftstreuhandberufsgesetz 2017, § 2; welche Fassung aktuell gilt, bitte prüfen lassen). Die Kammer geht gegen Verstöße vor, wie Taxefy zeigt.

**Meine Einschätzung, wo die Linie verläuft** (keine gesicherte Rechtsauskunft – eine Quelle, die genau „Selbsthilfe-Software“ abgrenzt, habe ich nicht gefunden):

| Unkritisch – wie ein Ratgeberbuch | Heikel bis unzulässig |
|---|---|
| Allgemein erklären, was absetzbar ist und unter welchen Voraussetzungen | Den Einzelfall beurteilen: „Ihre Fortbildung ist absetzbar“ |
| Fragen stellen und passende Themen anzeigen: „Das könnte für Sie in Frage kommen“ | Empfehlen, was jemand angeben *soll*, oder Gestaltungstipps für seinen Fall |
| Zeigen, wo ein Feld in FinanzOnline ist | Die Erklärung für jemanden erstellen oder einreichen |
| Auf amtliche Quellen und Beratungsstellen verweisen | Individuelle Fragen durch Menschen oder einen Chat beantworten |
| Mit eingegebenen Zahlen nach veröffentlichter Formel rechnen (erst später) | Einen Erstattungsbetrag zusagen |

Dass es geht, zeigen bestehende Angebote: Ratgeber-Apps von Verlagen (z. B. „Mei Marie“ vom Linde Verlag) und Broschüren der Arbeiterkammer. Anbieter, die mehr tun, sind selbst Steuerberater (z. B. steuerapp.at laut Impressum).

**Folgen für die App:**

- Durchgehend Formulierungen wie „könnte in Frage kommen“ und „prüfen Sie, ob …“, nie „Sie können absetzen“.
- Kein freies Textfeld „Stellen Sie Ihre Frage“, kein KI-Chat zu Steuerfragen.
- Jeder Inhalt mit Quelle (BMF, oesterreich.gv.at) und Datum der letzten Prüfung.

**Hinweise, die die App braucht:**

- Beim ersten Start und dauerhaft erreichbar: Die App gibt allgemeine Informationen, ersetzt keine Steuerberatung, prüft den Einzelfall nicht; verantwortlich für die Angaben gegenüber dem Finanzamt bleibt die Person selbst; keine Gewähr für Vollständigkeit und Aktualität; Stand der Inhalte (Steuerjahr, Datum).
- Klarstellung: kein Angebot des Finanzamts, keine Verbindung zu FinanzOnline.
- Impressum und Datenschutzerklärung (auch von den App-Stores verlangt).

Ein Haftungsausschluss schützt nur begrenzt: Er macht aus Beratung keine Information, und gegenüber Verbrauchern lässt sich Haftung nicht beliebig ausschließen. Wichtiger als der Text ist, dass die App sich tatsächlich an die Linie hält.

**Empfehlungen vor der Veröffentlichung:** einmalige Prüfung von Konzept und Texten durch eine Anwältin oder einen Anwalt, und eine fachliche Durchsicht der Inhalte durch eine Steuerberaterin oder einen Steuerberater (als bezahlter Auftrag – das ist zulässig und senkt das Fehlerrisiko deutlich).

## 4. Datenschutz (DSGVO)

**Dein Vorschlag „so viel wie möglich nur auf dem Gerät“ ist die richtige Wahl** – für dieses Projekt sogar die mit Abstand beste:

- Kein Server heißt: kein Datenleck bei dir, kein Auftragsverarbeiter, keine Übermittlung in Drittländer, kein Konto, keine Betriebskosten.
- Das ist wichtig, weil die Antworten **besonders geschützte Daten** verraten können: Kirchenbeitrag (Religion), Krankheitskosten und Behinderung (Gesundheit), Gewerkschaftsbeitrag (Gewerkschaftszugehörigkeit). Auf einem Server würde das strenge Pflichten auslösen.
- Es ist auch ein ehrliches Verkaufsargument: „Ihre Angaben verlassen Ihr Handy nicht.“

**Was trotzdem zu beachten ist:**

- **Geräte-Backups:** iCloud und Google sichern App-Daten standardmäßig mit. Entweder die Daten vom Backup ausnehmen oder klar darauf hinweisen.
- **Verlust des Geräts = Verlust der Daten.** Das ist der Preis; ein PDF-Export mildert ihn.
- **Schutz auf dem Gerät:** verschlüsselte Ablage, optional Sperre per Fingerabdruck oder Gesichtserkennung.
- **Keine Analyse- oder Absturzdienste**, die Inhalte oder Kennungen übertragen. Wenn überhaupt, dann nur anonyme Zähler nach Einwilligung.
- **Datenschutzerklärung** und die Datenschutz-Angaben in den App-Stores braucht es trotzdem – sie fallen dann sehr kurz aus.
- **Jede spätere Server-Funktion** (Synchronisation, Texterkennung in der Cloud, Konto, Bezahlung außerhalb des Stores) ändert die Lage grundlegend und braucht eine neue Bewertung.

**Zum Ordner `Kundendaten`:** Die App selbst braucht ihn nicht. Zum Testen reichen erfundene Fälle in `testdaten/`. Echte Unterlagen fremder Personen sollten auch fürs Testen nicht verwendet werden – das wäre eine Datenverarbeitung, für die du verantwortlich bist. Die Regeln in der CLAUDE.md bleiben, wie sie sind.

## 5. Technik

**Vorschlag: React Native mit Expo, in TypeScript.**

- Eine Codebasis für iPhone, iPad, Android-Handy und -Tablet.
- **Du entwickelst unter Windows:** iPhone-Apps lassen sich eigentlich nur auf einem Mac bauen. Expo baut sie in der Cloud (EAS Build), ein Mac ist nicht nötig. Testen geht auf dem eigenen Handy über die App „Expo Go“.
- Verwendet die echten Bedienelemente des Systems. Dadurch greifen die Schriftgrößen-Einstellung des Handys und die Vorlesefunktion automatisch – wichtig für ältere Nutzer.
- Großes Ökosystem, viel Dokumentation.

Bausteine: Expo Router (Navigation), SQLite auf dem Gerät plus sicherer Schlüsselspeicher (Ablage), Jest und React Native Testing Library (Tests).

**Zwei Architektur-Entscheidungen, unabhängig vom Framework:**

1. **Inhalte sind Daten, kein Code.** Fragen, Erklärtexte, Beträge und FinanzOnline-Wegweiser liegen pro Steuerjahr in eigenen Dateien, jeweils mit Quelle und Prüfdatum. So kann ein Jahr ergänzt oder ein Fehler korrigiert werden, ohne die App umzubauen.
2. **Die Fragebogen-Logik ist von der Oberfläche getrennt** und für sich mit erfundenen Fällen testbar.

**Alternativen:**

| Lösung | Stärken | Warum nicht erste Wahl |
|---|---|---|
| Flutter | Sehr gute Leistung, einheitliches Aussehen | Eigene Sprache (Dart); zeichnet die Oberfläche selbst, Barrierefreiheit braucht mehr Sorgfalt; iPhone-Build ohne Mac nur über Zusatzdienste |
| Web-App (PWA) | Am billigsten, kein App-Store | Auf dem iPhone kann lokal Gespeichertes vom System gelöscht werden; für Ältere schwerer zu finden und zu installieren; wirkt weniger vertrauenswürdig |
| Zwei native Apps (Swift, Kotlin) | Beste Systemintegration | Doppelter Aufwand, Mac nötig |

**Kosten, die unabhängig von der Technik anfallen:** Entwicklerkonto bei Apple (jährliche Gebühr) und bei Google (einmalige Gebühr).

## 6. Bildschirme und Ablauf

```
Willkommen
  → Wichtiger Hinweis (was die App ist und was nicht)
  → Steuerjahr
  → Lage (Wohnland, Arbeitsland)
  → Kurz-Check ──(Fall nicht abgedeckt)──→ Hinweis + Anlaufstellen
  → Fragebogen (Kapitel für Kapitel, eine Frage pro Bildschirm)
       ↔ „Was heißt das?“ (Erklärung zum Begriff)
  → Ergebnis: „Das könnte für Sie in Frage kommen“
       → Detail: Erklärung · Belege · Wo in FinanzOnline eintragen
  → Schritt für Schritt: So geht es in FinanzOnline weiter

Jederzeit erreichbar: Übersicht/Fortschritt · Begriffe von A bis Z ·
Einstellungen (Schriftgröße, Daten löschen) · Info, Impressum, Datenschutz
```

Regeln für die Bedienung:

- Eine Entscheidung pro Bildschirm; Antworten als große Knöpfe „Ja“, „Nein“, „Weiß ich nicht“.
- „Weiß ich nicht“ ist immer erlaubt und führt zu einer Erklärung, nie in eine Sackgasse.
- Zurück geht immer, nichts geht verloren, der Stand wird automatisch gespeichert.
- Schrift folgt der Systemeinstellung, Grundgröße großzügig, hoher Kontrast, große Tippflächen.
- Sprache: kurze Sätze, „Sie“, Alltagswörter; Fachbegriff erst nach der Erklärung.
- Tablet: derselbe Ablauf; im Ergebnis Liste links, Detail rechts.

## 7. Ordnerstruktur im Repository

```
src/
  app/                Bildschirme (eine Datei pro Bildschirm; so gibt es die Expo-Vorlage vor)
  fragebogen/         Logik des Fragebogens, ohne Oberfläche
  inhalte/
    2026/             Fragen, Erklärtexte, Beträge, FinanzOnline-Wegweiser
    begriffe/         Glossar
  komponenten/        wiederverwendbare Bausteine (Knopf, Fragekarte, …)
  speicher/           Ablage auf dem Gerät
  design/             Schriftgrößen, Farben, Abstände
tests/                Tests der Logik und der Bildschirme
testdaten/            erfundene Beispielfälle
assets/               Symbole, Bilder
docs/                 dieser Plan, rechtliche Notizen, Quellen
```

## 8. Reihenfolge und offene Entscheidungen

**Reihenfolge:**

1. Entscheidungen unten treffen.
2. Gerüst: Expo-Projekt, Navigation, Design-Grundlagen, ein Beispielbildschirm auf dem eigenen Handy.
3. Fragebogen-Logik mit zwei, drei Themen und Tests.
4. Alle Themen des MVP als Inhalte ausarbeiten.
5. Ergebnis- und Wegweiser-Bildschirme.
6. Fachliche und rechtliche Durchsicht; Probelauf mit echten Personen aus der Zielgruppe, besonders älteren.
7. Veröffentlichung in den Stores.

**Entschieden am 16.11.2026:**

- Steuerjahr der ersten Version: 2026.
- Technik: React Native mit Expo, in TypeScript.

**Offene Entscheidungen für dich:**

- Wer prüft die Inhalte fachlich, und wann holst du die rechtliche Einschätzung ein?
- Name der App.
- Finanzierung – kann warten, solange kein Server geplant ist.

## 9. Jährlicher Prüftermin

Steuerinhalte veralten jedes Jahr. Deshalb gibt es einen festen Termin **im Jänner** und Anlässe, bei denen sofort geprüft wird. Geprüft wird immer gegen den Wortlaut der amtlichen Seite, nie aus dem Gedächtnis.

**Jeden Jänner:**

1. **Formulare:** Sind L 1, L 1i, L 17 und E 9 für das neue Jahr erschienen? Belegt ist bisher der Stand 2025. Punkte und Kennzahlen neu abgleichen, denn sie verschieben sich von Jahr zu Jahr (`formular.ts`, `imFormular` der Themen, `STAND_L1I` und `STAND_L17` in `grenzgaenger/quellen.ts`).
2. **Werte im Erklärtext:** alle Beträge, Prozentsätze und Kilometergrenzen, darunter der Hinzurechnungsbetrag und die Einkommensgrenze bei der unbeschränkten Steuerpflicht für Einpendler. Fundstelle: `src/inhalte/<Jahr>/` nach „Euro“ und „Prozent“ durchsuchen.
3. **Fristen:** Termine für Erklärung, Vorauszahlungen, Antrag in der Schweiz und Krankenversicherung (`grenzgaenger/fristen.ts` und die Texte, auf die sie sich stützen).
4. **Quellen:** Sind alle Adressen noch erreichbar? Gibt es eine neue Fassung der Lohnsteuerrichtlinien und des Steuerbuchs?
5. **Anlaufstellen:** Telefonnummern und Seiten in `anlaufstellen.ts`; zusätzlich vor jeder Veröffentlichung.
6. **Offene Fachfragen:** Liste in `docs/pruefung-fachlich.md` (Nachtrag 21.12.2026) durchgehen. Gibt es inzwischen eine amtliche Aussage?

**Sofort, wenn es so weit ist:**

- **Abkommen Österreich–Schweiz:** Das Änderungsprotokoll vom 30. Juli 2026 soll laut Finanzministerium am 1. Jänner 2028 in Kraft treten. Vorher prüfen, ob beide Länder zugestimmt haben und was sich für den Lohn ändert. Betroffen sind alle Texte zu Arbeit und Wohnen in der Schweiz.
- Neue Regeln für Homeoffice über die Grenze (Steuer oder Sozialversicherung).
- Ein neues Steuerjahr in der App: neuer Ordner in `src/inhalte/`, nicht den alten überschreiben.

**Danach:** `quellenAbgleichAm` nur bei den Texten neu setzen, die wirklich verglichen wurden. `geprueftAm` setzt nur eine Fachperson.

## Quellen

- [BMF: Informationen für die Datenstromübermittlung](https://www.bmf.gv.at/services/finanzonline/informationen-fuer-softwarehersteller/datenstromuebermittlung.html)
- [BMF: Datenstrom Arbeitnehmer/innenveranlagung](https://www.bmf.gv.at/services/finanzonline/informationen-fuer-softwarehersteller/softwarehersteller-anv.html)
- [BMF: Sonstige Funktionen (Webservices)](https://www.bmf.gv.at/services/finanzonline/informationen-fuer-softwarehersteller/softwarehersteller-sonstige-funktionen.html)
- [BMF: FinanzOnline mit ID Austria](https://www.bmf.gv.at/public/informationen/idaustria.html)
- [BMF: App FinanzOnline [+]](https://www.bmf.gv.at/services/apps/finanzonlineplus.html)
- [oesterreich.gv.at: Antragslose Arbeitnehmerveranlagung](https://www.oesterreich.gv.at/de/themen/arbeit_beruf_und_pension/arbeitnehmerveranlagung/Seite.340002)
- [oesterreich.gv.at: Allgemeines zur Arbeitnehmerveranlagung](https://www.oesterreich.gv.at/de/themen/arbeit_beruf_und_pension/arbeitnehmerveranlagung/Seite.340000)
- [RIS: WTBG 2017, § 2](https://www.ris.bka.gv.at/Dokumente/Bundesnormen/NOR40263776/NOR40263776.pdf)
- [Trending Topics: Kammer warnt vor Taxefy](https://www.trendingtopics.eu/kammer-der-steuerberaterinnen-warnt-fuer-steuer-startup-taxefy/)
- [Trending Topics: 50.000 Kunden warten, BMF prüft](https://www.trendingtopics.eu/taxefy-finanzministerium/)
- [Trending Topics: Taxefy zur Klage der Kammer](https://www.trendingtopics.eu/taxefy-klage-kammer-2024/)
- [Trending Topics: Taxefy nach neun Monaten Stillstand](https://www.trendingtopics.eu/steuer-app-taxefy-kann-nach-9-monaten-stillstand-wieder-lohnsteuerausgleiche-machen/)
- [brutkasten: Kammer klagte Taxefy](https://brutkasten.com/artikel/taxefy-kammer-klagte)
- [steuerapp.at: Impressum](https://www.steuerapp.at/impressum.html)
- [Mei Marie (Linde Verlag)](https://meimarie.at/)
