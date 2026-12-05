/**
 * Farben für helles und dunkles Erscheinungsbild.
 * Alle Text-/Hintergrund-Paare sind auf hohen Kontrast ausgelegt (Ziel: mindestens 7:1).
 */
export const Farben = {
  hell: {
    hintergrund: '#FFFFFF',
    flaeche: '#F1F4F8',
    text: '#111111',
    textGedaempft: '#3D4450',
    akzent: '#0B4F8A',
    aufAkzent: '#FFFFFF',
    rahmen: '#5B6472',
    /** Feiner Rand für ruhige Flächen; der Text darauf trägt den Kontrast. */
    rahmenLeise: '#C5CDD8',
    hinweisFlaeche: '#FFF4D6',
    hinweisRahmen: '#8A5A00',
  },
  dunkel: {
    hintergrund: '#0E1116',
    flaeche: '#1C222B',
    text: '#FFFFFF',
    textGedaempft: '#D0D6DF',
    akzent: '#9CCBFF',
    aufAkzent: '#0E1116',
    rahmen: '#A9B2BF',
    rahmenLeise: '#3B4552',
    hinweisFlaeche: '#3A2E0A',
    hinweisRahmen: '#FFD479',
  },
} as const;

export type Farbschema = { [K in keyof typeof Farben.hell]: string };
