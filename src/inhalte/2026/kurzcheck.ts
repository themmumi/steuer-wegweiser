import type { KurzCheckFrage } from '@/fragebogen/typen';

/**
 * Fälle, die die App laut Plan noch nicht abdeckt (docs/plan.md, „Kommt später“).
 * Wohnland und Arbeitsland fragt die Lage-Abfrage davor (src/inhalte/lage.ts).
 * Die Hinweise sagen nur, was die App nicht erklärt – sie enthalten keine Steueraussagen.
 */
export const kurzCheck: readonly KurzCheckFrage[] = [
  {
    id: 'kurzcheck.nebeneinkuenfte',
    warum:
      'Für solche Einnahmen gelten eigene Regeln, die diese App noch nicht erklärt. Sie weist dann darauf hin.',
    text: 'Hatten Sie 2026 neben Ihrem Lohn noch andere Einnahmen aus Arbeit – zum Beispiel aus selbstständiger Arbeit?',
    erklaerung: {
      begriff: 'Andere Einnahmen aus Arbeit',
      text: 'Gemeint ist Geld, das nicht als Lohn oder Gehalt von einem Arbeitgeber kommt. Zum Beispiel: Sie schreiben selbst Rechnungen, arbeiten mit Werkvertrag oder haben ein Gewerbe.',
    },
    hinweis:
      'Einnahmen neben dem Lohn, etwa aus selbstständiger Arbeit, erklärt diese App noch nicht. Dafür gelten eigene Regeln.',
  },
  {
    id: 'kurzcheck.vermietung',
    warum:
      'Für Mieteinnahmen gelten eigene Regeln, die diese App noch nicht erklärt. Sie weist dann darauf hin.',
    text: 'Haben Sie 2026 eine Wohnung, ein Haus oder ein Grundstück vermietet oder verpachtet?',
    hinweis:
      'Einnahmen aus Vermietung und Verpachtung erklärt diese App noch nicht. Dafür gelten eigene Regeln.',
  },
  {
    id: 'kurzcheck.pension',
    warum:
      'Die App ist für Arbeitnehmerinnen und Arbeitnehmer gemacht. Bei einer Pension weist sie auf Lücken hin.',
    text: 'Haben Sie 2026 eine Pension bekommen?',
    hinweis:
      'Diese App ist für Arbeitnehmerinnen und Arbeitnehmer gemacht. Was für Pensionen gilt, erklärt sie noch nicht.',
  },
];
