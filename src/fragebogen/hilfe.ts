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
import type { Antworten, FormularHinweis, Fragebogen, Pfad, Quelle, Thema } from './typen';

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
