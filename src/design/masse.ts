/**
 * Schriftgrößen, Abstände und Mindestmaße.
 *
 * Die Schriftgrößen sind Grundwerte: Die App vergrößert sie zusätzlich mit der
 * Schriftgrößen-Einstellung des Geräts. Deshalb nirgends `allowFontScaling={false}`
 * setzen und Texten keine feste Höhe geben.
 */
export const Schrift = {
  titel: { fontSize: 30, lineHeight: 38, fontWeight: '700' },
  ueberschrift: { fontSize: 24, lineHeight: 32, fontWeight: '700' },
  text: { fontSize: 20, lineHeight: 30, fontWeight: '400' },
  klein: { fontSize: 17, lineHeight: 26, fontWeight: '400' },
  knopf: { fontSize: 21, lineHeight: 28, fontWeight: '700' },
} as const;

export type Schriftart = keyof typeof Schrift;

export const Abstand = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
} as const;

/** Kleinste erlaubte Höhe für alles, was man antippen kann. */
export const MindestTippHoehe = 64;

/** Auf Tablets wird der Inhalt nicht breiter als das, damit Zeilen lesbar bleiben. */
export const MaxInhaltsBreite = 640;

export const Rundung = 14;
