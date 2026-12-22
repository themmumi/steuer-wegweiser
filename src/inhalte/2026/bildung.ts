import type { Thema } from '@/fragebogen/typen';

import { FORMULAR_L1, FORMULAR_STAND } from './formular';

export const bildung: Thema = {
  id: 'bildung',
  titel: 'Kurse und Ausbildung',
  fragen: [
    {
      id: 'bildung.bezahlt',
      warum: 'Selbst bezahlte Kurse, die mit dem Beruf zusammenhängen, können zählen.',
      nurArbeitInOesterreich: true,
      text: 'Haben Sie 2026 selbst Geld für einen Kurs, eine Schulung oder eine Ausbildung bezahlt, die mit Ihrem Beruf zu tun hat?',
      erklaerung: {
        begriff: 'Aus- und Fortbildung',
        text: 'Gemeint sind zum Beispiel Kurse, Seminare, Lehrgänge oder eine Ausbildung. Wichtig ist, dass Sie die Kosten selbst getragen haben und nicht Ihr Arbeitgeber.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'bildung.bezahlt', antworten: ['ja'] }]],
  kurzGesagt:
    'Selbst bezahlte Kurse und Ausbildungen, die mit dem Beruf zusammenhängen, können zählen. Sie wirken sich erst aus, wenn die Ausgaben für den Beruf zusammen über einem Pauschalbetrag liegen.',
  erklaerung: [
    'Kosten für Aus- und Fortbildung können zählen, wenn sie mit dem Beruf zusammenhängen, den man ausübt, oder mit einem verwandten Beruf.',
    'Für eine Umschulung in einen ganz anderen Beruf gelten strengere Voraussetzungen: Sie muss umfassend sein und darauf abzielen, den neuen Beruf tatsächlich auszuüben.',
    'Dazu können Kursbeiträge, Unterlagen und Fachbücher sowie Fahrt- und Nächtigungskosten gehören.',
    'Förderungen, die man steuerfrei bekommen hat, werden abgezogen. Die Kosten zählen in dem Jahr, in dem man sie bezahlt hat.',
    'Ein Pauschalbetrag für Werbungskosten ist schon in der Lohnsteuer eingerechnet. Ausgaben wie diese wirken sich deshalb erst aus, wenn sie im Jahr zusammen höher sind als dieser Pauschalbetrag.',
  ],
  belege: [
    'Rechnungen und Zahlungsbestätigungen',
    'Unterlagen über Förderungen oder Zuschüsse, die Sie bekommen haben',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [
      {
        punkt: '10.2.6',
        kennzahl: '722',
        bezeichnung: 'Fortbildungs-, Ausbildungs- und Umschulungskosten',
      },
    ],
    beilagen: [],
    hinweise: [],
    quellen: [FORMULAR_L1],
  },
  finanzOnline: null,
  quellen: [
    {
      titel: 'Finanzministerium: ABC der Werbungskosten',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/werbungskosten/abc-der-werbungskosten.html',
    },
    {
      titel: 'Finanzministerium: Werbungskosten – Überblick',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/werbungskosten/werbungskosten-ueberblick.html',
    },
  ],
  geprueftAm: null,
};
