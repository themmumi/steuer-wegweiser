import type { Thema } from '@/fragebogen/typen';

import { AUSFUELLHILFE_L2, FORMULAR_L1, FORMULAR_STAND } from './formular';

export const familie: Thema = {
  id: 'familie',
  titel: 'Kinder und Familie',
  fragen: [
    {
      id: 'familie.kind',
      warum: 'An die Familienbeihilfe knüpfen mehrere Absetzbeträge für Familien an.',
      uebernimmt: { frageId: 'grenz-familie.kind', antworten: ['nein'] },
      text: 'Wurde 2026 für ein Kind von Ihnen Familienbeihilfe bezogen – von Ihnen selbst oder von Ihrer Partnerin oder Ihrem Partner?',
      erklaerung: {
        begriff: 'Familienbeihilfe',
        text: 'Das ist das Geld, das Eltern in Österreich regelmäßig für ihre Kinder vom Staat bekommen. Früher sagte man oft „Kinderbeihilfe“.',
      },
    },
    {
      id: 'familie.unterhalt',
      warum: 'Bei Unterhalt für ein Kind könnte ein Absetzbetrag in Frage kommen.',
      uebernimmt: { frageId: 'grenz-absetzbetraege.unterhalt', antworten: ['ja', 'nein', 'weissNicht'] },
      text: 'Haben Sie 2026 Unterhalt für ein Kind gezahlt, das nicht bei Ihnen wohnt?',
      erklaerung: {
        begriff: 'Unterhalt',
        text: 'Gemeint sind regelmäßige Zahlungen für ein Kind, das in einem anderen Haushalt lebt. Viele sagen dazu „Alimente“.',
      },
    },
  ],
  relevantWenn: [
    [{ frageId: 'familie.kind', antworten: ['ja'] }],
    [{ frageId: 'familie.unterhalt', antworten: ['ja'] }],
  ],
  kurzGesagt:
    'Mit Kindern oder bei Unterhalt für ein Kind könnten Absetzbeträge in Frage kommen; sie werden direkt von der Steuer abgezogen. Den Familienbonus Plus muss man in der Arbeitnehmerveranlagung noch einmal beantragen, auch wenn der Arbeitgeber ihn schon berücksichtigt hat.',
  erklaerung: [
    'Für Familien gibt es mehrere Absetzbeträge. Ein Absetzbetrag wird direkt von der Steuer abgezogen.',
    'Der Familienbonus Plus setzt grundsätzlich voraus, dass für das Kind österreichische Familienbeihilfe bezogen wird. Die Eltern können ihn untereinander aufteilen; insgesamt gibt es ihn pro Kind nur einmal. Ab dem 18. Geburtstag des Kindes ist er niedriger. Für Kinder, die in einem Land außerhalb von EU, EWR und Schweiz leben, gibt es ihn nicht.',
    'Den Familienbonus Plus kann der Arbeitgeber schon bei der Lohnabrechnung berücksichtigen. Wer eine Arbeitnehmerveranlagung abgibt, muss ihn dort trotzdem noch einmal beantragen – sonst kann es zu einer Nachzahlung kommen.',
    'Der Alleinverdienerabsetzbetrag ist für Personen mit mindestens einem Kind gedacht, die mehr als sechs Monate im Jahr verheiratet sind oder in einer Partnerschaft leben und deren Partnerin oder Partner nur wenig verdient. Dafür gibt es eine Einkommensgrenze.',
    'Der Alleinerzieherabsetzbetrag ist für Personen mit mindestens einem Kind gedacht, die höchstens sechs Monate im Jahr mit einer Partnerin oder einem Partner zusammenleben und für ihr Kind mehr als sechs Monate den Kinderabsetzbetrag erhalten. Den Kinderabsetzbetrag bekommt, wer Familienbeihilfe bezieht.',
    'Der Unterhaltsabsetzbetrag ist für Personen gedacht, die für ein Kind in einem anderen Haushalt nachweislich den gesetzlichen Unterhalt zahlen. Weder sie selbst noch ihre Partnerin oder ihr Partner dürfen für dieses Kind Familienbeihilfe beziehen.',
  ],
  belege: [
    'Name, Geburtsdatum und Sozialversicherungsnummer des Kindes',
    'Bestätigung über den Bezug der Familienbeihilfe',
    'Bei Unterhalt: Zahlungsnachweise und die Vereinbarung oder der Beschluss über die Höhe',
    'Ihre Lohnabrechnung – dort sehen Sie, ob der Arbeitgeber schon etwas berücksichtigt hat',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [
      {
        punkt: '5.1.1',
        bezeichnung:
          'Alleinverdienerabsetzbetrag wird beantragt und ich erkläre, dass mein*e Partner*in diesen nicht in Anspruch nimmt.',
      },
      {
        punkt: '5.1.2',
        bezeichnung: 'Alleinerzieherabsetzbetrag wird beantragt.',
      },
      {
        punkt: '5.1.3',
        bezeichnung:
          'Anzahl der Kinder, für die ich oder mein*e Partner*in für mindestens sieben Monate die Familienbeihilfe bezogen habe/hat',
      },
    ],
    beilagen: [
      'L 1k – für den Familienbonus Plus und den Unterhaltsabsetzbetrag; für jedes Kind eine eigene Beilage',
      'L 1k-bF – für den Familienbonus Plus in besonderen Fällen',
    ],
    hinweise: [
      'Laut Ausfüllhilfe ist der Alleinverdiener- oder Alleinerzieherabsetzbetrag in der Arbeitnehmerveranlagung zu beantragen, auch wenn er schon bei der Lohnverrechnung berücksichtigt wurde. Punkt 5.1.3 ist dann jedenfalls auszufüllen.',
    ],
    quellen: [FORMULAR_L1, AUSFUELLHILFE_L2],
  },
  finanzOnline: null,
  quellen: [
    {
      titel: 'oesterreich.gv.at: Absetzbeträge für Familien',
      url: 'https://www.oesterreich.gv.at/de/themen/familie_und_partnerschaft/finanzielle-unterstuetzungen/6/Seite.080720',
    },
    {
      titel: 'Finanzministerium: Familienbonus Plus',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/steuertarif-steuerabsetzbetraege/familienbonus-plus.html',
    },
  ],
  geprueftAm: null,
};
