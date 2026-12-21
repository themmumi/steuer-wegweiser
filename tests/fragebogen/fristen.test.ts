import {
  datumAusTeilen,
  erinnerungAusFrist,
  fristDatum,
  fristenListe,
  passendeFristen,
} from '@/fragebogen/fristen';
import type { Frist, FristBezug } from '@/fragebogen/typen';

/** Erfundene Fristen, keine echten Regeln. */
function frist(id: string, bezug: FristBezug, vorlaufTage = 14): Frist {
  return {
    id,
    pfade: ['B-LI'],
    titel: `Frist ${id}`,
    beschreibung: 'Beschreibung.',
    mitteilung: { titel: 'Titel', text: 'Text' },
    bezug,
    vorlaufTage,
    belegtIn: ['x'],
  };
}

const dreiMonate = frist('drei', { art: 'stichtag', ab: 'arbeitsbeginn', monate: 3 });

describe('fristDatum', () => {
  it.each([
    ['2026-02-01', '2026-05-01'],
    ['2026-11-30', '2027-02-28'],
    ['2027-11-30', '2028-02-29'],
    ['2026-10-15', '2027-01-15'],
    ['2026-03-31', '2026-06-30'],
  ])('drei Monate ab %s → %s', (arbeitsbeginn, erwartet) => {
    expect(fristDatum(dreiMonate, { arbeitsbeginn }, 2026)).toBe(erwartet);
  });

  it('rechnet Monate vor Tagen', () => {
    const f = frist('t', { art: 'stichtag', ab: 'versicherungsbeginn', monate: 1, tage: 1 });
    expect(fristDatum(f, { versicherungsbeginn: '2026-01-31' }, 2026)).toBe('2026-03-01');
  });

  it('kennt Jahresende und feste Termine', () => {
    expect(fristDatum(frist('j', { art: 'jahresende', monate: 3 }), {}, 2026)).toBe('2027-03-31');
    expect(fristDatum(frist('t', { art: 'termin', datum: '2027-06-30' }), {}, 2026)).toBe(
      '2027-06-30',
    );
  });

  it.each([undefined, '', '2026-02-30', '2026-13-01', '1.2.2026'])(
    'ergibt ohne gültigen Stichtag kein Datum: %s',
    (arbeitsbeginn) => {
      expect(fristDatum(dreiMonate, { arbeitsbeginn }, 2026)).toBeNull();
      expect(erinnerungAusFrist(dreiMonate, { arbeitsbeginn }, 2026)).toBeNull();
    },
  );
});

describe('fristenListe', () => {
  it('sortiert nach Datum und stellt Fristen ohne Datum ans Ende', () => {
    const liste = fristenListe(
      [
        frist('offen', { art: 'stichtag', ab: 'versicherungsbeginn' }),
        frist('spaet', { art: 'termin', datum: '2027-06-30' }),
        dreiMonate,
      ],
      { arbeitsbeginn: '2026-02-01' },
      2026,
    );
    expect(liste.map((e) => [e.frist.id, e.datum])).toEqual([
      ['drei', '2026-05-01'],
      ['spaet', '2027-06-30'],
      ['offen', null],
    ]);
  });
});

describe('erinnerungAusFrist', () => {
  it('kommt um den Vorlauf früher und behält Beleg und Text', () => {
    expect(erinnerungAusFrist(dreiMonate, { arbeitsbeginn: '2026-10-10' }, 2026)).toEqual({
      id: 'frist-drei',
      pfade: ['B-LI'],
      titel: 'Frist drei',
      beschreibung: 'Beschreibung.',
      mitteilung: { titel: 'Titel', text: 'Text' },
      datum: '2026-12-27',
      belegtIn: ['x'],
    });
  });
});

describe('datumAusTeilen', () => {
  it.each([
    ['1', '3', '2026', '2026-03-01'],
    ['29', '2', '2028', '2028-02-29'],
    ['29', '2', '2026', null],
    ['', '3', '2026', null],
    ['1', '13', '2026', null],
    ['1', '3', '26', null],
    ['1', '3', '0026', null],
  ])('%s.%s.%s → %s', (tag, monat, jahr, erwartet) => {
    expect(datumAusTeilen(tag, monat, jahr)).toBe(erwartet);
  });
});

describe('passendeFristen', () => {
  const fristen = [dreiMonate, frist('j', { art: 'jahresende', monate: 3 })];

  it('lässt Fristen ab Arbeitsbeginn weg, wenn der Beginn lange her ist', () => {
    expect(passendeFristen(fristen, { phase: 'laufend' }).map((f) => f.id)).toEqual(['j']);
    expect(passendeFristen(fristen, { phase: 'pension' }).map((f) => f.id)).toEqual(['j']);
    expect(passendeFristen(fristen, { phase: 'erstesJahr' })).toHaveLength(2);
    expect(passendeFristen(fristen, {})).toHaveLength(2);
  });
});
