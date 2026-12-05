import { ergebnis, naechsteOffeneFrage, sichtbareFragen } from '@/fragebogen/logik';
import { pruefeFragebogen } from '@/fragebogen/pruefung';
import { fragebogen2026 } from '@/inhalte/2026';

import { faelle2026 } from '../testdaten/faelle2026';

describe('Inhalte 2026', () => {
  it('sind handwerklich in Ordnung', () => {
    expect(pruefeFragebogen(fragebogen2026)).toEqual([]);
  });

  it('haben einen Kurz-Check, dessen Hinweise nichts über den Einzelfall sagen', () => {
    expect(fragebogen2026.kurzCheck.length).toBeGreaterThan(0);
    for (const frage of fragebogen2026.kurzCheck) {
      expect(frage.hinweis).toMatch(/erklärt (diese App|sie) noch nicht/);
      expect(frage.hinweis).not.toMatch(/\bSie\b|Ihnen|Ihr/);
    }
  });

  it('nennen für jedes Thema und jeden Grundwissen-Text amtliche Quellen', () => {
    const quellen = [
      ...fragebogen2026.themen.flatMap((t) => [...t.quellen, ...(t.imFormular?.quellen ?? [])]),
      ...fragebogen2026.grundwissen.flatMap((a) => a.quellen),
      ...fragebogen2026.grundbegriffe.flatMap((g) => g.quellen),
    ];
    for (const g of fragebogen2026.grundbegriffe) expect(g.quellen.length).toBeGreaterThan(0);
    for (const quelle of quellen) {
      expect(quelle.url).toMatch(/^https:\/\/([a-z]+\.)*(bmf\.gv\.at|oesterreich\.gv\.at)\//);
    }
  });

  it('haben für jedes Thema einen kurzen Satz „Auf gut Deutsch“ ohne Betrag', () => {
    for (const thema of fragebogen2026.themen) {
      expect(thema.kurzGesagt.length).toBeLessThanOrEqual(300);
      expect(thema.kurzGesagt).not.toMatch(/Euro|€/);
    }
  });

  it('sagen beim Formular nur, wo etwas steht, und nennen den Stand', () => {
    for (const thema of fragebogen2026.themen) {
      if (!thema.imFormular) continue;
      expect(thema.imFormular.stand).toMatch(/^Formular L 1 für \d{4}$/);
      for (const feld of thema.imFormular.felder) {
        if (feld.kennzahl) expect(feld.kennzahl).toMatch(/^\d{3}$/);
      }
    }
  });

  it('haben Grundbegriffe ohne Betrag, ohne Doppelung mit Erklärungen bei Fragen', () => {
    const beiFragen = new Set(
      [...fragebogen2026.kurzCheck, ...fragebogen2026.themen.flatMap((t) => t.fragen)]
        .map((f) => f.erklaerung?.begriff)
        .filter(Boolean),
    );
    for (const g of fragebogen2026.grundbegriffe) {
      expect(g.text).not.toMatch(/€|Euro|\d/);
      expect(beiFragen.has(g.begriff)).toBe(false);
      expect(g.geprueftAm).toBeNull();
    }
  });

  it('haben Erinnerungen mit gültigem Termin, Beleg und ohne Betrag', () => {
    const artikel = new Set(fragebogen2026.grundwissen.map((a) => a.id));
    const ids = fragebogen2026.erinnerungen.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of fragebogen2026.erinnerungen) {
      expect(e.datum).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const jahr = Number(e.datum.slice(0, 4));
      // frühestens im Steuerjahr, spätestens im letzten Jahr der Antragsfrist
      expect(jahr).toBeGreaterThanOrEqual(fragebogen2026.steuerjahr);
      expect(jahr).toBeLessThanOrEqual(fragebogen2026.steuerjahr + 5);
      for (const id of e.belegtIn) {
        expect(artikel.has(id)).toBe(true);
      }
      expect(`${e.beschreibung} ${e.mitteilung.text}`).not.toMatch(/€|Euro/);
    }
  });

  it('beurteilen in den Texten nicht den Einzelfall', () => {
    const verboten =
      /Sie können .*absetzen|steht Ihnen zu|Sie haben Anspruch|Sie bekommen .* zurück/i;
    const absaetze = [
      ...fragebogen2026.themen.flatMap((t) => [
        t.kurzGesagt,
        ...t.erklaerung,
        ...(t.imFormular?.hinweise ?? []),
      ]),
      ...fragebogen2026.grundwissen.flatMap((a) => a.absaetze),
      ...fragebogen2026.grundbegriffe.map((g) => g.text),
      ...fragebogen2026.erinnerungen.flatMap((e) => [
        e.beschreibung,
        e.mitteilung.titel,
        e.mitteilung.text,
      ]),
    ];
    expect(fragebogen2026.grundwissen.length).toBeGreaterThan(0);
    for (const absatz of absaetze) {
      expect(absatz).not.toMatch(verboten);
    }
  });

  it('sprechen in den Erklärtexten niemanden persönlich an und empfehlen nichts', () => {
    // „Sie“ am Satzanfang kann „die Umschulung“ o. Ä. meinen und ist erlaubt;
    // mitten im Satz ist es die Anrede.
    const anrede = /\b(Ihnen|Ihre[mnrs]?|Ihr)\b|(?<!^)(?<![.:!?] )\bSie\b/;
    const empfehlung = /empfehl|am besten|sollten Sie|Sie sollten|raten wir/i;
    const absaetze = [
      ...fragebogen2026.themen.flatMap((t) => [
        t.kurzGesagt,
        ...t.erklaerung,
        ...(t.imFormular?.hinweise ?? []),
        ...(t.imFormular?.beilagen ?? []),
      ]),
      ...fragebogen2026.grundwissen.flatMap((a) => a.absaetze),
      ...fragebogen2026.grundbegriffe.map((g) => g.text),
    ];
    for (const absatz of absaetze) {
      expect(absatz).not.toMatch(anrede);
      expect(absatz).not.toMatch(empfehlung);
    }
  });

  it('halten fest, dass keine Fachperson geprüft hat, solange das so ist', () => {
    // geprueftAm darf nur eine Fachperson setzen – nie als Nebenwirkung einer anderen Änderung.
    for (const text of [...fragebogen2026.themen, ...fragebogen2026.grundwissen]) {
      expect(text.geprueftAm).toBeNull();
    }
    expect(fragebogen2026.quellenAbgleichAm).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    for (const thema of [...fragebogen2026.themen, ...fragebogen2026.grundwissen]) {
      if (thema.quellenAbgleichAm !== undefined) {
        expect(thema.quellenAbgleichAm).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });
});

describe.each(faelle2026)('Fall: $name', (fall) => {
  it('stellt genau die erwarteten Fragen', () => {
    expect(sichtbareFragen(fragebogen2026, fall.antworten).map((f) => f.id)).toEqual(
      fall.gestellteFragen,
    );
    expect(naechsteOffeneFrage(fragebogen2026, fall.antworten)).toBeNull();
  });

  it('ordnet die Themen wie erwartet ein', () => {
    const tatsaechlich = Object.fromEntries(
      ergebnis(fragebogen2026, fall.antworten).map((e) => [e.thema.id, e.status]),
    );
    expect(tatsaechlich).toEqual(fall.erwartet);
  });
});
