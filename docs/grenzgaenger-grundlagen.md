# Fachliche Grundlagen: Grenzgänger AT ↔ LI/CH

Stand: 12.12.2026. Recherche von Claude mit amtlichen und halbamtlichen Quellen. **Keine Rechtsberatung, kein Ersatz für die fachliche Prüfung.** Jede Aussage, die in die App kommt, wird nach den Regeln in `CLAUDE.md` noch einmal mit Zitat aus einer amtlichen Quelle belegt (`quellenAbgleichAm`), `geprueftAm` setzt nur eine Fachperson.

Sicherheit: **hoch** = Behörde oder Gesetz/Gericht gelesen · **mittel** = Behörde nur im Suchauszug oder halbamtlich (AK, WKO) · **niedrig** = Sekundärquelle oder eigene Ableitung.

**Nachgezogen am 21.12.2026:** Beim Schreiben der App-Texte (13.12.2026) wurden die Aussagen im Wortlaut der amtlichen Quellen nachgelesen. Was sich dabei gegenüber der ersten Recherche geändert hat, steht unten bei der jeweiligen Lage mit „*Beleg 13.12.*“. Die gelesenen Seiten stehen mit Adresse in `src/inhalte/2026/grenzgaenger/quellen.ts`.

## Die fünf Lagen (Pfade)

| Pfad | Wohnsitz | Arbeitsort | Wer besteuert den Lohn? | Sicherheit |
|---|---|---|---|---|
| A | Österreich | Österreich | Österreich (bisherige App) | – |
| B-LI | Österreich | Liechtenstein | Österreich (Grenzgängerregel Art. 15 Abs. 4 DBA AT–LI), LI behält 4 % ein, AT rechnet an | hoch |
| B-CH | Österreich | Schweiz | Schweiz (Quellensteuer nach Kantonstarif) **und** Österreich mit **Anrechnung** der Schweizer Steuer (Art. 23 Abs. 2 DBA AT–CH); kein Grenzgängerstatus | hoch |
| C-LI | Liechtenstein | Österreich | Liechtenstein (Grenzgängerregel); in AT lohnsteuerfrei mit Grenzgängerbestätigung | mittel |
| C-CH | Schweiz | Österreich | Österreich als Tätigkeitsstaat (beschränkt steuerpflichtig, Lohnsteuer); Schweiz berücksichtigt nach eigenem Recht | mittel |

Nicht abgedeckt (Kurz-Check-Hinweis bleibt): Deutschland, Italien, andere Länder, Wochenaufenthalter, Selbständige, öffentlich-rechtliche Arbeitgeber in LI (eigene DBA-Regel, Art. 19), Entsendungen.

## B-LI: Wohnsitz Österreich, Arbeit in Liechtenstein

**Steuern**
- Grenzgänger = arbeitstäglich pendeln, Wohnsitz und Arbeitsort in Grenznähe. Besteuerung im Wohnsitzstaat Österreich; LI darf 4 % Quellensteuer erheben, die in AT angerechnet wird. Gilt nicht für öffentlich-rechtliche Arbeitgeber in LI (Art. 19). Quellen: BMF Persönliche Steuerpflicht; BFG/UFS-Entscheidungen zu Art. 15 Abs. 4 und 23 Abs. 2 DBA-LI; LLV Merkblatt Quellensteuer. *hoch*
- Eine genaue Kilometer-Grenze für „Nähe der Grenze“ ist für LI nicht festgelegt (anders als DE: 30 km). Homeoffice- und Nichtrückkehrtage: für LI keine dauerhafte Toleranzregel gefunden (nur COVID-Konsultationsvereinbarung). → **offene Fachfrage**. *niedrig*
- **Pflichtveranlagung:** Der LI-Arbeitgeber zieht keine österreichische Lohnsteuer ab → Veranlagung ist durchzuführen. Formulare: **L 1** + **L 1i** (Einkünfte ohne Lohnsteuerabzug; Kz 359/453, anrechenbare Steuer Kz 377) und **L 17** (Lohnausweis; anrechenbare Steuer Kz 358). Bei 13./14. Bezug ist das L 17 jedenfalls einzureichen; der begünstigte Steuersatz für Sonderzahlungen gilt nur mit vollständig ausgefülltem L 17. Quelle: BMF „Einkünfte aus nichtselbständiger Arbeit mit Auslandsbezug“; BMF Steuerbuch 2026 (Kapitel L 1i). *hoch*
- **Frist Pflichtveranlagung:** 30. April (Papier) bzw. 30. Juni (FinanzOnline) des Folgejahres. Quelle: BMF Arbeitnehmerveranlagung Überblick; oesterreich.gv.at. *hoch*
- **Vorauszahlungen:** Nach einer Nachzahlung setzt das Finanzamt Vorauszahlungen fest (§ 45 EStG; Termine 15.2., 15.5., 15.8., 15.11.). Antrag auf Herabsetzung bis 30. September möglich (AK). LI-Arbeitgeber können eine „Steueranzahlung an das Finanzamt“ vom Lohn abziehen (Feld im LLV-Beiblatt für österreichische Grenzgänger) – **Ablauf offen**. *mittel*
- **Werbungskosten speziell für Grenzgänger:** § 16 Abs. 1 Z 4 lit. g EStG: Beiträge von Grenzgängern zu einer in- oder ausländischen **gesetzlichen** Krankenversicherung; lit. h: Beiträge zu **ausländischen Pensionskassen** aufgrund gesetzlicher Verpflichtung. Quelle: RIS EStG § 16. *hoch* · Ob **private** Krankenversicherung (bei Befreiung von der LI-Pflicht) Werbungskosten sind, ist strittig (BFG-Entscheidung „Private Krankenversicherung bei einem Grenzgänger als Werbungskosten“) → **offene Fachfrage**. *niedrig*
- Pendlerpauschale/Pendlereuro: über die Veranlagung (kein L 34 beim ausländischen Arbeitgeber). *Beleg 13.12.:* Es ist egal, ob Wohnung oder Arbeitsstätte im Ausland liegt; das Pauschale steht für die gesamte Strecke zu, auch Grenzgängern. Der Pendlerrechner gilt nur innerhalb Österreichs, für die Strecke über die Grenze ist das Formular L 33 zu verwenden (Lohnsteuerrichtlinien Rz 252, mit VwGH 2004/15/0102). *hoch*
- **Pensionskasse bei Austritt:** Einmalauszahlung (Freizügigkeitsleistung) – § 124b Z 53 EStG (ein Drittel steuerfrei) ist bei Auszahlung über Freizügigkeitskonto umstritten, viele BFG-Verfahren. In der App nur: „Fachfrage, Beratung holen“. *mittel*

**Krankenversicherung**
- Pflicht in LI (obligatorische Krankenpflegeversicherung). Befreiung auf Antrag, wenn in AT gesetzlich oder gleichwertig versichert (ÖGK-Selbstversicherung oder private Versicherung mit Bestätigung). Antrag **innerhalb von 3 Monaten** ab Beginn der Versicherungspflicht ans Amt für Gesundheit; **nicht widerrufbar außer bei Arbeitgeberwechsel**. Quelle: LLV Merkblatt/Antrag, LLV-Seite „Grenzgänger aus Österreich“. *hoch*
- ÖGK-Selbstversicherung: Beitrag 2026 laut oesterreich.gv.at (Betrag nur in Erklärtext mit Quelle). *hoch*

**Sozialversicherung, Familie, Arbeitslosigkeit**
- Sozialversicherung grundsätzlich im Beschäftigungsstaat (VO 883/2004 im EWR). Homeoffice im Wohnstaat: Rahmenübereinkommen seit 1.7.2023 (unter 50 % Telearbeit, auf Antrag/A1) – AT, LI, CH haben unterzeichnet. Gilt nur für Sozialversicherung, nicht für Steuer. *mittel*
- **Familienbeihilfe:** LI (Beschäftigungsstaat) vorrangig mit Kinderzulage; Österreich zahlt **Ausgleichszahlung** (Differenz, Formular Beih38, Antrag zuerst im vorrangigen Staat). LI-Kinderzulage endet mit 18 – dann kann AT vorrangig werden. Quelle: Bundeskanzleramt, oesterreich.gv.at, VwGH Ra 2015/16/0089. *hoch*
- Familienbonus Plus setzt Familienbeihilfe voraus – gilt die Ausgleichszahlung? *Beleg 13.12.:* Ja. Laut Steuerbuch 2026 gilt eine Ausgleichs- oder Differenzzahlung auch als Bezug von Familienbeihilfe. Wohnt das Kind in Österreich, reicht es, dass die Voraussetzungen für die Ausgleichszahlung dem Grunde nach erfüllt sind. *hoch*
- **Arbeitslosigkeit:** Grundsätzlich im Wohnstaat (AMS) mit Nachweis PD U1 aus LI. Zusätzlich gibt es ein **Abkommen AT–LI über Arbeitslosenversicherung (BGBl. 1982/76)** mit Sonderregel für Grenzgänger → Ablauf beim AMS klären. *mittel*

## B-CH: Wohnsitz Österreich, Arbeit in der Schweiz

**Steuern**
- Seit dem Änderungsprotokoll 2006 kein Grenzgängerstatus im DBA AT–CH. Der Arbeitgeber zieht Quellensteuer nach dem ordentlichen Tarif des Kantons ab (je nach Kanton, Zivilstand, Kindern). Österreich besteuert als Wohnsitzstaat und **rechnet die Schweizer Steuer an** (Art. 23 Abs. 2 DBA-CH), höchstens bis zur österreichischen Steuer auf diese Einkünfte. Quellen: Kanton TG Steuerpraxis StP 114 Nr. 3 (2026); Bundesrat 2013; VwGH Ra 2018/15/0007; WKO DBA Schweiz; AK „Steuerliche Regelungen bei Auslandseinkünften 2026“. *hoch*
- **Achtung, alte Infos im Netz:** EAS 2158 (2002: max. 3 % CH-Steuer, Grenzgängerstatus) ist überholt.
- Formulare in AT: L 1 + L 1i (anrechenbare ausländische Steuer) + L 17 bei Sonderzahlungen. Pflichtveranlagung, wenn Auslandseinkünfte ohne Lohnsteuerabzug über 730 € und Einkommen über der Grenze (AK 2026). *mittel*
- **Schweiz – nachträgliche ordentliche Veranlagung (NOV):** Im Ausland ansässige Arbeitnehmer können für jede Steuerperiode **bis 31. März** des Folgejahres eine NOV beantragen, wenn mindestens 90 % des Welteinkommens in der Schweiz steuerbar sind („Quasi-Ansässigkeit“); sonst ersetzt die Quellensteuer die Veranlagung, nachträgliche Abzüge (z. B. Säule 3a) gibt es nicht. Verwirkungsfrist. Quellen: Kanton SG Information Quellenbesteuerung; Kanton SO; Kanton TG StP 113 Nr. 1. *hoch* · Ob sich das für AT-Wohnsitz mit Anrechnung überhaupt lohnt → **offene Fachfrage**.
- **DBA-Revision AT–CH:** Änderungsprotokoll (Einigung April 2026, Ministerrat 1.7.2026, Ratifikation läuft) weitet die Anrechnungsmethode aus; materiell frühestens ab 1.1.2028. → Beobachtungspunkt für die Jahrespflege. *mittel* · *Beleg 13.12.:* Am 30. Juli 2026 in Wien unterzeichnet; das BMF rechnet mit dem Inkrafttreten am 1. Jänner 2028, beide Gesetzgeber müssen noch zustimmen (BMF-Pressemeldung und SIF, 30.7.2026). Zu Telearbeit steht auf beiden Seiten nichts; das SIF nennt nur das Verfahren zur Durchsetzung von Steueransprüchen auf Löhne von Grenzgängern. *hoch*
- Homeoffice in AT: keine besondere Steuerregel für Grenzgänger mit Wohnsitz AT (KMU-Portal Bund, Stand 2023) → Homeoffice-Tage in AT sind in AT zu besteuern. Details → **offene Fachfrage**. *mittel*

**Krankenversicherung**
- Grundsätzlich KVG-Pflicht in der Schweiz. Grenzgänger mit Wohnsitz AT haben ein **Optionsrecht**: Befreiung beim Kanton **innerhalb von 3 Monaten** (ab Arbeitsbeginn bzw. Ausstellung der Grenzgängerbewilligung, je Kanton), **unwiderruflich**, solange ohne Unterbruch in CH gearbeitet wird. Familienangehörige folgen der Wahl (Sonderregel bei neuen Familienangehörigen). Quellen: BAG; Kanton BE, ZH, SG, AI (Formulare); kvg.org. *hoch* · *Beleg 13.12.:* Das BAG beschreibt das Recht für Personen mit EU-Staatsangehörigkeit. Für andere → **offene Fachfrage**.
- Mit KVG-Versicherung: Formular S1 an die ÖGK für Behandlung in AT. *mittel*

**Sozialversicherung, Familie, Arbeitslosigkeit**
- AHV/IV/EO/ALV und berufliche Vorsorge (BVG) in CH. Arbeitslosigkeit: Antrag im Wohnstaat (AMS), Nachweis **PD U1** aus der Schweiz. Quellen: Kanton ZH, BL; EU-Kommission. *hoch*
- Familienzulagen: CH als Beschäftigungsstaat vorrangig, AT Ausgleichszahlung (wie LI). *mittel*
- Pensionskasse: wie LI, § 124b Z 53 EStG strittig bei Freizügigkeitskonto. *mittel*

## C-LI: Wohnsitz Liechtenstein, Arbeit in Österreich

- Besteuerung im Wohnsitzstaat Liechtenstein (Grenzgängerregel). Der österreichische Arbeitgeber zieht keine Lohnsteuer ab, wenn eine Grenzgängerbestätigung der LI-Steuerverwaltung und Nachweise des täglichen Pendelns vorliegen; sonst voller Abzug und Rückzahlungsantrag. Lohnnebenkosten (DB, DZ, KommSt) fallen trotzdem an. Quellen: WKO „Steuerliche Besonderheiten bei der Beschäftigung von ausländischen Grenzgängern“ (Stand 1.1.2026); BMF Persönliche Steuerpflicht. *mittel* · *Beleg 13.12.:* Das Abkommen erlaubt dem Arbeitsland höchstens 4 % (Art. 15 Abs. 4). Laut Lohnsteuerrichtlinien Rz 6 und 12 und oesterreich.gv.at kommt es für diese Grenzgänger zu keiner Besteuerung in Österreich. *hoch* · Die Grenzgängerbestätigung ist nur über die WKO belegt und steht deshalb nicht als eigene Aussage in der App. · *Beleg 21.12.:* Art. 15 Abs. 4 im RIS neu gelesen (Fassung vom 21.12.2026, zuletzt geändert durch BGBl. III Nr. 8/2017): Das Arbeitsland ist „berechtigt“, höchstens vier vom Hundert an der Quelle einzuheben. Rz 6 und 12 der Lohnsteuerrichtlinien (Fassung 18.12.2025) und oesterreich.gv.at (1.1.2026) sagen: keine Besteuerung in Österreich. Die WKO (1.1.2026) beschreibt einen Abzug bis 4 %. Die App nennt beides; welche Praxis gilt → **offene Fachfrage**.
- Sozialversicherung in AT (ASVG). Krankenversicherung: Pflicht in AT; ob die LI-Wohnsitzpflicht dann entfällt → **offene Fachfrage**. *niedrig*
- Steuererklärung in LI: die App erklärt nur, dass sie in LI läuft (Verweis LLV), nicht wie. *–*

## C-CH: Wohnsitz Schweiz, Arbeit in Österreich

- Beschränkt steuerpflichtig in AT, Lohnsteuer durch den Arbeitgeber. **Antragsveranlagung** möglich (5 Jahre); dabei wird der Bemessungsgrundlage ein Betrag hinzugerechnet (2026: 11.077 €). Außergewöhnliche Belastungen nicht absetzbar. Quellen: BMF Persönliche Steuerpflicht; AK 2026. *hoch*
- **Option auf unbeschränkte Steuerpflicht** (§ 1 Abs. 4 EStG) mit L 1i und **E 9**, wenn mindestens 90 % der Einkünfte in AT oder ausländische Einkünfte höchstens 13.539 € (2026). Voraussetzung EU/EWR-Staatsangehörigkeit oder DBA-Diskriminierungsverbot *Beleg 13.12.:* Die Lohnsteuerrichtlinien (Rz 7 und 7a, Fassung vom 31.1.2025) nennen die Schweiz ausdrücklich unter den Ländern mit einem solchen Abkommen. *hoch*
- Sozialversicherung und Krankenversicherung in AT; Befreiung von der KVG-Pflicht am Wohnort → **offene Fachfrage**. *niedrig*
- Steuererklärung in der Schweiz (AT-Lohn dort freigestellt bzw. satzbestimmend) – nur Verweis auf kantonales Steueramt. *niedrig*

## Bestehende Angebote (Abgrenzung)

- **grenzgaengerinfo.at** (seit Mai 2026, betrieben von einem Versicherungsmakler in Rankweil): Artikel zu Arbeitnehmerveranlagung, Quellensteuer CH, KVG/ÖGK, Homeoffice, Brutto-Netto-Rechner, Erstgespräche. Web, keine App; Ziel Beratung/Vermittlung. Unser Unterschied: neutral, ohne Vermittlung, persönlicher Pfad mit Fristen und Erinnerungen, Liechtenstein und Einpendler, alles auf dem Gerät.
- AK Vorarlberg macht laut eigener Angabe keine Arbeitnehmerveranlagung für Grenzgänger (siehe `src/inhalte/anlaufstellen.ts`).
- Grenzgängerverband Vorarlberg (Verein, seit 1959): Interessenvertretung, Beratung für Mitglieder.
- Behörden-Merkblätter (LLV, BMF, BAG, Kantone): richtig, aber verstreut.

## Quellen (Auswahl)
- BMF: https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/lohnsteuer-mit-auslandsbezug/einkuenfte-nichtselbststaendige-arbeit-mit-auslandsbezug.html · https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/allgemeines-zur-lohn-und-einkommenssteuer/persoenliche-steuerpflicht.html · https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/verfahren-arbeitnehmerinnenveranlagung/arbeitnehmerinnenveranlagung.html · Steuerbuch 2026: https://www.bmf.gv.at/dam/jcr:436f8c01-38e0-41bf-b904-c0e62a862bf1/251117_Steuerbuch2026_DE_BF.pdf
- oesterreich.gv.at Grenzgänger (inbound): https://www.oesterreich.gv.at/de/themen/arbeit_beruf_und_pension/arbeitnehmerveranlagung/einkommensteuerrechtliche-regelungen-fuer-grenzgaenger-nach-oesterreich · Selbstversicherung KV: https://www.oesterreich.gv.at/de/themen/gesundheit/selbstversicherung_in_der_krankenversicherung · Familienleistungen EU: https://www.oesterreich.gv.at/de/themen/familie_und_partnerschaft/finanzielle-unterstuetzungen/Grenz%C3%BCberschreitende-Familienleistungen-in-der-EU
- Bundeskanzleramt Familienbeihilfe grenzüberschreitend: https://www.bundeskanzleramt.gv.at/agenda/familie/familienbeihilfe/familienbeihilfe-kinder-staendigen-aufenthalts-in-eu-ewr-ch/allgemeine-info-zu-grenzueberschreitenden-sachverhalten.html
- RIS EStG § 16: https://ris.bka.gv.at/Dokumente/Bundesnormen/NOR40274823/NOR40274823.pdf · § 102: https://www.ris.bka.gv.at/Dokumente/Bundesnormen/NOR40265482/NOR40265482.pdf
- VwGH Anrechnung CH: https://www.ris.bka.gv.at/Dokumente/Vwgh/JWT_2018150007_20200518J00/JWT_2018150007_20200518J00.html · TG Steuerpraxis: https://steuerpraxis.tg.ch/steuerpraxis/2026-01/stp-114-nr-3-quellenbesteuerung-von-grenzgangerinn · WKO DBA Schweiz: https://www.wko.at/steuern/doppelbesteuerungsabkommen-schweiz · DBA-Revision: https://www.icon.at/news/detail/dba-schweiz-umfassende-revision-ante-portas-07-09-2026
- AK Auslandseinkünfte 2026: https://wien.arbeiterkammer.at/service/broschueren/steuerundgeld/AK_Steuerliche_Regelungen_bei_Auslandseinkuenften_2026.pdf
- LLV: KV-Befreiung https://llv.li/en/individuals/job-and-workplace/insurance/border-crossers-from-oesterreich · Antrag/Merkblatt https://archiv.llv.li/files/ag/antrag-und-merkblatt-auf-befreiung-at-grenzganger_20210531.pdf · Beiblatt AT-Grenzgänger https://llv.li/servicekonto/steuerverwaltung/oesterreichische-arbeitnehmer-in-liechtenstein-grenzgaenger-beiblatt.pdf · Merkblatt Quellensteuer https://www.llv.li/servicekonto/steuerverwaltung/quellensteuer-lohnsteuer-unselbstaendige-taetigkeit-und-ersatzeinkuenfte-merkblatt.pdf · PD U1 https://llv.li/en/individuals/job-and-workplace/job-loss-and-search/pdu-forms · Homeoffice https://www.llv.li/en/company/tax-duties-insurance/compulsory-social-security/exception-agreement-for-telework-across-boundaries-homeoffice-
- Schweiz: BAG Grenzgänger KV https://www.bag.admin.ch/de/krankenversicherung-grenzgaengerinnen-und-grenzgaenger-in-der-schweiz · Kanton BE Infoblatt https://www.asv.dij.be.ch/content/dam/asv_dij/dokumente/de/kvg-obligatorium/Informationsblatt%20f%C3%BCr%20Grenzg%C3%A4nger%20ab%201.1.2022_de.pdf · Kanton SG Quellensteuer https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html · NOV SO https://so.ch/services/nachtraegliche-ordentliche-veranlagung-beantragen/ · PD U1 ZH https://www.zh.ch/de/wirtschaft-arbeit/stellensuche-arbeitslosigkeit/beratung-vermittlung/grenzueberschreitende-stellensuche-eu-efta-ch/beantragen-pd-u1-formular.html · Homeoffice KMU https://www.kmu.admin.ch/de/homeoffice-bei-grenzgaengern
- WKO Grenzgänger inbound: https://www.wko.at/steuern/steuerliche-besonderheiten-beschaeftigung-grenzgaenger
- AMS EWR/CH: https://www.ams.at/arbeitsuchende/arbeitslos-was-tun/geld-vom-ams/arbeitslosengeld-notstandshilfe-und-arbeitslosenversicherung-in-einem-ewr-land-
