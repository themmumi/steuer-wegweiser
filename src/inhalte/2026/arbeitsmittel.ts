import type { Thema } from '@/fragebogen/typen';

import { FORMULAR_L1, FORMULAR_STAND } from './formular';

export const arbeitsmittel: Thema = {
  id: 'arbeitsmittel',
  titel: 'Dinge für die Arbeit',
  fragen: [
    {
      id: 'arbeitsmittel.gekauft',
      warum: 'Was man selbst für den Beruf kauft, kann in der Arbeitnehmerveranlagung zählen.',
      nurArbeitInOesterreich: true,
      text: 'Haben Sie 2026 selbst etwas für Ihre Arbeit gekauft – zum Beispiel Werkzeug, einen Computer, Fachbücher oder Arbeitskleidung?',
      erklaerung: {
        begriff: 'Arbeitsmittel',
        text: 'Gemeint sind Dinge, die Sie für Ihren Beruf brauchen und selbst bezahlt haben. Was Ihr Arbeitgeber bezahlt oder ersetzt hat, zählt nicht.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'arbeitsmittel.gekauft', antworten: ['ja'] }]],
  kurzGesagt:
    'Was man selbst für die Arbeit kauft, zum Beispiel Werkzeug, Fachbücher oder Berufskleidung, kann zählen. Es wirkt sich aber erst aus, wenn die Ausgaben für den Beruf zusammen über einem Pauschalbetrag liegen.',
  erklaerung: [
    'Ausgaben für Arbeitsmittel und Werkzeug können als Werbungskosten zählen. Beispiele sind ein Computer, Messer bei Köchinnen und Köchen oder Musikinstrumente.',
    'Teurere Arbeitsmittel werden nicht auf einmal berücksichtigt, sondern über mehrere Jahre verteilt. Bei einem Computer, der auch zu Hause steht, wird ein Teil als private Nutzung abgezogen.',
    'Bei Kleidung zählt nur typische Berufskleidung oder Schutzkleidung, etwa ein Monteuranzug, eine Uniform oder Dienstkleidung mit Firmenzeichen, die wie eine Uniform wirkt. Kleidung, die man üblicherweise auch privat trägt, zählt nicht – auch dann nicht, wenn sie am Arbeitsplatz verlangt wird.',
    'Fachbücher können zählen, wenn auf der Rechnung der genaue Titel steht. Zeitungen und allgemeine Nachschlagewerke gelten grundsätzlich als privat.',
    'Ein Pauschalbetrag für Werbungskosten ist schon in der Lohnsteuer eingerechnet, auch wenn man gar keine solchen Ausgaben hat. Ausgaben wie diese wirken sich deshalb erst aus, wenn sie im Jahr zusammen höher sind als dieser Pauschalbetrag.',
  ],
  belege: [
    'Rechnungen mit genauer Bezeichnung – bei Büchern mit dem Titel',
    'Zahlungsbestätigungen',
    'Bei Geräten, die Sie auch privat nutzen: Notizen dazu, wie viel Sie sie beruflich verwenden',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [
      {
        punkt: '10.2.2',
        kennzahl: '169',
        bezeichnung: 'Digitale Arbeitsmittel (z. B. Computer, Internet)',
      },
      {
        punkt: '10.2.3',
        kennzahl: '719',
        bezeichnung: 'Andere Arbeitsmittel, die nicht in Kennzahl 169 zu erfassen sind',
      },
      {
        punkt: '10.2.4',
        kennzahl: '720',
        bezeichnung:
          'Fachliteratur (keine allgemein bildenden Werke wie Lexika, Nachschlagewerke, Zeitungen etc.)',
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
