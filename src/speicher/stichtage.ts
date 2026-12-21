import AsyncStorage from '@react-native-async-storage/async-storage';

import { istDatum } from '@/fragebogen/fristen';
import type { Stichtage } from '@/fragebogen/typen';

/**
 * Ablage der eigenen Termine (z. B. Arbeitsbeginn), von denen Fristen abhängen,
 * pro Steuerjahr. Nichts davon verlässt das Gerät. Ungültiges fällt beim Lesen weg.
 */

function schluessel(steuerjahr: number): string {
  return `stichtage-${steuerjahr}`;
}

export async function ladeStichtage(steuerjahr: number): Promise<Stichtage> {
  try {
    const roh = await AsyncStorage.getItem(schluessel(steuerjahr));
    const daten: unknown = roh === null ? {} : JSON.parse(roh);
    if (typeof daten !== 'object' || daten === null || Array.isArray(daten)) {
      return {};
    }
    const { arbeitsbeginn } = daten as Record<string, unknown>;
    return istDatum(arbeitsbeginn) ? { arbeitsbeginn } : {};
  } catch {
    return {};
  }
}

export async function speichereStichtage(steuerjahr: number, stichtage: Stichtage): Promise<void> {
  await AsyncStorage.setItem(schluessel(steuerjahr), JSON.stringify(stichtage));
}

export async function loescheStichtage(steuerjahr: number): Promise<void> {
  await AsyncStorage.removeItem(schluessel(steuerjahr));
}
