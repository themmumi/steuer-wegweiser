import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

import type { Erinnerung, Fragebogen, Frist } from '@/fragebogen/typen';
import {
  entferneErinnerung,
  ladeErinnerungen,
  loescheErinnerungen,
  planeErinnerung,
  zustellung,
} from '@/speicher/erinnerungen';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  setNotificationChannelAsync: jest.fn(() => Promise.resolve(null)),
  getPermissionsAsync: jest.fn(),
  requestPermissionsAsync: jest.fn(),
  scheduleNotificationAsync: jest.fn(() => Promise.resolve('kennung-1')),
  cancelScheduledNotificationAsync: jest.fn(() => Promise.resolve()),
  AndroidImportance: { DEFAULT: 3 },
  SchedulableTriggerInputTypes: { DATE: 'date' },
}));

const N = Notifications as jest.Mocked<typeof Notifications>;

const erinnerung: Erinnerung = {
  id: 'lohnzettel',
  titel: 'Lohnzettel',
  beschreibung: 'b',
  mitteilung: { titel: 'T', text: 'Text' },
  datum: '2027-03-01',
  belegtIn: [],
};

const fragebogen: Fragebogen = {
  steuerjahr: 2026,
  quellenAbgleichAm: null,
  grundwissen: [],
  erinnerungen: [erinnerung],
  grundbegriffe: [],
  kurzCheck: [],
  themen: [],
};

const vorher = new Date(2026, 10, 24);

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
  N.getPermissionsAsync.mockResolvedValue({ granted: true, canAskAgain: true } as never);
});

describe('Erinnerungen', () => {
  it('stellt um 9 Uhr Ortszeit am Termin zu', () => {
    const wann = zustellung(erinnerung);
    expect([wann.getFullYear(), wann.getMonth(), wann.getDate(), wann.getHours()]).toEqual([
      2027, 2, 1, 9,
    ]);
  });

  it('kennt auch Erinnerungen, die aus einer Frist entstehen', async () => {
    const frist: Frist = {
      id: 'kv',
      pfade: ['B-LI'],
      titel: 'Frist',
      beschreibung: 'b',
      mitteilung: { titel: 'T', text: 'Text' },
      bezug: { art: 'jahresende', monate: 3 },
      vorlaufTage: 30,
      belegtIn: [],
    };
    await planeErinnerung(2026, {}, { ...erinnerung, id: 'frist-kv' }, vorher);

    expect(await ladeErinnerungen({ ...fragebogen, fristen: [frist] })).toEqual({
      'frist-kv': 'kennung-1',
    });
    expect(await ladeErinnerungen(fragebogen)).toEqual({});
  });

  it('plant einmalig zum Termin und merkt sich die Kennung', async () => {
    const { ergebnis, geplant } = await planeErinnerung(2026, {}, erinnerung, vorher);

    expect(ergebnis).toBe('geplant');
    expect(geplant).toEqual({ lohnzettel: 'kennung-1' });
    const auftrag = N.scheduleNotificationAsync.mock.calls[0][0];
    expect(auftrag.trigger).toMatchObject({ type: 'date', date: zustellung(erinnerung) });
    expect(auftrag.content).toMatchObject({ title: 'T', body: 'Text' });
    expect(await ladeErinnerungen(fragebogen)).toEqual({ lohnzettel: 'kennung-1' });
  });

  it('plant nichts, wenn der Termin vorbei ist', async () => {
    const spaeter = new Date(2027, 5, 1);
    expect((await planeErinnerung(2026, {}, erinnerung, spaeter)).ergebnis).toBe('vorbei');
    expect(N.scheduleNotificationAsync).not.toHaveBeenCalled();
  });

  it('meldet „verboten“, wenn Mitteilungen nicht erlaubt sind', async () => {
    N.getPermissionsAsync.mockResolvedValue({ granted: false, canAskAgain: true } as never);
    N.requestPermissionsAsync.mockResolvedValue({ granted: false } as never);

    expect((await planeErinnerung(2026, {}, erinnerung, vorher)).ergebnis).toBe('verboten');
    expect(N.scheduleNotificationAsync).not.toHaveBeenCalled();
  });

  it('fragt nicht erneut, wenn das Gerät das nicht mehr zulässt', async () => {
    N.getPermissionsAsync.mockResolvedValue({ granted: false, canAskAgain: false } as never);

    expect((await planeErinnerung(2026, {}, erinnerung, vorher)).ergebnis).toBe('verboten');
    expect(N.requestPermissionsAsync).not.toHaveBeenCalled();
  });

  it('hebt einzelne und alle Erinnerungen wieder auf', async () => {
    const { geplant } = await planeErinnerung(2026, {}, erinnerung, vorher);

    expect(await entferneErinnerung(2026, geplant, 'lohnzettel')).toEqual({});
    expect(N.cancelScheduledNotificationAsync).toHaveBeenCalledWith('kennung-1');

    await loescheErinnerungen(2026, { lohnzettel: 'kennung-1' });
    expect(await ladeErinnerungen(fragebogen)).toEqual({});
  });

  it('vergisst Erinnerungen, die es im Fragebogen nicht mehr gibt', async () => {
    await AsyncStorage.setItem(
      'erinnerungen-2026',
      JSON.stringify({ lohnzettel: 'a', alt: 'b', kaputt: 3 }),
    );
    expect(await ladeErinnerungen(fragebogen)).toEqual({ lohnzettel: 'a' });
  });
});
