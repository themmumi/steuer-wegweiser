import type { Pfad, Quelle } from '@/fragebogen/typen';

/**
 * Anlaufstellen: wer bei welchem Anliegen weiterhilft. Jede Angabe stammt von
 * der Seite der Stelle selbst (`quelle`), abgeglichen am `abgleichAm`.
 * Öffnungszeiten stehen bewusst nicht hier – sie ändern sich; die App verweist
 * dafür auf die Seite. Kein Eintrag sagt etwas über den Einzelfall.
 */

export type AnliegenId = 'thema' | 'grenze' | 'begleitung' | 'finanzonline' | 'komplex';

export type Kontakt =
  | { art: 'telefon'; titel: string; nummer: string }
  | { art: 'link'; titel: string; url: string };

export type Anlaufstelle = {
  id: string;
  /** Für welche Pfade die Stelle passt; ohne Angabe nur für Pfad A. */
  pfade?: readonly Pfad[];
  name: string;
  /** Was diese Stelle bei diesem Anliegen tut – ein, zwei Sätze. */
  wasSieTut: string;
  /** Wer sie nutzen kann, falls eingeschränkt. */
  fuerWen?: string;
  /** Was man mitbringen oder vorher haben muss. */
  voraussetzung?: string;
  kontakte: readonly Kontakt[];
  quelle: Quelle;
  /** JJJJ-MM-TT */
  abgleichAm: string;
};

export type Anliegen = {
  id: AnliegenId;
  /** Wie es auf dem Auswahl-Bildschirm steht. */
  titel: string;
  zusatz: string;
  /** Anlaufstellen in der Reihenfolge, in der sie gezeigt werden. */
  stellen: readonly string[];
};

/** Stellen in Österreich, die bei jeder Lage weiterhelfen. */
const ALLE: readonly Pfad[] = ['A', 'B-LI', 'B-CH', 'C-LI', 'C-CH'];
const UEBER_GRENZE: readonly Pfad[] = ['B-LI', 'B-CH', 'C-LI', 'C-CH'];

const FA_SEITE: Quelle = {
  titel: 'Finanzministerium: Finanzamt Österreich',
  url: 'https://www.bmf.gv.at/services/aemter-behoerden/faoe.html',
};

const TERMIN_SEITE: Quelle = {
  titel: 'Finanzministerium: Terminvereinbarungen im Finanzamt Österreich',
  url: 'https://www.bmf.gv.at/public/informationen/terminvereinbarungen.html',
};

const AK_SEITE: Quelle = {
  titel: 'AK Vorarlberg: Wir holen für Sie Geld vom Finanzamt zurück',
  url: 'https://vbg.arbeiterkammer.at/meine-anv',
};

export const anlaufstellen: readonly Anlaufstelle[] = [
  {
    id: 'finanzamt-telefon',
    pfade: ALLE,
    name: 'Finanzamt Österreich – Telefon',
    wasSieTut:
      'Das Finanzamt beantwortet am Telefon Fragen von Privatpersonen, auch zur Arbeitnehmerveranlagung.',
    kontakte: [
      { art: 'telefon', titel: 'Anrufen: 050 233 233 (aus dem Ausland: +43 50 233 233)', nummer: '+4350233233' },
      { art: 'link', titel: 'Erreichbarkeit und Chat auf der Seite des Finanzamts', url: FA_SEITE.url },
    ],
    quelle: FA_SEITE,
    abgleichAm: '2026-12-21',
  },
  {
    id: 'finanzamt-termin',
    pfade: ALLE,
    name: 'Finanzamt Österreich – Termin vor Ort',
    wasSieTut:
      'Ein persönliches Gespräch im Finanzamt gibt es nur mit Termin. Online gibt es dafür eigens die Auswahl „Ich habe Fragen zu meiner Arbeitnehmerveranlagung.“',
    kontakte: [
      { art: 'link', titel: 'Termin online vereinbaren', url: TERMIN_SEITE.url },
      { art: 'telefon', titel: 'Termin telefonisch: 050 233 700', nummer: '050233700' },
    ],
    quelle: TERMIN_SEITE,
    abgleichAm: '2026-12-21',
  },
  {
    id: 'finanzonline-hotline',
    pfade: ALLE,
    name: 'FinanzOnline-Hotline',
    wasSieTut:
      'Die Hotline beantwortet technische Fragen zu FinanzOnline, zum Beispiel zur Anmeldung. Fragen zur Steuer selbst beantwortet sie nicht, und bei Problemen mit dem eigenen Computer oder Internet hilft sie nicht.',
    kontakte: [
      { art: 'telefon', titel: 'Anrufen: 050 233 790 (aus dem Ausland: +43 50 233 790)', nummer: '+4350233790' },
      {
        art: 'link',
        titel: 'Seite der Hotline',
        url: 'https://www.bmf.gv.at/services/finanzonline/fon-hotline.html',
      },
    ],
    quelle: {
      titel: 'Finanzministerium: FinanzOnline-Hotline',
      url: 'https://www.bmf.gv.at/services/finanzonline/fon-hotline.html',
    },
    abgleichAm: '2026-12-21',
  },
  {
    id: 'ak-vorarlberg',
    name: 'Arbeiterkammer Vorarlberg – Steuerservice',
    wasSieTut:
      'Die Steuerfachleute der AK beraten und reichen die Arbeitnehmerveranlagung gemeinsam mit einem beim Finanzamt ein. Für Mitglieder ist das kostenlos.',
    fuerWen:
      'Mitglieder der AK Vorarlberg, die nur Einkünfte aus unselbständiger Arbeit haben. Bei Einkünften aus Vermietung, überwiegend selbständigen Einkünften, Kapitalerträgen oder als Grenzgängerin oder Grenzgänger geht es laut AK nicht; dann empfiehlt sie eine Steuerberatung. Für Pensionistinnen und Pensionisten hat die AK einen eigenen Service.',
    voraussetzung:
      'Ein Zugang zu FinanzOnline mit eingerichteter Zwei-Faktor-Anmeldung oder eine ID Austria mit Signaturpasswort.',
    kontakte: [
      { art: 'link', titel: 'Termin buchen beim AK Steuerservice', url: AK_SEITE.url },
      { art: 'telefon', titel: 'Fragen zum Steuerservice: 050 258 3105', nummer: '0502583105' },
      { art: 'telefon', titel: 'Sekretariat: 050 258 3100', nummer: '0502583100' },
    ],
    quelle: AK_SEITE,
    abgleichAm: '2026-12-21',
  },
  {
    id: 'steuerberatung',
    pfade: ALLE,
    name: 'Steuerberaterin oder Steuerberater',
    wasSieTut:
      'Eine Kanzlei kann den eigenen Fall genau ansehen, auch wenn er nicht in die App passt. Das Verzeichnis der Kammer der Steuerberater:innen und Wirtschaftsprüfer:innen lässt sich nach Bundesland und Ort durchsuchen. Die Kosten erfragt man vorher bei der Kanzlei.',
    kontakte: [
      {
        art: 'link',
        titel: 'Verzeichnis der Kammer durchsuchen',
        url: 'https://www.ksw.or.at/mitgliederverzeichnis/',
      },
    ],
    quelle: {
      titel: 'Kammer der Steuerberater:innen und Wirtschaftsprüfer:innen: Mitgliederverzeichnis',
      url: 'https://www.ksw.or.at/mitgliederverzeichnis/',
    },
    abgleichAm: '2026-12-21',
  },
  {
    id: 'llv-gesundheit',
    pfade: ['B-LI'],
    name: 'Amt für Gesundheit – Liechtenstein',
    wasSieTut:
      'Nimmt den Antrag auf Befreiung von der Krankenversicherung in Liechtenstein entgegen.',
    kontakte: [
      { art: 'telefon', titel: 'Anrufen: +423 236 73 40', nummer: '+4232367340' },
      {
        art: 'link',
        titel: 'Seite für Grenzgänger aus Österreich (auf Englisch)',
        url: 'https://www.llv.li/en/individuals/job-and-workplace/insurance/border-crossers-from-oesterreich',
      },
    ],
    quelle: {
      titel: 'Landesverwaltung Liechtenstein: Krankenversicherung für Grenzgänger aus Österreich',
      url: 'https://www.llv.li/en/individuals/job-and-workplace/insurance/border-crossers-from-oesterreich',
    },
    abgleichAm: '2026-12-21',
  },
  {
    id: 'llv-steuer',
    pfade: ['B-LI', 'C-LI'],
    name: 'Steuerverwaltung – Liechtenstein',
    wasSieTut:
      'Zuständig für die Steuer in Liechtenstein, zum Beispiel für den Steuerabzug vom Lohn.',
    kontakte: [
      { art: 'telefon', titel: 'Anrufen: +423 236 68 17', nummer: '+4232366817' },
      {
        art: 'link',
        titel: 'Kontaktseite (auf Englisch)',
        url: 'https://www.llv.li/en/national-administration/fiscal-authority/contact',
      },
    ],
    quelle: {
      titel: 'Steuerverwaltung Liechtenstein: Kontakt',
      url: 'https://www.llv.li/en/national-administration/fiscal-authority/contact',
    },
    abgleichAm: '2026-12-21',
  },
  {
    id: 'ahv-li',
    pfade: ['B-LI', 'C-LI'],
    name: 'AHV-IV-FAK – Liechtenstein',
    wasSieTut:
      'Zuständig für Familienzulagen in Liechtenstein und den Differenzausgleich.',
    kontakte: [
      { art: 'telefon', titel: 'Familienzulagen: +423 238 28 35', nummer: '+4232382835' },
      { art: 'telefon', titel: 'Zentrale: +423 238 16 16', nummer: '+4232381616' },
      {
        art: 'link',
        titel: 'Seite zum Differenzausgleich',
        url: 'https://www.ahv.li/leistungen/fak/differenzausgleich',
      },
    ],
    quelle: {
      titel: 'AHV-IV-FAK Liechtenstein: Kontakt',
      url: 'https://www.ahv.li/ueber-uns/kontakt',
    },
    abgleichAm: '2026-12-21',
  },
  {
    id: 'bag',
    pfade: ['B-CH'],
    name: 'Zuständige Stelle im Schweizer Kanton',
    wasSieTut:
      'Nimmt das Gesuch um Befreiung von der Krankenversicherung in der Schweiz entgegen. Zuständig ist der Kanton, in dem die Arbeit liegt. Das Bundesamt für Gesundheit führt eine Liste der Stellen.',
    kontakte: [
      {
        art: 'link',
        titel: 'Liste der Stellen beim Bundesamt für Gesundheit',
        url: 'https://www.bag.admin.ch/de/krankenversicherung-grenzgaengerinnen-und-grenzgaenger-in-der-schweiz',
      },
    ],
    quelle: {
      titel: 'Bundesamt für Gesundheit: Krankenversicherung für Grenzgänger',
      url: 'https://www.bag.admin.ch/de/krankenversicherung-grenzgaengerinnen-und-grenzgaenger-in-der-schweiz',
    },
    abgleichAm: '2026-12-21',
  },
  {
    id: 'sg-steueramt',
    pfade: ['B-CH'],
    name: 'Steueramt Kanton St. Gallen – Quellensteuer',
    wasSieTut:
      'Zuständig für die Quellensteuer bei Arbeit im Kanton St. Gallen. In anderen Kantonen ist das Steueramt dort zuständig.',
    fuerWen: 'Wer im Kanton St. Gallen arbeitet.',
    kontakte: [
      { art: 'telefon', titel: 'Anrufen: +41 58 229 48 22', nummer: '+41582294822' },
      {
        art: 'link',
        titel: 'Seite zur Quellensteuer',
        url: 'https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html',
      },
    ],
    quelle: {
      titel: 'Kanton St. Gallen: Quellensteuer',
      url: 'https://www.sg.ch/steuern-finanzen/steuern/steuerarten/quellensteuer.html',
    },
    abgleichAm: '2026-12-13',
  },
  {
    id: 'oegk',
    pfade: UEBER_GRENZE,
    name: 'Österreichische Gesundheitskasse',
    wasSieTut:
      'Beantwortet Fragen zur Krankenversicherung in Österreich bei Arbeit über die Grenze, zum Beispiel zur Selbstversicherung und zur Wohnsitzbescheinigung.',
    kontakte: [
      {
        art: 'link',
        titel: 'Seite für Grenzgängerinnen und Grenzgänger',
        url: 'https://www.gesundheitskasse.at/cdscontent/?contentid=10007.870661',
      },
    ],
    quelle: {
      titel: 'Österreichische Gesundheitskasse: Grenzgänger*innen',
      url: 'https://www.gesundheitskasse.at/cdscontent/?contentid=10007.870661',
    },
    abgleichAm: '2026-12-21',
  },
  {
    id: 'familienservice',
    pfade: UEBER_GRENZE,
    name: 'Familienservice des Bundeskanzleramts',
    wasSieTut:
      'Beantwortet Fragen zur Familienbeihilfe. Der Anruf ist kostenlos.',
    kontakte: [
      { art: 'telefon', titel: 'Anrufen: 0800 240 262', nummer: '0800240262' },
      {
        art: 'link',
        titel: 'Seite zu Familienleistungen über die Grenze',
        url: 'https://www.oesterreich.gv.at/de/themen/familie_und_partnerschaft/finanzielle-unterstuetzungen/Grenz%C3%BCberschreitende-Familienleistungen-in-der-EU',
      },
    ],
    quelle: {
      titel: 'oesterreich.gv.at: Grenzüberschreitende Familienleistungen in der EU',
      url: 'https://www.oesterreich.gv.at/de/themen/familie_und_partnerschaft/finanzielle-unterstuetzungen/Grenz%C3%BCberschreitende-Familienleistungen-in-der-EU',
    },
    abgleichAm: '2026-12-21',
  },
  {
    id: 'ams',
    pfade: UEBER_GRENZE,
    name: 'AMS',
    wasSieTut:
      'Zuständig für Arbeitslosengeld in Österreich und für die Bescheinigung über Versicherungszeiten in Österreich.',
    kontakte: [
      {
        art: 'link',
        titel: 'Seite zu Arbeit in EWR-Ländern und der Schweiz',
        url: 'https://www.ams.at/arbeitsuchende/arbeitslos-was-tun/geld-vom-ams/arbeitslosengeld-notstandshilfe-und-arbeitslosenversicherung-in-einem-ewr-land-',
      },
    ],
    quelle: {
      titel: 'AMS: Arbeitslosengeld und Versicherungszeiten in EWR-Ländern und der Schweiz',
      url: 'https://www.ams.at/arbeitsuchende/arbeitslos-was-tun/geld-vom-ams/arbeitslosengeld-notstandshilfe-und-arbeitslosenversicherung-in-einem-ewr-land-',
    },
    abgleichAm: '2026-12-21',
  },
  {
    id: 'finanzamt-grossbetriebe',
    pfade: ['C-LI'],
    name: 'Finanzamt für Großbetriebe – Rückerstattung',
    wasSieTut:
      'Bearbeitet Anträge auf Rückerstattung österreichischer Steuer, wenn man im Ausland wohnt. Die Anträge gehen nur mit der Post dorthin.',
    kontakte: [
      {
        art: 'link',
        titel: 'Seite zur Rückerstattung',
        url: 'https://www.bmf.gv.at/themen/steuern/internationales-steuerrecht/rueckerstattung/rueckerstattung-oesterreichischer-abzugsteuer.html',
      },
    ],
    quelle: {
      titel: 'Finanzministerium: Rückerstattung österreichischer Abzugsteuer',
      url: 'https://www.bmf.gv.at/themen/steuern/internationales-steuerrecht/rueckerstattung/rueckerstattung-oesterreichischer-abzugsteuer.html',
    },
    abgleichAm: '2026-12-21',
  },
];

export const anliegen: readonly Anliegen[] = [
  {
    id: 'thema',
    titel: 'Ich habe eine Frage zu einem Thema',
    zusatz: 'Zum Beispiel zum Weg zur Arbeit oder zu Kindern',
    stellen: ['finanzamt-telefon', 'finanzamt-termin', 'ak-vorarlberg'],
  },
  {
    id: 'grenze',
    titel: 'Es geht um Arbeit über die Grenze',
    zusatz: 'Krankenversicherung, Kinder, Jobende, Steuer im anderen Land',
    stellen: [
      'llv-gesundheit',
      'bag',
      'oegk',
      'llv-steuer',
      'sg-steueramt',
      'finanzamt-grossbetriebe',
      'familienservice',
      'ahv-li',
      'ams',
    ],
  },
  {
    id: 'begleitung',
    titel: 'Jemand soll es mit mir zusammen machen',
    zusatz: 'Beratung und gemeinsames Einreichen',
    stellen: ['ak-vorarlberg', 'finanzamt-termin', 'steuerberatung'],
  },
  {
    id: 'finanzonline',
    titel: 'Ich komme mit FinanzOnline nicht weiter',
    zusatz: 'Anmeldung, Zugang, technische Fragen',
    stellen: ['finanzonline-hotline', 'finanzamt-termin'],
  },
  {
    id: 'komplex',
    titel: 'Mein Fall passt nicht in die App',
    zusatz: 'Zum Beispiel weitere Einkünfte oder Arbeit in einem anderen Land',
    stellen: ['steuerberatung', 'finanzamt-telefon', 'finanzamt-termin'],
  },
];

/** Werkzeuge, die zu einem bestimmten Thema passen (Thema-ID → Links). */
export const themenWerkzeuge: Readonly<Record<string, readonly { titel: string; zusatz: string; quelle: Quelle }[]>> = {
  arbeitsweg: [
    {
      titel: 'Pendlerrechner des Finanzministeriums',
      zusatz: 'Rechnet das Pendlerpauschale aus. Den Ausdruck gibt man dem Arbeitgeber oder hebt ihn auf.',
      quelle: { titel: 'Pendlerrechner', url: 'https://pendlerrechner.bmf.gv.at/' },
    },
  ],
};

/** Themen, bei denen andere Stellen weiterhelfen als bei „Frage zu einem Thema“ (Thema-ID → Stellen). */
export const themenStellen: Readonly<Record<string, readonly string[]>> = {
  'li-krankenversicherung': ['llv-gesundheit', 'oegk'],
  'ch-krankenversicherung': ['bag', 'oegk'],
  'li-anrechnung': ['finanzamt-telefon', 'finanzamt-termin', 'llv-steuer'],
  'ch-anrechnung': ['finanzamt-telefon', 'finanzamt-termin', 'sg-steueramt'],
  'ch-veranlagung': ['sg-steueramt', 'steuerberatung'],
  'grenz-pensionskasse': ['finanzamt-telefon', 'steuerberatung'],
  'grenz-homeoffice': ['finanzamt-telefon', 'steuerberatung', 'oegk'],
  'grenz-familie': ['familienservice', 'ahv-li', 'finanzamt-telefon'],
  'grenz-jobende': ['ams', 'oegk'],
  'c-li-lohnsteuer': ['finanzamt-grossbetriebe', 'finanzamt-telefon', 'llv-steuer'],
  'c-krankenversicherung': ['oegk'],
  'c-familie': ['familienservice', 'finanzamt-telefon', 'ahv-li'],
  'c-homeoffice': ['finanzamt-telefon', 'steuerberatung', 'oegk'],
  'c-jobende': ['ams'],
};
