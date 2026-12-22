import { ergebnis, naechsteOffeneFrage, sichtbareFragen } from '@/fragebogen/logik';
import { erinnerungAusFrist, fristDatum } from '@/fragebogen/fristen';
import { feldUngeprueft, formularJahr, formulareVon } from '@/fragebogen/hilfe';
import { aktivePfade, fuerPfade } from '@/fragebogen/pfade';
import { pruefeFragebogen } from '@/fragebogen/pruefung';
import type { Antworten, Pfad } from '@/fragebogen/typen';
import { fragebogen2026 } from '@/inhalte/2026';
import { lageFragen } from '@/inhalte/lage';
import { istAmtlich, istErlaubteQuelle } from '@/inhalte/quellen';

import { faelle2026, grenzFaelle2026 } from '../testdaten/faelle2026';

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
    const texte = [
      ...fragebogen2026.themen,
      ...fragebogen2026.themen.flatMap(formulareVon),
      ...fragebogen2026.grundwissen,
      ...fragebogen2026.grundbegriffe,
    ];
    for (const { quellen } of texte) {
      const urls = quellen.map((q) => q.url);
      // AK und WKO sind nur Zweitquellen: Eine amtliche muss immer dabei sein.
      expect(urls.some(istAmtlich)).toBe(true);
      expect(urls.filter((url) => !istErlaubteQuelle(url))).toEqual([]);
    }
  });

  it('sagen bei jeder Frage, warum sie gestellt wird, ohne Betrag und ohne Anrede', () => {
    const fragen = [
      ...Object.values(lageFragen(2026)),
      ...fragebogen2026.kurzCheck,
      ...fragebogen2026.themen.flatMap((t) => t.fragen),
    ];
    for (const { id, warum } of fragen) {
      expect({ id, warum }).toEqual({ id, warum: expect.stringMatching(/^[A-ZÄÖÜ].{20,130}\.$/) });
      expect(warum).not.toMatch(/\d|Euro|€|\bIhr|\bIhnen|(?<![.] )\bSie\b/);
    }
  });

  it('haben für jede Lage genau einen Ablauf, ohne Betrag und ohne Anrede', () => {
    const lagen: [Pfad[], string][] = [
      [['A'], 'veranlagung'],
      [['B-LI'], 'grenz-erklaerung'],
      [['B-CH'], 'grenz-erklaerung'],
      [['A', 'B-LI', 'B-CH'], 'grenz-erklaerung'],
      [['C-LI'], 'c-li-rueckerstattung'],
      [['C-CH'], 'c-ch-antrag'],
    ];
    for (const [pfade, id] of lagen) {
      expect(fuerPfade(fragebogen2026, pfade).ablaeufe?.map((a) => a.id)).toEqual([id]);
    }
    for (const { text } of fragebogen2026.ablaeufe!.flatMap((a) => a.schritte)) {
      expect(text).not.toMatch(/Euro|€|\bIhr|\bIhnen|empfehl|(?<!^)(?<![.:!?] )\bSie\b/);
    }
  });

  it('fragen bei Arbeit in zwei Ländern nach Unterhalt und Kindern nicht doppelt', () => {
    const beide = fuerPfade(fragebogen2026, ['A', 'B-LI']);
    const ids = (antworten: Antworten) => sichtbareFragen(beide, antworten).map((f) => f.id);
    const status = (antworten: Antworten) =>
      ergebnis(beide, antworten).find((e) => e.thema.id === 'familie')?.status;

    expect(ids({})).toEqual(expect.arrayContaining(['familie.kind', 'familie.unterhalt']));
    const unterhalt = {
      'grenz-familie.kind': 'nein',
      'grenz-absetzbetraege.unterhalt': 'ja',
    } as const;
    expect(ids(unterhalt)).not.toContain('familie.kind');
    expect(ids(unterhalt)).not.toContain('familie.unterhalt');
    expect(status(unterhalt)).toBe('koennteZutreffen');
    expect(status({ ...unterhalt, 'grenz-absetzbetraege.unterhalt': 'nein' })).toBe(
      'trifftNichtZu',
    );
    // Kinderzulage aus dem Ausland heißt noch nicht, dass es Familienbeihilfe gab.
    expect(ids({ 'grenz-familie.kind': 'ja' })).toContain('familie.kind');
  });

  it('haben für jedes Thema einen kurzen Satz „Auf gut Deutsch“ ohne Betrag', () => {
    for (const thema of fragebogen2026.themen) {
      expect(thema.kurzGesagt.length).toBeLessThanOrEqual(300);
      expect(thema.kurzGesagt).not.toMatch(/Euro|€/);
    }
  });

  it('sagen beim Formular nur, wo etwas steht, und nennen den Stand', () => {
    for (const formular of fragebogen2026.themen.flatMap(formulareVon)) {
      expect(formular.stand).toMatch(/^Formular (L 1|L 1i|L 17|E 9) für \d{4}$/);
      for (const feld of formular.felder) {
        if (feld.kennzahl) expect(feld.kennzahl).toMatch(/^\d{3}$/);
      }
    }
  });

  it('belegen Formularangaben für das Steuerjahr mit einer Quelle dieses Jahres', () => {
    const jahr = fragebogen2026.steuerjahr;
    for (const formular of fragebogen2026.themen.flatMap(formulareVon)) {
      const formularjahr = formularJahr(formular);
      expect(formularjahr).not.toBeNull();
      expect(formularjahr).toBeLessThanOrEqual(jahr);
      if (formularjahr === jahr && formular.felder.some((f) => !feldUngeprueft(f, formular, jahr))) {
        expect(formular.quellen.some((q) => q.titel.includes(String(jahr)))).toBe(true);
      }
    }
  });

  it('markieren eine Kennzahl im Text als ungeprüft, wenn sie für das Steuerjahr nicht belegt ist', () => {
    const jahr = fragebogen2026.steuerjahr;
    const formulare = fragebogen2026.themen.flatMap(formulareVon);
    const belegt = new Set(
      formulare.flatMap((f) =>
        f.felder.filter((feld) => !feldUngeprueft(feld, f, jahr)).map((feld) => feld.kennzahl),
      ),
    );
    const texte = [
      ...formulare.flatMap((f) => f.hinweise),
      ...fragebogen2026.themen.flatMap((t) => t.erklaerung),
      ...fragebogen2026.grundwissen.flatMap((g) => g.absaetze),
    ];
    for (const text of texte) {
      for (const [, kennzahl] of text.matchAll(/Kennzahl (\d{3})/g)) {
        if (!belegt.has(kennzahl)) {
          expect(text).toMatch(new RegExp(`noch nicht geprüft|für ${jahr}`));
        }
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

  it('haben Fristen ohne Betrag und ohne Anrede, deren Erinnerung vor der Frist kommt', () => {
    const fristen = fragebogen2026.fristen ?? [];
    expect(fristen.length).toBeGreaterThan(0);
    const stichtage = { arbeitsbeginn: '2026-03-01' };
    for (const f of fristen) {
      const text = `${f.titel} ${f.beschreibung} ${f.mitteilung.titel} ${f.mitteilung.text}`;
      expect(text).not.toMatch(/€|Euro|\bSie\b|Ihnen|Ihr/);
      const datum = fristDatum(f, stichtage, 2026)!;
      expect(datum > '2026-01-01').toBe(true);
      expect(erinnerungAusFrist(f, stichtage, 2026)!.datum < datum).toBe(true);
    }
  });

  it('rechnen die Fristen so, wie sie im Grundwissen stehen', () => {
    const datum = (id: string) =>
      fristDatum(
        fragebogen2026.fristen!.find((f) => f.id === id)!,
        { arbeitsbeginn: '2026-03-01' },
        2026,
      );
    expect(datum('li-krankenversicherung')).toBe('2026-05-31');
    expect(datum('ch-krankenversicherung')).toBe('2026-05-31');
    expect(datum('ch-veranlagung')).toBe('2027-03-31');
    expect(datum('erklaerung-papier')).toBe('2027-04-30');
    expect(datum('erklaerung-online')).toBe('2027-06-30');
    expect(datum('vorauszahlung-aendern')).toBe('2027-09-30');
  });

  it('beurteilen in den Texten nicht den Einzelfall', () => {
    const verboten =
      /Sie können .*absetzen|steht Ihnen zu|Sie haben Anspruch|Sie bekommen .* zurück/i;
    const absaetze = [
      ...fragebogen2026.themen.flatMap((t) => [
        t.kurzGesagt,
        ...t.erklaerung,
        ...formulareVon(t).flatMap((f) => f.hinweise),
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
        ...formulareVon(t).flatMap((f) => f.hinweise),
        ...formulareVon(t).flatMap((f) => f.beilagen),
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

/** Die Themen von Pfad A, in ihrer Reihenfolge. Änderungen daran müssen Absicht sein. */
const THEMEN_A = [
  'arbeitsweg',
  'telearbeit',
  'arbeitsmittel',
  'bildung',
  'reisen',
  'beitraege',
  'familie',
  'spenden',
  'krankheit',
  'einkommen',
  'arbeitgeber',
];

describe.each(grenzFaelle2026)('Grenzgänger-Fall: $name', (fall) => {
  const gefiltert = fuerPfade(fragebogen2026, fall.pfade);

  it('ist über die Lage erreichbar', () => {
    expect(aktivePfade(fragebogen2026, fall.lage)).toEqual(fall.pfade);
  });

  it('stellt genau die erwarteten Fragen', () => {
    expect(sichtbareFragen(gefiltert, fall.antworten).map((f) => f.id)).toEqual(
      fall.gestellteFragen,
    );
    expect(naechsteOffeneFrage(gefiltert, fall.antworten)).toBeNull();
  });

  it('ordnet die Themen wie erwartet ein', () => {
    const tatsaechlich = Object.fromEntries(
      ergebnis(gefiltert, fall.antworten).map((e) => [e.thema.id, e.status]),
    );
    expect(tatsaechlich).toEqual(fall.erwartet);
  });
});

describe.each(faelle2026)('Fall: $name', (fall) => {
  const gefiltert = fuerPfade(fragebogen2026, ['A']);

  it('bleibt gleich, wenn jemand in Österreich wohnt und arbeitet', () => {
    const pfade = aktivePfade(fragebogen2026, {
      wohnland: 'oesterreich',
      arbeitslaender: ['oesterreich'],
    });
    expect(pfade).toEqual(['A']);
    expect(gefiltert.themen.map((t) => t.id)).toEqual(THEMEN_A);
    expect(gefiltert.fristen).toEqual([]);
  });

  it('stellt genau die erwarteten Fragen', () => {
    expect(sichtbareFragen(gefiltert, fall.antworten).map((f) => f.id)).toEqual(
      fall.gestellteFragen,
    );
    expect(naechsteOffeneFrage(gefiltert, fall.antworten)).toBeNull();
  });

  it('ordnet die Themen wie erwartet ein', () => {
    const tatsaechlich = Object.fromEntries(
      ergebnis(gefiltert, fall.antworten).map((e) => [e.thema.id, e.status]),
    );
    expect(tatsaechlich).toEqual(fall.erwartet);
  });
});
