import {
  ladeBelegFotos,
  legeBelegFotoAb,
  loescheAlleBelegFotos,
  loescheBelegFoto,
} from '@/speicher/belegfotos';

// jest.mock wird vor die Importe gehoben.
/**
 * expo-file-system wird durch ein kleines Dateisystem im Speicher ersetzt:
 * Pfade als Schlüssel, Ordner sind Pfade mit Einträgen darunter.
 */
jest.mock('expo-file-system', () => {
  const dateien = new Set<string>();
  const verbinde = (teile: unknown[]) =>
    teile.map((t) => (typeof t === 'string' ? t : (t as { uri: string }).uri)).join('/');

  class File {
    uri: string;
    constructor(...teile: unknown[]) {
      this.uri = verbinde(teile);
    }
    get name() {
      return this.uri.split('/').pop()!;
    }
    get exists() {
      return dateien.has(this.uri);
    }
    async copy(ziel: File) {
      if (!dateien.has(this.uri)) throw new Error('fehlt');
      dateien.add(ziel.uri);
    }
    delete() {
      dateien.delete(this.uri);
    }
  }

  class Directory {
    uri: string;
    constructor(...teile: unknown[]) {
      this.uri = verbinde(teile);
    }
    get name() {
      return this.uri.split('/').pop()!;
    }
    get exists() {
      return [...dateien].some((d) => d.startsWith(this.uri + '/'));
    }
    create() {}
    list() {
      const namen = new Set<string>();
      const direkt: (File | Directory)[] = [];
      for (const d of dateien) {
        if (!d.startsWith(this.uri + '/')) continue;
        const rest = d.slice(this.uri.length + 1).split('/');
        if (namen.has(rest[0])) continue;
        namen.add(rest[0]);
        direkt.push(rest.length === 1 ? new File(d) : new Directory(this.uri, rest[0]));
      }
      return direkt;
    }
    delete() {
      for (const d of [...dateien]) if (d.startsWith(this.uri + '/')) dateien.delete(d);
    }
  }

  return { File, Directory, Paths: { document: 'doc' }, __dateien: dateien };
});

const dateien: Set<string> = jest.requireMock('expo-file-system').__dateien;

beforeEach(() => {
  dateien.clear();
  dateien.add('cache/kamera1.jpg');
  dateien.add('cache/bild.png');
});

describe('Belegfotos', () => {
  it('legt Fotos pro Thema ab und liest sie wieder', async () => {
    jest.spyOn(Date, 'now').mockReturnValueOnce(1000).mockReturnValueOnce(2000);
    await legeBelegFotoAb(2026, 'krankheit', 'cache/kamera1.jpg');
    await legeBelegFotoAb(2026, 'krankheit', 'cache/bild.png');

    expect(ladeBelegFotos(2026)).toEqual({
      krankheit: ['doc/belege/2026/krankheit/1000.jpg', 'doc/belege/2026/krankheit/2000.png'],
    });
    expect(ladeBelegFotos(2027)).toEqual({});
  });

  it('löscht ein einzelnes Foto und alle Fotos eines Jahres', async () => {
    const uri = await legeBelegFotoAb(2026, 'spenden', 'cache/kamera1.jpg');
    await legeBelegFotoAb(2026, 'arbeitsweg', 'cache/bild.png');

    loescheBelegFoto(uri);
    expect(Object.keys(ladeBelegFotos(2026))).toEqual(['arbeitsweg']);

    loescheAlleBelegFotos(2026);
    expect(ladeBelegFotos(2026)).toEqual({});
  });

  it('nimmt keine Thema-ID an, die einen Pfad bilden könnte', async () => {
    for (const id of ['../x', 'a/b', '..', '', 'a\\b']) {
      await expect(legeBelegFotoAb(2026, id, 'cache/kamera1.jpg')).rejects.toThrow();
    }
    expect(ladeBelegFotos(2026)).toEqual({});
  });

  it('löscht nichts außerhalb der Beleg-Ablage', () => {
    expect(() => loescheBelegFoto('cache/kamera1.jpg')).toThrow();
    expect(() => loescheBelegFoto('doc/belege/2026/../../cache/bild.png')).toThrow();
    expect(dateien.has('cache/kamera1.jpg')).toBe(true);
    expect(dateien.has('cache/bild.png')).toBe(true);
  });

  it('meldet einen Fehler, wenn das Foto nicht kopiert werden kann', async () => {
    await expect(legeBelegFotoAb(2026, 'spenden', 'cache/gibtsnicht.jpg')).rejects.toThrow();
  });
});
