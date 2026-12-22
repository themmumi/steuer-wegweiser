# Audit: Wo steht die App?

Stand: 21.12.2026, geprüft wurde der Stand `dddd3ab`. Durchgeführt von Claude, keine Fachprüfung und keine Rechtsberatung. An der App wurde nichts geändert.

**Gelesen und geprüft:** alle Steuerinhalte, Logik, Speicherung, Bildschirme, beide Prüfberichte. Typprüfung und Lint fehlerfrei, 235 Tests grün. Alle 67 Quellen-Adressen der Inhalte aufgerufen. Zwei Ausfüllhilfen für 2026 gelesen.
**Nicht geprüft:** Verhalten auf echten Handys, Nutzung durch echte Menschen, jede einzelne Steueraussage gegen ihre Quelle.

## Überblick

| Bereich | Ampel | In einem Satz |
|---|---|---|
| 1. Richtigkeit | 🟡 gelb | Alles hat eine amtliche Quelle, aber keine Fachperson hat etwas geprüft. |
| 2. Grenzgänger und Einpendler | 🟡 gelb | Die Hauptthemen sind da, im Detail fehlen wichtige Fälle. |
| 3. Ergebnis für den Nutzer | 🔴 rot | Man weiß, welche Themen passen, hat am Ende aber keine Liste „was steht wo“. |
| 4. Bedienung | 🟡 gelb | Klar und ruhig, aber lang, und die App sagt nicht, warum sie fragt. |
| 5. Datenschutz und Sicherheit | 🟡 gelb | Alles bleibt auf dem Gerät, dort aber unverschlüsselt. |
| 6. Code-Gesundheit | 🟡 gelb | Guter Kern, aber die Bildschirme sind ungetestet und das Steuerjahr ist fest eingebaut. |

## Neu gefunden

1. **Die Ausfüllhilfen für 2026 sind erschienen:** [L 2](https://formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfd/2026/L2.pdf) (Auflage 12/2026, Version vom 6.5.2026) und [L 17a](https://formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfd/2026/L17a.pdf) (Auflage 12/2026, Version vom 30.9.2026). Die App nennt noch überall den Stand 2025.
   - Im L 2 unverändert: Punkte 5.1.1 bis 5.1.3, Kennzahlen 718, 916, 720 und 721.
   - Im L 17a unverändert: Kennzahlen 350, 351, 347, 357 und 358.
   - Noch nicht verglichen: die übrigen Kennzahlen, das L 1i und die Formulare selbst.
2. **Eine Quelle ist tot:** Der Link beim Thema „Spenden und Kirchenbeitrag“ führt auf „Seite nicht gefunden“. Es ist die einzige allgemeine Quelle dieses Themas. Die Seite gibt es unter einer [neuen Adresse](https://www.bmf.gv.at/themen/steuern/spenden-gemeinnuetzigkeit/informationen-fuer-spenderinnen-und-spender/faq-automatische-datenuebermittlung-sa.html).
3. **Ein Versprechen stimmt nicht:** Der Startbildschirm sagt, die App zeige, „wo Sie es in FinanzOnline eintragen“. Dieser Weg fehlt bei allen 34 Themen (`src/app/hinweis.tsx:22`).
4. **Der Prüfbericht ist an einer Stelle überholt:** Er sagt, die App nenne die strittige Einkommensgrenze der Pflichtveranlagung nicht. Im Grenzgänger-Thema „Steuererklärung in Österreich“ steht sie aber (14.769 Euro).

## 1. Richtigkeit: 🟡 gelb

Alle 34 Themen, 16 Grundwissen-Texte und 10 Grundbegriffe haben eine amtliche Quelle und ein Abgleichdatum; Tests erzwingen die Quelle. Das Steuerjahr gilt für den ganzen Fragebogen. Geprüft von einer Fachperson: 0 Texte.

- **Tests:** Sie prüfen Form, Fristen und Zuordnung der Themen mit zehn erfundenen Fällen. Ob eine Steueraussage stimmt, prüfen sie nicht, und tote Links fallen nicht auf.
- **Beträge:** Sie liegen in den Jahresdateien, getrennt vom Programmcode. Sie stehen dort aber mitten im Fließtext, zum Teil mehrfach. Für ein neues Jahr muss man sie von Hand suchen.
- **Was die Prüfberichte nicht abdecken:**
  - Für die 23 Grenzgänger-Themen gibt es keine aufbewahrte Liste „Aussage, Zitat, Urteil“.
  - „Dienstreisen“ hatte keinen zweiten Durchgang; zwei Quellen zum Lohnzettel lagen nur sinngemäß vor.
  - Die 10 Grundbegriffe kommen im Bericht nur am Rand oder gar nicht vor.
  - Beleg-Listen sind zum Teil praktische Hinweise ohne Quelle.
  - Ob die Fragen selbst die richtigen Fälle treffen, hat niemand fachlich bewertet.

## 2. Grenzgänger und Einpendler: 🟡 gelb

| Punkt | Nach LI/CH | Aus LI/CH |
|---|---|---|
| 13./14. Lohn, Bonus | vorhanden, mit L 17 und Kennzahlen | kein eigenes Thema |
| Quellensteuer und Anrechnung | vorhanden, mit Kennzahl 358 | LI: Abzug und Rückerstattung; CH: Lohnsteuer |
| Vorauszahlungen | vorhanden, mit Terminen | kein eigenes Thema |
| Formulare | L 1, L 1i, L 17, L 1k, Beih38 | CH: L 1, L 1i, E 9; LI: Ablauf der Rückerstattung |

**Was fehlt, nach Gewicht:**

1. **Wo der Lohn selbst steht, wenn es nur zwölf Monatslöhne gibt.** Die App nennt dafür nur das L 1i. Die Recherche in `docs/grenzgaenger-grundlagen.md` nennt Kennzahlen, sie kamen nicht in die App.
2. **Familie und Gewerkschaft für Auspendler** (erledigt 22.12.2026)**.** Alleinverdiener-, Alleinerzieher- und Unterhaltsabsetzbetrag sowie Gewerkschaftsbeiträge gibt es nur für Menschen, die in Österreich wohnen und arbeiten. Ob und wie sie bei Auslandslohn gelten, ist noch zu belegen.
3. **Umrechnung von Franken in Euro.** Es gibt nur den Verweis auf das L 17a. Laut L 17a für 2026 veröffentlicht das Ministerium eine Kurstabelle „L 17b“, frühestens Mitte Jänner.
4. **Mitarbeiterprämie 2026.** Laut L 17a gehört sie nicht zu den Sonderzahlungen in Kennzahl 351. Die App fragt allgemein nach „Bonus“ und erwähnt das nicht.
5. **Das Wort „Gratifikation“.** Es ist im Arbeitsland üblich und steht im L 17a, in der App kommt es nicht vor.
6. **Zehn offene Fachfragen,** vor allem Homeoffice und private Krankenversicherung (`docs/pruefung-fachlich.md`).

Bewusst nicht abgedeckt: öffentliche Arbeitgeber in Liechtenstein, Deutschland und andere Länder.

## 3. Ergebnis für den Nutzer: 🔴 rot

Die Einteilung der Themen und die Checkliste der Unterlagen sind gut. Die Kennzahlen stehen aber nur auf den einzelnen Themenseiten. Wer am Ende vor dem Formular sitzt, muss jede Seite einzeln öffnen.

- **Formular:** 23 von 34 Themen haben Angaben zum Formular. Bei den übrigen 11 steht „wird noch ergänzt“, obwohl es zum Teil gar keine Formularstelle gibt, etwa bei der Krankenversicherung. Das wirkt unfertig.
- **FinanzOnline:** 0 von 34 Themen haben den Weg.
- **PDF:** Es enthält Ergebnis und Unterlagen, aber keine Kennzahl und keine Beilage. Gerade zum Ausfüllen nützt es deshalb wenig.
- **Nächster Schritt:** Unter „Wie geht es weiter?“ stehen Unterlagen und PDF, aber kein Ablauf wie „Lohnzettel abwarten, einloggen, eintragen, absenden“.

## 4. Bedienung: 🟡 gelb

Eine Frage pro Bildschirm, große Schrift, „Weiß ich nicht“, Vorlesen und Weitermachen sind gut gelöst. Begriffe werden erklärt, der Grund einer Frage aber nicht.

| Lage | Fragen insgesamt |
|---|---|
| Wohnen und arbeiten in Österreich | 18 bis 20 |
| Nach Liechtenstein oder in die Schweiz | 22 bis 23 |
| Aus Liechtenstein | 11 |
| Aus der Schweiz | 13 |
| Österreich **und** Liechtenstein im selben Jahr | 32 bis 35 |

Jede Frage braucht zwei Tipps: Antwort und „Weiter“.

**Wo Leute vermutlich aussteigen.** Das ist eine Einschätzung aus dem Ablauf, es gibt keine Messung und keinen Test mit Menschen:

1. **Vor der ersten Sachfrage:** Hinweis, Erfahrung, Lage und Kurz-Check sind sieben bis neun Bildschirme, für Neulinge noch einer mehr.
2. **Beim Fortschritt:** Er beginnt dreimal neu (Lage, Kurz-Check, Fragen). Man glaubt, fertig zu sein, und dann geht es weiter.
3. **Bei zwei Ländern:** Arbeitsweg, Homeoffice und Ausgaben werden doppelt gefragt.
4. **Nach dem Ergebnis:** Der konkrete nächste Schritt fehlt (Bereich 3).

## 5. Datenschutz und Sicherheit: 🟡 gelb

Geprüft mit VibeSec, soweit es passt: eingeschleuster Code, Pfade, Geheimnisse. Dort gibt es keinen Befund. Der eigene Code schickt keine Daten ins Netz, es gibt kein Konto und keinen Analysedienst; Texte im PDF werden maskiert, und Fotos werden nur in ihrer Ablage gelöscht.

- **Export:** als PDF. Eine Sicherung zum Wiedereinlesen gibt es nicht; mit dem Gerät sind die Antworten weg.
- **Löschen:** „Alles löschen“ entfernt alle gespeicherten Angaben. Drei Schwächen:
  - Schlägt das Löschen fehl, erfährt man es nicht. Dasselbe gilt fürs Speichern.
  - Der Knopf erscheint erst nach der ersten beantworteten Frage. Erinnerungen kann man schon vorher einschalten.
  - Zwischendateien von PDF und Kamera räumt der Code nicht auf.
- **Unverschlüsselt:** Antworten können Religion, Gesundheit und Gewerkschaft verraten. Auf dem Handy können sie auch in Sicherungen landen; das sagt die App offen.
- **Web-Fassung:** Die Antworten liegen im Browser, an einem geteilten PC also für andere lesbar. Andere Seiten unter `themmumi.github.io` teilen sich denselben Speicher. Verschlüsselung hilft im Browser kaum, eine eigene Adresse und ein Hinweis schon.
- **Pakete:** `npm audit` meldet 23 Warnungen, eine davon kritisch (`cross-spawn`). Sie hängt an Entwicklungswerkzeugen. Dass nichts davon in der fertigen App landet, ist wahrscheinlich, aber nicht geprüft.

## 6. Code-Gesundheit: 🟡 gelb

Inhalte, Logik und Oberfläche sind sauber getrennt. Kaum technische Schulden, keine offenen „TODO“. Testabdeckung insgesamt 53 Prozent, sehr ungleich verteilt:

| Teil | Abdeckung (Anweisungen) |
|---|---|
| Fragebogen-Logik (`logik.ts`) | 100 % |
| Speicherung | 94 % |
| Bausteine der Oberfläche | 50 % |
| Alle Bildschirme und `zustand.tsx` | 0 % |

**Was den Ausbau bremst:**

1. **Steuerjahr fest eingebaut:** `zustand.tsx` kennt nur `fragebogen2026`. Ein zweites Jahr geht erst nach einem Umbau. Der Antrag ist fünf Jahre lang möglich, die App hilft aber nur für 2026.
2. **Veröffentlichung ohne Prüfung:** Ein Push auf `main` stellt die Web-Fassung online, ohne dass Tests, Typprüfung oder Lint laufen (`.github/workflows/web.yml`).
3. **Kein Test für den ganzen Weg** vom Start bis zum Ergebnis, auch nicht für „Alles löschen“.
4. **Beträge im Fließtext** machen die Jahrespflege fehleranfällig.

## Top 5 Verbesserungen

Sortiert nach Nutzen für den Anwender. Aufwand: S = klein, M = mittel, L = groß.

| Nr. | Verbesserung | Nutzen | Aufwand | Risiko |
|---|---|---|---|---|
| 1 | **„Mein Formular-Zettel“:** alle passenden Themen nach Formular geordnet, mit Kennzahl, Beilage und Unterlagen, auch im PDF. Vorher auf die Formulare 2026 umstellen und den toten Link ersetzen. | sehr hoch: aus „könnte passen“ wird „dort steht es“ | M | mittel: Er darf nur sagen, wo etwas steht, nie was man einträgt. Anwaltlich mitprüfen lassen. |
| 2 | **Fachliche und rechtliche Prüfung.** Dafür zuerst entscheiden: Geld verdienen ja oder nein, voller Name und Kontakt. | sehr hoch: Erst danach kann man sich auf die Texte verlassen | S für mich, L für dich (Suche, Kosten) | gering; ohne Prüfung ist das Risiko hoch |
| 3 | **Grenzgänger-Lücken schließen:** Lohn ohne L 17, Umrechnung, Mitarbeiterprämie, Gratifikation, Familie, Gewerkschaft. | hoch für Grenzgänger | M | mittel: jede Aussage braucht einen Beleg, einiges ist Fachfrage |
| 4 | (erledigt 22.12.2026) **Fragebogen verständlicher machen:** „Warum fragen wir das?“, ein durchgehender Fortschritt, keine doppelten Fragen bei zwei Ländern. | mittel bis hoch: weniger Abbrüche | M | gering; doppelte Fragen zusammenzulegen braucht sorgfältige Tests |
| 5 | (erste drei Teile erledigt 22.12.2026) **Angaben auf dem Gerät besser schützen:** Fehler beim Speichern und Löschen melden, „Alles löschen“ immer zeigen, Zwischendateien aufräumen, später verschlüsseln und aus Sicherungen ausnehmen. | mittel: Vertrauen bei heiklen Angaben | S für die ersten drei, M für den Rest | Verschlüsselung: Bei einem Fehler wären die Antworten verloren |

**Zu den offenen Punkten aus `STATUS.md`:**

- **Name, Kontakt, Geld:** in Nr. 2. Die Geldfrage kommt zuerst, weil Pflichtangaben und rechtliche Bewertung davon abhängen.
- **Verschlüsselung:** in Nr. 5. Vor den App-Stores wichtig, für die Web-Vorschau nicht.
- **Steueramt St. Gallen:** nicht in den Top 5. Die Seite war auch heute von diesem PC aus nicht erreichbar. Betroffen sind außer der Telefonnummer drei Quellen zur Schweiz. Am besten einmal am Handy über Mobilfunk öffnen.

**Nebenbei, klein, aber sinnvoll** (erledigt 22.12.2026)**:** Tests vor jeder Web-Veröffentlichung laufen lassen und Quellen-Links regelmäßig prüfen (beides S). Mehrere Steuerjahre (L) lohnen sich erst, wenn 2026 fachlich geprüft ist.

## Empfehlung

**Mit Nr. 1 anfangen, in zwei Schritten:**

1. Formularangaben auf 2026 umstellen, toten Link ersetzen, das FinanzOnline-Versprechen auf dem Startbildschirm anpassen.
2. Danach den Formular-Zettel für Ergebnis und PDF bauen.

**Warum:**

- Hier steht die einzige rote Ampel, und die Daten sind für 23 Themen schon da.
- Der Zeitpunkt passt: Die Jahreslohnzettel sind meist erst Ende Februar beim Finanzamt, ab dann wird die App für 2026 gebraucht.
- Die Fachperson prüft dann gleich den Stand 2026 und nicht den alten.

**Gleichzeitig kannst du** Nr. 2 anstoßen, denn die Suche nach einer Fachperson dauert vermutlich am längsten.

## Was ich nicht sicher weiß

Alles hier braucht eine amtliche Quelle, bevor es in die App kommt.

| Offene Frage | Wo nachsehen | Stand heute |
|---|---|---|
| Gelten die übrigen Kennzahlen (154, 158, 169, 187, 377, 439, 544, 717, 719, 722, 730) auch für 2026? | Formulare L 1, L 1ab und L 1i für 2026, Kennzahlen-Liste des Finanzministeriums | belegt nur für 2025 |
| Sind L 1, L 1i und L 17 für 2026 schon als Formular da? | formulare.bmf.gv.at | nicht geklärt, die Adressen liefern nur eine Webseite statt des PDFs |
| Welche Kennzahl gilt für den Lohn ohne L 17? | L 1i für 2026, Steuerbuch | nur in der eigenen Recherche, Stand 2025 |
| Welcher Betrag gilt 2026 als Grenze der Pflichtveranlagung? | Finanzministerium, § 41 EStG im RIS | Finanzministerium 14.769 Euro, oesterreich.gv.at 14.517 Euro (laut Prüfbericht vom 17.11.2026) |
| Gelten Alleinverdiener-, Alleinerzieher- und Unterhaltsabsetzbetrag bei Auslandslohn gleich? | § 33 EStG im RIS, Lohnsteuerrichtlinien | nicht geprüft |
| Wie wird die Mitarbeiterprämie bei Grenzgängern behandelt? | L 17a für 2026, § 124b Z 478 EStG | nur im L 17a gelesen |
| Wie ist der Weg durch FinanzOnline? | Anleitung des Finanzministeriums oder ein echter Zugang, den nur du öffnen kannst | nicht belegt |
| Homeoffice, private Krankenversicherung und acht weitere Fachfragen | Fachperson | siehe `docs/pruefung-fachlich.md` |
| Stimmen die Angaben zu St. Gallen noch? | sg.ch | nicht erreichbar, Stand 13.12.2026 |

Dass eine Quelle erreichbar ist, heißt nicht, dass ihr Inhalt gleich geblieben ist. Das wurde hier nicht verglichen.
