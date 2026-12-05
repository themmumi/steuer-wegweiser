# Rechtliche Durchsicht (17.11.2026)

**Was das ist:** eine Durchsicht der App gegen den Wortlaut der einschlägigen Gesetze im Rechtsinformationssystem des Bundes (RIS, Fassung vom 17.11.2026), durchgeführt von Claude.

**Was das nicht ist:** Rechtsberatung oder eine anwaltliche Prüfung. Gelesen wurden einzelne Paragraphen, keine Rechtsprechung und keine Kommentare. Wo das Gesetz schweigt, steht unten „offen“ – diese Punkte kann nur eine Anwältin oder ein Anwalt klären.

## 1. Grenze zur Steuerberatung (Wirtschaftstreuhandberufsgesetz 2017)

**Wortlaut.** § 2 Abs. 1: Den Steuerberatern „ist es vorbehalten“, unter anderem „die Beratung und Hilfeleistung auf dem Gebiet des Abgabenrechts“ (Z 1) und „die Vertretung in Abgabe- und Abgabestrafverfahren“ (Z 4) auszuüben. § 124 Abs. 1 Z 1: Wer eine dieser Tätigkeiten „anbietet“, ohne die Berechtigung zu besitzen, begeht eine Verwaltungsübertretung mit Geldstrafe bis zu 20.000 Euro. § 4 nennt Ausnahmen (z. B. Rechtsanwälte, Notare, Behörden); Software, Verlage oder allgemeine Information kommen darin nicht vor.

**Was die App tut, gemessen daran:**

| Merkmal der App | Einschätzung |
|---|---|
| Allgemeine Texte mit amtlichen Quellen | wie ein Ratgeber; unkritisch |
| Fragen mit Ja/Nein und daraus eine Themenliste „könnte in Frage kommen“ | **die heikelste Stelle.** Die App filtert allgemeine Information nach Angaben der Person. Sie beurteilt nichts und rechnet nichts. Ob das schon „Hilfeleistung“ ist, sagt das Gesetz nicht |
| Abschnitt „Das sollten Sie beachten“ bei mehreren Arbeitgebern | Hinweis auf eine mögliche Pflicht, im Konjunktiv; vertretbar, aber näher am Einzelfall als der Rest |
| Kein Einreichen, kein Ausfüllen, keine Zugangsdaten, kein Betrag, kein Chat | hält klar Abstand zu Vertretung und Erstellung der Erklärung |
| Geplante FinanzOnline-Wegweiser | „wo ein Feld ist“ ist Bedienhilfe; „was Sie dort eintragen sollen“ wäre Hilfeleistung. Beim Schreiben darauf achten |

**In der App umgesetzt:**

- Ein Test verbietet in allen Erklärtexten die persönliche Anrede („Sie“, „Ihr“) und Empfehlungen („am besten“, „sollten Sie“). Bisher waren nur einige Formulierungen wie „Sie können … absetzen“ verboten.
- Die Empfehlung „lohnt es sich, die anderen Themen durchzugehen“ im Thema „Mehrere Arbeitgeber“ ist gestrichen.
- Der Bildschirm „Über diese App“ sagt ausdrücklich: Das Ergebnis zeigt nur Themen, die eine Rolle spielen könnten; ob etwas gilt, entscheidet das Finanzamt.

**Offen (nur anwaltlich zu klären):**

- Ob ein Fragebogen mit persönlicher Themenliste unter § 2 Abs. 1 Z 1 fällt. Dazu wurde keine Rechtsprechung gelesen; §§ 5 bis 7 des Gesetzes ebenfalls nicht.
- Ob der Titel „Geld vom Finanzamt zurückholen“ als Zusage oder als irreführende Werbung verstanden werden kann.
- Wie der Rechtsstreit um Taxefy ausgegangen ist und was daraus für Selbsthilfe-Apps folgt.

## 2. Offenlegung und Impressum

**Wortlaut.** Mediengesetz § 25 Abs. 1: Der Medieninhaber jedes periodischen Mediums hat bestimmte Angaben zu veröffentlichen, auf einer Website „ständig leicht und unmittelbar auffindbar“. § 25 Abs. 5: Nur Name, gegebenenfalls Unternehmensgegenstand und Wohnort genügen, wenn das Medium keinen „über die Darstellung des persönlichen Lebensbereichs oder die Präsentation des Medieninhabers hinausgehenden Informationsgehalt“ hat. E-Commerce-Gesetz § 5 Abs. 1: Ein Diensteanbieter muss Name, geografische Anschrift und eine E-Mail-Adresse angeben; „Dienst der Informationsgesellschaft“ ist nach § 3 Z 1 ein „in der Regel gegen Entgelt“ bereitgestellter Dienst.

**Einschätzung:**

- Die App informiert über Steuern. Die Erleichterung des § 25 Abs. 5 passt deshalb vermutlich nicht; nötig wären dann auch die Angaben zur grundlegenden Richtung. Das ist eine Folgerung aus dem Wortlaut, keine gesicherte Auskunft.
- Das Wort „App“ kommt im Mediengesetz nicht vor. Die Wirtschaftskammer geht in ihren Merkblättern davon aus, dass die Pflichten auch für Apps gelten.
- Ob § 5 E-Commerce-Gesetz gilt, hängt davon ab, ob die App Geld einbringen soll (Kaufpreis, Werbung, Spenden). Das ist laut Plan noch offen.

**In der App umgesetzt:** Der Bildschirm „Über diese App“ hat den Abschnitt „Wer hinter der App steht“ mit Name, Ort, Kontakt, Zweck und grundlegender Richtung. Die Angaben stehen in `src/inhalte/anbieter.ts`. Name, Ort und Kontakt sind leer und zeigen „Wird vor der Veröffentlichung ergänzt“.

**Braucht eine Entscheidung von dir:**

- Name und Wohnort für die Offenlegung.
- Ob die App Geld einbringen soll. Wenn ja: volle Anschrift und E-Mail-Adresse statt nur Wohnort.

## 3. Datenschutz

Die Datenschutz-Grundverordnung wurde nicht im Wortlaut gelesen. Die Einschätzung aus dem Plan (Abschnitt 4) bleibt: Weil alle Antworten auf dem Gerät bleiben, verarbeitest du als Anbieter keine Daten der Nutzer.

**In der App geprüft (im Code):**

- Kein Netzwerkzugriff mit Nutzerdaten: Der Code enthält keinen Aufruf an einen Server. Die einzige Verbindung nach außen ist das Öffnen einer Quelle im Browser.
- Keine Analyse- oder Absturzdienste in `package.json`.
- Speicherung nur über AsyncStorage, ein Eintrag pro Steuerjahr, löschbar über „Alles löschen“.

**In der App umgesetzt:** Abschnitt „Ihre Daten“ auf dem Bildschirm „Über diese App“ (nur auf dem Gerät, kein Konto, kein Server, Löschen, Links, Sicherungen).

**Offen:**

- **Die Antworten liegen unverschlüsselt auf dem Gerät.** Sie können Rückschlüsse auf Religion (Kirchenbeitrag), Gesundheit (Krankheit, Behinderung) und Gewerkschaft zulassen. Verschlüsselte Ablage und der Ausschluss aus Geräte-Sicherungen sind nicht gebaut.
- Ob Sicherungen in iCloud oder bei Google die Antworten tatsächlich enthalten, wurde nicht geprüft; der Text in der App sagt deshalb nur „können enthalten sein“.
- Die App-Stores verlangen eine Datenschutzerklärung unter einer Internet-Adresse. Dafür braucht es eine Website.
- Für Entwicklung und Test läuft die App über Expo Go; dabei fallen bei Expo Daten über dich als Entwickler an, nicht über Nutzer. Ein späterer Bau über Expo-Dienste (EAS) ist neu zu bewerten.

## 4. Haftung und Gewähr

**In der App umgesetzt:** „Keine Gewähr“ steht jetzt auf dem Hinweis-Bildschirm beim ersten Start und dauerhaft unter „Über diese App“, zusammen mit dem Stand der Inhalte (Steuerjahr, Datum des Quellenabgleichs, Zahl der fachlich geprüften Texte). Der Plan verlangte, dass diese Hinweise dauerhaft erreichbar sind; bisher gab es sie nur beim ersten Start.

**Offen:** Ein Haftungsausschluss schützt gegenüber Verbrauchern nur begrenzt. Wie weit, wurde nicht geprüft (Konsumentenschutzgesetz nicht gelesen). Der wirksamste Schutz bleibt die fachliche Prüfung der Texte.

## 5. Nicht geprüft

- Barrierefreiheitsgesetz (ob die App darunter fällt),
- Regeln der App-Stores für Finanz- und Steuer-Apps,
- Marken- und Namensrecht (Arbeitstitel „Steuer-Wegweiser“, Nennung von „FinanzOnline“ und „ID Austria“),
- Rechtsprechung zu allen Punkten.

## Was eine Anwältin oder ein Anwalt braucht

- diesen Bericht und Abschnitt 3 des Plans,
- die App zum Durchklicken oder Bildschirmfotos von Start, Hinweis, Kurz-Check, einer Frage, Ergebnis, einer Themenseite und „Über diese App“,
- die Entscheidung, ob die App Geld einbringen soll.

Die drei Fragen mit dem größten Gewicht: Ist die persönliche Themenliste zulässig? Welche Offenlegung ist nötig? Reicht der Datenschutz-Text?
