import type { Thema } from '@/fragebogen/typen';

import { FORMULAR_L1, FORMULAR_STAND } from './formular';

export const arbeitgeber: Thema = {
  id: 'arbeitgeber',
  titel: 'Mehrere Arbeitgeber',
  pflicht: true,
  fragen: [
    {
      id: 'arbeitgeber.gleichzeitig',
      warum:
        'Mit mehreren Arbeitgebern zur selben Zeit kann eine Arbeitnehmerveranlagung Pflicht sein.',
      text: 'Hatten Sie 2026 zur selben Zeit zwei oder mehr Arbeitgeber?',
      erklaerung: {
        begriff: 'Zur selben Zeit',
        text: 'Gemeint ist: Sie haben in einem Zeitraum von mehreren Arbeitgebern gleichzeitig Lohn bekommen, zum Beispiel aus zwei Teilzeitstellen. Ein Wechsel von einer Stelle zur nächsten ist damit nicht gemeint.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'arbeitgeber.gleichzeitig', antworten: ['ja'] }]],
  kurzGesagt:
    'Wer zur selben Zeit von mehreren Arbeitgebern Lohn bekommen hat, muss ab einem bestimmten Einkommen eine Arbeitnehmerveranlagung abgeben. Dabei kann Steuer nachzuzahlen sein.',
  erklaerung: [
    'Hier geht es nicht um etwas zum Absetzen, sondern um eine mögliche Pflicht.',
    'Wer im Jahr zumindest zeitweise von zwei oder mehr Arbeitgebern gleichzeitig Lohn bekommen hat, muss ab einem bestimmten Jahreseinkommen eine Arbeitnehmerveranlagung abgeben. Das heißt Pflichtveranlagung.',
    'Der Grund: Bei mehreren Arbeitsverhältnissen zählt für die Steuer die Summe der Löhne. Das Finanzamt rechnet die Lohnzettel zusammen. Dabei kann es sein, dass Lohn nachversteuert werden muss.',
    'Für die Pflichtveranlagung nennt das Finanzministerium Fristen: bis 30. April des folgenden Jahres auf Papier, bis 30. Juni über FinanzOnline. Wer nichts abgibt, bekommt ein Erinnerungsschreiben; danach erstellt das Finanzamt den Bescheid aus den Daten, die es hat.',
    'Auch bei einer Pflichtveranlagung können die anderen Themen in dieser App eine Rolle spielen.',
  ],
  belege: ['Lohnabrechnungen oder Jahreslohnzettel von allen Arbeitgebern'],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [
      {
        punkt: '4',
        bezeichnung: 'Anzahl der (inländischen) gehalts- oder pensionsauszahlenden Stellen im Jahr 2026',
      },
    ],
    beilagen: [],
    hinweise: [],
    quellen: [FORMULAR_L1],
  },
  finanzOnline: null,
  quellen: [
    {
      titel: 'Finanzministerium: Arbeitnehmerveranlagung – Überblick',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/verfahren-arbeitnehmerinnenveranlagung/arbeitnehmerinnenveranlagung.html',
    },
    {
      titel: 'oesterreich.gv.at: Lohnsteuer bei mehreren Arbeitsverhältnissen',
      url: 'https://www.oesterreich.gv.at/de/themen/arbeit_beruf_und_pension/berufsleben/5/Seite.2070030',
    },
    {
      titel:
        'Finanzministerium: Häufig gestellte Fragen zu den Erinnerungsschreiben Pflichtveranlagung',
      url: 'https://www.bmf.gv.at/public/informationen/pflichtveranlagung.html',
    },
  ],
  geprueftAm: null,
};
