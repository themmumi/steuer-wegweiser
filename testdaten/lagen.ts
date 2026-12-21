import type { AbdeckungsGrund } from '@/inhalte/lage';
import type { Lage, Pfad } from '@/fragebogen/typen';

/** Erfundene Beispielfälle für die Lage-Abfrage. Keine echten Personen. */
export type LageFall = {
  name: string;
  lage: Lage;
  pfade: Pfad[];
  nichtAbgedeckt?: AbdeckungsGrund[];
  unsicher?: AbdeckungsGrund[];
};

export const lageFaelle: LageFall[] = [
  {
    name: 'Erika wohnt und arbeitet in Österreich',
    lage: { wohnland: 'oesterreich', arbeitslaender: ['oesterreich'] },
    pfade: ['A'],
  },
  {
    name: 'Max pendelt nach Liechtenstein, privater Arbeitgeber',
    lage: {
      wohnland: 'oesterreich',
      arbeitslaender: ['liechtenstein'],
      oeffentlicherArbeitgeber: 'nein',
      phase: 'erstesJahr',
    },
    pfade: ['B-LI'],
  },
  {
    name: 'Jana pendelt in die Schweiz',
    lage: { wohnland: 'oesterreich', arbeitslaender: ['schweiz'], phase: 'laufend' },
    pfade: ['B-CH'],
  },
  {
    name: 'Luca wohnt in Liechtenstein und arbeitet in Österreich',
    lage: { wohnland: 'liechtenstein', arbeitslaender: ['oesterreich'], phase: 'laufend' },
    pfade: ['C-LI'],
  },
  {
    name: 'Mia wohnt in der Schweiz und arbeitet in Österreich',
    lage: { wohnland: 'schweiz', arbeitslaender: ['oesterreich'], phase: 'wechsel' },
    pfade: ['C-CH'],
  },
  {
    name: 'Tom hat im Lauf des Jahres nach Liechtenstein gewechselt',
    lage: {
      wohnland: 'oesterreich',
      arbeitslaender: ['oesterreich', 'liechtenstein'],
      oeffentlicherArbeitgeber: 'nein',
      phase: 'erstesJahr',
    },
    pfade: ['A', 'B-LI'],
  },
  {
    name: 'Eva arbeitet bei einer Gemeinde in Liechtenstein',
    lage: {
      wohnland: 'oesterreich',
      arbeitslaender: ['liechtenstein'],
      oeffentlicherArbeitgeber: 'ja',
    },
    pfade: [],
    nichtAbgedeckt: ['oeffentlich'],
  },
  {
    name: 'Paul weiß nicht, ob sein Arbeitgeber öffentlich ist',
    lage: {
      wohnland: 'oesterreich',
      arbeitslaender: ['liechtenstein'],
      oeffentlicherArbeitgeber: 'weissNicht',
      phase: 'weissNicht',
    },
    pfade: ['B-LI'],
    unsicher: ['oeffentlich'],
  },
  {
    name: 'Nina arbeitet in Österreich und in Deutschland',
    lage: { wohnland: 'oesterreich', arbeitslaender: ['oesterreich', 'anderes'] },
    pfade: ['A'],
    nichtAbgedeckt: ['anderesLand'],
  },
];
