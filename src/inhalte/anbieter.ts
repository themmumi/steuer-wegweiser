/**
 * Angaben zur Person oder Firma hinter der App (Offenlegung nach § 25 Mediengesetz,
 * bei entgeltlichem Angebot zusätzlich § 5 E-Commerce-Gesetz).
 *
 * `null` heißt: noch nicht eingetragen. Die App zeigt dann „wird vor der
 * Veröffentlichung ergänzt“. Vor der Veröffentlichung müssen Name und Wohnort
 * gesetzt sein; ein Test in tests/inhalte2026.test.ts erinnert daran nicht
 * automatisch, weil die Angaben nur der Inhaber machen kann.
 * Siehe docs/pruefung-rechtlich.md.
 */
export type Anbieter = {
  /** Name oder Firma des Medieninhabers. */
  name: string | null;
  /** Wohnort oder Sitz. Bei entgeltlichem Angebot die volle Anschrift. */
  ort: string | null;
  /** E-Mail-Adresse für Rückfragen; bei entgeltlichem Angebot Pflicht. */
  kontakt: string | null;
  /** Wozu das Angebot dient. */
  zweck: string;
  /** Grundlegende Richtung des Mediums. */
  richtung: string;
};

export const anbieter: Anbieter = {
  name: 'M. K.',
  ort: 'Feldkirch',
  kontakt: null,
  zweck: 'Allgemeine Information zur Arbeitnehmerveranlagung in Österreich.',
  richtung:
    'Die App erklärt in einfacher Sprache und anhand amtlicher Quellen, welche Themen bei der Arbeitnehmerveranlagung eine Rolle spielen können. Sie ist unabhängig vom Finanzamt.',
};
