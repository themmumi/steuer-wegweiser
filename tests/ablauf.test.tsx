import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, cleanup, fireEvent, screen } from '@testing-library/react-native';
import { router } from 'expo-router';
import { renderRouter } from 'expo-router/testing-library';

/**
 * Spielt den ganzen Weg auf den echten Bildschirmen durch: vom Hauptmenü über alle
 * Fragen bis zum Ergebnis, danach „Alles löschen“. Die Angaben sind erfunden.
 */

// jest.mock wird vor die Importe gehoben.
jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('expo-notifications', () => ({
  AndroidImportance: { DEFAULT: 3 },
  setNotificationHandler: jest.fn(),
}));

// Alle Bildschirme zu laden dauert beim ersten Mal; auf dem Bauserver noch länger.
jest.setTimeout(60000);

const ruhe = () => act(async () => void (await jest.advanceTimersByTimeAsync(1000)));

async function tippe(rolle: 'button' | 'radio' | 'checkbox', name: string | RegExp) {
  const treffer = screen.getAllByRole(rolle, { name });
  await fireEvent.press(treffer[treffer.length - 1]);
  await ruhe();
}

async function starte() {
  const app = await renderRouter('./src/app');
  await ruhe();
  return app;
}

describe('Der ganze Weg', () => {
  beforeEach(() => AsyncStorage.clear());
  // Zuerst abbauen, dann die Uhr umstellen: Andersherum bleibt der nächste Test mit Node 22 hängen.
  afterEach(async () => {
    await cleanup();
    jest.useRealTimers();
  });

  it.each([
    ['nur in Österreich', ['Österreich'], false],
    ['in Österreich und Liechtenstein', ['Österreich', 'Liechtenstein'], true],
  ])('führt bei Arbeit %s bis zum Ergebnis und löscht alles', async (_name, laender, grenze) => {
    const app = await starte();
    await tippe('button', 'Fragebogen starten');
    expect(app.getPathname()).toBe('/hinweis');
    await tippe('button', 'Verstanden, weiter');
    await tippe('radio', /Schon einmal gemacht/);
    await tippe('button', 'Weiter');
    expect(app.getPathname()).toBe('/lage');

    await tippe('radio', 'Österreich');
    await tippe('button', 'Weiter');
    for (const land of laender) {
      await tippe('checkbox', land);
    }
    await tippe('button', 'Weiter');
    if (grenze) {
      await tippe('radio', 'Nein');
      await tippe('button', 'Weiter');
      await tippe('radio', 'Weiß ich nicht');
      await tippe('button', 'Weiter');
    }
    expect(app.getPathname()).toBe('/kurzcheck');

    let schritte = 0;
    while (app.getPathname() !== '/ergebnis') {
      expect((schritte += 1)).toBeLessThan(80);
      if (app.getPathname() === '/abdeckung') {
        await tippe('button', /weiter/i);
        continue;
      }
      await tippe('radio', app.getPathname() === '/kurzcheck' ? 'Nein' : 'Ja');
      await tippe('button', 'Weiter');
    }
    expect(screen.getByText('Ihr Ergebnis für 2026')).toBeTruthy();
    expect(await AsyncStorage.getItem('antworten-2026')).toContain('"ja"');

    await tippe('button', 'So geht es weiter');
    expect(app.getPathname()).toBe('/ablauf');
    expect(screen.getByText('1. Unterlagen sammeln')).toBeTruthy();

    await act(() => router.dismissTo('/'));
    await ruhe();
    await tippe('button', 'Alles löschen');
    await tippe('button', 'Ja, alles löschen');
    expect(screen.getByText('Alles gelöscht')).toBeTruthy();
    expect(await AsyncStorage.getAllKeys()).toEqual([]);
    expect(screen.getByRole('button', { name: 'Fragebogen starten' })).toBeTruthy();
  });

  it('sagt, wenn Speichern oder Löschen nicht klappt', async () => {
    await starte();
    // „Alles löschen“ steht auch da, wenn noch nichts beantwortet ist.
    expect(screen.getByRole('button', { name: 'Alles löschen' })).toBeTruthy();
    await act(() => router.push('/erfahrung'));
    await ruhe();

    jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error('voll'));
    await tippe('radio', /Schon einmal gemacht/);
    await tippe('button', 'Weiter');
    expect(screen.getByText(/konnte nicht gespeichert werden/)).toBeTruthy();

    await tippe('button', 'Noch einmal speichern');
    expect(screen.queryByText(/konnte nicht gespeichert werden/)).toBeNull();
    expect(await AsyncStorage.getItem('erfahrung')).toBe('etwas');

    await act(() => router.dismissTo('/'));
    await ruhe();
    jest.mocked(AsyncStorage.removeItem).mockRejectedValueOnce(new Error('x'));
    await tippe('button', 'Alles löschen');
    await tippe('button', 'Ja, alles löschen');
    expect(screen.getByText('Nicht alles gelöscht')).toBeTruthy();

    await tippe('button', 'Noch einmal löschen');
    await tippe('button', 'Ja, alles löschen');
    expect(screen.getByText('Alles gelöscht')).toBeTruthy();
    expect(await AsyncStorage.getAllKeys()).toEqual([]);
  });
});
