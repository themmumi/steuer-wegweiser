/**
 * Farben für helles und dunkles Erscheinungsbild.
 * Alle Text-/Hintergrund-Paare sind auf hohen Kontrast ausgelegt (Ziel: mindestens 7:1).
 */
export const Farben = {
  hell: {
    hintergrund: '#F5F7FA',
    flaeche: '#FFFFFF',
    text: '#111111',
    textGedaempft: '#3D4450',
    akzent: '#0B4F8A',
    aufAkzent: '#FFFFFF',
    /** Helle Tönung des Akzents, z. B. für eine gewählte Antwort oder ein Symbol. */
    akzentFlaeche: '#E3EEF9',
    rahmen: '#5B6472',
    /** Feiner Rand für ruhige Flächen; der Text darauf trägt den Kontrast. */
    rahmenLeise: '#D3DAE3',
    hinweisFlaeche: '#FFF4D6',
    hinweisRahmen: '#8A5A00',
    /** Kennfarbe für „könnte in Frage kommen“. */
    gutFlaeche: '#E2F3E7',
    gutRahmen: '#1E6B36',
    /** Kennfarbe für „eher nicht“. */
    ruhigFlaeche: '#ECEFF3',
  },
  dunkel: {
    hintergrund: '#0E1116',
    flaeche: '#1C222B',
    text: '#FFFFFF',
    textGedaempft: '#D0D6DF',
    akzent: '#9CCBFF',
    aufAkzent: '#0E1116',
    akzentFlaeche: '#16324F',
    rahmen: '#A9B2BF',
    rahmenLeise: '#3B4552',
    hinweisFlaeche: '#3A2E0A',
    hinweisRahmen: '#FFD479',
    gutFlaeche: '#12301C',
    gutRahmen: '#8FE0A8',
    ruhigFlaeche: '#232A34',
  },
} as const;

export type Farbschema = { [K in keyof typeof Farben.hell]: string };
