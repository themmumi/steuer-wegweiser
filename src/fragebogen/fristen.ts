import type { Erinnerung, Frist, Lage, Stichtage } from './typen';

/**
 * Rechnet Fristen in ein Datum um. Reine Funktionen, alle Angaben als
 * JJJJ-MM-TT. Das Ergebnis ist eine Orientierung, kein verbindlicher Termin.
 */

/** Liest ein Datum streng: falsche Form oder ein Tag, den es nicht gibt, ergibt `null`. */
function lies(datum: string | undefined): Date | null {
  const teile = /^(\d{4})-(\d{2})-(\d{2})$/.exec(datum ?? '');
  if (!teile) {
    return null;
  }
  const [jahr, monat, tag] = teile.slice(1).map(Number);
  const d = new Date(Date.UTC(jahr, monat - 1, tag));
  return d.getUTCMonth() === monat - 1 && d.getUTCDate() === tag ? d : null;
}

export function istDatum(wert: unknown): wert is string {
  return typeof wert === 'string' && lies(wert) !== null;
}

/** Setzt ein Datum aus drei Eingabefeldern zusammen; `null`, wenn es den Tag nicht gibt. */
export function datumAusTeilen(tag: string, monat: string, jahr: string): string | null {
  if (!/^(19|20)\d{2}$/.test(jahr)) {
    return null;
  }
  const datum = `${jahr}-${monat.padStart(2, '0')}-${tag.padStart(2, '0')}`;
  return istDatum(datum) ? datum : null;
}

function schreibe(datum: Date): string {
  return datum.toISOString().slice(0, 10);
}

/** Gibt es den Tag im Zielmonat nicht, gilt der letzte Tag dieses Monats. */
function plus(datum: Date, monate = 0, tage = 0): Date {
  const jahr = datum.getUTCFullYear();
  const monat = datum.getUTCMonth() + monate;
  const letzterTag = new Date(Date.UTC(jahr, monat + 1, 0)).getUTCDate();
  return new Date(Date.UTC(jahr, monat, Math.min(datum.getUTCDate(), letzterTag) + tage));
}

/** Das Datum der Frist; `null`, wenn der Stichtag dafür fehlt oder ungültig ist. */
export function fristDatum(frist: Frist, stichtage: Stichtage, steuerjahr: number): string | null {
  const { bezug } = frist;
  if (bezug.art === 'termin') {
    const termin = lies(bezug.datum);
    return termin && schreibe(termin);
  }
  const start = lies(bezug.art === 'jahresende' ? `${steuerjahr}-12-31` : stichtage[bezug.ab]);
  return start && schreibe(plus(start, bezug.monate, bezug.tage));
}

/**
 * Fristen, die zur Phase passen: Wer schon länger über die Grenze arbeitet oder in
 * Pension ist, braucht die Fristen ab Arbeitsbeginn nicht mehr.
 */
export function passendeFristen(fristen: readonly Frist[], lage: Lage): readonly Frist[] {
  const beginnVorbei = lage.phase === 'laufend' || lage.phase === 'pension';
  return beginnVorbei ? fristen.filter((f) => f.bezug.art !== 'stichtag') : fristen;
}

export type FristEintrag = {
  frist: Frist;
  /** `null` heißt: Es fehlt noch ein Datum, um die Frist zu errechnen. */
  datum: string | null;
};

/** Alle Fristen nach Datum; die ohne Datum stehen am Ende. */
export function fristenListe(
  fristen: readonly Frist[],
  stichtage: Stichtage,
  steuerjahr: number,
): FristEintrag[] {
  return fristen
    .map((frist) => ({ frist, datum: fristDatum(frist, stichtage, steuerjahr) }))
    .sort((a, b) => {
      if (a.datum === b.datum) return 0;
      if (a.datum === null) return 1;
      if (b.datum === null) return -1;
      return a.datum < b.datum ? -1 : 1;
    });
}

/** Macht aus einer Frist eine Erinnerung; sie kommt `vorlaufTage` vorher. */
export function erinnerungAusFrist(
  frist: Frist,
  stichtage: Stichtage,
  steuerjahr: number,
): Erinnerung | null {
  const ende = lies(fristDatum(frist, stichtage, steuerjahr) ?? undefined);
  if (!ende) {
    return null;
  }
  return {
    id: `frist-${frist.id}`,
    pfade: frist.pfade,
    titel: frist.titel,
    beschreibung: frist.beschreibung,
    mitteilung: frist.mitteilung,
    datum: schreibe(plus(ende, 0, -frist.vorlaufTage)),
    belegtIn: frist.belegtIn,
  };
}
