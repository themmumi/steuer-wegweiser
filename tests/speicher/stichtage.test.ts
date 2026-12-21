import AsyncStorage from '@react-native-async-storage/async-storage';

import { ladeStichtage, loescheStichtage, speichereStichtage } from '@/speicher/stichtage';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('Stichtage auf dem Gerät', () => {
  it('liest zurück, was gespeichert wurde, und löscht es', async () => {
    await speichereStichtage(2026, { arbeitsbeginn: '2026-03-01' });
    expect(await ladeStichtage(2026)).toEqual({ arbeitsbeginn: '2026-03-01' });
    expect(await ladeStichtage(2027)).toEqual({});
    await loescheStichtage(2026);
    expect(await ladeStichtage(2026)).toEqual({});
  });

  it.each(['kein json', '[]', 'null', '{"arbeitsbeginn":"2026-02-30"}', '{"arbeitsbeginn":5}'])(
    'beginnt leer bei beschädigtem Inhalt: %s',
    async (inhalt) => {
      await AsyncStorage.setItem('stichtage-2026', inhalt);
      expect(await ladeStichtage(2026)).toEqual({});
    },
  );
});
