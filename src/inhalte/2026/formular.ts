import type { Quelle } from '@/fragebogen/typen';

/**
 * Quellen für die Formular-Wegweiser. Das Formular für 2026 war am 18.11.2026 noch
 * nicht veröffentlicht; belegt ist der Stand des Formulars für 2025.
 * Sobald das Formular für 2026 erscheint: Punkte und Kennzahlen neu abgleichen.
 */
export const FORMULAR_STAND = 'Formular L 1 für 2025';

export const AUSFUELLHILFE_L2: Quelle = {
  titel: 'Finanzministerium: Ausfüllhilfe L 2 zum Formular L 1 für 2025',
  url: 'https://formulare.bmf.gv.at/service/formulare/inter-Steuern/pdfd/2025/L2.pdf',
};

export const KENNZAHLEN_LISTE: Quelle = {
  titel: 'Finanzministerium: Arbeitnehmerveranlagung 2025 – Kennzahlen',
  url: 'https://www.bmf.gv.at/dam/jcr:d3ad1562-2905-4195-b08c-22f3780919fc/BMF_Allgemeines_Arbeitnehmerveranlagung_2025.pdf',
};
