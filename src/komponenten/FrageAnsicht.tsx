import { useState } from 'react';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import type { Antwort, Frage } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';

import { Auswahl } from './Auswahl';
import { Bildschirm } from './Bildschirm';
import { Fortschritt } from './Fortschritt';
import { Hinweisbox } from './Hinweisbox';
import { Knopf } from './Knopf';
import { Schrifttext } from './Schrifttext';
import { VorleseKnopf } from './VorleseKnopf';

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

type Props = {
  /** Kleine Zeile über der Frage, z. B. der Name des Themas. */
  kopf: string;
  /** Wo man im Fragebogen steht; ohne Angabe gibt es keinen Fortschrittsbalken. */
  stand?: { nummer: number; gesamt: number };
  frage: Pick<Frage, 'id' | 'text' | 'erklaerung'>;
  /** Die schon gegebene Antwort; sie ist vorausgewählt. */
  gewaehlt: Antwort | undefined;
  onAntwort: (antwort: Antwort) => void;
  /** Ohne Angabe gibt es keinen Knopf „Vorherige Frage“. */
  onVorherige?: () => void;
  /** Beschriftung des Knopfs, der die Antwort übernimmt. */
  weiterTitel?: string;
};

/**
 * Ein Bildschirm mit genau einer Frage. Man liest die Frage, wählt darunter
 * „Ja“, „Nein“ oder „Weiß ich nicht“ und geht mit „Weiter“ zur nächsten Frage.
 */
export function FrageAnsicht({
  kopf,
  stand,
  frage,
  gewaehlt,
  onAntwort,
  onVorherige,
  weiterTitel = 'Weiter',
}: Props) {
  // Wer noch nie eine Arbeitnehmerveranlagung gemacht hat, sieht die Erklärung gleich offen.
  const anfangsOffen = useFragebogen().erfahrung === 'neu';
  const [umgeschaltetFuer, setUmgeschaltetFuer] = useState<string | null>(null);
  const erklaerungOffen = umgeschaltetFuer === frage.id ? !anfangsOffen : anfangsOffen;
  // Die Auswahl gilt nur für diese Frage; bei der nächsten Frage zählt wieder die gespeicherte Antwort.
  const [auswahl, setAuswahl] = useState<{ frageId: string; antwort: Antwort } | null>(null);
  const gewaehltJetzt = auswahl?.frageId === frage.id ? auswahl.antwort : gewaehlt;

  return (
    <Bildschirm>
      {stand ? (
        <Fortschritt
          text={`${kopf} · Frage ${stand.nummer} von ${stand.gesamt}`}
          anteil={(stand.nummer - 1) / stand.gesamt}
        />
      ) : (
        <Schrifttext art="klein" gedaempft>
          {kopf}
        </Schrifttext>
      )}

      <View style={{ gap: Abstand.s }}>
        <Schrifttext art="titel">{frage.text}</Schrifttext>
        <VorleseKnopf
          texte={[
            frage.text,
            ...(frage.erklaerung && erklaerungOffen
              ? [`${frage.erklaerung.begriff}: ${frage.erklaerung.text}`]
              : []),
            'Antworten: Ja, Nein oder Weiß ich nicht.',
          ]}
        />
      </View>

      {frage.erklaerung ? (
        <View style={{ gap: Abstand.s }}>
          <Knopf
            titel={erklaerungOffen ? 'Erklärung schließen' : 'Was heißt das?'}
            art="link"
            onPress={() => setUmgeschaltetFuer(umgeschaltetFuer === frage.id ? null : frage.id)}
          />
          {erklaerungOffen ? (
            <Hinweisbox titel={frage.erklaerung.begriff} ton="info" symbol="book-outline">
              <Schrifttext>{frage.erklaerung.text}</Schrifttext>
            </Hinweisbox>
          ) : null}
        </View>
      ) : null}

      <Auswahl
        optionen={ANTWORTEN}
        gewaehlt={gewaehltJetzt}
        onWahl={(antwort) => setAuswahl({ frageId: frage.id, antwort })}
      />

      <View style={{ gap: Abstand.xs }}>
        <Knopf
          titel={weiterTitel}
          deaktiviert={!gewaehltJetzt}
          vorleseHinweis={gewaehltJetzt ? undefined : 'Bitte zuerst eine Antwort wählen'}
          onPress={() => {
            if (gewaehltJetzt) {
              onAntwort(gewaehltJetzt);
            }
          }}
        />
        {onVorherige ? <Knopf titel="Vorherige Frage" art="link" onPress={onVorherige} /> : null}
      </View>
    </Bildschirm>
  );
}
