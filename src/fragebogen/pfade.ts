import {
  GRUND_HINWEIS,
  LAND_TITEL,
  OEFFENTLICH_TITEL,
  PFAD_HINWEIS,
  PHASE_TITEL,
  type AbdeckungsGrund,
  type LageFrageId,
} from '@/inhalte/lage';

import { fortschritt, kurzCheckHinweise } from './logik';
import type { Antworten, Fragebogen, KurzCheckHinweis, Lage, Pfad } from './typen';

/**
 * Leitet aus Wohnland und Arbeitsland ab, welche Inhalte passen. Reine
 * Funktionen. Der Pfad wählt nur Inhalte aus und beurteilt keinen Einzelfall.
 */

const NUR_A: readonly Pfad[] = ['A'];

export type PfadErgebnis = {
  /** Passende Pfade in fester Reihenfolge; leer, wenn keiner passt oder noch etwas offen ist. */
  pfade: readonly Pfad[];
  /** Was die App in diesem Fall nicht abdeckt. */
  nichtAbgedeckt: readonly AbdeckungsGrund[];
  /** Was offen ist, weil jemand „Weiß ich nicht“ gewählt hat. */
  unsicher: readonly AbdeckungsGrund[];
};

export function pfadeAus(lage: Lage): PfadErgebnis {
  const { wohnland, arbeitslaender = [] } = lage;
  const pfade: Pfad[] = [];
  const nichtAbgedeckt: AbdeckungsGrund[] = [];
  const unsicher: AbdeckungsGrund[] = [];

  if (wohnland === undefined || arbeitslaender.length === 0) {
    return { pfade, nichtAbgedeckt, unsicher };
  }

  if (wohnland === 'anderes' || arbeitslaender.includes('anderes')) {
    nichtAbgedeckt.push('anderesLand');
  }
  if (wohnland !== 'anderes' && (wohnland === 'weissNicht' || arbeitslaender.includes('weissNicht'))) {
    unsicher.push('laenderUnklar');
  }

  if (wohnland === 'oesterreich') {
    if (arbeitslaender.includes('oesterreich')) {
      pfade.push('A');
    }
    if (arbeitslaender.includes('liechtenstein')) {
      if (lage.oeffentlicherArbeitgeber === 'ja') {
        nichtAbgedeckt.push('oeffentlich');
      } else {
        pfade.push('B-LI');
        if (lage.oeffentlicherArbeitgeber === 'weissNicht') {
          unsicher.push('oeffentlich');
        }
      }
    }
    if (arbeitslaender.includes('schweiz')) {
      pfade.push('B-CH');
    }
  }

  if (wohnland === 'liechtenstein' || wohnland === 'schweiz') {
    if (arbeitslaender.includes('oesterreich')) {
      pfade.push(wohnland === 'liechtenstein' ? 'C-LI' : 'C-CH');
    }
    if (arbeitslaender.includes('liechtenstein') || arbeitslaender.includes('schweiz')) {
      nichtAbgedeckt.push('ohneOesterreich');
    }
  }

  return { pfade, nichtAbgedeckt, unsicher };
}

/** Die Fragen zur Lage, die nach den bisherigen Angaben gestellt werden. */
export function lageSchritte(lage: Lage): LageFrageId[] {
  const schritte: LageFrageId[] = ['lage.wohnland', 'lage.arbeitslaender'];
  if (lage.wohnland === 'oesterreich' && lage.arbeitslaender?.includes('liechtenstein')) {
    schritte.push('lage.oeffentlich');
  }
  if (pfadeAus(lage).pfade.some((p) => p !== 'A')) {
    schritte.push('lage.phase');
  }
  return schritte;
}

export function istBeantwortet(lage: Lage, schritt: LageFrageId): boolean {
  switch (schritt) {
    case 'lage.wohnland':
      return lage.wohnland !== undefined;
    case 'lage.arbeitslaender':
      return (lage.arbeitslaender?.length ?? 0) > 0;
    case 'lage.oeffentlich':
      return lage.oeffentlicherArbeitgeber !== undefined;
    case 'lage.phase':
      return lage.phase !== undefined;
  }
}

/** Die erste offene Frage zur Lage; `null`, wenn alles beantwortet ist. */
export function naechsterLageSchritt(lage: Lage): LageFrageId | null {
  return lageSchritte(lage).find((s) => !istBeantwortet(lage, s)) ?? null;
}

/** Entfernt Angaben, nach denen nicht mehr gefragt wird. */
export function bereinigeLage(lage: Lage): Lage {
  const { wohnland, arbeitslaender, oeffentlicherArbeitgeber, phase } = lage;
  const laender: Lage = {
    ...(wohnland ? { wohnland } : {}),
    ...(arbeitslaender?.length ? { arbeitslaender } : {}),
  };
  const mitArbeitgeber: Lage =
    oeffentlicherArbeitgeber && lageSchritte(laender).includes('lage.oeffentlich')
      ? { ...laender, oeffentlicherArbeitgeber }
      : laender;
  return phase && lageSchritte(mitArbeitgeber).includes('lage.phase')
    ? { ...mitArbeitgeber, phase }
    : mitArbeitgeber;
}

/** Gilt der Eintrag für einen dieser Pfade? Ohne Angabe gilt er nur für A. */
export function giltFuer(
  eintrag: { pfade?: readonly Pfad[] },
  pfade: readonly Pfad[],
): boolean {
  return (eintrag.pfade ?? NUR_A).some((p) => pfade.includes(p));
}

/**
 * Pfade, deren Inhalte die App jetzt zeigt. Passt noch kein fertiger Pfad,
 * zeigt sie die allgemeinen Inhalte von A; `lageHinweise` sagt, was fehlt.
 */
export function aktivePfade(fragebogen: Fragebogen, lage: Lage): readonly Pfad[] {
  const fertig = fragebogen.fertigePfade ?? NUR_A;
  const passend = pfadeAus(lage).pfade.filter((p) => fertig.includes(p));
  return passend.length > 0 ? passend : NUR_A;
}

/** Derselbe Fragebogen, nur mit den Inhalten für diese Pfade. */
export function fuerPfade(fragebogen: Fragebogen, pfade: readonly Pfad[]): Fragebogen {
  const passt = (eintrag: { pfade?: readonly Pfad[] }) => giltFuer(eintrag, pfade);
  return {
    ...fragebogen,
    grundwissen: fragebogen.grundwissen.filter(passt),
    erinnerungen: fragebogen.erinnerungen.filter(passt),
    grundbegriffe: fragebogen.grundbegriffe.filter(passt),
    fristen: (fragebogen.fristen ?? []).filter(passt),
    ablaeufe: (fragebogen.ablaeufe ?? []).filter(
      (a) => passt(a) && !a.nichtMit?.some((p) => pfade.includes(p)),
    ),
    themen: fragebogen.themen.filter(passt),
  };
}

/** Was die App nach der Lage noch nicht erklärt, in derselben Form wie beim Kurz-Check. */
export function lageHinweise(fragebogen: Fragebogen, lage: Lage): KurzCheckHinweis[] {
  const fertig = fragebogen.fertigePfade ?? NUR_A;
  const { pfade, nichtAbgedeckt, unsicher } = pfadeAus(lage);
  const offenePfade = pfade.filter(
    (p): p is Exclude<Pfad, 'A'> => p !== 'A' && !fertig.includes(p),
  );
  return [
    ...offenePfade.map((p) => ({
      frage: { id: `lage.${p}`, hinweis: PFAD_HINWEIS[p] },
      sicher: true,
    })),
    ...nichtAbgedeckt.map((g) => ({
      frage: { id: `lage.${g}`, hinweis: GRUND_HINWEIS[g] },
      sicher: true,
    })),
    ...unsicher.map((g) => ({
      frage: { id: `lage.${g}`, hinweis: GRUND_HINWEIS[g] },
      sicher: false,
    })),
  ];
}

/** Alle Hinweise, was die App nicht abdeckt: zuerst aus der Lage, dann aus dem Kurz-Check. */
export function abdeckungsHinweise(
  fragebogen: Fragebogen,
  antworten: Antworten,
  lage: Lage,
): KurzCheckHinweis[] {
  return [...lageHinweise(fragebogen, lage), ...kurzCheckHinweise(fragebogen, antworten)];
}

/** Wie die gegebene Antwort heißt; `null`, solange die Frage offen ist. */
export function lageAntwortText(lage: Lage, schritt: LageFrageId): string | null {
  if (!istBeantwortet(lage, schritt)) {
    return null;
  }
  switch (schritt) {
    case 'lage.wohnland':
      return LAND_TITEL[lage.wohnland!];
    case 'lage.arbeitslaender':
      return lage.arbeitslaender!.map((land) => LAND_TITEL[land]).join(', ');
    case 'lage.oeffentlich':
      return OEFFENTLICH_TITEL[lage.oeffentlicherArbeitgeber!];
    case 'lage.phase':
      return PHASE_TITEL[lage.phase!];
  }
}

/** Ein Abschnitt des ganzen Wegs: wie viele Fragen er hat und wie viele davon beantwortet sind. */
type Teil = { beantwortet: number; gesamt: number };

export type GesamtFortschritt = Teil & {
  lage: Teil;
  kurzCheck: Teil;
  fragen: Teil;
  /** `false`, solange die Lage offen ist: Davon hängt ab, wie viele Fragen noch kommen. */
  gesamtSteht: boolean;
};

/** Ein Fortschritt über Lage-Abfrage, Kurz-Check und Fragen hinweg. */
export function gesamtFortschritt(
  fragebogen: Fragebogen,
  antworten: Antworten,
  lage: Lage,
): GesamtFortschritt {
  const schritte = lageSchritte(lage);
  const lageTeil = {
    beantwortet: schritte.filter((s) => istBeantwortet(lage, s)).length,
    gesamt: schritte.length,
  };
  const kurzCheck = {
    beantwortet: fragebogen.kurzCheck.filter((f) => antworten[f.id] !== undefined).length,
    gesamt: fragebogen.kurzCheck.length,
  };
  const fragen = fortschritt(fragebogen, antworten);
  return {
    lage: lageTeil,
    kurzCheck,
    fragen,
    beantwortet: lageTeil.beantwortet + kurzCheck.beantwortet + fragen.beantwortet,
    gesamt: lageTeil.gesamt + kurzCheck.gesamt + fragen.gesamt,
    gesamtSteht: lageTeil.beantwortet === lageTeil.gesamt,
  };
}
