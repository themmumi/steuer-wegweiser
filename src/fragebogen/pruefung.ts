import { formulareVon } from './hilfe';
import type { Bedingung, Fragebogen, Pfad } from './typen';

const pfadeVon = (eintrag: { pfade?: readonly Pfad[] }): readonly Pfad[] => eintrag.pfade ?? ['A'];

/**
 * Prüft die Inhalte eines Fragebogens auf handwerkliche Fehler.
 * Liefert eine Liste von Fehlermeldungen; leer heißt: in Ordnung.
 * Läuft als Test über jeden Jahrgang in src/inhalte/.
 */
export function pruefeFragebogen(fragebogen: Fragebogen): string[] {
  const fehler: string[] = [];
  const themenIds = new Set<string>();
  const bisherigeFragen = new Set<string>();
  const alleFragen = new Set(fragebogen.themen.flatMap((t) => t.fragen.map((f) => f.id)));

  /** Wo ein Eintrag gezeigt wird, muss auch das da sein, worauf er verweist. */
  const pruefePfade = (ort: string, pfade: readonly Pfad[], ziel: string, zielPfade: readonly Pfad[]) => {
    for (const pfad of pfade.filter((p) => !zielPfade.includes(p))) {
      fehler.push(`${ort}: verweist auf ${ziel}, das für Pfad ${pfad} nicht gezeigt wird`);
    }
  };
  const pfadeDerFrage = new Map(
    fragebogen.themen.flatMap((t) => t.fragen.map((f) => [f.id, pfadeVon(t)] as const)),
  );

  for (const pfad of fragebogen.fertigePfade ?? []) {
    if (!fragebogen.themen.some((t) => pfadeVon(t).includes(pfad))) {
      fehler.push(`Pfad ${pfad} ist als fertig eingetragen, hat aber keine Themen`);
    }
  }

  const pruefeBedingung = (b: Bedingung, ort: string, erlaubt: ReadonlySet<string>) => {
    if (!erlaubt.has(b.frageId)) {
      fehler.push(`${ort}: verweist auf unbekannte oder spätere Frage „${b.frageId}“`);
    }
    if (b.antworten.length === 0) {
      fehler.push(`${ort}: Bedingung ohne Antworten`);
    }
  };

  const artikelIds = new Set<string>();
  for (const artikel of fragebogen.grundwissen) {
    if (artikelIds.has(artikel.id)) {
      fehler.push(`Artikel „${artikel.id}“ kommt doppelt vor`);
    }
    artikelIds.add(artikel.id);
    if (artikel.absaetze.length === 0) {
      fehler.push(`Artikel „${artikel.id}“ hat keinen Text`);
    }
    if (artikel.quellen.length === 0) {
      fehler.push(`Artikel „${artikel.id}“ hat keine Quelle`);
    }
  }

  const artikelPfade = new Map(fragebogen.grundwissen.map((a) => [a.id, pfadeVon(a)] as const));
  const pruefeBelege = (ort: string, pfade: readonly Pfad[], belegtIn: readonly string[]) => {
    for (const id of belegtIn) {
      const ziel = artikelPfade.get(id);
      if (ziel) {
        pruefePfade(ort, pfade, `Artikel „${id}“`, ziel);
      } else {
        fehler.push(`${ort}: verweist auf unbekannten Artikel „${id}“`);
      }
    }
  };
  for (const e of fragebogen.erinnerungen) {
    pruefeBelege(`Erinnerung „${e.id}“`, pfadeVon(e), e.belegtIn);
  }
  const fristIds = new Set<string>();
  for (const frist of fragebogen.fristen ?? []) {
    if (fristIds.has(frist.id)) {
      fehler.push(`Frist „${frist.id}“ kommt doppelt vor`);
    }
    fristIds.add(frist.id);
    if (frist.pfade.length === 0) {
      fehler.push(`Frist „${frist.id}“ gilt für keinen Pfad`);
    }
    if (frist.belegtIn.length === 0) {
      fehler.push(`Frist „${frist.id}“ hat keinen Beleg`);
    }
    pruefeBelege(`Frist „${frist.id}“`, frist.pfade, frist.belegtIn);
  }

  for (const ablauf of fragebogen.ablaeufe ?? []) {
    for (const schritt of ablauf.schritte) {
      const ort = `Ablauf „${ablauf.id}“, Schritt „${schritt.titel}“`;
      if (schritt.belegtIn.length === 0) {
        fehler.push(`${ort} hat keinen Beleg`);
      }
      pruefeBelege(ort, ablauf.pfade, schritt.belegtIn);
    }
  }

  // Kurz-Check-Fragen zählen bei den doppelten IDs mit, aber Bedingungen dürfen nicht auf sie verweisen.
  const kurzCheckIds = new Set<string>();
  for (const frage of fragebogen.kurzCheck) {
    if (kurzCheckIds.has(frage.id) || alleFragen.has(frage.id)) {
      fehler.push(`Frage „${frage.id}“ kommt doppelt vor`);
    }
    kurzCheckIds.add(frage.id);
    if (frage.hinweis.trim() === '') {
      fehler.push(`Kurz-Check-Frage „${frage.id}“ hat keinen Hinweis`);
    }
  }

  for (const thema of fragebogen.themen) {
    if (themenIds.has(thema.id)) {
      fehler.push(`Thema „${thema.id}“ kommt doppelt vor`);
    }
    themenIds.add(thema.id);

    if (thema.fragen.length === 0) {
      fehler.push(`Thema „${thema.id}“ hat keine Fragen`);
    }
    if (thema.quellen.length === 0) {
      fehler.push(`Thema „${thema.id}“ hat keine Quelle`);
    }
    if (thema.kurzGesagt.trim() === '') {
      fehler.push(`Thema „${thema.id}“ hat keinen Satz „Auf gut Deutsch“`);
    }
    for (const f of formulareVon(thema)) {
      if (f.quellen.length === 0) {
        fehler.push(`Thema „${thema.id}“: Formular-Angaben ohne Quelle`);
      }
      if (f.felder.length + f.beilagen.length + f.hinweise.length === 0) {
        fehler.push(`Thema „${thema.id}“: Formular-Angaben ohne Inhalt`);
      }
    }
    if (thema.relevantWenn.length === 0 || thema.relevantWenn.some((g) => g.length === 0)) {
      fehler.push(`Thema „${thema.id}“ hat keine oder eine leere Relevanz-Regel`);
    }

    for (const frage of thema.fragen) {
      if (bisherigeFragen.has(frage.id)) {
        fehler.push(`Frage „${frage.id}“ kommt doppelt vor`);
      }
      if (frage.zeigeWenn) {
        pruefeBedingung(frage.zeigeWenn, `Frage „${frage.id}“`, bisherigeFragen);
      }
      if (frage.uebernimmt) {
        pruefeBedingung(frage.uebernimmt, `Frage „${frage.id}“ (uebernimmt)`, bisherigeFragen);
      }
      bisherigeFragen.add(frage.id);
    }

    for (const bedingung of thema.relevantWenn.flat()) {
      pruefeBedingung(bedingung, `Thema „${thema.id}“`, alleFragen);
    }

    const verweise = [...thema.relevantWenn.flat(), ...thema.fragen.flatMap((f) => f.zeigeWenn ?? [])];
    for (const frageId of new Set(verweise.map((b) => b.frageId))) {
      const ziel = pfadeDerFrage.get(frageId);
      if (ziel) {
        pruefePfade(`Thema „${thema.id}“`, pfadeVon(thema), `Frage „${frageId}“`, ziel);
      }
    }
  }
  return fehler;
}
