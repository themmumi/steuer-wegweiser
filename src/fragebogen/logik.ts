import type {
  Antwort,
  Antworten,
  Bedingung,
  ChecklistenGruppe,
  ErgebnisGruppe,
  Frage,
  Fragebogen,
  KurzCheckFrage,
  KurzCheckHinweis,
  ThemaErgebnis,
  ThemaStatus,
} from './typen';

/**
 * Reine Logik des Fragebogens, ohne Oberfläche und ohne Speicherung.
 * Alle Funktionen sind frei von Nebenwirkungen und für sich testbar.
 */

type Auswertung = {
  /** Fragen, die nach den bisherigen Antworten eine Rolle spielen, in fester Reihenfolge. */
  fragen: Frage[];
  ids: ReadonlySet<string>;
  /** Die Antworten samt denen, die aus einer früheren Frage übernommen sind. */
  antworten: Antworten;
  /** Fragen, deren Antwort übernommen ist; sie werden nicht gestellt. */
  uebernommen: ReadonlySet<string>;
};

function werteAus(fragebogen: Fragebogen, gegeben: Antworten): Auswertung {
  const fragen: Frage[] = [];
  const ids = new Set<string>();
  const uebernommen = new Set<string>();
  const antworten: Partial<Record<string, Antwort>> = { ...gegeben };

  for (const frage of fragebogen.themen.flatMap((t) => t.fragen)) {
    if (frage.zeigeWenn && !istErfuellt(frage.zeigeWenn, antworten, ids)) {
      continue;
    }
    if (frage.uebernimmt && istErfuellt(frage.uebernimmt, antworten, ids)) {
      antworten[frage.id] = antworten[frage.uebernimmt.frageId];
      uebernommen.add(frage.id);
    }
    fragen.push(frage);
    ids.add(frage.id);
  }
  return { fragen, ids, antworten, uebernommen };
}

/** Alle Fragen, die nach den bisherigen Antworten gestellt werden, in fester Reihenfolge. */
export function sichtbareFragen(fragebogen: Fragebogen, antworten: Antworten): Frage[] {
  const { fragen, uebernommen } = werteAus(fragebogen, antworten);
  return fragen.filter((f) => !uebernommen.has(f.id));
}

/** Die erste sichtbare Frage ohne Antwort; `null`, wenn alles beantwortet ist. */
export function naechsteOffeneFrage(fragebogen: Fragebogen, antworten: Antworten): Frage | null {
  return sichtbareFragen(fragebogen, antworten).find((f) => antworten[f.id] === undefined) ?? null;
}

export function fortschritt(
  fragebogen: Fragebogen,
  antworten: Antworten,
): { beantwortet: number; gesamt: number } {
  const fragen = sichtbareFragen(fragebogen, antworten);
  return {
    beantwortet: fragen.filter((f) => antworten[f.id] !== undefined).length,
    gesamt: fragen.length,
  };
}

/**
 * Entfernt Antworten auf Fragen, die nicht mehr gestellt werden –
 * etwa nachdem jemand eine frühere Antwort geändert hat. Antworten auf Fragen, die nur wegen
 * einer Übernahme entfallen, bleiben: Bei anderer Lage werden sie wieder gebraucht.
 */
export function bereinigeAntworten(fragebogen: Fragebogen, antworten: Antworten): Antworten {
  const bereinigt: Partial<Record<string, NonNullable<Antworten[string]>>> = {};
  for (const frage of [...fragebogen.kurzCheck, ...werteAus(fragebogen, antworten).fragen]) {
    const antwort = antworten[frage.id];
    if (antwort !== undefined) {
      bereinigt[frage.id] = antwort;
    }
  }
  return bereinigt;
}

/** Die erste Frage des Kurz-Checks ohne Antwort; `null`, wenn er fertig ist. */
export function naechsteKurzCheckFrage(
  fragebogen: Fragebogen,
  antworten: Antworten,
): KurzCheckFrage | null {
  return fragebogen.kurzCheck.find((f) => antworten[f.id] === undefined) ?? null;
}

/**
 * Hinweise auf Fälle, die die App noch nicht abdeckt: alle Fragen des
 * Kurz-Checks mit „Ja“ oder „Weiß ich nicht“.
 */
export function kurzCheckHinweise(
  fragebogen: Fragebogen,
  antworten: Antworten,
): KurzCheckHinweis[] {
  return fragebogen.kurzCheck
    .filter((f) => antworten[f.id] === 'ja' || antworten[f.id] === 'weissNicht')
    .map((frage) => ({ frage, sicher: antworten[frage.id] === 'ja' }));
}

/**
 * Ordnet jedes Thema ein. Das Ergebnis sagt nur, ob ein Thema in Frage kommen
 * *könnte* – es ist keine Beurteilung des Einzelfalls.
 */
export function ergebnis(fragebogen: Fragebogen, antworten: Antworten): ThemaErgebnis[] {
  const { ids, antworten: wirksam } = werteAus(fragebogen, antworten);

  return fragebogen.themen.map((thema) => {
    const gruppen = thema.relevantWenn.map((gruppe) =>
      schlechtester(gruppe.map((b) => bedingungStatus(b, wirksam, ids))),
    );
    return { thema, status: bester(gruppen) };
  });
}

type UebersichtFrage = Pick<
  Frage,
  'id' | 'text' | 'erklaerung' | 'warum' | 'nurArbeitInOesterreich'
>;

export type UebersichtGruppe = {
  titel: string;
  fragen: { frage: UebersichtFrage; antwort: Antwort | undefined }[];
};

/**
 * Alle Fragen, die gerade gestellt werden, mit der gegebenen Antwort:
 * zuerst der Kurz-Check, dann die Themen in ihrer Reihenfolge.
 */
export function antwortUebersicht(
  fragebogen: Fragebogen,
  antworten: Antworten,
): UebersichtGruppe[] {
  const sichtbar = new Set(sichtbareFragen(fragebogen, antworten).map((f) => f.id));
  const mitAntwort = (frage: UebersichtFrage) => ({
    frage,
    antwort: antworten[frage.id],
  });

  return [
    { titel: 'Kurz-Check', fragen: fragebogen.kurzCheck.map(mitAntwort) },
    ...fragebogen.themen.map((thema) => ({
      titel: thema.titel,
      fragen: thema.fragen.filter((f) => sichtbar.has(f.id)).map(mitAntwort),
    })),
  ].filter((gruppe) => gruppe.fragen.length > 0);
}

/**
 * In welchem Abschnitt des Ergebnisses ein Thema steht. Ein Pflicht-Thema, das
 * zutreffen könnte, ist kein Vorteil und bekommt den eigenen Abschnitt „beachten“.
 */
export function ergebnisGruppe(eintrag: ThemaErgebnis): ErgebnisGruppe {
  return eintrag.thema.pflicht && eintrag.status === 'koennteZutreffen'
    ? 'beachten'
    : eintrag.status;
}

/** ID eines Punkts der Checkliste: Thema und Text des Belegs. */
export function checklistenId(themaId: string, beleg: string): string {
  return `${themaId}|${beleg}`;
}

const CHECKLISTEN_REIHENFOLGE: readonly ErgebnisGruppe[] = [
  'beachten',
  'koennteZutreffen',
  'unklar',
];

/**
 * Unterlagen-Checkliste: die Belege aller Themen, die im Ergebnis nicht unter
 * „eher nicht“ stehen – in der Reihenfolge der Abschnitte im Ergebnis.
 */
export function checkliste(fragebogen: Fragebogen, antworten: Antworten): ChecklistenGruppe[] {
  const eintraege = ergebnis(fragebogen, antworten);
  return CHECKLISTEN_REIHENFOLGE.flatMap((gruppe) =>
    eintraege
      .filter((e) => ergebnisGruppe(e) === gruppe && e.thema.belege.length > 0)
      .map(({ thema }) => ({
        thema,
        gruppe,
        punkte: thema.belege.map((text) => ({ id: checklistenId(thema.id, text), text })),
      })),
  );
}

/**
 * Behält nur Haken, die zu einem Beleg im Fragebogen passen. Haken für Themen,
 * die gerade nicht in der Checkliste stehen, bleiben erhalten – ändert jemand
 * eine Antwort hin und zurück, sind sie wieder da.
 */
export function bereinigeAbgehakt(fragebogen: Fragebogen, abgehakt: readonly string[]): string[] {
  const bekannt = new Set(
    fragebogen.themen.flatMap((t) => t.belege.map((b) => checklistenId(t.id, b))),
  );
  return [...new Set(abgehakt)].filter((id) => bekannt.has(id));
}

function istErfuellt(
  bedingung: Bedingung,
  antworten: Antworten,
  sichtbareIds: ReadonlySet<string>,
): boolean {
  return bedingungStatus(bedingung, antworten, sichtbareIds) === 'koennteZutreffen';
}

function bedingungStatus(
  bedingung: Bedingung,
  antworten: Antworten,
  sichtbareIds: ReadonlySet<string>,
): ThemaStatus {
  if (!sichtbareIds.has(bedingung.frageId)) {
    return 'trifftNichtZu';
  }
  const antwort = antworten[bedingung.frageId];
  if (antwort === undefined) {
    return 'unklar';
  }
  if (bedingung.antworten.includes(antwort)) {
    return 'koennteZutreffen';
  }
  return antwort === 'weissNicht' ? 'unklar' : 'trifftNichtZu';
}

const RANG: Record<ThemaStatus, number> = { trifftNichtZu: 0, unklar: 1, koennteZutreffen: 2 };

/** Und-Verknüpfung: Die schwächste Bedingung bestimmt die Gruppe. */
function schlechtester(status: ThemaStatus[]): ThemaStatus {
  return status.reduce((a, b) => (RANG[b] < RANG[a] ? b : a), 'koennteZutreffen');
}

/** Oder-Verknüpfung: Die stärkste Gruppe bestimmt das Thema. */
function bester(status: ThemaStatus[]): ThemaStatus {
  return status.reduce((a, b) => (RANG[b] > RANG[a] ? b : a), 'trifftNichtZu');
}
