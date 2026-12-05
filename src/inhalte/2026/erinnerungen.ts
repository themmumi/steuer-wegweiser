import type { Erinnerung } from '@/fragebogen/typen';

/**
 * Erinnerungen zum Steuerjahr 2026. Jede kommt genau einmal. Termine mit
 * Steueraussage stützen sich auf einen Grundwissen-Text (`belegtIn`) und sagen
 * nichts, was dort nicht steht.
 */
export const erinnerungen: readonly Erinnerung[] = [
  {
    id: 'belege',
    titel: 'Belege sammeln',
    beschreibung:
      'Anfang Dezember: Das Jahr geht zu Ende. Ein guter Zeitpunkt, Rechnungen und Bestätigungen zusammenzusuchen, solange man sie noch findet.',
    mitteilung: {
      titel: 'Belege für 2026 sammeln',
      text: 'Das Jahr geht zu Ende. In der App sehen Sie, welche Unterlagen zu Ihren Themen passen.',
    },
    datum: '2026-12-01',
    belegtIn: [],
  },
  {
    id: 'lohnzettel',
    titel: 'Lohnzettel ist da',
    beschreibung:
      'Anfang März 2027: Die Arbeitgeber übermitteln den Jahreslohnzettel grundsätzlich bis Ende Februar. Erst dann kann das Finanzamt den Antrag bearbeiten.',
    mitteilung: {
      titel: 'Arbeitnehmerveranlagung 2026',
      text: 'Ende Februar ist vorbei: Die Jahreslohnzettel für 2026 sollten jetzt beim Finanzamt sein.',
    },
    datum: '2027-03-01',
    belegtIn: ['lohnzettel', 'wie'],
  },
  {
    id: 'automatisch',
    titel: 'Vor Ende Juni',
    beschreibung:
      'Anfang Juni 2027: Ist bis Ende Juni kein Antrag eingelangt, macht das Finanzamt die Arbeitnehmerveranlagung unter bestimmten Voraussetzungen von selbst. Auch danach kann man noch selbst einen Antrag stellen.',
    mitteilung: {
      titel: 'Arbeitnehmerveranlagung 2026',
      text: 'Ist bis Ende Juni kein Antrag eingelangt, kann das Finanzamt die Arbeitnehmerveranlagung von selbst machen. Mehr dazu in der App.',
    },
    datum: '2027-06-01',
    belegtIn: ['automatisch'],
  },
  {
    id: 'frist',
    titel: 'Letztes Jahr für den Antrag',
    beschreibung:
      'Anfang November 2031: Den Antrag für 2026 kann man bis 31. Dezember 2031 stellen. Diese Erinnerung kommt kurz vor Ablauf.',
    mitteilung: {
      titel: 'Arbeitnehmerveranlagung 2026',
      text: 'Den Antrag für 2026 kann man noch bis 31. Dezember 2031 stellen.',
    },
    datum: '2031-11-03',
    belegtIn: ['wie'],
  },
];
