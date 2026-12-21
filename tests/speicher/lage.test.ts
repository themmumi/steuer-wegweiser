import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Lage } from '@/fragebogen/typen';
import { ladeLage, loescheLage, speichereLage } from '@/speicher/lage';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const lage: Lage = {
  wohnland: 'oesterreich',
  arbeitslaender: ['oesterreich', 'liechtenstein'],
  oeffentlicherArbeitgeber: 'nein',
  phase: 'erstesJahr',
};

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('Lage auf dem Gerät', () => {
  it('liest zurück, was gewählt wurde, und löscht es', async () => {
    expect(await ladeLage(2026)).toEqual({});
    await speichereLage(2026, lage);
    expect(await ladeLage(2026)).toEqual(lage);
    expect(await ladeLage(2027)).toEqual({});
    await loescheLage(2026);
    expect(await ladeLage(2026)).toEqual({});
  });

  it('verwirft unbekannte Werte und was nicht mehr gefragt wird', async () => {
    await AsyncStorage.setItem(
      'lage-2026',
      JSON.stringify({
        wohnland: 'oesterreich',
        arbeitslaender: ['mars', 'oesterreich'],
        phase: 'laufend',
        fremd: 1,
      }),
    );
    expect(await ladeLage(2026)).toEqual({
      wohnland: 'oesterreich',
      arbeitslaender: ['oesterreich'],
    });
  });

  it.each(['kein json', '[]', 'null', '{"arbeitslaender":"schweiz"}'])(
    'beginnt leer bei beschädigtem Inhalt: %s',
    async (inhalt) => {
      await AsyncStorage.setItem('lage-2026', inhalt);
      expect(await ladeLage(2026)).toEqual({});
    },
  );
});
