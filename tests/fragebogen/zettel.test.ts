import { fuerPfade } from '@/fragebogen/pfade';
import { feldText, formularName, formularZettel } from '@/fragebogen/zettel';
import { fragebogen2026 } from '@/inhalte/2026';

const oesterreich = fuerPfade(fragebogen2026, ['A']);
const grenzgaenger = fuerPfade(fragebogen2026, ['B-LI']);

/** Alle Fragen mit „Nein“ beantwortet, nur die genannten anders – wie nach dem ganzen Fragebogen. */
function antworten(fb: typeof fragebogen2026, abweichend: Record<string, 'ja' | 'nein' | 'weissNicht'>) {
  const nein = Object.fromEntries(
    fb.themen.flatMap((t) => t.fragen).map((f) => [f.id, 'nein' as const]),
  );
  return { ...nein, ...abweichend };
}

describe('formularZettel', () => {
  it('ordnet passende Themen nach Formular und trennt „bitte selbst prüfen“', () => {
    const zettel = formularZettel(
      oesterreich,
      antworten(oesterreich, {
        'arbeitsmittel.gekauft': 'ja',
        'beitraege.gezahlt': 'ja',
        'krankheit.kosten': 'weissNicht',
      }),
    );

    expect(zettel.passend.map((f) => f.name)).toEqual(['Formular L 1']);
    expect(zettel.passend[0].eintraege.map((e) => e.thema.id)).toEqual([
      'arbeitsmittel',
      'beitraege',
    ]);
    expect(zettel.passend[0].eintraege[0].felder[0]).toEqual({
      text: 'Kennzahl 169, Punkt 10.2.2: Digitale Arbeitsmittel (z. B. Computer, Internet)',
      ungeprueft: false,
    });

    const unsicher = zettel.selbstPruefen[0];
    expect(unsicher.eintraege.map((e) => e.thema.id)).toEqual(['krankheit']);
    expect(unsicher.eintraege[0].felder.some((f) => f.ungeprueft)).toBe(false);
    expect(unsicher.beilagen).toEqual(['L 1ab – für außergewöhnliche Belastungen']);
  });

  it('lässt Themen weg, die eher nicht in Frage kommen', () => {
    const zettel = formularZettel(oesterreich, antworten(oesterreich, {}));

    expect(zettel.passend).toEqual([]);
    expect(zettel.selbstPruefen).toEqual([]);
  });

  it('zeigt bei Themen ohne Felder die Hinweise, damit klar ist, warum nichts einzutragen ist', () => {
    const zettel = formularZettel(oesterreich, antworten(oesterreich, { 'spenden.gezahlt': 'ja' }));
    const spenden = zettel.passend[0].eintraege[0];

    expect(spenden.felder).toEqual([]);
    expect(spenden.hinweise.join(' ')).toContain('automatisch berücksichtigt');
  });

  it('nennt bei Arbeit im Ausland L 1 vor L 1i und L 17 und markiert das L 1i als ungeprüft', () => {
    const zettel = formularZettel(grenzgaenger, antworten(grenzgaenger, { 'grenz-erklaerung.lohn': 'ja' }));
    const namen = zettel.passend.map((f) => f.name);

    expect(namen).toContain('Formular L 1i');
    expect(namen.indexOf('Formular L 1i')).toBeLessThan(
      namen.includes('Formular L 17') ? namen.indexOf('Formular L 17') : Infinity,
    );
    expect(zettel.passend.find((f) => f.name === 'Formular L 1i')?.ungeprueft).toBe(true);
  });

  it('listet Themen ohne Formularangabe extra', () => {
    const ohne = fragebogen2026.themen.find((t) => t.imFormular === null && !t.weitereFormulare);
    expect(ohne).toBeDefined();
    const frage = ohne!.relevantWenn[0][0];
    const fb = fuerPfade(fragebogen2026, ohne!.pfade ?? ['A']);
    const zettel = formularZettel(fb, antworten(fb, { [frage.frageId]: frage.antworten[0] }));

    expect(zettel.ohneAngabe.map((e) => e.thema.id)).toContain(ohne!.id);
  });

  it('sagt nie, was man einträgt: kein Betrag in Feldern und Hinweisen', () => {
    const alleJa = Object.fromEntries(
      oesterreich.themen.flatMap((t) => t.fragen).map((f) => [f.id, 'ja' as const]),
    );
    const zettel = formularZettel(oesterreich, alleJa);
    const texte = [...zettel.passend, ...zettel.selbstPruefen].flatMap((f) => [
      ...f.beilagen,
      ...f.eintraege.flatMap((e) => [...e.felder.map((x) => x.text), ...e.hinweise]),
    ]);

    expect(texte.length).toBeGreaterThan(0);
    for (const text of texte) expect(text).not.toMatch(/Euro|€|\d+,\d{2}/);
  });
});

describe('Hilfen für den Zettel', () => {
  it('schreiben Feld und Formular kurz', () => {
    expect(feldText({ kennzahl: '718', punkt: '9.1', bezeichnung: 'Pendlerpauschale' })).toBe(
      'Kennzahl 718, Punkt 9.1: Pendlerpauschale',
    );
    expect(feldText({ bezeichnung: 'Telearbeitstage' })).toBe('Telearbeitstage');
    expect(formularName('Formular L 1i für 2025')).toBe('Formular L 1i');
  });
});
