import type { Thema } from '@/fragebogen/typen';

import { FORMULAR_L1, FORMULAR_STAND } from './formular';

export const telearbeit: Thema = {
  id: 'telearbeit',
  titel: 'Arbeiten von zu Hause',
  fragen: [
    {
      id: 'telearbeit.tage',
      warum: 'Ganze Arbeitstage zu Hause können in der Arbeitnehmerveranlagung zählen.',
      nurArbeitInOesterreich: true,
      text: 'Haben Sie 2026 an manchen Tagen von zu Hause aus gearbeitet?',
      erklaerung: {
        begriff: 'Telearbeit (Homeoffice)',
        text: 'Gemeint ist: Sie erledigen Ihre Arbeit an manchen Tagen den ganzen Tag in Ihrer Wohnung statt im Betrieb. Seit 2025 zählt auch ein anderer Ort außerhalb des Betriebs, zum Beispiel ein Coworking-Space. Im Steuerrecht heißt das seit 2025 „Telearbeit“; vorher hieß es „Homeoffice“.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'telearbeit.tage', antworten: ['ja'] }]],
  kurzGesagt:
    'Ganze Arbeitstage zu Hause oder an einem anderen Ort außerhalb des Betriebs können zählen, wenn es dazu eine Vereinbarung mit dem Arbeitgeber gibt. Stehen die Tage im Lohnzettel, wird das automatisch berücksichtigt.',
  erklaerung: [
    'Für Tage, an denen man ganz in Telearbeit arbeitet, gibt es das Telearbeitspauschale: einen kleinen Betrag pro Telearbeitstag, für höchstens 100 Tage im Jahr.',
    'Voraussetzung ist eine Telearbeitsvereinbarung mit dem Arbeitgeber. Der Arbeitgeber muss die Zahl der Telearbeitstage im Lohnzettel angeben.',
    'Der Arbeitgeber kann das Pauschale steuerfrei auszahlen. Zahlt er weniger als den höchsten Betrag oder gar nichts, zählt der Unterschied als Werbungskosten. Stehen die Telearbeitstage im Lohnzettel, wird dieser Unterschied in der Arbeitnehmerveranlagung automatisch berücksichtigt.',
    'Auch Ausgaben für ergonomische Büromöbel am Arbeitsplatz zu Hause, zum Beispiel Schreibtisch, Drehstuhl oder Lampe, können bis zu einem Höchstbetrag zählen. Dafür sind mindestens 26 Telearbeitstage im Jahr nötig.',
    'Wer ein steuerlich anerkanntes Arbeitszimmer geltend macht, kann das nicht zusätzlich nutzen.',
  ],
  belege: [
    'Ihr Jahreslohnzettel oder Ihre Lohnabrechnungen – dort steht die Zahl der Telearbeitstage',
    'Ihre Telearbeitsvereinbarung mit dem Arbeitgeber',
    'Rechnungen, falls Sie Büromöbel für den Arbeitsplatz zu Hause gekauft haben',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [
      {
        punkt: '10.1.2',
        kennzahl: '158',
        bezeichnung:
          'Gesamte Ausgaben im Veranlagungsjahr für ergonomisch geeignetes Mobiliar für Telearbeit',
      },
    ],
    beilagen: [],
    hinweise: [],
    quellen: [FORMULAR_L1],
  },
  finanzOnline: null,
  quellen: [
    {
      titel: 'Finanzministerium: Häufig gestellte Fragen zum Telearbeitspauschale',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/werbungskosten/home-office-pauschale.html',
    },
    {
      titel: 'oesterreich.gv.at: Steuerliche Telearbeits-Regelungen',
      url: 'https://www.oesterreich.gv.at/de/themen/arbeit_beruf_und_pension/arbeitnehmerveranlagung/steuerliche-telearbeits-regelungen-telearbeitspauschale',
    },
  ],
  geprueftAm: null,
};
