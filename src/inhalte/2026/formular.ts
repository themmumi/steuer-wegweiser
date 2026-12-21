import type { Quelle } from '@/fragebogen/typen';

/**
 * Quellen für die Formular-Wegweiser. Am 21.12.2026 mit dem Formular L 1 für 2026
 * (Version vom 15.04.2026) und der Ausfüllhilfe L 2 für 2026 (Version vom 06.05.2026)
 * abgeglichen. Die Beilagen L 1ab und L 1i für 2026 waren am 21.12.2026 noch nicht erschienen.
 * Die Felder der L 1ab sind deshalb über die Kennzahlenliste des Finanzministeriums für 2026
 * (Stand 07.10.2026) belegt.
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

/** Kennzahlen und Felder aller Beilagen für 2026, auch solcher, die noch nicht erschienen sind. */
export const KENNZAHLEN_LISTE_2026: Quelle = {
  titel: 'Finanzministerium: Arbeitnehmerveranlagung 2026 – Kennzahlen',
  url: 'https://www.bmf.gv.at/dam/jcr:eb55cf73-a1a9-40d1-9398-9976eb867158/BMF_Allgemeines_Arbeitnehmerveranlagung_2026.2026-10-07-13-29-28.pdf',
};
