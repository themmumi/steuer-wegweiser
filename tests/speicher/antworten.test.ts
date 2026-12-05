import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Fragebogen } from '@/fragebogen/typen';
import { ladeAntworten, loescheAntworten, speichereAntworten } from '@/speicher/antworten';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const fragebogen: Fragebogen = {
  steuerjahr: 2099,
  quellenAbgleichAm: null,
  grundwissen: [],
  erinnerungen: [],
  grundbegriffe: [],
  kurzCheck: [{ id: 'k.eins', text: 'K?', hinweis: 'Hinweis' }],
  themen: [
    {
      id: 'a',
      titel: 'A',
      fragen: [
        { id: 'a.eins', text: 'Eins?' },
        { id: 'a.zwei', text: 'Zwei?', zeigeWenn: { frageId: 'a.eins', antworten: ['nein'] } },
      ],
      relevantWenn: [[{ frageId: 'a.eins', antworten: ['ja'] }]],
      kurzGesagt: 'A kurz.',
      erklaerung: [],
      belege: [],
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

describe('Antworten auf dem Gerät', () => {
  it('liefert leere Antworten, wenn nichts gespeichert ist', async () => {
    expect(await ladeAntworten(fragebogen)).toEqual({});
  });

  it('liest zurück, was gespeichert wurde', async () => {
    await speichereAntworten(2099, { 'a.eins': 'nein', 'a.zwei': 'weissNicht' });
    expect(await ladeAntworten(fragebogen)).toEqual({ 'a.eins': 'nein', 'a.zwei': 'weissNicht' });
  });

  it('liest auch die Antworten des Kurz-Checks zurück', async () => {
    await speichereAntworten(2099, { 'k.eins': 'weissNicht', 'a.eins': 'ja' });
    expect(await ladeAntworten(fragebogen)).toEqual({ 'k.eins': 'weissNicht', 'a.eins': 'ja' });
  });

  it('trennt die Steuerjahre', async () => {
    await speichereAntworten(2098, { 'a.eins': 'ja' });
    expect(await ladeAntworten(fragebogen)).toEqual({});
  });

  it('löscht die Antworten', async () => {
    await speichereAntworten(2099, { 'a.eins': 'ja' });
    await loescheAntworten(2099);
    expect(await ladeAntworten(fragebogen)).toEqual({});
  });

  it('verwirft unbekannte Fragen und ungültige Werte', async () => {
    await AsyncStorage.setItem(
      'antworten-2099',
      JSON.stringify({ 'a.eins': 'ja', 'gibt.es.nicht': 'ja', 'a.zwei': 'vielleicht' }),
    );
    expect(await ladeAntworten(fragebogen)).toEqual({ 'a.eins': 'ja' });
  });

  it('verwirft Antworten auf Fragen, die nicht mehr gestellt werden', async () => {
    await speichereAntworten(2099, { 'a.eins': 'ja', 'a.zwei': 'nein' });
    expect(await ladeAntworten(fragebogen)).toEqual({ 'a.eins': 'ja' });
  });

  it.each(['kein json', '[1,2]', 'null', '"text"'])(
    'beginnt leer bei beschädigtem Inhalt: %s',
    async (inhalt) => {
      await AsyncStorage.setItem('antworten-2099', inhalt);
      expect(await ladeAntworten(fragebogen)).toEqual({});
    },
  );

  it('beginnt leer, wenn das Lesen fehlschlägt', async () => {
    jest.spyOn(AsyncStorage, 'getItem').mockRejectedValueOnce(new Error('kaputt'));
    expect(await ladeAntworten(fragebogen)).toEqual({});
  });
});
