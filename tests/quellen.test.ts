import { istAmtlich, istErlaubteQuelle } from '@/inhalte/quellen';

describe('Erlaubte Quellen', () => {
  it.each([
    'https://www.bmf.gv.at/themen/',
    'https://findok.bmf.gv.at/',
    'https://ris.bka.gv.at/Dokumente/x.pdf',
    'https://llv.li/en/individuals',
    'https://www.bag.admin.ch/de/x',
    'https://www.sg.ch/steuern.html',
    'https://europa.eu',
  ])('amtlich: %s', (url) => {
    expect(istAmtlich(url)).toBe(true);
  });

  it.each(['https://www.wko.at/steuern', 'https://vbg.arbeiterkammer.at/x'])(
    'nur Zweitquelle: %s',
    (url) => {
      expect(istAmtlich(url)).toBe(false);
      expect(istErlaubteQuelle(url)).toBe(true);
    },
  );

  it.each([
    'http://www.bmf.gv.at/',
    'https://bmf.gv.at.beispiel.com/',
    'https://nichtbmf.gv.at/',
    'https://beispiel.com/?x=https://bmf.gv.at/',
    'https://bmf.gv.at@beispiel.com/',
    'https://www.grenzgaengerinfo.at/',
  ])('nicht erlaubt: %s', (url) => {
    expect(istErlaubteQuelle(url)).toBe(false);
  });
});
