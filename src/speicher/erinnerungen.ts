import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

import type { Erinnerung, Fragebogen } from '@/fragebogen/typen';

/**
 * Erinnerungen als Mitteilungen, die nur auf diesem Gerät geplant werden
 * (keine Push-Nachrichten, kein Server). Gespeichert wird pro Steuerjahr,
 * welche Erinnerung unter welcher Kennung beim System geplant ist.
 */

export const erinnerungenMoeglich = Platform.OS !== 'web';

/** Erinnerungs-ID → Kennung der geplanten Mitteilung. */
export type GeplanteErinnerungen = Readonly<Record<string, string>>;

export type PlanErgebnis = 'geplant' | 'verboten' | 'vorbei';

const KANAL = 'erinnerungen';
const STUNDE = 9;

if (erinnerungenMoeglich) {
  // Auch bei offener App anzeigen, aber ohne Ton.
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

function schluessel(steuerjahr: number): string {
  return `erinnerungen-${steuerjahr}`;
}

/** Zustellzeitpunkt: am Termin um 9 Uhr Ortszeit. */
export function zustellung(erinnerung: Pick<Erinnerung, 'datum'>): Date {
  const [jahr, monat, tag] = erinnerung.datum.split('-').map(Number);
  return new Date(jahr, monat - 1, tag, STUNDE, 0, 0);
}

export async function ladeErinnerungen(fragebogen: Fragebogen): Promise<GeplanteErinnerungen> {
  try {
    const roh = await AsyncStorage.getItem(schluessel(fragebogen.steuerjahr));
    const daten: unknown = roh === null ? {} : JSON.parse(roh);
    if (typeof daten !== 'object' || daten === null || Array.isArray(daten)) {
      return {};
    }
    const bekannt = new Set([
      ...fragebogen.erinnerungen.map((e) => e.id),
      ...(fragebogen.fristen ?? []).map((f) => `frist-${f.id}`),
    ]);
    return Object.fromEntries(
      Object.entries(daten).filter(
        (paar): paar is [string, string] => bekannt.has(paar[0]) && typeof paar[1] === 'string',
      ),
    );
  } catch {
    return {};
  }
}

async function speichere(steuerjahr: number, geplant: GeplanteErinnerungen): Promise<void> {
  await AsyncStorage.setItem(schluessel(steuerjahr), JSON.stringify(geplant));
}

/** Fragt bei Bedarf nach der Erlaubnis. Android braucht vorher einen Kanal. */
async function erlaubt(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(KANAL, {
      name: 'Erinnerungen zur Arbeitnehmerveranlagung',
      importance: AndroidImportance.DEFAULT,
    });
  }
  const jetzt = await Notifications.getPermissionsAsync();
  if (jetzt.granted) {
    return true;
  }
  if (!jetzt.canAskAgain) {
    return false;
  }
  const antwort = await Notifications.requestPermissionsAsync({
    ios: { allowAlert: true, allowSound: true, allowBadge: false },
  });
  return antwort.granted;
}

/** Plant eine Erinnerung und gibt den neuen Stand zurück. */
export async function planeErinnerung(
  steuerjahr: number,
  geplant: GeplanteErinnerungen,
  erinnerung: Erinnerung,
  jetzt: Date = new Date(),
): Promise<{ ergebnis: PlanErgebnis; geplant: GeplanteErinnerungen }> {
  const wann = zustellung(erinnerung);
  if (wann <= jetzt) {
    return { ergebnis: 'vorbei', geplant };
  }
  if (!(await erlaubt())) {
    return { ergebnis: 'verboten', geplant };
  }
  const alt = geplant[erinnerung.id];
  if (alt) {
    await Notifications.cancelScheduledNotificationAsync(alt);
  }
  const kennung = await Notifications.scheduleNotificationAsync({
    content: {
      title: erinnerung.mitteilung.titel,
      body: erinnerung.mitteilung.text,
      data: { erinnerung: erinnerung.id },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: wann,
      channelId: KANAL,
    },
  });
  const neu = { ...geplant, [erinnerung.id]: kennung };
  await speichere(steuerjahr, neu);
  return { ergebnis: 'geplant', geplant: neu };
}

export async function entferneErinnerung(
  steuerjahr: number,
  geplant: GeplanteErinnerungen,
  erinnerungId: string,
): Promise<GeplanteErinnerungen> {
  const kennung = geplant[erinnerungId];
  if (kennung) {
    await Notifications.cancelScheduledNotificationAsync(kennung);
  }
  const { [erinnerungId]: _weg, ...rest } = geplant;
  await speichere(steuerjahr, rest);
  return rest;
}

/** Hebt alle Erinnerungen eines Steuerjahres auf und vergisst sie. */
export async function loescheErinnerungen(
  steuerjahr: number,
  geplant: GeplanteErinnerungen,
): Promise<void> {
  // Scheitert eine, werden die übrigen trotzdem aufgehoben. Vergessen wird erst, wenn alle weg sind.
  const versuche = await Promise.allSettled(
    Object.values(geplant).map((k) => Notifications.cancelScheduledNotificationAsync(k)),
  );
  if (versuche.some((v) => v.status === 'rejected')) {
    throw new Error('Nicht alle Erinnerungen aufgehoben');
  }
  await AsyncStorage.removeItem(schluessel(steuerjahr));
}
