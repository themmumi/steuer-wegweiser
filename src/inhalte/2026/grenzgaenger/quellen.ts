import type { Pfad, Quelle } from '@/fragebogen/typen';

/**
 * Quellen der Grenzgänger-Inhalte. Alle am 13.12.2026 gelesen und mit den Texten
 * in diesem Ordner verglichen.
 */
export const ABGLEICH = '2026-12-13';

/** Texte zur Steuer der Einpendler aus Liechtenstein, am 21.12.2026 neu gelesen. */
export const ABGLEICH_C_LI = '2026-12-21';

/** Familie und Gewerkschaft bei Lohn aus dem Ausland, am 22.12.2026 gelesen. */
export const ABGLEICH_FAMILIE = '2026-12-22';

/** Wohnen in Österreich, arbeiten in Liechtenstein oder der Schweiz. */
export const AUSPENDLER: readonly Pfad[] = ['B-LI', 'B-CH'];
/** Wohnen in Liechtenstein oder der Schweiz, arbeiten in Österreich. */
export const EINPENDLER: readonly Pfad[] = ['C-LI', 'C-CH'];

// Das L 17 für 2026 (Version vom 06.07.2026) am 21.12.2026 abgeglichen. Das L 1i für 2026 war
// noch nicht erschienen; seine Angaben gelten deshalb als ungeprüft (Stand 2025). Die Kennzahlen
// 544, 187, 154 und 377 stehen gleich in der Kennzahlenliste für 2026 (`KENNZAHLEN_LISTE_2026`),
// die Punkte des Formulars aber nicht; deshalb bleibt die Markierung.
export const STAND_L1I = 'Formular L 1i für 2025';
export const STAND_L17 = 'Formular L 17 für 2026';

export const STEUERBUCH: Quelle = {
  titel: 'Finanzministerium: Das Steuerbuch 2026 (Kapitel Auslandsbezug, mit Muster des L 1i)',
  url: 'https://www.bmf.gv.at/dam/jcr:436f8c01-38e0-41bf-b904-c0e62a862bf1/251117_Steuerbuch2026_DE_BF.pdf',
};
export const BMF_AUSLAND: Quelle = {
  titel: 'Finanzministerium: Einkünfte aus nichtselbständiger Arbeit mit Auslandsbezug',
  url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/lohnsteuer-mit-auslandsbezug/einkuenfte-nichtselbststaendige-arbeit-mit-auslandsbezug.html',
};
export const BMF_VERANLAGUNG: Quelle = {
  titel: 'Finanzministerium: Arbeitnehmerveranlagung – Überblick',
  url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/verfahren-arbeitnehmerinnenveranlagung/arbeitnehmerinnenveranlagung.html',
};
export const BMF_STEUERPFLICHT: Quelle = {
  titel: 'Finanzministerium: Persönliche Steuerpflicht',
  url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/allgemeines-zur-lohn-und-einkommenssteuer/persoenliche-steuerpflicht.html',
};
export const BMF_RUECKERSTATTUNG: Quelle = {
  titel: 'Finanzministerium: Rückerstattung österreichischer Abzugsteuer',
  url: 'https://www.bmf.gv.at/themen/steuern/internationales-steuerrecht/rueckerstattung/rueckerstattung-oesterreichischer-abzugsteuer.html',
};
export const BMF_DBA_SCHWEIZ_NEU: Quelle = {
  titel: 'Finanzministerium: Österreich und die Schweiz besiegeln Doppelbesteuerungsabkommen',
  url: 'https://www.bmf.gv.at/presse/pressemeldungen/2026/juli-2026/dba-schweiz.html',
};
export const SIF_DBA_NEU: Quelle = {
  titel: 'Schweizer Finanzdepartement: Änderungsprotokoll mit Österreich unterzeichnet',
  url: 'https://www.sif.admin.ch/en/switzerland-austria-protocol-dta',
};
export const L17: Quelle = {
  titel: 'Finanzministerium: Formular L 17 für 2026',
  url: 'https://formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfs/2026/L17.pdf?open=download',
};
export const L17A: Quelle = {
  titel: 'Finanzministerium: Ausfüllhilfe L 17a für 2026',
  url: 'https://formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfd/2026/L17a.pdf',
};
/** Das L 1i für 2025, solange das für 2026 nicht erschienen ist. Gelesen am 21.12.2026. */
export const L1I_2025: Quelle = {
  titel: 'Finanzministerium: Beilage L 1i für 2025',
  url: 'https://formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfs/2025/L1i.pdf?open=download',
};
export const E9: Quelle = {
  titel: 'Finanzministerium: Formular E 9',
  url: 'https://formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfd/9999/E9.pdf',
};
export const LSTR: Quelle = {
  titel: 'Finanzministerium: Lohnsteuerrichtlinien 2002',
  url: 'https://findok.bmf.gv.at/findok/iwg/19/19974/19974.26.pdf',
};
/** Fassung für 2026 (bis 31.12.2026). Ab 2027 gilt eine neue: NOR40279888. */
export const ESTG_16: Quelle = {
  titel: 'RIS: Einkommensteuergesetz § 16 (Werbungskosten)',
  url: 'https://ris.bka.gv.at/Dokumente/Bundesnormen/NOR40274823/NOR40274823.pdf',
};
/** Fassung für 2026 (bis 31.12.2026). Ab 2027 gilt eine neue: NOR40279911. */
export const ESTG_33: Quelle = {
  titel: 'RIS: Einkommensteuergesetz § 33 (Absetzbeträge)',
  url: 'https://ris.bka.gv.at/eli/bgbl/1988/400/P33/NOR40279893',
};
export const ESTG_45: Quelle = {
  titel: 'RIS: Einkommensteuergesetz § 45 (Vorauszahlungen)',
  url: 'https://ris.bka.gv.at/eli/bgbl/1988/400/P45/NOR40174045',
};
export const DBA_LI: Quelle = {
  titel: 'RIS: Doppelbesteuerungsabkommen mit Liechtenstein',
  url: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004088',
};
export const DBA_CH_15: Quelle = {
  titel: 'RIS: Doppelbesteuerungsabkommen mit der Schweiz, Artikel 15',
  url: 'https://ris.bka.gv.at/eli/bgbl/1975/64/A15/NOR40086674',
};
export const DBA_CH_23: Quelle = {
  titel: 'RIS: Doppelbesteuerungsabkommen mit der Schweiz, Artikel 23',
  url: 'https://ris.bka.gv.at/eli/bgbl/1975/64/A23/NOR40086676',
};
export const WKO_EINPENDLER: Quelle = {
  titel: 'Wirtschaftskammer: Beschäftigung von ausländischen Grenzgängern (Zweitquelle)',
  url: 'https://www.wko.at/steuern/steuerliche-besonderheiten-beschaeftigung-grenzgaenger',
};
export const OE_EINPENDLER: Quelle = {
  titel: 'oesterreich.gv.at: Regelungen für Grenzgänger nach Österreich',
  url: 'https://www.oesterreich.gv.at/de/themen/arbeit_beruf_und_pension/arbeitnehmerveranlagung/einkommensteuerrechtliche-regelungen-fuer-grenzgaenger-nach-oesterreich',
};
export const OE_SELBSTVERSICHERUNG: Quelle = {
  titel: 'oesterreich.gv.at: Selbstversicherung in der Krankenversicherung',
  url: 'https://www.oesterreich.gv.at/de/themen/gesundheit/selbstversicherung_in_der_krankenversicherung',
};
export const OE_FAMILIE: Quelle = {
  titel: 'oesterreich.gv.at: Grenzüberschreitende Familienleistungen in der EU',
  url: 'https://www.oesterreich.gv.at/de/themen/familie_und_partnerschaft/finanzielle-unterstuetzungen/Grenz%C3%BCberschreitende-Familienleistungen-in-der-EU',
};
export const BKA_FAMILIE: Quelle = {
  titel: 'Bundeskanzleramt: Familienbeihilfe bei Wohnen oder Arbeiten im Ausland',
  url: 'https://www.bundeskanzleramt.gv.at/agenda/familie/familienbeihilfe/familienbeihilfe-kinder-staendigen-aufenthalts-in-eu-ewr-ch/allgemeine-info-zu-grenzueberschreitenden-sachverhalten.html',
};
export const OEGK: Quelle = {
  titel: 'Österreichische Gesundheitskasse: Grenzgänger*innen',
  url: 'https://www.gesundheitskasse.at/cdscontent/?contentid=10007.870661',
};
export const AMS: Quelle = {
  titel: 'AMS: Arbeitslosengeld und Versicherungszeiten in EWR-Ländern und der Schweiz',
  url: 'https://www.ams.at/arbeitsuchende/arbeitslos-was-tun/geld-vom-ams/arbeitslosengeld-notstandshilfe-und-arbeitslosenversicherung-in-einem-ewr-land-',
};
export const LLV_KV: Quelle = {
  titel: 'Landesverwaltung Liechtenstein: Krankenversicherung für Grenzgänger aus Österreich',
  url: 'https://www.llv.li/en/individuals/job-and-workplace/insurance/border-crossers-from-oesterreich',
};
export const LLV_BEIBLATT: Quelle = {
  titel: 'Steuerverwaltung Liechtenstein: Beiblatt für österreichische Grenzgänger',
  url: 'https://www.llv.li/servicekonto/steuerverwaltung/oesterreichische-arbeitnehmer-in-liechtenstein-grenzgaenger-beiblatt.pdf',
};
export const LLV_STEUER: Quelle = {
  titel: 'Steuerverwaltung Liechtenstein: Kontakt',
  url: 'https://www.llv.li/en/national-administration/fiscal-authority/contact',
};
export const LLV_TELEARBEIT: Quelle = {
  titel: 'Landesverwaltung Liechtenstein: Telearbeit über die Grenze',
  url: 'https://www.llv.li/en/business/tax-duties-insurance/social-security-obligation/exception-agreement-for-telework-across-boundaries-homeoffice-',
};
export const LLV_U1: Quelle = {
  titel: 'Landesverwaltung Liechtenstein: PD-U1-Formulare',
  url: 'https://www.llv.li/en/individuals/job-and-workplace/job-loss-and-search/pdu-forms',
};
export const AHV_LI: Quelle = {
  titel: 'AHV-IV-FAK Liechtenstein: Differenzausgleich bei Familienzulagen',
  url: 'https://www.ahv.li/leistungen/fak/differenzausgleich',
};
export const BAG: Quelle = {
  titel: 'Bundesamt für Gesundheit: Krankenversicherung für Grenzgänger in der Schweiz',
  url: 'https://www.bag.admin.ch/de/krankenversicherung-grenzgaengerinnen-und-grenzgaenger-in-der-schweiz',
};
export const BSV_TELEARBEIT: Quelle = {
  titel: 'Bundesamt für Sozialversicherungen: Telearbeit',
  url: 'https://www.bsv.admin.ch/de/telearbeit',
};
export const BSV_FAMILIE: Quelle = {
  titel: 'Bundesamt für Sozialversicherungen: Familienzulagen für Kinder im Ausland',
  url: 'https://www.bsv.admin.ch/de/familienzulagen-kinder-mit-wohnsitz-im-ausland',
};
export const KMU_HOMEOFFICE: Quelle = {
  titel: 'KMU-Portal des Bundes: Homeoffice bei Grenzgängern',
  url: 'https://www.kmu.admin.ch/de/homeoffice-bei-grenzgaengern',
};
export const SG_KV: Quelle = {
  titel: 'Kanton St. Gallen: Versicherungspflicht',
  url: 'https://www.sg.ch/gesundheit-soziales/gesundheit/krankenversicherung0/versicherungspflicht.html',
};
export const SG_QUELLENSTEUER: Quelle = {
  titel: 'Kanton St. Gallen: Quellensteuer',
  url: 'https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html',
};
export const SG_VERANLAGUNG: Quelle = {
  titel: 'Kanton St. Gallen: Antrag auf nachträgliche ordentliche Veranlagung ohne Wohnsitz in der Schweiz',
  url: 'https://www.sg.ch/content/dam/sgch/steuern-finanzen/steuern/formulare-und-wegleitungen/quellensteuer/weitere-formulare/veranlagung/SG_51-1-13b_Antrag-Veranlagung_Nicht-Ansaessige-Quest_def_.pdf',
};
export const TG_QUELLENSTEUER: Quelle = {
  titel: 'Kanton Thurgau: Quellenbesteuerung von Grenzgängern aus Österreich',
  url: 'https://steuerpraxis.tg.ch/steuerpraxis/2026-01/stp-114-nr-3-quellenbesteuerung-von-grenzgangerinn',
};
export const ZH_U1: Quelle = {
  titel: 'Kanton Zürich: Formular PD U1 beantragen',
  url: 'https://www.zh.ch/de/wirtschaft-arbeit/stellensuche-arbeitslosigkeit/beratung-vermittlung/grenzueberschreitende-stellensuche-eu-efta-ch/beantragen-pd-u1-formular.html',
};
