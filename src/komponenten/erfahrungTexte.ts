import type { Erfahrung } from '@/fragebogen/typen';

/** Wie die Erfahrungs-Stufen in der App heißen. */
export const ERFAHRUNG_TITEL: Record<Erfahrung, string> = {
  neu: 'Noch nie gemacht',
  etwas: 'Schon einmal gemacht',
  profi: 'Kenne mich gut aus',
};

/** Was jede Stufe in der App ändert. */
export const ERFAHRUNG_WIRKUNG: Record<Erfahrung, string> = {
  neu: 'Die App erklärt zuerst kurz, worum es geht, und zeigt bei jeder Frage gleich die Erklärung.',
  etwas: 'Erklärungen gibt es, wenn Sie auf „Was heißt das?“ tippen.',
  profi: 'Auf den Themenseiten steht gleich oben, wo das im Formular steht.',
};
