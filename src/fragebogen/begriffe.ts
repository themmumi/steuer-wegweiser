import type { Fragebogen, Quelle } from './typen';

/** Ein Eintrag im Lexikon „Begriffe erklärt“. */
export type BegriffEintrag = {
  begriff: string;
  text: string;
  /** Die Frage, zu der die Erklärung gehört (gibt den Zusammenhang); fehlt bei Grundbegriffen. */
  frage?: string;
  /** Titel des Themas; „Kurz-Check“ oder „Grundbegriff“. */
  bereich: string;
  /** Nur bei Grundbegriffen: die amtlichen Quellen. */
  quellen?: readonly Quelle[];
};

export const GRUNDBEGRIFF = 'Grundbegriff';

/**
 * Sammelt die Grundbegriffe und alle Erklärungen hinter „Was heißt das?“ aus
 * Kurz-Check und Themen, alphabetisch nach Begriff. Neue Texte entstehen hier
 * nicht: Grundbegriffe kommen mit Quellen aus den Inhalten, Erklärungen mit der
 * Frage als Zusammenhang.
 */
export function begriffe(fragebogen: Fragebogen): BegriffEintrag[] {
  const eintraege: BegriffEintrag[] = fragebogen.grundbegriffe.map((g) => ({
    begriff: g.begriff,
    text: g.text,
    bereich: GRUNDBEGRIFF,
    quellen: g.quellen,
  }));
  for (const frage of fragebogen.kurzCheck) {
    if (frage.erklaerung) {
      eintraege.push({ ...frage.erklaerung, frage: frage.text, bereich: 'Kurz-Check' });
    }
  }
  for (const thema of fragebogen.themen) {
    for (const frage of thema.fragen) {
      if (frage.erklaerung) {
        eintraege.push({ ...frage.erklaerung, frage: frage.text, bereich: thema.titel });
      }
    }
  }
  return eintraege.sort((a, b) => a.begriff.localeCompare(b.begriff, 'de'));
}

/** Kleinbuchstaben, ohne Akzente; „ß“ wird „ss“, damit „Strasse“ auch „Straße“ findet. */
function vereinfacht(text: string): string {
  return text
    .toLocaleLowerCase('de')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/**
 * Filtert nach einem Suchtext in Begriff, Erklärung und Frage. Treffer im
 * Begriff kommen zuerst. Leerer Suchtext: alle Einträge.
 */
export function sucheBegriffe(eintraege: readonly BegriffEintrag[], suche: string): BegriffEintrag[] {
  const woerter = vereinfacht(suche).split(/\s+/).filter(Boolean);
  if (woerter.length === 0) {
    return [...eintraege];
  }
  const passt = (text: string) => woerter.every((w) => vereinfacht(text).includes(w));
  const imBegriff = eintraege.filter((e) => passt(e.begriff));
  const sonst = eintraege.filter(
    (e) => !imBegriff.includes(e) && passt(`${e.begriff} ${e.text} ${e.frage ?? ''}`),
  );
  return [...imBegriff, ...sonst];
}
