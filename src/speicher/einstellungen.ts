import AsyncStorage from '@react-native-async-storage/async-storage';

import { bereinigeAbgehakt } from '@/fragebogen/logik';
import type { Erfahrung, Fragebogen } from '@/fragebogen/typen';

/**
 * Weitere Ablage auf dem Gerät: die gewählte Erfahrung (für alle Jahre gleich)
 * und die Haken der Unterlagen-Checkliste (pro Steuerjahr). Nichts davon
 * verlässt das Gerät. Bei jedem Fehler gilt der leere Anfangszustand.
 */

const ERFAHRUNG = 'erfahrung';
const ERFAHRUNGEN: readonly Erfahrung[] = ['neu', 'etwas', 'profi'];

function checklistenSchluessel(steuerjahr: number): string {
  return `checkliste-${steuerjahr}`;
}

export async function ladeErfahrung(): Promise<Erfahrung | null> {
  try {
    const roh = await AsyncStorage.getItem(ERFAHRUNG);
    return ERFAHRUNGEN.includes(roh as Erfahrung) ? (roh as Erfahrung) : null;
  } catch {
    return null;
  }
}

export async function speichereErfahrung(erfahrung: Erfahrung): Promise<void> {
  await AsyncStorage.setItem(ERFAHRUNG, erfahrung);
}

export async function loescheErfahrung(): Promise<void> {
  await AsyncStorage.removeItem(ERFAHRUNG);
}

/** Liest die Haken der Checkliste; Haken zu Belegen, die es nicht mehr gibt, fallen weg. */
export async function ladeAbgehakt(fragebogen: Fragebogen): Promise<string[]> {
  try {
    const roh = await AsyncStorage.getItem(checklistenSchluessel(fragebogen.steuerjahr));
    if (roh === null) {
      return [];
    }
    const daten: unknown = JSON.parse(roh);
    if (!Array.isArray(daten)) {
      return [];
    }
    return bereinigeAbgehakt(
      fragebogen,
      daten.filter((x): x is string => typeof x === 'string'),
    );
  } catch {
    return [];
  }
}

export async function speichereAbgehakt(
  steuerjahr: number,
  abgehakt: readonly string[],
): Promise<void> {
  await AsyncStorage.setItem(checklistenSchluessel(steuerjahr), JSON.stringify(abgehakt));
}

export async function loescheAbgehakt(steuerjahr: number): Promise<void> {
  await AsyncStorage.removeItem(checklistenSchluessel(steuerjahr));
}
