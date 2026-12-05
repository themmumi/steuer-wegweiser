import type { Thema } from '@/fragebogen/typen';

import { FORMULAR_STAND, KENNZAHLEN_LISTE } from './formular';

export const beitraege: Thema = {
  id: 'beitraege',
  titel: 'Gewerkschaft und Betriebsrat',
  fragen: [
    {
      id: 'beitraege.gezahlt',
      text: 'Haben Sie 2026 Beiträge an eine Gewerkschaft gezahlt, oder wurde Ihnen eine Betriebsratsumlage vom Lohn abgezogen?',
      erklaerung: {
        begriff: 'Betriebsratsumlage',
        text: 'Das ist ein kleiner Betrag für den Betriebsrat, den der Arbeitgeber vom Lohn abzieht. Ob das bei Ihnen so ist, steht auf Ihrer Lohnabrechnung.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'beitraege.gezahlt', antworten: ['ja'] }]],
  kurzGesagt:
    'Gewerkschaftsbeiträge, die der Arbeitgeber nicht schon abgezogen hat, und die Betriebsratsumlage können in der Arbeitnehmerveranlagung angegeben werden.',
  erklaerung: [
    'Gewerkschaftsbeiträge können als Werbungskosten zählen – aber nur, wenn der Arbeitgeber sie nicht schon einbehalten und bei der Lohnabrechnung berücksichtigt hat.',
    'Hat der Arbeitgeber den Beitrag nicht einbehalten, zum Beispiel weil man ihn selbst an die Gewerkschaft überweist, kommt die Arbeitnehmerveranlagung in Frage.',
    'Die Betriebsratsumlage zieht zwar der Arbeitgeber ab, sie senkt die Steuer bei der laufenden Lohnabrechnung aber nicht. Sie kann in der Arbeitnehmerveranlagung angegeben werden.',
    'Die Betriebsratsumlage gehört zu den Ausgaben, die sich erst auswirken, wenn sie im Jahr zusammen mit anderen Ausgaben für den Beruf höher sind als der Pauschalbetrag für Werbungskosten. Dieser Pauschalbetrag ist schon in der Lohnsteuer eingerechnet.',
  ],
  belege: [
    'Ihre Lohnabrechnungen – dort sehen Sie, ob Gewerkschaftsbeitrag oder Betriebsratsumlage abgezogen wurden',
    'Zahlungsbestätigung oder Jahresbestätigung der Gewerkschaft, wenn Sie selbst überwiesen haben',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [
      {
        kennzahl: '717',
        bezeichnung: 'Gewerkschaftsbeiträge, sonstige Beiträge',
      },
    ],
    beilagen: [],
    hinweise: [
      'Unter welcher Kennzahl die Betriebsratsumlage steht, nennen die gelesenen amtlichen Unterlagen nicht ausdrücklich.',
    ],
    quellen: [KENNZAHLEN_LISTE],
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
