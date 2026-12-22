import type { Thema } from '@/fragebogen/typen';

import { FORMULAR_L1, FORMULAR_STAND, KENNZAHLEN_LISTE_2026 } from './formular';

export const krankheit: Thema = {
  id: 'krankheit',
  pfade: ['A', 'B-LI', 'B-CH'],
  titel: 'Krankheit und Behinderung',
  fragen: [
    {
      id: 'krankheit.kosten',
      warum:
        'Selbst bezahlte Krankheitskosten können zählen, wenn sie über einem Selbstbehalt liegen.',
      text: 'Haben Sie 2026 selbst viel Geld für Ärztin oder Arzt, Zahnbehandlung, Medikamente, Brille oder Ähnliches bezahlt?',
      erklaerung: {
        begriff: 'Krankheitskosten',
        text: 'Gemeint sind Kosten, die Sie selbst getragen haben. Was die Krankenkasse oder eine Versicherung ersetzt hat, zählt nicht.',
      },
    },
    {
      id: 'krankheit.behinderung',
      warum: 'Ab diesem Grad der Behinderung gibt es einen Pauschalbetrag.',
      text: 'Haben Sie eine amtlich bestätigte Behinderung von mindestens 25 Prozent?',
      erklaerung: {
        begriff: 'Grad der Behinderung',
        text: 'Den Grad der Behinderung bescheinigt eine amtliche Stelle, in den meisten Fällen das Sozialministeriumservice. Er steht zum Beispiel im Behindertenpass.',
      },
    },
  ],
  relevantWenn: [
    [{ frageId: 'krankheit.kosten', antworten: ['ja'] }],
    [{ frageId: 'krankheit.behinderung', antworten: ['ja'] }],
  ],
  kurzGesagt:
    'Selbst bezahlte Krankheitskosten können zählen, wirken sich aber erst über einem Selbstbehalt aus. Bei einer Behinderung von mindestens 25 Prozent gibt es einen Pauschalbetrag ohne Selbstbehalt.',
  erklaerung: [
    'Krankheitskosten können als außergewöhnliche Belastung zählen. Beispiele sind Honorare für Ärztinnen und Ärzte, Medikamente, Rezeptgebühren, Zahnbehandlung, Brillen, Hörgeräte und Fahrten zur Behandlung.',
    'Was die Krankenkasse oder eine Versicherung ersetzt hat, wird abgezogen.',
    'Krankheitskosten wirken sich erst aus, wenn sie höher sind als ein Selbstbehalt. Den Selbstbehalt berechnet das Finanzamt; er hängt vom Einkommen und von der Familiensituation ab. Kleinere Beträge können deshalb ohne Wirkung bleiben.',
    'Bei einer Behinderung von mindestens 25 Prozent gibt es einen Pauschalbetrag ohne Selbstbehalt, der vom Grad der Behinderung abhängt. Statt der Pauschalbeträge können auch die tatsächlichen Kosten der Behinderung angegeben werden. Wer das ganze Jahr Pflegegeld bezieht, bekommt den Pauschalbetrag nicht.',
    'Kosten für die Heilbehandlung, die mit der Behinderung zusammenhängen, zählen ebenfalls ohne Selbstbehalt.',
    'Die Behinderung muss auf Verlangen des Finanzamts mit einer amtlichen Bescheinigung nachgewiesen werden, zum Beispiel mit dem Behindertenpass. Mit Zustimmung werden die Daten elektronisch an das Finanzamt übermittelt; dann muss man sich um den Nachweis nicht mehr kümmern.',
  ],
  belege: [
    'Rechnungen und Zahlungsbestätigungen',
    'Abrechnungen der Krankenkasse oder Versicherung über das, was ersetzt wurde',
    'Bei Behinderung: Behindertenpass oder amtliche Bescheinigung',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [
      { kennzahl: '730', bezeichnung: 'Krankheitskosten (inkl. Zahnersatz)' },
      { bezeichnung: 'Grad der Behinderung' },
      {
        kennzahl: '439',
        bezeichnung:
          'Anstelle der pauschalen Freibeträge werden tatsächliche Kosten geltend gemacht',
      },
    ],
    beilagen: ['L 1ab – für außergewöhnliche Belastungen'],
    hinweise: [
      'Diese Felder stehen in der Beilage L 1ab. Sie sind über die Kennzahlenliste des Finanzministeriums für 2026 belegt, weil die Beilage selbst für 2026 noch nicht erschienen war.',
    ],
    quellen: [FORMULAR_L1, KENNZAHLEN_LISTE_2026],
  },
  finanzOnline: null,
  quellen: [
    {
      titel: 'Finanzministerium: Außergewöhnliche Belastungen – Überblick',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/aussergewoehnliche-belastungen/aussergewoehnliche-belastungen-ueberblick.html',
    },
    {
      titel: 'Finanzministerium: Außergewöhnliche Belastungen mit Selbstbehalt',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/aussergewoehnliche-belastungen/aussergewoehnliche-belastungen-mit-selbstbehalt.html',
    },
    {
      titel: 'Finanzministerium: Außergewöhnliche Belastungen bei Behinderungen',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/aussergewoehnliche-belastungen/aussergewoehnliche-belastungen-bei-behinderung.html',
    },
  ],
  geprueftAm: null,
};
