import {
  antwortUebersicht,
  bereinigeAbgehakt,
  bereinigeAntworten,
  checkliste,
  checklistenId,
  ergebnis,
  ergebnisGruppe,
  fortschritt,
  kurzCheckHinweise,
  naechsteKurzCheckFrage,
  naechsteOffeneFrage,
  sichtbareFragen,
} from '@/fragebogen/logik';
import { pruefeFragebogen } from '@/fragebogen/pruefung';
import type { Fragebogen, Thema } from '@/fragebogen/typen';

/** Kleiner künstlicher Fragebogen, unabhängig von den echten Inhalten. */
function thema(teil: Partial<Thema> & Pick<Thema, 'id' | 'fragen' | 'relevantWenn'>): Thema {
  return {
    titel: teil.id,
    kurzGesagt: 'Kurz gesagt.',
    erklaerung: [],
    belege: [],
    imFormular: null,
    finanzOnline: null,
    quellen: [{ titel: 'Testquelle', url: 'https://example.invalid' }],
    geprueftAm: null,
    ...teil,
  };
}

const bogen: Fragebogen = {
  steuerjahr: 2026,
  quellenAbgleichAm: null,
  grundwissen: [
    {
      id: 'g',
      titel: 'G',
      absaetze: ['Text'],
      quellen: [{ titel: 'Testquelle', url: 'https://example.invalid' }],
      geprueftAm: null,
    },
  ],
  erinnerungen: [],
  grundbegriffe: [],
  kurzCheck: [
    { id: 'k.1', text: 'K1?', hinweis: 'Hinweis eins' },
    { id: 'k.2', text: 'K2?', hinweis: 'Hinweis zwei' },
  ],
  themen: [
    thema({
      id: 'a',
      fragen: [
        { id: 'a.1', text: 'A1?' },
        { id: 'a.2', text: 'A2?', zeigeWenn: { frageId: 'a.1', antworten: ['ja'] } },
      ],
      relevantWenn: [
        [
          { frageId: 'a.1', antworten: ['ja'] },
          { frageId: 'a.2', antworten: ['ja'] },
        ],
      ],
    }),
    thema({
      id: 'b',
      fragen: [{ id: 'b.1', text: 'B1?' }],
      relevantWenn: [
        [{ frageId: 'b.1', antworten: ['ja'] }],
        [{ frageId: 'a.1', antworten: ['nein'] }],
      ],
    }),
  ],
};

const ids = (fragen: { id: string }[]) => fragen.map((f) => f.id);
const status = (antworten: Parameters<typeof ergebnis>[1]) =>
  Object.fromEntries(ergebnis(bogen, antworten).map((e) => [e.thema.id, e.status]));

describe('sichtbareFragen', () => {
  it('stellt Folgefragen erst, wenn ihre Bedingung erfüllt ist', () => {
    expect(ids(sichtbareFragen(bogen, {}))).toEqual(['a.1', 'b.1']);
    expect(ids(sichtbareFragen(bogen, { 'a.1': 'ja' }))).toEqual(['a.1', 'a.2', 'b.1']);
    expect(ids(sichtbareFragen(bogen, { 'a.1': 'nein' }))).toEqual(['a.1', 'b.1']);
  });

  it('beachtet alte Antworten auf ausgeblendete Fragen nicht', () => {
    expect(ids(sichtbareFragen(bogen, { 'a.1': 'nein', 'a.2': 'ja' }))).toEqual(['a.1', 'b.1']);
  });
});

describe('uebernimmt', () => {
  const mit: Fragebogen = {
    ...bogen,
    themen: [
      bogen.themen[0],
      thema({
        id: 'c',
        fragen: [{ id: 'c.1', text: 'C1?', uebernimmt: { frageId: 'a.1', antworten: ['nein'] } }],
        relevantWenn: [[{ frageId: 'c.1', antworten: ['ja'] }]],
      }),
    ],
  };
  const statusC = (antworten: Parameters<typeof ergebnis>[1]) =>
    ergebnis(mit, antworten).find((e) => e.thema.id === 'c')?.status;

  it('stellt die Frage nicht, wenn die Antwort schon feststeht', () => {
    expect(ids(sichtbareFragen(mit, { 'a.1': 'nein' }))).toEqual(['a.1']);
    expect(ids(sichtbareFragen(mit, { 'a.1': 'weissNicht' }))).toEqual(['a.1', 'c.1']);
    expect(naechsteOffeneFrage(mit, { 'a.1': 'nein' })).toBeNull();
    expect(fortschritt(mit, { 'a.1': 'nein' })).toEqual({ beantwortet: 1, gesamt: 1 });
  });

  it('rechnet mit der übernommenen Antwort und behält die eigene', () => {
    const antworten = { 'a.1': 'nein', 'c.1': 'ja' } as const;
    expect(statusC(antworten)).toBe('trifftNichtZu');
    // Bei anderer Lage gibt es die frühere Frage nicht, dann zählt die eigene Antwort wieder.
    expect(bereinigeAntworten(mit, antworten)).toEqual(antworten);
    expect(statusC({ 'a.1': 'weissNicht', 'c.1': 'ja' })).toBe('koennteZutreffen');
  });
});

describe('naechsteOffeneFrage und fortschritt', () => {
  it('führt der Reihe nach durch und endet mit null', () => {
    expect(naechsteOffeneFrage(bogen, {})?.id).toBe('a.1');
    expect(naechsteOffeneFrage(bogen, { 'a.1': 'ja' })?.id).toBe('a.2');
    expect(naechsteOffeneFrage(bogen, { 'a.1': 'nein' })?.id).toBe('b.1');
    expect(naechsteOffeneFrage(bogen, { 'a.1': 'nein', 'b.1': 'weissNicht' })).toBeNull();
  });

  it('zählt nur sichtbare Fragen', () => {
    expect(fortschritt(bogen, {})).toEqual({ beantwortet: 0, gesamt: 2 });
    expect(fortschritt(bogen, { 'a.1': 'ja' })).toEqual({ beantwortet: 1, gesamt: 3 });
    expect(fortschritt(bogen, { 'a.1': 'nein', 'a.2': 'ja' })).toEqual({
      beantwortet: 1,
      gesamt: 2,
    });
  });
});

describe('bereinigeAntworten', () => {
  it('entfernt Antworten auf Fragen, die nicht mehr gestellt werden', () => {
    expect(bereinigeAntworten(bogen, { 'a.1': 'nein', 'a.2': 'ja', 'b.1': 'ja' })).toEqual({
      'a.1': 'nein',
      'b.1': 'ja',
    });
  });

  it('behält die Antworten des Kurz-Checks', () => {
    expect(bereinigeAntworten(bogen, { 'k.1': 'ja', 'a.1': 'nein', 'a.2': 'ja' })).toEqual({
      'k.1': 'ja',
      'a.1': 'nein',
    });
  });
});

describe('Kurz-Check', () => {
  it('führt der Reihe nach durch und endet mit null', () => {
    expect(naechsteKurzCheckFrage(bogen, {})?.id).toBe('k.1');
    expect(naechsteKurzCheckFrage(bogen, { 'k.1': 'nein' })?.id).toBe('k.2');
    expect(naechsteKurzCheckFrage(bogen, { 'k.1': 'nein', 'k.2': 'weissNicht' })).toBeNull();
  });

  it('gibt bei lauter „Nein“ keine Hinweise', () => {
    expect(kurzCheckHinweise(bogen, { 'k.1': 'nein', 'k.2': 'nein' })).toEqual([]);
    expect(kurzCheckHinweise(bogen, {})).toEqual([]);
  });

  it('gibt bei „Ja“ einen sicheren und bei „Weiß ich nicht“ einen unsicheren Hinweis', () => {
    const hinweise = kurzCheckHinweise(bogen, { 'k.1': 'weissNicht', 'k.2': 'ja' });
    expect(hinweise.map((h) => [h.frage.id, h.sicher])).toEqual([
      ['k.1', false],
      ['k.2', true],
    ]);
  });

  it('stellt die Fragen des Fragebogens unabhängig vom Kurz-Check', () => {
    expect(ids(sichtbareFragen(bogen, { 'k.1': 'ja', 'k.2': 'ja' }))).toEqual(['a.1', 'b.1']);
  });
});

describe('ergebnis', () => {
  it('verlangt in einer Gruppe alle Bedingungen', () => {
    expect(status({ 'a.1': 'ja', 'a.2': 'ja', 'b.1': 'nein' }).a).toBe('koennteZutreffen');
    expect(status({ 'a.1': 'ja', 'a.2': 'nein', 'b.1': 'nein' }).a).toBe('trifftNichtZu');
  });

  it('lässt eine erfüllte Gruppe von mehreren genügen', () => {
    expect(status({ 'a.1': 'nein', 'b.1': 'nein' }).b).toBe('koennteZutreffen');
    expect(status({ 'a.1': 'ja', 'a.2': 'nein', 'b.1': 'ja' }).b).toBe('koennteZutreffen');
  });

  it('meldet „unklar“ bei „Weiß ich nicht“ und bei fehlender Antwort', () => {
    expect(status({ 'a.1': 'ja', 'a.2': 'weissNicht', 'b.1': 'nein' }).a).toBe('unklar');
    expect(status({ 'a.1': 'ja' }).a).toBe('unklar');
    expect(status({ 'a.1': 'ja', 'a.2': 'nein', 'b.1': 'weissNicht' }).b).toBe('unklar');
  });

  it('wertet eine ausgeblendete Frage als nicht zutreffend, auch mit alter Antwort', () => {
    expect(status({ 'a.1': 'nein', 'a.2': 'ja', 'b.1': 'nein' }).a).toBe('trifftNichtZu');
  });
});

describe('antwortUebersicht', () => {
  const kurz = (antworten: Parameters<typeof antwortUebersicht>[1]) =>
    antwortUebersicht(bogen, antworten).map((g) => [
      g.titel,
      g.fragen.map((f) => `${f.frage.id}=${f.antwort ?? 'offen'}`),
    ]);

  it('zeigt den Kurz-Check zuerst und dann die Themen mit ihren Antworten', () => {
    expect(kurz({ 'k.1': 'nein', 'a.1': 'nein', 'b.1': 'weissNicht' })).toEqual([
      ['Kurz-Check', ['k.1=nein', 'k.2=offen']],
      ['a', ['a.1=nein']],
      ['b', ['b.1=weissNicht']],
    ]);
  });

  it('zeigt Folgefragen nur, wenn sie gestellt werden', () => {
    expect(kurz({ 'a.1': 'ja' })[1]).toEqual(['a', ['a.1=ja', 'a.2=offen']]);
  });
});

describe('ergebnisGruppe', () => {
  const basis = thema({ id: 'p', fragen: [{ id: 'p.1', text: '?' }], relevantWenn: [[]] });

  it('lässt gewöhnliche Themen in ihrer Stufe', () => {
    expect(ergebnisGruppe({ thema: basis, status: 'koennteZutreffen' })).toBe('koennteZutreffen');
    expect(ergebnisGruppe({ thema: basis, status: 'unklar' })).toBe('unklar');
  });

  it('stellt ein Pflicht-Thema nur dann unter „beachten“, wenn es zutreffen könnte', () => {
    const pflicht = { ...basis, pflicht: true };
    expect(ergebnisGruppe({ thema: pflicht, status: 'koennteZutreffen' })).toBe('beachten');
    expect(ergebnisGruppe({ thema: pflicht, status: 'unklar' })).toBe('unklar');
    expect(ergebnisGruppe({ thema: pflicht, status: 'trifftNichtZu' })).toBe('trifftNichtZu');
  });
});

describe('checkliste', () => {
  const mitBelegen: Fragebogen = {
    ...bogen,
    themen: [
      thema({
        id: 'p',
        pflicht: true,
        fragen: [{ id: 'p.1', text: 'P?' }],
        relevantWenn: [[{ frageId: 'p.1', antworten: ['ja'] }]],
        belege: ['Lohnzettel'],
      }),
      thema({
        id: 'v',
        fragen: [{ id: 'v.1', text: 'V?' }],
        relevantWenn: [[{ frageId: 'v.1', antworten: ['ja'] }]],
        belege: ['Rechnung', 'Bestätigung'],
      }),
      thema({
        id: 'u',
        fragen: [{ id: 'u.1', text: 'U?' }],
        relevantWenn: [[{ frageId: 'u.1', antworten: ['ja'] }]],
        belege: ['Beleg U'],
      }),
      thema({
        id: 'n',
        fragen: [{ id: 'n.1', text: 'N?' }],
        relevantWenn: [[{ frageId: 'n.1', antworten: ['ja'] }]],
        belege: ['Beleg N'],
      }),
    ],
  };
  const antworten = { 'u.1': 'weissNicht', 'v.1': 'ja', 'p.1': 'ja', 'n.1': 'nein' } as const;

  it('listet die Belege der Themen in der Reihenfolge des Ergebnisses, ohne „eher nicht“', () => {
    const gruppen = checkliste(mitBelegen, antworten);
    expect(gruppen.map((g) => [g.thema.id, g.gruppe])).toEqual([
      ['p', 'beachten'],
      ['v', 'koennteZutreffen'],
      ['u', 'unklar'],
    ]);
    expect(gruppen[1].punkte).toEqual([
      { id: checklistenId('v', 'Rechnung'), text: 'Rechnung' },
      { id: checklistenId('v', 'Bestätigung'), text: 'Bestätigung' },
    ]);
  });

  it('ist leer, solange nichts in Frage kommt', () => {
    expect(checkliste(mitBelegen, {})).toEqual([
      expect.objectContaining({ gruppe: 'unklar' }),
      expect.objectContaining({ gruppe: 'unklar' }),
      expect.objectContaining({ gruppe: 'unklar' }),
      expect.objectContaining({ gruppe: 'unklar' }),
    ]);
    expect(
      checkliste(mitBelegen, { 'p.1': 'nein', 'v.1': 'nein', 'u.1': 'nein', 'n.1': 'nein' }),
    ).toEqual([]);
  });

  it('behält beim Bereinigen nur Haken zu bekannten Belegen, auch von Themen außerhalb der Liste', () => {
    const behalten = [checklistenId('n', 'Beleg N'), checklistenId('v', 'Rechnung')];
    expect(
      bereinigeAbgehakt(mitBelegen, [...behalten, behalten[0], checklistenId('v', 'Alt')]),
    ).toEqual(behalten);
  });
});

describe('pruefeFragebogen', () => {
  it('findet im Beispielbogen keine Fehler', () => {
    expect(pruefeFragebogen(bogen)).toEqual([]);
  });

  it('meldet doppelte IDs, Verweise nach vorn und fehlende Quellen', () => {
    const kaputt: Fragebogen = {
      steuerjahr: 2026,
      quellenAbgleichAm: null,
      grundwissen: [
        { id: 'g', titel: 'G', absaetze: [], quellen: [], geprueftAm: null },
        { id: 'g', titel: 'G', absaetze: ['Text'], quellen: [], geprueftAm: null },
      ],
      erinnerungen: [],
      grundbegriffe: [],
      kurzCheck: [
        { id: 'x.2', text: '?', hinweis: 'Hinweis' },
        { id: 'k.leer', text: '?', hinweis: ' ' },
      ],
      themen: [
        thema({
          id: 'x',
          fragen: [
            { id: 'x.1', text: '?', zeigeWenn: { frageId: 'x.2', antworten: ['ja'] } },
            { id: 'x.2', text: '?' },
            { id: 'x.2', text: '?' },
          ],
          relevantWenn: [[{ frageId: 'gibt.es.nicht', antworten: ['ja'] }]],
          quellen: [],
        }),
      ],
    };

    const fehler = pruefeFragebogen(kaputt).join('\n');

    expect(fehler).toContain('Frage „x.1“: verweist auf unbekannte oder spätere Frage „x.2“');
    expect(fehler).toContain('Frage „x.2“ kommt doppelt vor');
    expect(fehler).toContain(
      'Thema „x“: verweist auf unbekannte oder spätere Frage „gibt.es.nicht“',
    );
    expect(fehler).toContain('Thema „x“ hat keine Quelle');
    expect(fehler).toContain('Kurz-Check-Frage „k.leer“ hat keinen Hinweis');
    expect(fehler).toContain('Artikel „g“ kommt doppelt vor');
    expect(fehler).toContain('Artikel „g“ hat keinen Text');
    expect(fehler).toContain('Artikel „g“ hat keine Quelle');
  });

  it('meldet fehlenden Kurzsatz und Formular-Angaben ohne Inhalt oder Quelle', () => {
    const kaputt: Fragebogen = {
      ...bogen,
      themen: [
        thema({
          id: 'y',
          fragen: [{ id: 'y.1', text: '?' }],
          relevantWenn: [[{ frageId: 'y.1', antworten: ['ja'] }]],
          kurzGesagt: ' ',
          imFormular: {
            stand: 'Formular L 1 für 2025',
            felder: [],
            beilagen: [],
            hinweise: [],
            quellen: [],
          },
        }),
      ],
    };

    const fehler = pruefeFragebogen(kaputt).join('\n');

    expect(fehler).toContain('Thema „y“ hat keinen Satz „Auf gut Deutsch“');
    expect(fehler).toContain('Thema „y“: Formular-Angaben ohne Quelle');
    expect(fehler).toContain('Thema „y“: Formular-Angaben ohne Inhalt');
  });
});
