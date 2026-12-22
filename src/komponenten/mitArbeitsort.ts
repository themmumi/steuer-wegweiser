import type { Frage, Pfad } from '@/fragebogen/typen';

/**
 * Wer in Österreich und im Ausland arbeitet, bekommt ähnliche Fragen zu zwei Stellen. Diese
 * Zeile unter der Frage sagt, dass jetzt die Arbeit in Österreich gemeint ist.
 */
export function mitArbeitsort<T extends Pick<Frage, 'nurArbeitInOesterreich'>>(
  frage: T,
  pfade: readonly Pfad[],
): T & { zusatz?: string } {
  return frage.nurArbeitInOesterreich && pfade.length > 1
    ? { ...frage, zusatz: 'Hier geht es nur um Ihre Arbeit in Österreich.' }
    : frage;
}
