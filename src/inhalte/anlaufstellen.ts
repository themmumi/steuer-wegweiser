import type { Quelle } from '@/fragebogen/typen';

/**
 * Anlaufstellen: wer bei welchem Anliegen weiterhilft. Jede Angabe stammt von
 * der Seite der Stelle selbst (`quelle`), abgeglichen am `abgleichAm`.
 * Öffnungszeiten stehen bewusst nicht hier – sie ändern sich; die App verweist
 * dafür auf die Seite. Kein Eintrag sagt etwas über den Einzelfall.
 */

export type AnliegenId = 'thema' | 'begleitung' | 'finanzonline' | 'komplex';

export type Kontakt =
  | { art: 'telefon'; titel: string; nummer: string }
  | { art: 'link'; titel: string; url: string };

export type Anlaufstelle = {
  id: string;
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
    name: 'Finanzamt Österreich – Telefon',
    wasSieTut:
      'Das Finanzamt beantwortet am Telefon Fragen von Privatpersonen, auch zur Arbeitnehmerveranlagung.',
    kontakte: [
      { art: 'telefon', titel: 'Anrufen: 050 233 233', nummer: '050233233' },
      { art: 'link', titel: 'Erreichbarkeit und Chat auf der Seite des Finanzamts', url: FA_SEITE.url },
    ],
    quelle: FA_SEITE,
    abgleichAm: '2026-11-24',
  },
  {
    id: 'finanzamt-termin',
    name: 'Finanzamt Österreich – Termin vor Ort',
    wasSieTut:
      'Ein persönliches Gespräch im Finanzamt gibt es nur mit Termin. Online gibt es dafür eigens die Auswahl „Ich habe Fragen zu meiner Arbeitnehmerveranlagung.“',
    kontakte: [
      { art: 'link', titel: 'Termin online vereinbaren', url: TERMIN_SEITE.url },
      { art: 'telefon', titel: 'Termin telefonisch: 050 233 700', nummer: '050233700' },
    ],
    quelle: TERMIN_SEITE,
    abgleichAm: '2026-11-24',
  },
  {
    id: 'finanzonline-hotline',
    name: 'FinanzOnline-Hotline',
    wasSieTut:
      'Die Hotline beantwortet technische Fragen zu FinanzOnline, zum Beispiel zur Anmeldung. Fragen zur Steuer selbst beantwortet sie nicht, und bei Problemen mit dem eigenen Computer oder Internet hilft sie nicht.',
    kontakte: [
      { art: 'telefon', titel: 'Anrufen: 050 233 790', nummer: '050233790' },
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
    abgleichAm: '2026-11-24',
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
    abgleichAm: '2026-11-24',
  },
  {
    id: 'steuerberatung',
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
    abgleichAm: '2026-11-24',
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
    zusatz: 'Zum Beispiel Arbeit im Ausland oder weitere Einkünfte',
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
