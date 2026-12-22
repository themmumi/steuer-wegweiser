import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

import { fragebogen2026 } from '@/inhalte/2026';
import { neueAblage } from '@/speicher/ablage';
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
import { ladeLage, loescheLage, speichereLage } from '@/speicher/lage';
import { ladeStichtage, loescheStichtage, speichereStichtage } from '@/speicher/stichtage';
import {
  entferneErinnerung,
  ladeErinnerungen,
  loescheErinnerungen,
  planeErinnerung,
  type GeplanteErinnerungen,
  type PlanErgebnis,
} from '@/speicher/erinnerungen';
import { raeumeNebenbeiAuf, raeumeZwischendateienAuf } from '@/speicher/zwischendateien';

import { erinnerungAusFrist } from './fristen';
import { bereinigeAntworten } from './logik';
import { aktivePfade, bereinigeLage, fuerPfade } from './pfade';
import type {
  Antwort,
  Antworten,
  Erfahrung,
  Erinnerung,
  Fragebogen,
  Lage,
  Pfad,
  Stichtage,
} from './typen';

type Zustand = {
  /** Nur die Inhalte, die zur Lage passen. Damit arbeiten die Bildschirme. */
  fragebogen: Fragebogen;
  /** Alle Inhalte, auch gerade ausgeblendete – nur für schon abgelegte Fotos und Erinnerungen. */
  gesamterFragebogen: Fragebogen;
  /** Wo jemand wohnt und arbeitet; leer, solange nichts gewählt ist. */
  lage: Lage;
  /** Speichert die Lage und gibt den neuen Stand zurück. Antworten bleiben erhalten. */
  setzeLage: (lage: Lage) => Lage;
  /** Pfade, deren Inhalte gerade gezeigt werden. */
  pfade: readonly Pfad[];
  /** Eigene Termine wie der Arbeitsbeginn, von denen Fristen abhängen. */
  stichtage: Stichtage;
  /** Speichert die Termine und passt eingeschaltete Erinnerungen an. */
  setzeStichtage: (stichtage: Stichtage) => void;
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
  /** `false`, wenn sich das Foto nicht löschen ließ; es bleibt dann in der Liste. */
  fotoLoeschen: (themaId: string, uri: string) => boolean;
  /** Welche Erinnerungen eingeschaltet sind (Erinnerungs-ID → geplante Mitteilung). */
  erinnerungen: GeplanteErinnerungen;
  /** Schaltet eine Erinnerung ein oder aus; beim Einschalten fragt das Gerät ggf. um Erlaubnis. */
  schalteErinnerung: (erinnerung: Erinnerung, an: boolean) => Promise<PlanErgebnis | 'aus'>;
  /**
   * Löscht Lage, Termine, Antworten, Erfahrung, Haken, Fotos, Erinnerungen und Zwischendateien,
   * auch auf dem Gerät. `false`, wenn etwas davon liegen geblieben ist.
   */
  zuruecksetzen: () => Promise<boolean>;
  /** `true`, solange eine Änderung nicht auf dem Gerät abgelegt werden konnte. */
  speichernFehlgeschlagen: boolean;
  /** Versucht, alles noch nicht Abgelegte erneut zu speichern. */
  nochmalSpeichern: () => void;
};

type Geladen = {
  lage: Lage;
  stichtage: Stichtage;
  antworten: Antworten;
  erfahrung: Erfahrung | null;
  abgehakt: string[];
  belegFotos: BelegFotos;
  erinnerungen: GeplanteErinnerungen;
};

const Kontext = createContext<Zustand | null>(null);

/**
 * Hält Antworten, Erfahrung und Checkliste für alle Bildschirme und legt jede
 * Änderung sofort auf dem Gerät ab. Beim Start wird alles gelesen; bis dahin
 * zeigt die App nichts an (das dauert nur einen Augenblick).
 */
export function FragebogenAnbieter({ children }: { children: ReactNode }) {
  const [stand, setStand] = useState<Geladen | null>(null);
  const [ablage] = useState(neueAblage);
  const speichernFehlgeschlagen = useSyncExternalStore(
    ablage.abonniere,
    ablage.hatFehler,
    ablage.hatFehler,
  );
  const { lege, nochmal: nochmalSpeichern } = ablage;

  useEffect(() => {
    let aktiv = true;
    raeumeNebenbeiAuf();
    Promise.all([
      ladeLage(fragebogen2026.steuerjahr),
      ladeAntworten(fragebogen2026),
      ladeErfahrung(),
      ladeAbgehakt(fragebogen2026),
      ladeErinnerungen(fragebogen2026),
      ladeStichtage(fragebogen2026.steuerjahr),
    ]).then(([lage, antworten, erfahrung, abgehakt, erinnerungen, stichtage]) => {
      if (aktiv) {
        setStand({
          lage,
          stichtage,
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

  const setzeLage = useCallback((lage: Lage) => {
    const neu = bereinigeLage(lage);
    setStand((alt) => (alt ? { ...alt, lage: neu } : alt));
    lege('lage', () => speichereLage(fragebogen2026.steuerjahr, neu));
    return neu;
  }, [lege]);

  // Bereinigt und gespeichert wird immer mit allen Inhalten: Wer die Lage hin und
  // her ändert, verliert keine Antworten.
  const beantworte = useCallback(
    (frageId: string, antwort: Antwort) => {
      const neu = bereinigeAntworten(fragebogen2026, { ...stand?.antworten, [frageId]: antwort });
      setStand((alt) => (alt ? { ...alt, antworten: neu } : alt));
      lege('antworten', () => speichereAntworten(fragebogen2026.steuerjahr, neu));
      return neu;
    },
    [stand?.antworten, lege],
  );

  const setzeErfahrung = useCallback((erfahrung: Erfahrung) => {
    setStand((alt) => (alt ? { ...alt, erfahrung } : alt));
    lege('erfahrung', () => speichereErfahrung(erfahrung));
  }, [lege]);

  const hakeAb = useCallback(
    (punktId: string, erledigt: boolean) => {
      const ohne = (stand?.abgehakt ?? []).filter((id) => id !== punktId);
      const neu = erledigt ? [...ohne, punktId] : ohne;
      setStand((alt) => (alt ? { ...alt, abgehakt: neu } : alt));
      lege('checkliste', () => speichereAbgehakt(fragebogen2026.steuerjahr, neu));
    },
    [stand?.abgehakt, lege],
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
      return false;
    }
    setStand((alt) => {
      if (!alt) {
        return alt;
      }
      const rest = (alt.belegFotos[themaId] ?? []).filter((u) => u !== uri);
      const { [themaId]: _weg, ...andere } = alt.belegFotos;
      return { ...alt, belegFotos: rest.length > 0 ? { ...andere, [themaId]: rest } : andere };
    });
    return true;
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

  const setzeStichtage = useCallback(
    (stichtage: Stichtage) => {
      const jahr = fragebogen2026.steuerjahr;
      setStand((alt) => (alt ? { ...alt, stichtage } : alt));
      lege('stichtage', () => speichereStichtage(jahr, stichtage));

      // Eingeschaltete Erinnerungen wandern mit; geht das nicht mehr, fallen sie weg.
      const passeAn = async () => {
        let geplant = stand?.erinnerungen ?? {};
        for (const frist of fragebogen2026.fristen ?? []) {
          const id = `frist-${frist.id}`;
          if (frist.bezug.art !== 'stichtag' || !geplant[id]) {
            continue;
          }
          const erinnerung = erinnerungAusFrist(frist, stichtage, jahr);
          const plan = erinnerung ? await planeErinnerung(jahr, geplant, erinnerung) : null;
          geplant =
            plan?.ergebnis === 'geplant'
              ? plan.geplant
              : await entferneErinnerung(jahr, geplant, id);
        }
        setStand((alt) => (alt ? { ...alt, erinnerungen: geplant } : alt));
      };
      lege('erinnerungen', passeAn);
    },
    [stand?.erinnerungen, lege],
  );

  const zuruecksetzen = useCallback(async () => {
    const jahr = fragebogen2026.steuerjahr;
    const erinnerungen = stand?.erinnerungen ?? {};
    // Offene Versuche gelten nicht mehr: Sie würden Gelöschtes wieder ablegen.
    ablage.vergiss();

    // Jeder Teil wird versucht, auch wenn ein anderer scheitert.
    const [mitteilungen, ...uebrige] = await Promise.allSettled([
      loescheErinnerungen(jahr, erinnerungen),
      loescheLage(jahr),
      loescheStichtage(jahr),
      loescheAntworten(jahr),
      loescheErfahrung(),
      loescheAbgehakt(jahr),
      (async () => loescheAlleBelegFotos(jahr))(),
      (async () => raeumeZwischendateienAuf())(),
    ]);
    const erinnerungenWeg = mitteilungen.status === 'fulfilled';
    setStand({
      lage: {},
      stichtage: {},
      antworten: {},
      erfahrung: null,
      abgehakt: [],
      // Was noch da ist, bleibt sichtbar, damit man es erneut löschen kann.
      belegFotos: ladeBelegFotos(jahr),
      erinnerungen: erinnerungenWeg ? {} : erinnerungen,
    });
    return erinnerungenWeg && uebrige.every((e) => e.status === 'fulfilled');
  }, [stand?.erinnerungen, ablage]);

  const abgehaktListe = stand?.abgehakt;
  const abgehakt = useMemo(() => new Set(abgehaktListe ?? []), [abgehaktListe]);

  const lage = stand?.lage;
  const pfade = useMemo(() => aktivePfade(fragebogen2026, lage ?? {}), [lage]);
  const fragebogen = useMemo(() => fuerPfade(fragebogen2026, pfade), [pfade]);

  const wert = useMemo(
    () => ({
      fragebogen,
      gesamterFragebogen: fragebogen2026,
      lage: lage ?? {},
      setzeLage,
      pfade,
      stichtage: stand?.stichtage ?? {},
      setzeStichtage,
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
      speichernFehlgeschlagen,
      nochmalSpeichern,
    }),
    [
      fragebogen,
      lage,
      setzeLage,
      pfade,
      stand?.stichtage,
      setzeStichtage,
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
      speichernFehlgeschlagen,
      nochmalSpeichern,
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
