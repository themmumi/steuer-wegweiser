import { useState } from 'react';

import type { Antwort } from '@/fragebogen/typen';

import { Auswahl, MehrfachAuswahl, type Option } from './Auswahl';
import { FrageRahmen, type FrageRahmenProps } from './FrageRahmen';

/** Wie die Antworten in der App heißen. */
export const ANTWORT_TITEL: Record<Antwort, string> = {
  ja: 'Ja',
  nein: 'Nein',
  weissNicht: 'Weiß ich nicht',
};

const ANTWORTEN = (['ja', 'nein', 'weissNicht'] as const).map((wert) => ({
  wert,
  titel: ANTWORT_TITEL[wert],
}));

/** „Antworten: Ja, Nein oder Weiß ich nicht.“ */
function antwortenText(optionen: readonly Option<string>[]): string {
  const titel = optionen.map((o) => o.titel);
  return `Antworten: ${titel.slice(0, -1).join(', ')} oder ${titel[titel.length - 1]}.`;
}

type Props = FrageRahmenProps & {
  /** Die schon gegebene Antwort; sie ist vorausgewählt. */
  gewaehlt: Antwort | undefined;
  onAntwort: (antwort: Antwort) => void;
};

/**
 * Ein Bildschirm mit genau einer Frage. Man liest die Frage, wählt darunter
 * „Ja“, „Nein“ oder „Weiß ich nicht“ und geht mit „Weiter“ zur nächsten Frage.
 */
export function FrageAnsicht(props: Props) {
  return <AuswahlFrage {...props} optionen={ANTWORTEN} />;
}

type AuswahlProps<T extends string> = FrageRahmenProps & {
  optionen: readonly Option<T>[];
  gewaehlt: T | undefined;
  onAntwort: (antwort: T) => void;
};

/** Wie `FrageAnsicht`, aber mit eigenen Antworten. Genau eine davon gilt. */
export function AuswahlFrage<T extends string>({
  optionen,
  gewaehlt,
  onAntwort,
  ...rahmen
}: AuswahlProps<T>) {
  const { frage } = rahmen;
  // Die Auswahl gilt nur für diese Frage; bei der nächsten Frage zählt wieder die gespeicherte Antwort.
  const [auswahl, setAuswahl] = useState<{ frageId: string; antwort: T } | null>(null);
  const jetzt = auswahl?.frageId === frage.id ? auswahl.antwort : gewaehlt;

  return (
    <FrageRahmen
      {...rahmen}
      antwortenText={antwortenText(optionen)}
      bereit={jetzt !== undefined}
      onWeiter={() => {
        if (jetzt !== undefined) {
          onAntwort(jetzt);
        }
      }}>
      <Auswahl
        optionen={optionen}
        gewaehlt={jetzt}
        onWahl={(antwort) => setAuswahl({ frageId: frage.id, antwort })}
      />
    </FrageRahmen>
  );
}

type MehrfachProps<T extends string> = FrageRahmenProps & {
  optionen: readonly Option<T>[];
  /** Diese Antwort gilt nur allein, z. B. „Weiß ich nicht“. */
  nurAllein?: T;
  gewaehlt: readonly T[];
  onAntwort: (antworten: readonly T[]) => void;
};

/** Eine Frage, bei der mehrere Antworten zugleich gelten können. */
export function MehrfachFrage<T extends string>({
  optionen,
  nurAllein,
  gewaehlt,
  onAntwort,
  ...rahmen
}: MehrfachProps<T>) {
  const { frage } = rahmen;
  const [auswahl, setAuswahl] = useState<{ frageId: string; antworten: readonly T[] } | null>(null);
  const jetzt = auswahl?.frageId === frage.id ? auswahl.antworten : gewaehlt;

  return (
    <FrageRahmen
      {...rahmen}
      antwortenText={antwortenText(optionen)}
      bereit={jetzt.length > 0}
      onWeiter={() => onAntwort(jetzt)}>
      <MehrfachAuswahl
        optionen={optionen}
        nurAllein={nurAllein}
        gewaehlt={jetzt}
        onWahl={(antworten) => setAuswahl({ frageId: frage.id, antworten })}
      />
    </FrageRahmen>
  );
}
