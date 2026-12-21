import AsyncStorage from '@react-native-async-storage/async-storage';

import { bereinigeLage } from '@/fragebogen/pfade';
import type { Antwort, Lage, Land, Phase } from '@/fragebogen/typen';

/**
 * Ablage der Lage (wo jemand wohnt und arbeitet) auf dem Gerät, pro Steuerjahr.
 * Nichts davon verlässt das Gerät. Ungültige Angaben fallen beim Lesen weg.
 */

const LAENDER: readonly (Land | 'weissNicht')[] = [
  'oesterreich',
  'liechtenstein',
  'schweiz',
  'anderes',
  'weissNicht',
];
const ANTWORTEN: readonly Antwort[] = ['ja', 'nein', 'weissNicht'];
const PHASEN: readonly (Phase | 'weissNicht')[] = [
  'vorBeginn',
  'erstesJahr',
  'laufend',
  'wechsel',
  'pension',
  'weissNicht',
];

function schluessel(steuerjahr: number): string {
  return `lage-${steuerjahr}`;
}

function gueltig<T extends string>(erlaubt: readonly T[], wert: unknown): T | undefined {
  return erlaubt.find((e) => e === wert);
}

export async function ladeLage(steuerjahr: number): Promise<Lage> {
  try {
    const roh = await AsyncStorage.getItem(schluessel(steuerjahr));
    const daten: unknown = roh === null ? {} : JSON.parse(roh);
    if (typeof daten !== 'object' || daten === null || Array.isArray(daten)) {
      return {};
    }
    const d = daten as Record<string, unknown>;
    const arbeitslaender = Array.isArray(d.arbeitslaender) ? d.arbeitslaender : [];
    return bereinigeLage({
      wohnland: gueltig(LAENDER, d.wohnland),
      arbeitslaender: LAENDER.filter((l) => arbeitslaender.includes(l)),
      oeffentlicherArbeitgeber: gueltig(ANTWORTEN, d.oeffentlicherArbeitgeber),
      phase: gueltig(PHASEN, d.phase),
    });
  } catch {
    return {};
  }
}

export async function speichereLage(steuerjahr: number, lage: Lage): Promise<void> {
  await AsyncStorage.setItem(schluessel(steuerjahr), JSON.stringify(lage));
}

export async function loescheLage(steuerjahr: number): Promise<void> {
  await AsyncStorage.removeItem(schluessel(steuerjahr));
}
