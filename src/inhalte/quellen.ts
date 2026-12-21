/**
 * Welche Seiten als Quelle erlaubt sind. Einzige Liste dafür; die Tests prüfen
 * jeden Text dagegen. Entschieden am 12.12.2026 (Ausbau für Grenzgänger).
 */

/** Behörden, Gesetze und gesetzliche Träger. Jeder Text braucht mindestens eine davon. */
export const AMTLICHE_SEITEN: readonly string[] = [
  // Österreich
  'bmf.gv.at',
  'oesterreich.gv.at',
  'ris.bka.gv.at',
  'bundeskanzleramt.gv.at',
  'ams.at',
  'gesundheitskasse.at',
  // Liechtenstein
  'llv.li',
  'ahv.li',
  'gesetze.li',
  // Schweiz: Bund und Kantone
  'admin.ch',
  ...[
    'ag', 'ai', 'ar', 'be', 'bl', 'bs', 'fr', 'ge', 'gl', 'gr', 'ju', 'lu', 'ne',
    'nw', 'ow', 'sg', 'sh', 'so', 'sz', 'tg', 'ti', 'ur', 'vd', 'vs', 'zg', 'zh',
  ].map((kanton) => `${kanton}.ch`),
  // Europäische Union
  'europa.eu',
];

/** Nur zusätzlich zu einer amtlichen Quelle, nie als einzige. */
export const ZWEITQUELLEN: readonly string[] = ['arbeiterkammer.at', 'wko.at'];

/** Anlaufstellen dürfen zusätzlich auf diese Seiten verweisen. */
export const WEITERE_ANLAUFSTELLEN: readonly string[] = ['arbeiterkammer.at', 'ksw.or.at'];

/** Liegt die Adresse auf einer der Seiten oder einer Unterseite davon, über https? */
export function liegtAuf(url: string, seiten: readonly string[]): boolean {
  const treffer = /^https:\/\/([a-z0-9.-]+)(?:[/?#]|$)/i.exec(url);
  if (!treffer) {
    return false;
  }
  const name = treffer[1].toLowerCase();
  return seiten.some((seite) => name === seite || name.endsWith(`.${seite}`));
}

export function istAmtlich(url: string): boolean {
  return liegtAuf(url, AMTLICHE_SEITEN);
}

export function istErlaubteQuelle(url: string): boolean {
  return istAmtlich(url) || liegtAuf(url, ZWEITQUELLEN);
}
