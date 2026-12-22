import type { FormularHinweis, Thema } from '@/fragebogen/typen';

import { AUSFUELLHILFE_L2, FORMULAR_STAND, KENNZAHLEN_LISTE_2026 } from '../formular';
import {
  ABGLEICH,
  ABGLEICH_FAMILIE,
  AUSPENDLER,
  ESTG_16,
  L17,
  L17A,
  L1I_2025,
  LSTR,
  STAND_L17,
  STAND_L1I,
  STEUERBUCH,
} from './quellen';

/** Ausgaben, die bei Arbeit in Liechtenstein oder der Schweiz in Österreich zählen können. */

const SOZIALBEITRAEGE_IM_L17: FormularHinweis = {
  stand: STAND_L17,
  felder: [
    {
      punkt: '5.1',
      kennzahl: '357',
      bezeichnung: 'Einbehaltene Sozialversicherungsbeiträge für laufend ausbezahlten Arbeitslohn',
    },
  ],
  beilagen: [],
  hinweise: [],
  quellen: [L17, L17A],
};

export const grenzArbeitsweg: Thema = {
  id: 'grenz-arbeitsweg',
  titel: 'Arbeitsweg über die Grenze',
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-arbeitsweg.weit',
      warum:
        'Von der Länge des Weges hängt mit ab, ob das Pendlerpauschale in Frage kommen könnte.',
      text: 'Ist Ihr Weg zur Arbeit im Ausland mindestens 20 Kilometer lang?',
      erklaerung: {
        begriff: 'Arbeitsweg über die Grenze',
        text: 'Gemeint ist die einfache Strecke von der Wohnung bis zum Arbeitsplatz, auch der Teil hinter der Grenze. Hin und zurück zählt nicht zusammen.',
      },
    },
    {
      id: 'grenz-arbeitsweg.oeffis',
      warum:
        'Auch bei einem kürzeren Weg könnte das Pendlerpauschale in Frage kommen, wenn Bus und Bahn nicht zumutbar sind.',
      text: 'Ist es sehr schwierig oder unmöglich, mit Bus oder Bahn zu dieser Arbeit zu fahren?',
      zeigeWenn: { frageId: 'grenz-arbeitsweg.weit', antworten: ['nein', 'weissNicht'] },
    },
  ],
  relevantWenn: [
    [{ frageId: 'grenz-arbeitsweg.weit', antworten: ['ja'] }],
    [{ frageId: 'grenz-arbeitsweg.oeffis', antworten: ['ja'] }],
  ],
  kurzGesagt:
    'Das Pendlerpauschale kann auch für einen Arbeitsplatz im Ausland in Frage kommen, und zwar für die ganze Strecke. Man gibt es in der Steuererklärung an.',
  erklaerung: [
    'Für das Pendlerpauschale ist es egal, ob der Arbeitsplatz in Österreich oder im Ausland liegt. Laut Lohnsteuerrichtlinien zählt bei Grenzgängerinnen und Grenzgängern die gesamte Strecke zwischen Wohnung und Arbeitsplatz.',
    'Sind Bus oder Bahn zumutbar, muss die einfache Strecke mindestens 20 Kilometer lang sein. Sind sie nicht zumutbar, reichen 2 Kilometer. Es kommt auch darauf an, an wie vielen Tagen im Monat man den Weg zurücklegt.',
    'Der Pendlerrechner im Internet gilt nur für Strecken innerhalb Österreichs. Für Strecken über die Grenze nennen die Lohnsteuerrichtlinien das Formular L 33.',
    'Bei Grenzgängerinnen und Grenzgängern werden Pendlerpauschale und Pendlereuro immer in der Veranlagung berücksichtigt, nicht in der Lohnabrechnung.',
  ],
  belege: [
    'Adresse von Wohnung und Arbeitsplatz und die Kilometer der einfachen Strecke',
    'Notizen zu Arbeitszeiten und Arbeitstagen pro Monat',
    'Fahrplan, wenn Bus oder Bahn nicht zumutbar sind',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [
      {
        punkt: '9.1',
        kennzahl: '718',
        bezeichnung:
          'Pendlerpauschale – tatsächlich zustehender Gesamtjahresbetrag abzüglich eines Kostenersatzes für ein Öffi-Ticket',
      },
      {
        punkt: '9.2',
        kennzahl: '916',
        bezeichnung: 'Pendlereuro (Absetzbetrag) – tatsächlich zustehender Gesamtjahresbetrag',
      },
    ],
    beilagen: [],
    hinweise: [
      'Das Pendlerpauschale steht im Formular L 1. Im L 1i darf es laut Formular nicht noch einmal vorkommen.',
    ],
    quellen: [AUSFUELLHILFE_L2, STEUERBUCH],
  },
  finanzOnline: null,
  quellen: [
    LSTR,
    {
      titel: 'Finanzministerium: Allgemeines zum Pendlerpauschale',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/pendlerfoerderung-das-pendlerpauschale/allgemeines-zum-pendlerpauschale.html',
    },
  ],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const grenzAusgaben: Thema = {
  id: 'grenz-ausgaben',
  titel: 'Ausgaben für die Arbeit im Ausland',
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-ausgaben.bezahlt',
      warum: 'Selbst bezahlte Ausgaben für den Beruf können auch bei Arbeit im Ausland zählen.',
      text: 'Haben Sie 2026 für Ihre Arbeit im Ausland selbst etwas bezahlt, zum Beispiel Werkzeug, einen Kurs oder eine Dienstreise?',
      erklaerung: {
        begriff: 'Ausgaben für die Arbeit im Ausland',
        text: 'Gemeint ist, was Sie für die Stelle in Liechtenstein oder der Schweiz selbst bezahlt haben und was der Arbeitgeber nicht ersetzt hat.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'grenz-ausgaben.bezahlt', antworten: ['ja'] }]],
  kurzGesagt:
    'Selbst bezahlte Ausgaben für den Beruf können auch bei Arbeit im Ausland zählen. Sie stehen dann in der Beilage L 1i und nicht im Formular L 1.',
  erklaerung: [
    'Zu den Werbungskosten können zum Beispiel Arbeitsmittel, Fachbücher, typische Berufskleidung, berufliche Kurse und selbst bezahlte Dienstreisen gehören.',
    'Für Werbungskosten gibt es einen Pauschalbetrag. Ausgaben wie diese wirken sich erst aus, wenn sie im Jahr zusammen höher sind.',
    'Ausgaben, die mit dem Lohn aus dem Ausland zusammenhängen, gehören in die Beilage L 1i. Sie dürfen nicht zusätzlich im Formular L 1 stehen.',
    'Eine Ausnahme sind ergonomische Möbel für Telearbeit. Sie stehen im Formular L 1.',
  ],
  belege: [
    'Rechnungen und Zahlungsbestätigungen',
    'Abrechnungen des Arbeitgebers, aus denen hervorgeht, was er ersetzt hat',
  ],
  imFormular: {
    stand: STAND_L1I,
    felder: [
      {
        punkt: '2.2.4',
        kennzahl: '544',
        bezeichnung:
          'Werbungskosten betreffend Auslandseinkünfte mit Anrechnung auf das Werbungskostenpauschale, die im Formular L 17 nicht berücksichtigt wurden',
      },
    ],
    beilagen: [],
    hinweise: [],
    quellen: [STEUERBUCH],
  },
  finanzOnline: null,
  quellen: [
    STEUERBUCH,
    {
      titel: 'Finanzministerium: ABC der Werbungskosten',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/werbungskosten/abc-der-werbungskosten.html',
    },
  ],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const grenzGewerkschaft: Thema = {
  id: 'grenz-gewerkschaft',
  titel: 'Gewerkschaft bei Arbeit im Ausland',
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-gewerkschaft.gezahlt',
      warum: 'Solche Beiträge können zu den Ausgaben für den Beruf gehören.',
      text: 'Haben Sie 2026 Beiträge an eine Gewerkschaft oder einen Berufsverband gezahlt?',
      erklaerung: {
        begriff: 'Berufsverband',
        text: 'Das ist ein Verein, der die beruflichen Interessen seiner Mitglieder vertritt. Auch eine Gewerkschaft gehört dazu.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'grenz-gewerkschaft.gezahlt', antworten: ['ja'] }]],
  kurzGesagt:
    'Beiträge an eine Gewerkschaft können zu den Werbungskosten gehören. Hängen sie mit dem Lohn aus dem Ausland zusammen, stehen sie in der Beilage L 1i und nicht im Formular L 1.',
  erklaerung: [
    'Beiträge für die freiwillige Mitgliedschaft bei Gewerkschaften und Berufsverbänden nennt das Einkommensteuergesetz bei den Werbungskosten.',
    'Dafür gibt es zwei Bedingungen: Der Verband muss sich ausschließlich oder überwiegend um die beruflichen Interessen seiner Mitglieder kümmern. Und der Beitrag muss angemessen und in den Statuten festgesetzt sein.',
    'Diese Beiträge werden nicht auf den Pauschalbetrag für Werbungskosten angerechnet. Sie können sich also zusätzlich auswirken.',
    'Hat man den Beitrag selbst bezahlt, wird er laut Lohnsteuerrichtlinien in der Veranlagung berücksichtigt.',
    'Werbungskosten, die mit dem Lohn aus dem Ausland zusammenhängen, gehören in die Beilage L 1i. Sie dürfen nicht zusätzlich im Formular L 1 stehen.',
    'Ob Beiträge an einen Verband in Liechtenstein oder der Schweiz genauso behandelt werden, sagen die gelesenen amtlichen Unterlagen nicht ausdrücklich. Das gilt auch für Beiträge, die der Arbeitgeber dort wegen eines Gesamtarbeitsvertrags vom Lohn abzieht. Das muss man für den eigenen Fall mit dem Finanzamt oder einer Steuerberatung klären.',
  ],
  belege: [
    'Jahresbestätigung oder Zahlungsbelege der Gewerkschaft oder des Berufsverbands',
    'Lohnabrechnungen, wenn der Beitrag vom Lohn abgezogen wurde',
  ],
  imFormular: {
    stand: STAND_L1I,
    felder: [
      {
        punkt: '2.2.3',
        kennzahl: '154',
        bezeichnung:
          'Werbungskosten betreffend Auslandseinkünfte ohne Anrechnung auf das Werbungskostenpauschale, die im Formular L 17 nicht berücksichtigt wurden',
      },
    ],
    beilagen: [],
    hinweise: [
      'Punkt 2.2 gilt laut Formular für Einkünfte mit Lohnausweis (Formular L 17). Ohne L 17 gilt Punkt 2.1: Dort stehen die Einnahmen abzüglich der Werbungskosten.',
    ],
    quellen: [L1I_2025, KENNZAHLEN_LISTE_2026],
  },
  finanzOnline: null,
  quellen: [ESTG_16, LSTR, L1I_2025],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH_FAMILIE,
};

export const grenzKvBeitraege: Thema = {
  id: 'grenz-kv-beitraege',
  titel: 'Beiträge zur Krankenversicherung',
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-kv-beitraege.bezahlt',
      warum:
        'Manche dieser Beiträge können bei Arbeit über die Grenze zählen. Es kommt auf die Art der Versicherung an.',
      text: 'Haben Sie 2026 Beiträge für Ihre Krankenversicherung selbst bezahlt?',
      erklaerung: {
        begriff: 'Beiträge zur Krankenversicherung',
        text: 'Gemeint sind Beiträge an eine Krankenkasse in Liechtenstein oder der Schweiz, an die Österreichische Gesundheitskasse oder an eine private Versicherung.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'grenz-kv-beitraege.bezahlt', antworten: ['ja'] }]],
  kurzGesagt:
    'Beiträge zu einer gesetzlichen Krankenversicherung können bei Arbeit über die Grenze als Werbungskosten zählen. Bei einer privaten Versicherung kommt es auf den genauen Fall an.',
  erklaerung: [
    'Beiträge von Grenzgängerinnen und Grenzgängern zu einer gesetzlichen Krankenversicherung nennt das Einkommensteuergesetz ausdrücklich bei den Werbungskosten. Es ist egal, ob die Versicherung in Österreich oder im Ausland besteht.',
    'Bei einer privaten Krankenversicherung sind die amtlichen Unterlagen nicht einheitlich: Das Formular L 1i hat ein Feld für private Beiträge auf Grund einer ausländischen Versicherungspflicht. Laut Lohnsteuerrichtlinien zählen Beiträge an eine private Krankenversicherung dagegen nicht einmal dann, wenn der Arbeitgeber sie verlangt. Das muss man für den eigenen Fall mit dem Finanzamt oder einer Steuerberatung klären.',
    'Zahlt der Arbeitgeber einen Zuschuss zur Krankenversicherung, gehört dieser zum steuerpflichtigen Lohn.',
  ],
  belege: [
    'Jahresbestätigung der Krankenversicherung über die bezahlten Beiträge',
    'Bestätigung über die Befreiung im Arbeitsland, wenn es eine gibt',
    'Lohnausweis, wenn der Arbeitgeber einen Zuschuss zahlt',
  ],
  imFormular: {
    stand: STAND_L1I,
    felder: [
      {
        punkt: '2.2.2',
        kennzahl: '187',
        bezeichnung:
          'Beiträge zu einer privaten Krankenversicherung auf Grund einer ausländischen Versicherungspflicht',
      },
      {
        punkt: '2.2.3',
        kennzahl: '154',
        bezeichnung:
          'Werbungskosten betreffend Auslandseinkünfte ohne Anrechnung auf das Werbungskostenpauschale, die im Formular L 17 nicht berücksichtigt wurden',
      },
    ],
    beilagen: [],
    hinweise: [
      'Private Beiträge unter der Kennzahl 187 dürfen laut Formular L 17 für 2026 nicht auch im L 1 oder im L 17 stehen.',
    ],
    quellen: [STEUERBUCH, L17],
  },
  weitereFormulare: [SOZIALBEITRAEGE_IM_L17],
  finanzOnline: null,
  quellen: [ESTG_16, LSTR, STEUERBUCH],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const grenzPensionskasse: Thema = {
  id: 'grenz-pensionskasse',
  titel: 'Pensionskasse im Ausland',
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-pensionskasse.beitraege',
      warum: 'Beiträge können zählen, wenn das Gesetz im Arbeitsland sie vorschreibt.',
      text: 'Zahlen Sie über Ihren Lohn in eine Pensionskasse in Liechtenstein oder der Schweiz ein?',
      erklaerung: {
        begriff: 'Pensionskasse (zweite Säule)',
        text: 'Das ist die betriebliche Vorsorge für die Pension, zusätzlich zur staatlichen AHV. Der Abzug steht auf der Lohnabrechnung.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'grenz-pensionskasse.beitraege', antworten: ['ja'] }]],
  kurzGesagt:
    'Beiträge an eine ausländische Pensionskasse können zählen, wenn das Gesetz im Arbeitsland sie vorschreibt. Freiwillige Einzahlungen zählen nicht.',
  erklaerung: [
    'Beiträge, die man wegen einer gesetzlichen Pflicht im Ausland an eine Pensionskasse zahlt, können als Werbungskosten zählen. Sie werden nicht auf den Pauschalbetrag für Werbungskosten angerechnet.',
    'Freiwillige Zahlungen an eine ausländische Pensionskasse zählen laut Lohnsteuerrichtlinien weder als Werbungskosten noch als Sonderausgaben.',
    'Im Formular L 17 stehen die Pflichtbeiträge bei den Beiträgen zur Sozialversicherung.',
    'Wie eine Auszahlung oder Übertragung des Guthabens besteuert wird, zum Beispiel am Ende der Arbeit, erklärt diese App nicht. Das hängt stark vom Einzelfall ab und ist eine Frage für eine Steuerberatung, und zwar vor der Auszahlung.',
  ],
  belege: [
    'Vorsorgeausweis der Pensionskasse',
    'Lohnausweis, auf dem die Beiträge stehen',
    'Bestätigung über freiwillige Einzahlungen, getrennt von den Pflichtbeiträgen',
  ],
  imFormular: SOZIALBEITRAEGE_IM_L17,
  finanzOnline: null,
  quellen: [ESTG_16, LSTR, L17A],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};
