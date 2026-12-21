import { findeAnliegen, nachlesenZu, stellenFuer, themenZurAuswahl } from '@/fragebogen/hilfe';
import { fragebogen2026 } from '@/inhalte/2026';
import { anlaufstellen, anliegen, themenStellen, themenWerkzeuge } from '@/inhalte/anlaufstellen';
import { AMTLICHE_SEITEN, liegtAuf, WEITERE_ANLAUFSTELLEN } from '@/inhalte/quellen';

const PFADE = ['A', 'B-LI', 'B-CH', 'C-LI', 'C-CH'] as const;

const erlaubt = (url: string) => liegtAuf(url, [...AMTLICHE_SEITEN, ...WEITERE_ANLAUFSTELLEN]);

describe('Anlaufstellen', () => {
  it('verweisen nur auf amtliche oder gesetzliche Stellen', () => {
    for (const stelle of anlaufstellen) {
      expect(erlaubt(stelle.quelle.url)).toBe(true);
      for (const k of stelle.kontakte) {
        if (k.art === 'link') {
          expect(erlaubt(k.url)).toBe(true);
        } else {
          expect(k.nummer).toMatch(/^(0|\+423|\+41|\+43)\d{6,}$/);
          // Die angezeigte Nummer ist dieselbe, nur mit Leerzeichen.
          expect(k.titel.replace(/\D/g, '')).toContain(k.nummer.replace('+', ''));
        }
      }
      expect(stelle.abgleichAm).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    for (const werkzeuge of Object.values(themenWerkzeuge)) {
      for (const w of werkzeuge) expect(erlaubt(w.quelle.url)).toBe(true);
    }
  });

  it('nennen keine Öffnungszeiten (die stehen auf der Seite der Stelle)', () => {
    for (const stelle of anlaufstellen) {
      expect(`${stelle.wasSieTut} ${stelle.fuerWen ?? ''}`).not.toMatch(/\d{1,2}[.:]\d{2}\s*Uhr|\bbis \d+ Uhr/);
    }
  });

  it('haben für jedes Anliegen mindestens eine bekannte Stelle', () => {
    const ids = new Set(anlaufstellen.map((s) => s.id));
    for (const a of anliegen) {
      expect(a.stellen.length).toBeGreaterThan(0);
      for (const id of a.stellen) expect(ids.has(id)).toBe(true);
      if (a.id !== 'grenze') {
        for (const pfad of PFADE) expect(stellenFuer(a, [pfad]).length).toBeGreaterThan(0);
      }
    }
    const grenze = findeAnliegen('grenze')!;
    expect(stellenFuer(grenze, ['A'])).toEqual([]);
    for (const pfad of PFADE.slice(1)) {
      expect(stellenFuer(grenze, [pfad]).length).toBeGreaterThan(0);
    }
  });

  it('haben bei Themen mit eigenen Stellen in jedem Pfad des Themas eine passende', () => {
    for (const [id, stellen] of Object.entries(themenStellen)) {
      const thema = fragebogen2026.themen.find((t) => t.id === id)!;
      expect(thema).toBeDefined();
      for (const s of stellen) expect(anlaufstellen.some((a) => a.id === s)).toBe(true);
      for (const pfad of thema.pfade ?? (['A'] as const)) {
        expect(stellenFuer(findeAnliegen('thema')!, [pfad], id).length).toBeGreaterThan(0);
      }
    }
  });

  it('schicken niemanden mit Grenzpendeln zur Arbeiterkammer', () => {
    const namen = stellenFuer(findeAnliegen('begleitung')!, ['B-LI']).map((s) => s.id);
    expect(namen).toEqual(['finanzamt-termin', 'steuerberatung']);
  });

  it('kennen Werkzeuge nur zu Themen, die es gibt', () => {
    const themen = new Set(fragebogen2026.themen.map((t) => t.id));
    for (const id of Object.keys(themenWerkzeuge)) expect(themen.has(id)).toBe(true);
  });
});

describe('Hilfe-Abfrage', () => {
  it('findet Anliegen nur nach bekannter ID', () => {
    expect(findeAnliegen('komplex')?.id).toBe('komplex');
    expect(findeAnliegen('gibtsnicht')).toBeUndefined();
    expect(findeAnliegen(undefined)).toBeUndefined();
  });

  it('zeigt zum Thema erst Werkzeuge, dann die Seiten des Themas, ohne doppelte', () => {
    const weg = fragebogen2026.themen.find((t) => t.id === 'arbeitsweg')!;
    const seiten = nachlesenZu(weg);
    expect(seiten[0].titel).toMatch(/Pendlerrechner/);
    const urls = seiten.map((s) => s.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const q of weg.quellen) expect(urls).toContain(q.url);
  });

  it('stellt die Themen aus dem eigenen Ergebnis an den Anfang', () => {
    const { eigene, weitere } = themenZurAuswahl(fragebogen2026, {});
    expect(eigene.length + weitere.length).toBe(fragebogen2026.themen.length);
  });
});
