import AsyncStorage from '@react-native-async-storage/async-storage';

import { checklistenId } from '@/fragebogen/logik';
import type { Fragebogen } from '@/fragebogen/typen';
import {
  ladeAbgehakt,
  ladeErfahrung,
  loescheAbgehakt,
  loescheErfahrung,
  speichereAbgehakt,
  speichereErfahrung,
} from '@/speicher/einstellungen';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const fragebogen: Fragebogen = {
  steuerjahr: 2099,
  quellenAbgleichAm: null,
  grundwissen: [],
  erinnerungen: [],
  grundbegriffe: [],
  kurzCheck: [],
  themen: [
    {
      id: 'a',
      titel: 'A',
      fragen: [{ id: 'a.eins', text: 'Eins?' }],
      relevantWenn: [[{ frageId: 'a.eins', antworten: ['ja'] }]],
      kurzGesagt: 'A kurz.',
      erklaerung: [],
      belege: ['Rechnung', 'Lohnzettel'],
      imFormular: null,
      finanzOnline: null,
      quellen: [],
      geprueftAm: null,
    },
  ],
};

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('Erfahrung auf dem Gerät', () => {
  it('ist am Anfang nicht gewählt', async () => {
    expect(await ladeErfahrung()).toBeNull();
  });

  it('liest zurück, was gewählt wurde, und löscht es', async () => {
    await speichereErfahrung('profi');
    expect(await ladeErfahrung()).toBe('profi');
    await loescheErfahrung();
    expect(await ladeErfahrung()).toBeNull();
  });

  it('verwirft unbekannte Werte', async () => {
    await AsyncStorage.setItem('erfahrung', 'experte');
    expect(await ladeErfahrung()).toBeNull();
  });
});

describe('Haken der Checkliste auf dem Gerät', () => {
  const rechnung = checklistenId('a', 'Rechnung');

  it('liest zurück, was abgehakt wurde, und löscht es', async () => {
    await speichereAbgehakt(2099, [rechnung]);
    expect(await ladeAbgehakt(fragebogen)).toEqual([rechnung]);
    await loescheAbgehakt(2099);
    expect(await ladeAbgehakt(fragebogen)).toEqual([]);
  });

  it('verwirft Haken zu Belegen, die es nicht mehr gibt, und doppelte', async () => {
    await speichereAbgehakt(2099, [rechnung, rechnung, 'a|Gibt es nicht', 'x|Rechnung']);
    expect(await ladeAbgehakt(fragebogen)).toEqual([rechnung]);
  });

  it.each(['kein json', '{"a":1}', 'null'])(
    'beginnt leer bei beschädigtem Inhalt: %s',
    async (inhalt) => {
      await AsyncStorage.setItem('checkliste-2099', inhalt);
      expect(await ladeAbgehakt(fragebogen)).toEqual([]);
    },
  );

  it('trennt die Steuerjahre', async () => {
    await speichereAbgehakt(2098, [rechnung]);
    expect(await ladeAbgehakt(fragebogen)).toEqual([]);
  });
});
