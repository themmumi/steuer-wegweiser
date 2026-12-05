import type { Farbschema } from './farben';

/**
 * Art eines Blocks. Sie bestimmt nur die Farbe der Kopfzeile und des Symbols:
 * neutral = grau, info = blau, hinweis = gelb, gut = grün, ruhig = blassgrau.
 */
export type Ton = 'neutral' | 'info' | 'hinweis' | 'gut' | 'ruhig';

export function tonFarben(ton: Ton, farben: Farbschema): { kopf: string; farbe: string } {
  switch (ton) {
    case 'info':
      return { kopf: farben.akzentFlaeche, farbe: farben.akzent };
    case 'hinweis':
      return { kopf: farben.hinweisFlaeche, farbe: farben.hinweisRahmen };
    case 'gut':
      return { kopf: farben.gutFlaeche, farbe: farben.gutRahmen };
    case 'ruhig':
      return { kopf: farben.ruhigFlaeche, farbe: farben.rahmen };
    default:
      return { kopf: farben.ruhigFlaeche, farbe: farben.akzent };
  }
}
