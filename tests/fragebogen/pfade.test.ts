import {
  abdeckungsHinweise,
  aktivePfade,
  bereinigeLage,
  fuerPfade,
  lageAntwortText,
  lageHinweise,
  lageSchritte,
  naechsterLageSchritt,
  pfadeAus,
} from '@/fragebogen/pfade';
import { bereinigeAntworten } from '@/fragebogen/logik';
import { pruefeFragebogen } from '@/fragebogen/pruefung';
import type { Fragebogen, Lage, Land, Pfad, Thema } from '@/fragebogen/typen';
import { GRUND_HINWEIS, lageFragen, PFAD_HINWEIS } from '@/inhalte/lage';

import { lageFaelle } from '../../testdaten/lagen';

const quellen = [{ titel: 'Testquelle', url: 'https://example.invalid' }];

function thema(id: string, pfade?: Pfad[], teil: Partial<Thema> = {}): Thema {
  return {
    id,
    pfade,
    titel: id,
    fragen: [{ id: `${id}.1`, text: 'Frage?' }],
    relevantWenn: [[{ frageId: `${id}.1`, antworten: ['ja'] }]],
    kurzGesagt: 'Kurz.',
    erklaerung: [],
    belege: [],
    imFormular: null,
    finanzOnline: null,
    quellen,
    geprueftAm: null,
    ...teil,
  };
}

const artikel = (id: string, pfade?: Pfad[]) => ({
  id,
  pfade,
  titel: id,
  absaetze: ['Text'],
  quellen,
  geprueftAm: null,
});

const bogen: Fragebogen = {
  steuerjahr: 2026,
  fertigePfade: ['A', 'B-LI'],
  quellenAbgleichAm: null,
  grundwissen: [artikel('allgemein'), artikel('li', ['B-LI'])],
  erinnerungen: [],
  grundbegriffe: [],
  fristen: [],
  kurzCheck: [{ id: 'k.1', text: 'K1?', hinweis: 'Hinweis eins' }],
  themen: [thema('a'), thema('beide', ['A', 'B-LI']), thema('li', ['B-LI']), thema('ch', ['B-CH'])],
};

const themenIds = (f: Fragebogen) => f.themen.map((t) => t.id);

describe('pfadeAus', () => {
  it.each(lageFaelle)('$name', ({ lage, pfade, nichtAbgedeckt = [], unsicher = [] }) => {
    expect(pfadeAus(lage)).toEqual({ pfade, nichtAbgedeckt, unsicher });
    expect(naechsterLageSchritt(lage)).toBeNull();
    expect(bereinigeLage(lage)).toEqual(lage);
  });

  const LAENDER: Land[] = ['oesterreich', 'liechtenstein', 'schweiz', 'anderes'];
  // Zeile = Wohnland, Spalte = Arbeitsland; `null` = nicht abgedeckt.
  const ERWARTET: Record<Land, (Pfad | null)[]> = {
    oesterreich: ['A', 'B-LI', 'B-CH', null],
    liechtenstein: ['C-LI', null, null, null],
    schweiz: ['C-CH', null, null, null],
    anderes: [null, null, null, null],
  };
  const paare = LAENDER.flatMap((w) => LAENDER.map((a, i) => [w, a, ERWARTET[w][i]] as const));

  it.each(paare)('wohnen: %s, arbeiten: %s → %s', (wohnland, arbeitsland, pfad) => {
    const { pfade, nichtAbgedeckt, unsicher } = pfadeAus({ wohnland, arbeitslaender: [arbeitsland] });
    expect(pfade).toEqual(pfad ? [pfad] : []);
    expect(nichtAbgedeckt.length > 0).toBe(pfad === null);
    expect(unsicher).toEqual([]);
  });

  it('sagt bei „Weiß ich nicht“, dass etwas offen ist', () => {
    expect(pfadeAus({ wohnland: 'weissNicht', arbeitslaender: ['oesterreich'] })).toEqual({
      pfade: [],
      nichtAbgedeckt: [],
      unsicher: ['laenderUnklar'],
    });
    expect(pfadeAus({ wohnland: 'oesterreich', arbeitslaender: ['weissNicht'] }).unsicher).toEqual([
      'laenderUnklar',
    ]);
  });

  it('sagt nichts, solange die Länder nicht beantwortet sind', () => {
    const leer = { pfade: [], nichtAbgedeckt: [], unsicher: [] };
    expect(pfadeAus({})).toEqual(leer);
    expect(pfadeAus({ wohnland: 'oesterreich' })).toEqual(leer);
  });
});

describe('Ablauf der Lage-Abfrage', () => {
  it('fragt bei Wohnen und Arbeiten in Österreich nur nach den Ländern', () => {
    const lage: Lage = { wohnland: 'oesterreich', arbeitslaender: ['oesterreich'] };
    expect(lageSchritte(lage)).toEqual(['lage.wohnland', 'lage.arbeitslaender']);
  });

  it('fragt nach dem Arbeitgeber nur bei Arbeit in Liechtenstein', () => {
    const li: Lage = { wohnland: 'oesterreich', arbeitslaender: ['liechtenstein'] };
    expect(naechsterLageSchritt(li)).toBe('lage.oeffentlich');
    expect(naechsterLageSchritt({ ...li, oeffentlicherArbeitgeber: 'nein' })).toBe('lage.phase');
    expect(naechsterLageSchritt({ ...li, oeffentlicherArbeitgeber: 'ja' })).toBeNull();
    expect(lageSchritte({ wohnland: 'oesterreich', arbeitslaender: ['schweiz'] })).toEqual([
      'lage.wohnland',
      'lage.arbeitslaender',
      'lage.phase',
    ]);
  });

  it('vergisst Angaben, nach denen nicht mehr gefragt wird', () => {
    expect(
      bereinigeLage({
        wohnland: 'oesterreich',
        arbeitslaender: ['oesterreich'],
        oeffentlicherArbeitgeber: 'nein',
        phase: 'laufend',
      }),
    ).toEqual({ wohnland: 'oesterreich', arbeitslaender: ['oesterreich'] });
  });

  it('nennt die Antworten in Worten', () => {
    const lage: Lage = { wohnland: 'oesterreich', arbeitslaender: ['oesterreich', 'schweiz'] };
    expect(lageAntwortText(lage, 'lage.arbeitslaender')).toBe('Österreich, Schweiz');
    expect(lageAntwortText(lage, 'lage.phase')).toBeNull();
  });
});

describe('Inhalte nach Pfad', () => {
  const nachLi: Lage = {
    wohnland: 'oesterreich',
    arbeitslaender: ['liechtenstein'],
    oeffentlicherArbeitgeber: 'nein',
  };

  it('zeigt ohne Lage die Inhalte von A, und ohne Angabe gilt ein Text nur für A', () => {
    expect(aktivePfade(bogen, {})).toEqual(['A']);
    expect(themenIds(fuerPfade(bogen, ['A']))).toEqual(['a', 'beide']);
  });

  it('zeigt bei einem fertigen Pfad nur dessen Inhalte', () => {
    const gefiltert = fuerPfade(bogen, aktivePfade(bogen, nachLi));
    expect(themenIds(gefiltert)).toEqual(['beide', 'li']);
    expect(gefiltert.grundwissen.map((a) => a.id)).toEqual(['li']);
    expect(lageHinweise(bogen, nachLi)).toEqual([]);
  });

  it('zeigt bei zwei Pfaden die Inhalte von beiden', () => {
    const lage: Lage = { ...nachLi, arbeitslaender: ['oesterreich', 'liechtenstein'] };
    expect(themenIds(fuerPfade(bogen, aktivePfade(bogen, lage)))).toEqual(['a', 'beide', 'li']);
  });

  it('bleibt bei einem unfertigen Pfad bei A und sagt, was fehlt', () => {
    const lage: Lage = { wohnland: 'oesterreich', arbeitslaender: ['schweiz'] };
    expect(aktivePfade(bogen, lage)).toEqual(['A']);
    expect(lageHinweise(bogen, lage)).toEqual([
      { frage: { id: 'lage.B-CH', hinweis: PFAD_HINWEIS['B-CH'] }, sicher: true },
    ]);
  });

  it('stellt Hinweise aus der Lage vor die aus dem Kurz-Check', () => {
    const lage: Lage = { wohnland: 'oesterreich', arbeitslaender: ['oesterreich', 'anderes'] };
    expect(
      abdeckungsHinweise(bogen, { 'k.1': 'weissNicht' }, lage).map((h) => [h.frage.id, h.sicher]),
    ).toEqual([
      ['lage.anderesLand', true],
      ['k.1', false],
    ]);
  });

  it('behält Antworten zu ausgeblendeten Themen', () => {
    const antworten = { 'a.1': 'ja', 'li.1': 'nein' } as const;
    expect(bereinigeAntworten(bogen, antworten)).toEqual(antworten);
  });
});

describe('Prüfung der Pfade', () => {
  it('ist mit dem Beispiel zufrieden', () => {
    expect(pruefeFragebogen(bogen)).toEqual([]);
  });

  it('meldet einen fertigen Pfad ohne Themen', () => {
    expect(pruefeFragebogen({ ...bogen, fertigePfade: ['A', 'C-LI'] })).toEqual([
      'Pfad C-LI ist als fertig eingetragen, hat aber keine Themen',
    ]);
  });

  it('meldet Verweise auf Fragen, die im selben Pfad fehlen', () => {
    const falsch = thema('neu', ['B-LI'], {
      relevantWenn: [[{ frageId: 'a.1', antworten: ['ja'] }]],
    });
    expect(pruefeFragebogen({ ...bogen, themen: [...bogen.themen, falsch] })).toEqual([
      'Thema „neu“: verweist auf Frage „a.1“, das für Pfad B-LI nicht gezeigt wird',
    ]);
  });

  it('verlangt für Fristen einen Beleg, der im selben Pfad steht', () => {
    const frist = {
      id: 'f',
      pfade: ['B-LI'] as Pfad[],
      titel: 'F',
      beschreibung: 'F',
      mitteilung: { titel: 'F', text: 'F' },
      bezug: { art: 'stichtag', ab: 'arbeitsbeginn', monate: 3 } as const,
      vorlaufTage: 14,
    };
    const mit = (belegtIn: string[]) =>
      pruefeFragebogen({ ...bogen, fristen: [{ ...frist, belegtIn }] });
    expect(mit(['li'])).toEqual([]);
    expect(mit([])).toEqual(['Frist „f“ hat keinen Beleg']);
    expect(mit(['allgemein'])).toHaveLength(1);
    expect(mit(['gibtsnicht'])).toHaveLength(1);
  });
});

describe('Texte der Lage-Abfrage', () => {
  it('sagen in den Hinweisen nur, was die App nicht erklärt', () => {
    for (const text of [...Object.values(PFAD_HINWEIS), ...Object.values(GRUND_HINWEIS)]) {
      expect(text).toMatch(/erklärt diese App noch nicht/);
      expect(text).not.toMatch(/\bSie\b|Ihnen|Ihr/);
    }
  });

  it('nennen keinen Betrag und kein Steuerwort', () => {
    for (const { text, erklaerung } of Object.values(lageFragen(2026))) {
      expect(`${text} ${erklaerung?.text ?? ''}`).not.toMatch(/€|Euro|[Ss]teuer/);
    }
  });
});
