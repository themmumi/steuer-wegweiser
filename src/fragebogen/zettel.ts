import { feldUngeprueft, formulareVon, formularUngeprueft } from './hilfe';
import { ergebnis, ergebnisGruppe } from './logik';
import type {
  Antworten,
  ErgebnisGruppe,
  FormularFeld,
  FormularHinweis,
  Fragebogen,
  Thema,
} from './typen';

/** „Kennzahl 720, Punkt 10.2.4: Fachliteratur“ */
export function feldText(feld: FormularFeld): string {
  const nummern = [
    feld.kennzahl ? `Kennzahl ${feld.kennzahl}` : null,
    feld.punkt ? `Punkt ${feld.punkt}` : null,
  ].filter(Boolean);
  return nummern.length > 0 ? `${nummern.join(', ')}: ${feld.bezeichnung}` : feld.bezeichnung;
}

/** „Formular L 1 für 2026“ → „Formular L 1“ */
export function formularName(stand: string): string {
  return stand.replace(/ für \d{4}$/, '');
}

/** Steht über dem Zettel, auf dem Bildschirm und im PDF. */
export const ZETTEL_EINLEITUNG =
  'Hier steht, wo die Themen aus Ihrem Ergebnis in der Erklärung vorkommen. Was Sie eintragen, sagt die App nicht. Ob und wie viel bei Ihnen zählt, prüft sie nicht.';

/** Hinweis über einem Formular, das nur für ein früheres Jahr belegt ist. */
export function zettelUngeprueftText(formular: { stand: string }, steuerjahr: number): string {
  return `Für ${steuerjahr} noch nicht geprüft: Diese Angaben sind nur im ${formular.stand} belegt.`;
}

/** Zeile eines Feldes; einzelne ungeprüfte Felder bekommen den Vermerk dahinter. */
export function zettelFeldZeile(
  feld: { text: string; ungeprueft: boolean },
  formular: { ungeprueft: boolean },
  steuerjahr: number,
): string {
  return feld.ungeprueft && !formular.ungeprueft
    ? `• ${feld.text} (für ${steuerjahr} noch nicht geprüft)`
    : `• ${feld.text}`;
}

/** Reihenfolge der Formulare auf dem Zettel; unbekannte kommen danach. */
const REIHENFOLGE = ['Formular L 1', 'Formular L 1i', 'Formular L 17', 'Formular E 9'];

export type ZettelFeld = { text: string; ungeprueft: boolean };

export type ZettelEintrag = {
  thema: Thema;
  gruppe: ErgebnisGruppe;
  felder: ZettelFeld[];
  /** Hinweise nur, wenn es keine Felder gibt (z. B. „wird automatisch berücksichtigt“). */
  hinweise: readonly string[];
};

export type ZettelFormular = {
  /** z. B. „Formular L 1“ */
  name: string;
  /** z. B. „Formular L 1 für 2026“ */
  stand: string;
  /** Das ganze Formular ist nur für ein früheres Jahr belegt. */
  ungeprueft: boolean;
  eintraege: ZettelEintrag[];
  /** Beilagen aller Themen zu diesem Formular, ohne doppelte. */
  beilagen: string[];
};

export type FormularZettel = {
  /** Themen, die in Frage kommen könnten oder beachtet werden sollten. */
  passend: ZettelFormular[];
  /** Themen, bei denen man nicht sicher war. */
  selbstPruefen: ZettelFormular[];
  /** Themen aus dem Ergebnis, zu denen die App keine Stelle im Formular nennt. */
  ohneAngabe: { thema: Thema; gruppe: ErgebnisGruppe }[];
};

function nachFormular(
  themen: readonly { thema: Thema; gruppe: ErgebnisGruppe }[],
  steuerjahr: number,
): ZettelFormular[] {
  const formulare = new Map<string, ZettelFormular>();
  for (const { thema, gruppe } of themen) {
    for (const angaben of formulareVon(thema)) {
      const name = formularName(angaben.stand);
      const formular = formulare.get(name) ?? {
        name,
        stand: angaben.stand,
        ungeprueft: formularUngeprueft(angaben, steuerjahr),
        eintraege: [],
        beilagen: [],
      };
      formular.eintraege.push(eintrag(thema, gruppe, angaben, steuerjahr));
      for (const beilage of angaben.beilagen) {
        if (!formular.beilagen.includes(beilage)) formular.beilagen.push(beilage);
      }
      formulare.set(name, formular);
    }
  }
  const rang = (name: string) => {
    const i = REIHENFOLGE.indexOf(name);
    return i === -1 ? REIHENFOLGE.length : i;
  };
  return [...formulare.values()].sort((a, b) => rang(a.name) - rang(b.name));
}

function eintrag(
  thema: Thema,
  gruppe: ErgebnisGruppe,
  angaben: FormularHinweis,
  steuerjahr: number,
): ZettelEintrag {
  return {
    thema,
    gruppe,
    felder: angaben.felder.map((feld) => ({
      text: feldText(feld),
      ungeprueft: feldUngeprueft(feld, angaben, steuerjahr),
    })),
    hinweise: angaben.felder.length === 0 ? angaben.hinweise : [],
  };
}

/**
 * „Mein Formular-Zettel“: die Themen aus dem Ergebnis, geordnet nach Formular.
 * Sagt nur, wo etwas steht – nie, was man einträgt. Reine Funktion.
 */
export function formularZettel(fragebogen: Fragebogen, antworten: Antworten): FormularZettel {
  const themen = ergebnis(fragebogen, antworten)
    .map((e) => ({ thema: e.thema, gruppe: ergebnisGruppe(e) }))
    .filter(({ gruppe }) => gruppe !== 'trifftNichtZu');
  const mitAngabe = themen.filter(({ thema }) => formulareVon(thema).length > 0);
  return {
    passend: nachFormular(
      mitAngabe.filter(({ gruppe }) => gruppe !== 'unklar'),
      fragebogen.steuerjahr,
    ),
    selbstPruefen: nachFormular(
      mitAngabe.filter(({ gruppe }) => gruppe === 'unklar'),
      fragebogen.steuerjahr,
    ),
    ohneAngabe: themen.filter(({ thema }) => formulareVon(thema).length === 0),
  };
}
