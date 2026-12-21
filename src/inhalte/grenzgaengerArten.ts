import type { Pfad } from '@/fragebogen/typen';

/**
 * Die vier Arten von Grenzgängern, wie sie im Menü stehen. Die Texte sagen nur,
 * wer gemeint ist und was die App dazu erklärt, nichts zur Steuer.
 */

export type GrenzgaengerArt = {
  /** Steht auch in der Adresse der Seite. */
  id: string;
  pfad: Exclude<Pfad, 'A'>;
  titel: string;
  /** Wohnland und Arbeitsland in einem Satzteil. */
  wer: string;
  /** Was die Seite erklärt. */
  umfang: string;
};

export type ArtenGruppe = {
  id: string;
  titel: string;
  erklaerung: string;
  arten: readonly GrenzgaengerArt[];
};

const NUR_OESTERREICH =
  'Die App erklärt hier nur die österreichische Seite. Für das Wohnland sind die Behörden dort zuständig.';

export const ARTEN_GRUPPEN: readonly ArtenGruppe[] = [
  {
    id: 'auspendler',
    titel: 'Auspendler',
    erklaerung: 'In Österreich wohnen und im Ausland arbeiten.',
    arten: [
      {
        id: 'auspendler-liechtenstein',
        pfad: 'B-LI',
        titel: 'Auspendler nach Liechtenstein',
        wer: 'Wohnen in Österreich, arbeiten in Liechtenstein',
        umfang: 'Hier steht, was für Steuer, Versicherung und Familie zu beachten ist.',
      },
      {
        id: 'auspendler-schweiz',
        pfad: 'B-CH',
        titel: 'Auspendler in die Schweiz',
        wer: 'Wohnen in Österreich, arbeiten in der Schweiz',
        umfang: 'Hier steht, was für Steuer, Versicherung und Familie zu beachten ist.',
      },
    ],
  },
  {
    id: 'einpendler',
    titel: 'Einpendler',
    erklaerung: 'Im Ausland wohnen und in Österreich arbeiten.',
    arten: [
      {
        id: 'einpendler-liechtenstein',
        pfad: 'C-LI',
        titel: 'Einpendler aus Liechtenstein',
        wer: 'Wohnen in Liechtenstein, arbeiten in Österreich',
        umfang: NUR_OESTERREICH,
      },
      {
        id: 'einpendler-schweiz',
        pfad: 'C-CH',
        titel: 'Einpendler aus der Schweiz',
        wer: 'Wohnen in der Schweiz, arbeiten in Österreich',
        umfang: NUR_OESTERREICH,
      },
    ],
  },
];

export const GRENZGAENGER_ARTEN: readonly GrenzgaengerArt[] = ARTEN_GRUPPEN.flatMap(
  (gruppe) => gruppe.arten,
);

export function findeArt(id: string | undefined): GrenzgaengerArt | undefined {
  return GRENZGAENGER_ARTEN.find((art) => art.id === id);
}
