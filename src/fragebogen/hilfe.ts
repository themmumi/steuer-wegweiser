import {
  anlaufstellen,
  anliegen,
  themenWerkzeuge,
  type Anlaufstelle,
  type Anliegen,
  type AnliegenId,
} from '@/inhalte/anlaufstellen';

import { ergebnis, ergebnisGruppe } from './logik';
import type { Antworten, Fragebogen, Quelle, Thema } from './typen';

export function findeAnliegen(id: string | undefined): Anliegen | undefined {
  return anliegen.find((a) => a.id === (id as AnliegenId));
}

/** Die Anlaufstellen zu einem Anliegen, in der vorgesehenen Reihenfolge. */
export function stellenFuer(eintrag: Anliegen): Anlaufstelle[] {
  return eintrag.stellen
    .map((id) => anlaufstellen.find((s) => s.id === id))
    .filter((s): s is Anlaufstelle => s !== undefined);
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
  const seiten = [...thema.quellen, ...(thema.imFormular?.quellen ?? [])].map((q: Quelle) => ({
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
