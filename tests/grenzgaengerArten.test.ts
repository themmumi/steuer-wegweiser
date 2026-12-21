import { fuerPfade } from '@/fragebogen/pfade';
import { fragebogen2026 } from '@/inhalte/2026';
import { findeArt, GRENZGAENGER_ARTEN } from '@/inhalte/grenzgaengerArten';

describe('Arten von Grenzgängern', () => {
  it('decken jeden fertigen Pfad über die Grenze genau einmal ab', () => {
    const pfade = GRENZGAENGER_ARTEN.map((a) => a.pfad).sort();
    const fertig = (fragebogen2026.fertigePfade ?? []).filter((p) => p !== 'A').sort();
    expect(pfade).toEqual(fertig);
  });

  it('heißen alle verschieden und lassen sich über die Adresse finden', () => {
    expect(new Set(GRENZGAENGER_ARTEN.map((a) => a.titel)).size).toBe(GRENZGAENGER_ARTEN.length);
    expect(new Set(GRENZGAENGER_ARTEN.map((a) => a.id)).size).toBe(GRENZGAENGER_ARTEN.length);
    for (const art of GRENZGAENGER_ARTEN) {
      expect(findeArt(art.id)).toBe(art);
    }
    expect(findeArt('fristen')).toBeUndefined();
    expect(findeArt(undefined)).toBeUndefined();
  });

  it('haben je Art eigene Themen und Texte zum Nachlesen', () => {
    for (const art of GRENZGAENGER_ARTEN) {
      const inhalte = fuerPfade(fragebogen2026, [art.pfad]);
      expect(inhalte.themen.length).toBeGreaterThan(0);
      expect(inhalte.grundwissen.length).toBeGreaterThan(0);
    }
  });
});
