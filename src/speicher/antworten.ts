import AsyncStorage from '@react-native-async-storage/async-storage';

import { bereinigeAntworten } from '@/fragebogen/logik';
import type { Antwort, Antworten, Fragebogen } from '@/fragebogen/typen';

/**
 * Ablage der Antworten auf dem Gerät. Nichts davon verlässt das Gerät.
 * Jedes Steuerjahr hat seinen eigenen Eintrag.
 */

const ERLAUBT: readonly Antwort[] = ['ja', 'nein', 'weissNicht'];

function schluessel(steuerjahr: number): string {
  return `antworten-${steuerjahr}`;
}

/**
 * Liest die gespeicherten Antworten. Unbekannte Fragen, ungültige Werte und
 * Antworten auf nicht mehr gestellte Fragen fallen weg – etwa nach einem Update
 * der Inhalte. Bei jedem Fehler beginnt die App mit leeren Antworten.
 */
export async function ladeAntworten(fragebogen: Fragebogen): Promise<Antworten> {
  try {
    const roh = await AsyncStorage.getItem(schluessel(fragebogen.steuerjahr));
    if (roh === null) {
      return {};
    }
    const daten: unknown = JSON.parse(roh);
    if (typeof daten !== 'object' || daten === null || Array.isArray(daten)) {
      return {};
    }
    const bekannt = new Set([
      ...fragebogen.kurzCheck.map((f) => f.id),
      ...fragebogen.themen.flatMap((t) => t.fragen.map((f) => f.id)),
    ]);
    const gueltig: Record<string, Antwort> = {};
    for (const [frageId, wert] of Object.entries(daten)) {
      if (bekannt.has(frageId) && ERLAUBT.includes(wert as Antwort)) {
        gueltig[frageId] = wert as Antwort;
      }
    }
    return bereinigeAntworten(fragebogen, gueltig);
  } catch {
    return {};
  }
}

export async function speichereAntworten(steuerjahr: number, antworten: Antworten): Promise<void> {
  await AsyncStorage.setItem(schluessel(steuerjahr), JSON.stringify(antworten));
}

export async function loescheAntworten(steuerjahr: number): Promise<void> {
  await AsyncStorage.removeItem(schluessel(steuerjahr));
}
