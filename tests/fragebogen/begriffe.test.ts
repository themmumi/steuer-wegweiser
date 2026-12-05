import { begriffe, sucheBegriffe } from '@/fragebogen/begriffe';
import { fragebogen2026 } from '@/inhalte/2026';

describe('Begriffe erklärt', () => {
  const alle = begriffe(fragebogen2026);

  it('enthält jede Erklärung aus Kurz-Check und Themen genau einmal', () => {
    const anzahl =
      fragebogen2026.grundbegriffe.length +
      fragebogen2026.kurzCheck.filter((f) => f.erklaerung).length +
      fragebogen2026.themen.flatMap((t) => t.fragen).filter((f) => f.erklaerung).length;
    expect(alle).toHaveLength(anzahl);
    expect(alle.length).toBeGreaterThan(0);
  });

  it('ist alphabetisch sortiert', () => {
    const namen = alle.map((e) => e.begriff);
    expect(namen).toEqual([...namen].sort((a, b) => a.localeCompare(b, 'de')));
  });

  it('nennt zu jedem Begriff Bereich und Frage, bei Grundbegriffen die Quellen', () => {
    for (const e of alle) {
      expect(e.bereich).not.toBe('');
      if (e.bereich === 'Grundbegriff') {
        expect(e.quellen?.length).toBeGreaterThan(0);
      } else {
        expect(e.frage).toBeTruthy();
      }
    }
  });

  it('sucht ohne Rücksicht auf Groß- und Kleinschreibung, Akzente und ß', () => {
    const liste = [
      { begriff: 'Straße', text: 'x', frage: 'f', bereich: 'b' },
      { begriff: 'Lohnsteuer', text: 'Steuer vom Lohn', frage: 'f', bereich: 'b' },
      { begriff: 'Café', text: 'y', frage: 'f', bereich: 'b' },
    ];
    expect(sucheBegriffe(liste, 'STRASSE').map((e) => e.begriff)).toEqual(['Straße']);
    expect(sucheBegriffe(liste, 'cafe').map((e) => e.begriff)).toEqual(['Café']);
    expect(sucheBegriffe(liste, '  ')).toHaveLength(3);
    expect(sucheBegriffe(liste, 'gibtsnicht')).toEqual([]);
  });

  it('zeigt Treffer im Begriff vor Treffern im Text', () => {
    const liste = [
      { begriff: 'Arbeitsmittel', text: 'Werkzeug', frage: 'f', bereich: 'b' },
      { begriff: 'Werkzeug', text: 'z', frage: 'f', bereich: 'b' },
    ];
    expect(sucheBegriffe(liste, 'werkzeug').map((e) => e.begriff)).toEqual([
      'Werkzeug',
      'Arbeitsmittel',
    ]);
  });
});
