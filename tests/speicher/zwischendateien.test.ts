import { Platform } from 'react-native';

import { raeumeNebenbeiAuf, raeumeZwischendateienAuf } from '@/speicher/zwischendateien';

const mockOrdner = new Set<string>();
let mockFehler = false;

jest.mock('expo-file-system', () => ({
  Paths: { cache: 'cache' },
  Directory: class {
    pfad: string;
    constructor(...teile: string[]) {
      this.pfad = teile.join('/');
    }
    get exists() {
      return mockOrdner.has(this.pfad);
    }
    delete() {
      if (mockFehler) throw new Error('gesperrt');
      mockOrdner.delete(this.pfad);
    }
  },
}));

beforeEach(() => {
  mockFehler = false;
  mockOrdner.clear();
  ['cache/Print', 'cache/ImagePicker', 'cache/Anderes'].forEach((o) => mockOrdner.add(o));
});
afterEach(() => jest.restoreAllMocks());

describe('Zwischendateien', () => {
  it('löscht nur die Ordner von PDF und Fotos', () => {
    raeumeZwischendateienAuf();
    expect([...mockOrdner]).toEqual(['cache/Anderes']);
  });

  it('löscht auf Wunsch nur einen davon', () => {
    raeumeZwischendateienAuf(['pdf']);
    expect([...mockOrdner]).toEqual(['cache/ImagePicker', 'cache/Anderes']);
  });

  it('meldet Fehler, nur nebenbei nicht', () => {
    mockFehler = true;
    expect(() => raeumeZwischendateienAuf()).toThrow();
    expect(() => raeumeNebenbeiAuf()).not.toThrow();
  });

  it('macht im Browser nichts', () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    raeumeZwischendateienAuf();
    expect(mockOrdner.size).toBe(3);
  });
});
