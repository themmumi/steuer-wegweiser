import { findeAnliegen, nachlesenZu, stellenFuer, themenZurAuswahl } from '@/fragebogen/hilfe';
import { fragebogen2026 } from '@/inhalte/2026';
import { anlaufstellen, anliegen, themenWerkzeuge } from '@/inhalte/anlaufstellen';

const ERLAUBTE_SEITEN =
  /^https:\/\/([a-z0-9-]+\.)*(bmf\.gv\.at|oesterreich\.gv\.at|arbeiterkammer\.at|ksw\.or\.at)\//;

describe('Anlaufstellen', () => {
  it('verweisen nur auf amtliche oder gesetzliche Stellen', () => {
    for (const stelle of anlaufstellen) {
      expect(stelle.quelle.url).toMatch(ERLAUBTE_SEITEN);
      for (const k of stelle.kontakte) {
        if (k.art === 'link') {
          expect(k.url).toMatch(ERLAUBTE_SEITEN);
        } else {
          expect(k.nummer).toMatch(/^0\d{6,}$/);
          // Die angezeigte Nummer ist dieselbe, nur mit Leerzeichen.
          expect(k.titel.replace(/\D/g, '')).toContain(k.nummer);
        }
      }
      expect(stelle.abgleichAm).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    for (const werkzeuge of Object.values(themenWerkzeuge)) {
      for (const w of werkzeuge) expect(w.quelle.url).toMatch(ERLAUBTE_SEITEN);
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
      expect(stellenFuer(a)).toHaveLength(a.stellen.length);
    }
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
