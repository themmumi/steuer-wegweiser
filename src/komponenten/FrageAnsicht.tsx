import { useState } from 'react';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import type { Antwort, Frage } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';

import { Bildschirm } from './Bildschirm';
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

const ANTWORTEN: { wert: Antwort; titel: string }[] = (['ja', 'nein', 'weissNicht'] as const).map(
  (wert) => ({ wert, titel: ANTWORT_TITEL[wert] }),
);

type Props = {
  /** Kleine Zeile über der Frage, z. B. „Weg zur Arbeit · Frage 1 von 12“. */
  kopf: string;
  frage: Pick<Frage, 'id' | 'text' | 'erklaerung'>;
  /** Die schon gegebene Antwort; sie wird hervorgehoben. */
  gewaehlt: Antwort | undefined;
  onAntwort: (antwort: Antwort) => void;
  /** Ohne Angabe gibt es keinen Knopf „Vorige Frage“. */
  onVorige?: () => void;
};

/** Ein Bildschirm mit genau einer Frage und den drei Antworten „Ja“, „Nein“, „Weiß ich nicht“. */
export function FrageAnsicht({ kopf, frage, gewaehlt, onAntwort, onVorige }: Props) {
  // Wer noch nie eine Arbeitnehmerveranlagung gemacht hat, sieht die Erklärung gleich offen.
  const anfangsOffen = useFragebogen().erfahrung === 'neu';
  const [umgeschaltetFuer, setUmgeschaltetFuer] = useState<string | null>(null);
  const erklaerungOffen = umgeschaltetFuer === frage.id ? !anfangsOffen : anfangsOffen;

  return (
    <Bildschirm
      fuss={
        <View style={{ gap: Abstand.s }}>
          {/* „Ja“ und „Nein“ nebeneinander, „Weiß ich nicht“ darunter über die volle Breite. */}
          <View style={{ flexDirection: 'row', gap: Abstand.s }}>
            {ANTWORTEN.slice(0, 2).map(({ wert, titel }) => (
              <View key={wert} style={{ flex: 1 }}>
                <Knopf
                  titel={titel}
                  art={gewaehlt === wert ? 'haupt' : 'neben'}
                  onPress={() => onAntwort(wert)}
                />
              </View>
            ))}
          </View>
          {ANTWORTEN.slice(2).map(({ wert, titel }) => (
            <Knopf
              key={wert}
              titel={titel}
              art={gewaehlt === wert ? 'haupt' : 'neben'}
              onPress={() => onAntwort(wert)}
            />
          ))}
        </View>
      }>
      <Schrifttext gedaempft>{kopf}</Schrifttext>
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

      {frage.erklaerung ? (
        <Knopf
          titel={erklaerungOffen ? 'Erklärung schließen' : 'Was heißt das?'}
          art="link"
          onPress={() => setUmgeschaltetFuer(umgeschaltetFuer === frage.id ? null : frage.id)}
        />
      ) : null}
      {frage.erklaerung && erklaerungOffen ? (
        <Hinweisbox titel={frage.erklaerung.begriff}>
          <Schrifttext>{frage.erklaerung.text}</Schrifttext>
        </Hinweisbox>
      ) : null}

      {onVorige ? <Knopf titel="Vorige Frage" art="link" onPress={onVorige} /> : null}
    </Bildschirm>
  );
}
