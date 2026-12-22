/**
 * Merkt sich, was sich nicht auf dem Gerät ablegen ließ. Ein Fehler hält die App nicht an;
 * die Angaben bleiben bis zum Schließen erhalten, und `SpeicherHinweis` sagt es.
 */

/** Was einzeln gespeichert wird. Pro Bereich zählt nur der letzte Versuch. */
export type Bereich =
  | 'lage'
  | 'antworten'
  | 'erfahrung'
  | 'checkliste'
  | 'stichtage'
  | 'erinnerungen';

type Vorgang = () => Promise<void>;

export type Ablage = {
  /** Startet das Speichern und merkt sich den Vorgang, falls er scheitert. */
  lege: (bereich: Bereich, vorgang: Vorgang) => void;
  /** Versucht alles Gescheiterte erneut. */
  nochmal: () => void;
  /** Vergisst alle Versuche, auch laufende – vor „Alles löschen“. */
  vergiss: () => void;
  hatFehler: () => boolean;
  /** Meldet Änderungen von `hatFehler`; gibt die Abmeldung zurück. */
  abonniere: (melde: () => void) => () => void;
};

export function neueAblage(): Ablage {
  const letzter = new Map<Bereich, Vorgang>();
  const gescheitert = new Map<Bereich, Vorgang>();
  const hoerer = new Set<() => void>();
  const melde = () => hoerer.forEach((h) => h());

  const lege = (bereich: Bereich, vorgang: Vorgang) => {
    // Eigene Hülle, damit auch derselbe Vorgang beim zweiten Mal als neuer Versuch zählt.
    const versuch: Vorgang = () => vorgang();
    letzter.set(bereich, versuch);
    const fertig = (fehler: boolean) => {
      if (letzter.get(bereich) !== versuch) {
        return;
      }
      if (fehler) {
        gescheitert.set(bereich, vorgang);
      } else {
        gescheitert.delete(bereich);
      }
      melde();
    };
    versuch().then(
      () => fertig(false),
      () => fertig(true),
    );
  };

  return {
    lege,
    nochmal: () => [...gescheitert].forEach(([bereich, vorgang]) => lege(bereich, vorgang)),
    vergiss: () => {
      letzter.clear();
      gescheitert.clear();
      melde();
    },
    hatFehler: () => gescheitert.size > 0,
    abonniere: (h) => {
      hoerer.add(h);
      return () => hoerer.delete(h);
    },
  };
}
