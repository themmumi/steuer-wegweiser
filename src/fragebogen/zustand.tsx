import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { fragebogen2026 } from '@/inhalte/2026';
import { ladeAntworten, loescheAntworten, speichereAntworten } from '@/speicher/antworten';
import {
  ladeBelegFotos,
  legeBelegFotoAb,
  loescheAlleBelegFotos,
  loescheBelegFoto,
  type BelegFotos,
} from '@/speicher/belegfotos';
import {
  ladeAbgehakt,
  ladeErfahrung,
  loescheAbgehakt,
  loescheErfahrung,
  speichereAbgehakt,
  speichereErfahrung,
} from '@/speicher/einstellungen';
import {
  entferneErinnerung,
  ladeErinnerungen,
  loescheErinnerungen,
  planeErinnerung,
  type GeplanteErinnerungen,
  type PlanErgebnis,
} from '@/speicher/erinnerungen';

import { bereinigeAntworten } from './logik';
import type { Antwort, Antworten, Erfahrung, Erinnerung, Fragebogen } from './typen';

type Zustand = {
  fragebogen: Fragebogen;
  antworten: Antworten;
  /** Speichert eine Antwort und gibt den neuen Stand zurück. */
  beantworte: (frageId: string, antwort: Antwort) => Antworten;
  /** `null`, solange niemand gewählt hat; die App verhält sich dann wie bei „etwas“. */
  erfahrung: Erfahrung | null;
  setzeErfahrung: (erfahrung: Erfahrung) => void;
  /** IDs der abgehakten Punkte der Unterlagen-Checkliste. */
  abgehakt: ReadonlySet<string>;
  hakeAb: (punktId: string, erledigt: boolean) => void;
  /** Fotos von Belegen pro Thema-ID (nur in der App, nicht im Browser). */
  belegFotos: BelegFotos;
  /** Legt ein Foto aus Kamera oder Fotos dauerhaft beim Thema ab. */
  fotoHinzufuegen: (themaId: string, quelleUri: string) => Promise<void>;
  fotoLoeschen: (themaId: string, uri: string) => void;
  /** Welche Erinnerungen eingeschaltet sind (Erinnerungs-ID → geplante Mitteilung). */
  erinnerungen: GeplanteErinnerungen;
  /** Schaltet eine Erinnerung ein oder aus; beim Einschalten fragt das Gerät ggf. um Erlaubnis. */
  schalteErinnerung: (erinnerung: Erinnerung, an: boolean) => Promise<PlanErgebnis | 'aus'>;
  /** Löscht Antworten, Erfahrung, Haken, Fotos und Erinnerungen, auch auf dem Gerät. */
  zuruecksetzen: () => void;
};

type Geladen = {
  antworten: Antworten;
  erfahrung: Erfahrung | null;
  abgehakt: string[];
  belegFotos: BelegFotos;
  erinnerungen: GeplanteErinnerungen;
};

const Kontext = createContext<Zustand | null>(null);

/** Ein Fehler beim Ablegen darf die App nicht anhalten; die Angaben bleiben bis zum Schließen erhalten. */
function ohneAbbruch(vorgang: Promise<void>) {
  vorgang.catch(() => undefined);
}

/**
 * Hält Antworten, Erfahrung und Checkliste für alle Bildschirme und legt jede
 * Änderung sofort auf dem Gerät ab. Beim Start wird alles gelesen; bis dahin
 * zeigt die App nichts an (das dauert nur einen Augenblick).
 */
export function FragebogenAnbieter({ children }: { children: ReactNode }) {
  const [stand, setStand] = useState<Geladen | null>(null);

  useEffect(() => {
    let aktiv = true;
    Promise.all([
      ladeAntworten(fragebogen2026),
      ladeErfahrung(),
      ladeAbgehakt(fragebogen2026),
      ladeErinnerungen(fragebogen2026),
    ]).then(([antworten, erfahrung, abgehakt, erinnerungen]) => {
      if (aktiv) {
        setStand({
          antworten,
          erfahrung,
          abgehakt,
          belegFotos: ladeBelegFotos(fragebogen2026.steuerjahr),
          erinnerungen,
        });
      }
    });
    return () => {
      aktiv = false;
    };
  }, []);

  const beantworte = useCallback(
    (frageId: string, antwort: Antwort) => {
      const neu = bereinigeAntworten(fragebogen2026, { ...stand?.antworten, [frageId]: antwort });
      setStand((alt) => (alt ? { ...alt, antworten: neu } : alt));
      ohneAbbruch(speichereAntworten(fragebogen2026.steuerjahr, neu));
      return neu;
    },
    [stand?.antworten],
  );

  const setzeErfahrung = useCallback((erfahrung: Erfahrung) => {
    setStand((alt) => (alt ? { ...alt, erfahrung } : alt));
    ohneAbbruch(speichereErfahrung(erfahrung));
  }, []);

  const hakeAb = useCallback(
    (punktId: string, erledigt: boolean) => {
      const ohne = (stand?.abgehakt ?? []).filter((id) => id !== punktId);
      const neu = erledigt ? [...ohne, punktId] : ohne;
      setStand((alt) => (alt ? { ...alt, abgehakt: neu } : alt));
      ohneAbbruch(speichereAbgehakt(fragebogen2026.steuerjahr, neu));
    },
    [stand?.abgehakt],
  );

  const fotoHinzufuegen = useCallback(async (themaId: string, quelleUri: string) => {
    const uri = await legeBelegFotoAb(fragebogen2026.steuerjahr, themaId, quelleUri);
    setStand((alt) =>
      alt
        ? {
            ...alt,
            belegFotos: {
              ...alt.belegFotos,
              [themaId]: [...(alt.belegFotos[themaId] ?? []), uri],
            },
          }
        : alt,
    );
  }, []);

  const fotoLoeschen = useCallback((themaId: string, uri: string) => {
    try {
      loescheBelegFoto(uri);
    } catch {
      // Lässt sich die Datei nicht löschen, bleibt sie in der Liste, statt still zu verschwinden.
      return;
    }
    setStand((alt) => {
      if (!alt) {
        return alt;
      }
      const rest = (alt.belegFotos[themaId] ?? []).filter((u) => u !== uri);
      const { [themaId]: _weg, ...andere } = alt.belegFotos;
      return { ...alt, belegFotos: rest.length > 0 ? { ...andere, [themaId]: rest } : andere };
    });
  }, []);

  const schalteErinnerung = useCallback(
    async (erinnerung: Erinnerung, an: boolean): Promise<PlanErgebnis | 'aus'> => {
      const jahr = fragebogen2026.steuerjahr;
      const geplant = stand?.erinnerungen ?? {};
      if (an) {
        const { ergebnis, geplant: neu } = await planeErinnerung(jahr, geplant, erinnerung);
        setStand((alt) => (alt ? { ...alt, erinnerungen: neu } : alt));
        return ergebnis;
      }
      const neu = await entferneErinnerung(jahr, geplant, erinnerung.id);
      setStand((alt) => (alt ? { ...alt, erinnerungen: neu } : alt));
      return 'aus';
    },
    [stand?.erinnerungen],
  );

  const zuruecksetzen = useCallback(() => {
    ohneAbbruch(loescheErinnerungen(fragebogen2026.steuerjahr, stand?.erinnerungen ?? {}));
    setStand({ antworten: {}, erfahrung: null, abgehakt: [], belegFotos: {}, erinnerungen: {} });
    ohneAbbruch(loescheAntworten(fragebogen2026.steuerjahr));
    ohneAbbruch(loescheErfahrung());
    ohneAbbruch(loescheAbgehakt(fragebogen2026.steuerjahr));
    try {
      loescheAlleBelegFotos(fragebogen2026.steuerjahr);
    } catch {
      // wie oben: ein Fehler beim Ablegen hält die App nicht an
    }
  }, [stand?.erinnerungen]);

  const abgehaktListe = stand?.abgehakt;
  const abgehakt = useMemo(() => new Set(abgehaktListe ?? []), [abgehaktListe]);

  const wert = useMemo(
    () => ({
      fragebogen: fragebogen2026,
      antworten: stand?.antworten ?? {},
      beantworte,
      erfahrung: stand?.erfahrung ?? null,
      setzeErfahrung,
      abgehakt,
      hakeAb,
      belegFotos: stand?.belegFotos ?? {},
      fotoHinzufuegen,
      fotoLoeschen,
      erinnerungen: stand?.erinnerungen ?? {},
      schalteErinnerung,
      zuruecksetzen,
    }),
    [
      stand?.erinnerungen,
      schalteErinnerung,
      stand?.belegFotos,
      fotoHinzufuegen,
      fotoLoeschen,
      stand?.antworten,
      stand?.erfahrung,
      beantworte,
      setzeErfahrung,
      abgehakt,
      hakeAb,
      zuruecksetzen,
    ],
  );

  if (stand === null) {
    return null;
  }

  return <Kontext.Provider value={wert}>{children}</Kontext.Provider>;
}

export function useFragebogen(): Zustand {
  const zustand = useContext(Kontext);
  if (!zustand) {
    throw new Error('useFragebogen braucht einen FragebogenAnbieter weiter oben.');
  }
  return zustand;
}
