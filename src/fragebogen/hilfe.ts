import {
  anlaufstellen,
  anliegen,
  themenStellen,
  themenWerkzeuge,
  type Anlaufstelle,
  type Anliegen,
  type AnliegenId,
} from '@/inhalte/anlaufstellen';

import { ergebnis, ergebnisGruppe } from './logik';
import { giltFuer } from './pfade';
import type {
  Antworten,
  FormularFeld,
  FormularHinweis,
  Fragebogen,
  Pfad,
  Quelle,
  Thema,
} from './typen';

export function findeAnliegen(id: string | undefined): Anliegen | undefined {
  return anliegen.find((a) => a.id === (id as AnliegenId));
}

/**
 * Die Anlaufstellen zu einem Anliegen, passend zu den Pfaden, in der vorgesehenen
 * Reihenfolge. Hat das Thema eigene Stellen, gelten diese.
 */
export function stellenFuer(
  eintrag: Anliegen,
  pfade: readonly Pfad[] = ['A'],
  themaId?: string,
): Anlaufstelle[] {
  return ((themaId && themenStellen[themaId]) || eintrag.stellen)
    .map((id) => anlaufstellen.find((s) => s.id === id))
    .filter((s): s is Anlaufstelle => s !== undefined && giltFuer(s, pfade));
}

/** Alle Formular-Angaben eines Themas: zuerst die zum L 1, dann weitere Formulare. */
export function formulareVon(
  thema: Pick<Thema, 'imFormular' | 'weitereFormulare'>,
): FormularHinweis[] {
  return [...(thema.imFormular ? [thema.imFormular] : []), ...(thema.weitereFormulare ?? [])];
}

/** Jahr des Formulars aus seinem Stand, z. B. „Formular L 1 für 2026“ → 2026. */
export function formularJahr(angaben: Pick<FormularHinweis, 'stand'>): number | null {
  const treffer = /(\d{4})$/.exec(angaben.stand);
  return treffer ? Number(treffer[1]) : null;
}

/** `true`, wenn das ganze Formular nur für ein anderes Jahr als das Steuerjahr belegt ist. */
export function formularUngeprueft(
  angaben: Pick<FormularHinweis, 'stand'>,
  steuerjahr: number,
): boolean {
  return formularJahr(angaben) !== steuerjahr;
}

/** `true`, wenn ein Feld für das Steuerjahr nicht belegt ist. */
export function feldUngeprueft(
  feld: FormularFeld,
  angaben: Pick<FormularHinweis, 'stand'>,
  steuerjahr: number,
): boolean {
  return feld.ungeprueft === true || formularUngeprueft(angaben, steuerjahr);
}

/**
 * Zum Selbst-Nachlesen zu einem Thema: zuerst passende Werkzeuge, dann die
 * amtlichen Seiten, auf denen der Text des Themas beruht – ohne doppelte.
 */
export function nachlesenZu(thema: Thema): { titel: string; zusatz?: string; url: string }[] {
  const werkzeuge = (themenWerkzeuge[thema.id] ?? []).map((w) => ({
    titel: w.titel,
    zusatz: w.zusatz,
    url: w.quelle.url,
  }));
  const seiten = [...thema.quellen, ...formulareVon(thema).flatMap((f) => f.quellen)].map((q: Quelle) => ({
    titel: q.titel,
    url: q.url,
  }));
  return [...werkzeuge, ...seiten].filter(
    (eintrag, i, liste) => liste.findIndex((e) => e.url === eintrag.url) === i,
  );
}

/** Themen zur Auswahl: die aus dem eigenen Ergebnis zuerst, dann die übrigen. */
export function themenZurAuswahl(
  fragebogen: Fragebogen,
  antworten: Antworten,
): { eigene: Thema[]; weitere: Thema[] } {
  const eintraege = ergebnis(fragebogen, antworten);
  const eigene = eintraege.filter((e) => ergebnisGruppe(e) !== 'trifftNichtZu').map((e) => e.thema);
  const weitere = eintraege.filter((e) => ergebnisGruppe(e) === 'trifftNichtZu').map((e) => e.thema);
  return { eigene, weitere };
}
