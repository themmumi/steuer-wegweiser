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

  it('enthält den Formular-Zettel mit Kennzahl, Beilage und Markierung für Ungeprüftes', () => {
    const mitFormular: Fragebogen = {
      ...fragebogen,
      themen: [
        thema({
          id: 'weg',
          titel: 'Weg zur Arbeit',
          imFormular: {
            stand: 'Formular L 1 für 2026',
            felder: [{ punkt: '9.1', kennzahl: '718', bezeichnung: 'Pendlerpauschale <neu>' }],
            beilagen: ['L 1ab – Beilage'],
            hinweise: [],
            quellen: [{ titel: 'L 1', url: 'https://example.invalid' }],
          },
        }),
        thema({
          id: 'ausland',
          titel: 'Ausland',
          imFormular: {
            stand: 'Formular L 1i für 2025',
            felder: [{ kennzahl: '544', bezeichnung: 'Werbungskosten' }],
            beilagen: [],
            hinweise: [],
            quellen: [{ titel: 'L 1i', url: 'https://example.invalid' }],
          },
        }),
      ],
    };
    const html = ausdruckHtml(
      mitFormular,
      { 'weg-f': 'ja', 'ausland-f': 'weissNicht' },
      new Set(),
      datum,
    );

    expect(html).toContain('<h2 class="neue-seite">Mein Formular-Zettel</h2>');
    expect(html).toContain('Was Sie eintragen, sagt die App nicht.');
    expect(html).toContain('• Kennzahl 718, Punkt 9.1: Pendlerpauschale &lt;neu&gt;');
    expect(html).toContain('• L 1ab – Beilage');
    expect(html).toContain(
      'Für 2026 noch nicht geprüft: Diese Angaben sind nur im Formular L 1i für 2025 belegt.',
    );
    // „Bitte selbst prüfen“ steht nach den passenden Formularen.
    expect(html.indexOf('<h3>Formular L 1i</h3>')).toBeGreaterThan(html.indexOf('Mein Formular-Zettel: Bitte selbst prüfen</h2>'));
  });

  it('lässt den Formular-Zettel weg, wenn kein Thema eine Stelle im Formular hat', () => {
    const html = ausdruckHtml(fragebogen, { 'weg-f': 'ja' }, new Set(), datum);

    expect(html).not.toContain('Mein Formular-Zettel');
  });
});
