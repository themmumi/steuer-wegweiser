import type { Bedingung, Fragebogen } from './typen';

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
    if (thema.imFormular) {
      const f = thema.imFormular;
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
      bisherigeFragen.add(frage.id);
    }

    for (const bedingung of thema.relevantWenn.flat()) {
      pruefeBedingung(bedingung, `Thema „${thema.id}“`, alleFragen);
    }
  }
  return fehler;
}
