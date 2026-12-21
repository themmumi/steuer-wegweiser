import type { Quelle } from '@/fragebogen/typen';

/**
 * Quellen für die Formular-Wegweiser. Am 21.12.2026 mit dem Formular L 1 für 2026
 * (Version vom 15.04.2026) und der Ausfüllhilfe L 2 für 2026 (Version vom 06.05.2026)
 * abgeglichen. Die Beilagen L 1ab und L 1i für 2026 waren noch nicht zu finden; was nur
 * dort steht, ist mit `ungeprueft` markiert.
 */
export const FORMULAR_STAND = 'Formular L 1 für 2026';

export const FORMULAR_L1: Quelle = {
  titel: 'Finanzministerium: Formular L 1 für 2026',
  url: 'https://formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfs/2026/L1.pdf?open=download',
};

export const AUSFUELLHILFE_L2: Quelle = {
  titel: 'Finanzministerium: Ausfüllhilfe L 2 zum Formular L 1 für 2026',
  url: 'https://formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfd/2026/L2.pdf',
};

/** Nur noch für Felder, die für 2026 nicht belegt sind (Beilage L 1ab). */
export const KENNZAHLEN_LISTE_2025: Quelle = {
  titel: 'Finanzministerium: Arbeitnehmerveranlagung 2025 – Kennzahlen',
  url: 'https://www.bmf.gv.at/dam/jcr:d3ad1562-2905-4195-b08c-22f3780919fc/BMF_Allgemeines_Arbeitnehmerveranlagung_2025.pdf',
};
