import { neueAblage } from '@/speicher/ablage';

const klappt = async () => undefined;
const scheitert = async () => {
  throw new Error('voll');
};
const warte = () => new Promise((fertig) => setTimeout(fertig, 0));

describe('Ablage', () => {
  it('meldet einen Fehler, bis derselbe Bereich gespeichert ist', async () => {
    const ablage = neueAblage();
    const melde = jest.fn();
    ablage.abonniere(melde);

    ablage.lege('antworten', scheitert);
    await warte();
    expect(ablage.hatFehler()).toBe(true);
    expect(melde).toHaveBeenCalled();

    // Ein anderer Bereich macht den Fehler nicht ungeschehen.
    ablage.lege('lage', klappt);
    await warte();
    expect(ablage.hatFehler()).toBe(true);

    ablage.lege('antworten', klappt);
    await warte();
    expect(ablage.hatFehler()).toBe(false);
  });

  it('versucht Gescheitertes erneut', async () => {
    const ablage = neueAblage();
    const vorgang = jest.fn(klappt).mockImplementationOnce(scheitert);
    ablage.lege('lage', vorgang);
    await warte();
    ablage.nochmal();
    await warte();
    expect(vorgang).toHaveBeenCalledTimes(2);
    expect(ablage.hatFehler()).toBe(false);
  });

  it('beachtet nach „vergiss“ auch laufende Versuche nicht mehr', async () => {
    const ablage = neueAblage();
    ablage.lege('lage', scheitert);
    ablage.vergiss();
    await warte();
    expect(ablage.hatFehler()).toBe(false);
  });
});
