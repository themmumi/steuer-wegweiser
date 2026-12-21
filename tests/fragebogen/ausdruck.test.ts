import { ausdruckHtml } from '@/fragebogen/ausdruck';
import { checklistenId } from '@/fragebogen/logik';
import type { Fragebogen, Thema } from '@/fragebogen/typen';

function thema(teil: Partial<Thema> & Pick<Thema, 'id'>): Thema {
  return {
    titel: teil.id,
    fragen: [{ id: `${teil.id}-f`, text: 'Frage?' }],
    relevantWenn: [[{ frageId: `${teil.id}-f`, antworten: ['ja'] }]],
    kurzGesagt: `Kurz zu ${teil.id}.`,
    erklaerung: [],
    belege: [],
    imFormular: null,
    finanzOnline: null,
    quellen: [{ titel: 'Testquelle', url: 'https://example.invalid' }],
    geprueftAm: null,
    ...teil,
  };
}

const fragebogen: Fragebogen = {
  steuerjahr: 2026,
  quellenAbgleichAm: null,
  grundwissen: [],
  erinnerungen: [],
  grundbegriffe: [],
  kurzCheck: [{ id: 'k1', text: 'Ausland?', hinweis: 'Ausland erklärt die App nicht.' }],
  themen: [
    thema({ id: 'weg', titel: 'Weg <zur> Arbeit', belege: ['Fahrtenbuch', 'Bestätigung'] }),
    thema({ id: 'spende', titel: 'Spenden', belege: ['Spendenbeleg'] }),
  ],
};

const datum = new Date(2026, 10, 24);

describe('ausdruckHtml', () => {
  it('zeigt Jahr, Datum, Themen nach Abschnitt und Hinweise', () => {
    const html = ausdruckHtml(fragebogen, { k1: 'ja', 'weg-f': 'ja', 'spende-f': 'nein' }, new Set(), datum);
    expect(html).toContain('Arbeitnehmerveranlagung 2026');
    expect(html).toContain('24.11.2026');
    expect(html).toContain('Das könnte für Sie in Frage kommen');
    expect(html).toContain('Nach Ihren Antworten eher nicht');
    expect(html).toContain('Ausland erklärt die App nicht.');
    expect(html).toContain('Kurz zu weg.');
    // Themen unter „eher nicht“ ohne Kurztext, und ohne Unterlagen
    expect(html).not.toContain('Kurz zu spende.');
    expect(html).not.toContain('Spendenbeleg');
  });

  it('nennt Wohnland und Arbeitsland und passt den Titel an', () => {
    const grenze: Fragebogen = { ...fragebogen, fertigePfade: ['A', 'C-LI'] };
    const html = ausdruckHtml(grenze, {}, new Set(), datum, {
      wohnland: 'liechtenstein',
      arbeitslaender: ['oesterreich'],
    });
    expect(html).toContain('Meine Übersicht zur Arbeit über die Grenze 2026');
    expect(html).toContain('<strong>Wohnen:</strong> Liechtenstein');
    expect(html).toContain('<strong>Arbeiten:</strong> Österreich');
    // Ohne Angaben zur Lage steht dazu nichts im PDF.
    expect(ausdruckHtml(fragebogen, {}, new Set(), datum)).not.toContain('Wohnen:');
  });

  it('macht Text sicher für HTML', () => {
    const html = ausdruckHtml(fragebogen, { 'weg-f': 'ja' }, new Set(), datum);
    expect(html).toContain('Weg &lt;zur&gt; Arbeit');
    expect(html).not.toContain('<zur>');
  });

  it('übernimmt die Haken der Checkliste', () => {
    const html = ausdruckHtml(
      fragebogen,
      { 'weg-f': 'ja' },
      new Set([checklistenId('weg', 'Fahrtenbuch')]),
      datum,
    );
    expect(html).toContain('&#9745;</span> Fahrtenbuch');
    expect(html).toContain('&#9744;</span> Bestätigung');
  });

  it('weist auf Entwürfe hin, solange ein Thema nicht geprüft ist', () => {
    expect(ausdruckHtml(fragebogen, {}, new Set(), datum)).toContain('Entwurf');
    const geprueft = {
      ...fragebogen,
      themen: fragebogen.themen.map((t) => ({ ...t, geprueftAm: '2026-12-01' })),
    };
    expect(ausdruckHtml(geprueft, {}, new Set(), datum)).not.toContain('Entwurf');
  });
});
