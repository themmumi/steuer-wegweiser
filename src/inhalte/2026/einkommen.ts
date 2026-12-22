import type { Thema } from '@/fragebogen/typen';

export const einkommen: Thema = {
  id: 'einkommen',
  titel: 'Wenig verdient',
  fragen: [
    {
      id: 'einkommen.gering',
      warum: 'Auch ohne Lohnsteuer kann es unter Umständen eine Gutschrift geben.',
      nurArbeitInOesterreich: true,
      text: 'Haben Sie 2026 so wenig verdient, dass Ihnen keine Lohnsteuer abgezogen wurde – zum Beispiel in der Lehre, in Teilzeit oder bei einem Ferialjob?',
      erklaerung: {
        begriff: 'Lohnsteuer',
        text: 'Die Lohnsteuer zieht der Arbeitgeber direkt vom Lohn ab. Auf Ihrer Lohnabrechnung steht, ob und wie viel abgezogen wurde. Die Sozialversicherung ist ein eigener Abzug und etwas anderes.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'einkommen.gering', antworten: ['ja'] }]],
  kurzGesagt:
    'Auch wer so wenig verdient, dass keine Lohnsteuer anfällt, kann einen Teil der Sozialversicherungsbeiträge als Gutschrift zurückbekommen. In vielen Fällen geschieht das automatisch.',
  erklaerung: [
    'Wer so wenig verdient, dass keine Lohnsteuer anfällt, hat trotzdem Beiträge zur Sozialversicherung gezahlt. Ein Teil davon kann als Gutschrift zurückkommen. Das heißt Negativsteuer oder SV-Rückerstattung.',
    'Das betrifft vor allem Teilzeitbeschäftigte, Lehrlinge, Ferialpraktikantinnen und Ferialpraktikanten, Pflichtpraktikantinnen und Pflichtpraktikanten sowie geringfügig Beschäftigte, die Sozialversicherungsbeiträge zahlen. Freie Dienstnehmerinnen und freie Dienstnehmer sind grundsätzlich ausgenommen.',
    'Die Gutschrift gibt es über die Arbeitnehmerveranlagung. In vielen Fällen erfolgen der Ausgleich und die Auszahlung inzwischen automatisch; sonst muss man die Arbeitnehmerveranlagung selbst einreichen.',
  ],
  belege: [
    'Ihre Lohnabrechnungen oder der Jahreslohnzettel – dort sehen Sie Lohnsteuer und Sozialversicherung',
  ],
  imFormular: null,
  finanzOnline: null,
  quellen: [
    {
      titel: 'oesterreich.gv.at: Negativsteuer',
      url: 'https://www.oesterreich.gv.at/de/lexicon/N/Seite.991530',
    },
  ],
  geprueftAm: null,
};
