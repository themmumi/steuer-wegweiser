import type { Thema } from '@/fragebogen/typen';

import { AUSFUELLHILFE_L2, FORMULAR_L1, FORMULAR_STAND } from './formular';

export const arbeitsweg: Thema = {
  id: 'arbeitsweg',
  titel: 'Weg zur Arbeit',
  fragen: [
    {
      id: 'arbeitsweg.weit',
      warum:
        'Von der Länge des Weges hängt mit ab, ob das Pendlerpauschale in Frage kommen könnte.',
      nurArbeitInOesterreich: true,
      text: 'Ist Ihr Weg von zu Hause zur Arbeit mindestens 20 Kilometer lang?',
      erklaerung: {
        begriff: 'Weg zur Arbeit',
        text: 'Gemeint ist die einfache Strecke von Ihrer Wohnung zur Arbeitsstätte, also nicht hin und zurück zusammen.',
      },
    },
    {
      id: 'arbeitsweg.oeffis',
      warum:
        'Auch bei einem kürzeren Weg könnte das Pendlerpauschale in Frage kommen, wenn Bus und Bahn nicht zumutbar sind.',
      nurArbeitInOesterreich: true,
      text: 'Ist es für Sie sehr schwierig oder unmöglich, mit Bus oder Bahn zur Arbeit zu fahren?',
      erklaerung: {
        begriff: 'Bus oder Bahn nicht zumutbar',
        text: 'Zum Beispiel: Es fährt zu Ihren Arbeitszeiten nichts, oder die Fahrt würde sehr lange dauern. Ob das in Ihrem Fall gilt, zeigt der Pendlerrechner des Finanzministeriums.',
      },
      zeigeWenn: {
        frageId: 'arbeitsweg.weit',
        antworten: ['nein', 'weissNicht'],
      },
    },
  ],
  relevantWenn: [
    [{ frageId: 'arbeitsweg.weit', antworten: ['ja'] }],
    [{ frageId: 'arbeitsweg.oeffis', antworten: ['ja'] }],
  ],
  kurzGesagt:
    'Wer weit oder umständlich zur Arbeit fährt, für den könnte das Pendlerpauschale in Frage kommen. Ob und in welcher Höhe, ermittelt der Pendlerrechner des Finanzministeriums.',
  erklaerung: [
    'Für einen langen Weg zur Arbeit gibt es unter bestimmten Voraussetzungen das Pendlerpauschale und zusätzlich den Pendlereuro.',
    'Ist die Fahrt mit Bus oder Bahn möglich und zumutbar, muss die einfache Strecke mindestens 20 Kilometer lang sein. Ist sie nicht zumutbar, reichen schon 2 Kilometer.',
    'Ob und in welcher Höhe ein Pendlerpauschale in Frage kommt, ermittelt der Pendlerrechner des Finanzministeriums. Er prüft auch, ob Bus oder Bahn zumutbar sind.',
    'Es kommt außerdem darauf an, an wie vielen Tagen im Monat man den Weg zurücklegt. Für das volle Pendlerpauschale sind es mindestens elf Tage im Monat; bei weniger Tagen gibt es nur einen Teil.',
    'Der Arbeitgeber kann das Pendlerpauschale schon bei der Lohnabrechnung berücksichtigen. Dann muss man es in der Arbeitnehmerveranlagung nicht mehr angeben. Hat er es nicht berücksichtigt, kann man es dort nachholen.',
  ],
  belege: [
    'Ausdruck aus dem Pendlerrechner des Finanzministeriums – aufbewahren, das Finanzamt kann ihn verlangen',
    'Ihre Lohnabrechnung – dort sehen Sie, ob der Arbeitgeber das Pendlerpauschale schon berücksichtigt hat',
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
      'Laut Ausfüllhilfe nur auszufüllen, wenn der Arbeitgeber den Betrag nicht schon in richtiger Höhe berücksichtigt hat.',
      'Die beiden Kennzahlen gehören zusammen: Wer eine ausfüllt, muss auch die andere ausfüllen.',
      'Für die Berechnung verweist die Ausfüllhilfe ausschließlich auf den Pendlerrechner.',
    ],
    quellen: [FORMULAR_L1, AUSFUELLHILFE_L2],
  },
  finanzOnline: null,
  quellen: [
    {
      titel: 'Finanzministerium: Allgemeines zum Pendlerpauschale',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/pendlerfoerderung-das-pendlerpauschale/allgemeines-zum-pendlerpauschale.html',
    },
    {
      titel: 'oesterreich.gv.at: Beantragung des Pendlerpauschales und des Pendlereuros',
      url: 'https://www.oesterreich.gv.at/de/themen/steuern_und_finanzen/unterstuetzungen_beihilfen_und_foerderungen/pendlerpauschale_und_kilometergeld/1/Seite.1930800',
    },
    {
      titel: 'Finanzministerium: Häufige Fragen zum Pendlerrechner',
      url: 'https://www.bmf.gv.at/services/berechnungsprogramme/pendlerrechner-faq.html',
    },
  ],
  geprueftAm: null,
};
