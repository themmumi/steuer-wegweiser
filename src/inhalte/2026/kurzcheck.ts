import type { KurzCheckFrage } from '@/fragebogen/typen';

/**
 * Fälle, die die App laut Plan noch nicht abdeckt (docs/plan.md, „Kommt später“).
 * Die Hinweise sagen nur, was die App nicht erklärt – sie enthalten keine Steueraussagen.
 */
export const kurzCheck: readonly KurzCheckFrage[] = [
  {
    id: 'kurzcheck.ausland',
    text: 'Haben Sie 2026 im Ausland gearbeitet oder Lohn aus dem Ausland bekommen?',
    erklaerung: {
      begriff: 'Arbeit im Ausland',
      text: 'Zum Beispiel: Sie wohnen in Österreich und arbeiten in der Schweiz, in Liechtenstein oder in Deutschland. Solche Personen nennt man Grenzgängerinnen und Grenzgänger.',
    },
    hinweis:
      'Arbeit im Ausland und Lohn aus dem Ausland erklärt diese App noch nicht. Dafür gelten eigene Regeln.',
  },
  {
    id: 'kurzcheck.nebeneinkuenfte',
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
    text: 'Haben Sie 2026 eine Wohnung, ein Haus oder ein Grundstück vermietet oder verpachtet?',
    hinweis:
      'Einnahmen aus Vermietung und Verpachtung erklärt diese App noch nicht. Dafür gelten eigene Regeln.',
  },
  {
    id: 'kurzcheck.pension',
    text: 'Haben Sie 2026 eine Pension bekommen?',
    hinweis:
      'Diese App ist für Arbeitnehmerinnen und Arbeitnehmer gemacht. Was für Pensionen gilt, erklärt sie noch nicht.',
  },
];
