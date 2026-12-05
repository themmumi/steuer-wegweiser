/**
 * Schriftgrößen, Abstände und Mindestmaße.
 *
 * Die Schriftgrößen sind Grundwerte: Die App vergrößert sie zusätzlich mit der
 * Schriftgrößen-Einstellung des Geräts. Deshalb nirgends `allowFontScaling={false}`
 * setzen und Texten keine feste Höhe geben.
 */
export const Schrift = {
  titel: { fontSize: 28, lineHeight: 36, fontWeight: '700' },
  ueberschrift: { fontSize: 22, lineHeight: 30, fontWeight: '700' },
  /** Überschrift in der Kopfzeile eines Blocks. */
  blockTitel: { fontSize: 17, lineHeight: 23, fontWeight: '700' },
  /** Ruhige Beschriftung über einer Gruppe, z. B. „Nachlesen“ im Hauptmenü. */
  abschnitt: { fontSize: 16, lineHeight: 22, fontWeight: '700' },
  text: { fontSize: 19, lineHeight: 28, fontWeight: '400' },
  klein: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  knopf: { fontSize: 18, lineHeight: 24, fontWeight: '700' },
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
export const MindestTippHoehe = 56;

/** Auf Tablets wird der Inhalt nicht breiter als das, damit Zeilen lesbar bleiben. */
export const MaxInhaltsBreite = 640;

export const Rundung = 14;

/** Größe der Symbole in Menü und Listen. */
export const SymbolGroesse = 26;
