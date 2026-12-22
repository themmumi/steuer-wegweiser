import { useState, type ReactNode } from 'react';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import type { Frage } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';

import { Bildschirm } from './Bildschirm';
import { Fortschritt } from './Fortschritt';
import { Hinweisbox } from './Hinweisbox';
import { Knopf } from './Knopf';
import { Schrifttext } from './Schrifttext';
import { VorleseKnopf } from './VorleseKnopf';

export type FrageRahmenProps = {
  /** Kleine Zeile über der Frage, z. B. der Name des Themas. */
  kopf: string;
  /** Wo man im Fragebogen steht; ohne Angabe gibt es keinen Fortschrittsbalken. */
  stand?: { nummer: number; gesamt: number; ungefaehr?: boolean };
  frage: Pick<Frage, 'id' | 'text' | 'erklaerung' | 'warum'> & { zusatz?: string };
  /** Ohne Angabe gibt es keinen Knopf „Vorherige Frage“. */
  onVorherige?: () => void;
  /** Beschriftung des Knopfs, der die Antwort übernimmt. */
  weiterTitel?: string;
};

type Props = FrageRahmenProps & {
  /** Die Antworten, wie sie vorgelesen werden. */
  antwortenText: string;
  /** Ist schon etwas gewählt? Erst dann geht „Weiter“. */
  bereit: boolean;
  onWeiter: () => void;
  /** Die Antworten zum Auswählen. */
  children: ReactNode;
};

/** Gemeinsamer Aufbau jeder Frage: lesen, Erklärung, Antworten, „Weiter“. */
export function FrageRahmen({
  kopf,
  stand,
  frage,
  onVorherige,
  weiterTitel = 'Weiter',
  antwortenText,
  bereit,
  onWeiter,
  children,
}: Props) {
  // Wer noch nie eine Arbeitnehmerveranlagung gemacht hat, sieht die Erklärung gleich offen.
  const anfangsOffen = useFragebogen().erfahrung === 'neu';
  const [umgeschaltetFuer, setUmgeschaltetFuer] = useState<string | null>(null);
  const erklaerungOffen = umgeschaltetFuer === frage.id ? !anfangsOffen : anfangsOffen;

  return (
    <Bildschirm>
      {stand ? (
        <Fortschritt
          text={`${kopf} · Frage ${stand.nummer} von ${stand.ungefaehr ? 'etwa ' : ''}${stand.gesamt}`}
          anteil={(stand.nummer - 1) / stand.gesamt}
        />
      ) : (
        <Schrifttext art="klein" gedaempft>
          {kopf}
        </Schrifttext>
      )}

      <View style={{ gap: Abstand.s }}>
        <Schrifttext art="titel">{frage.text}</Schrifttext>
        {frage.zusatz ? <Schrifttext gedaempft>{frage.zusatz}</Schrifttext> : null}
        <VorleseKnopf
          texte={[
            frage.text,
            ...(frage.zusatz ? [frage.zusatz] : []),
            ...(frage.erklaerung && erklaerungOffen
              ? [`${frage.erklaerung.begriff}: ${frage.erklaerung.text}`]
              : []),
            ...(frage.warum ? [`Warum fragen wir das? ${frage.warum}`] : []),
            antwortenText,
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

      {children}

      {frage.warum ? (
        <Schrifttext art="klein" gedaempft>
          Warum fragen wir das? {frage.warum}
        </Schrifttext>
      ) : null}

      <View style={{ gap: Abstand.xs }}>
        <Knopf
          titel={weiterTitel}
          deaktiviert={!bereit}
          vorleseHinweis={bereit ? undefined : 'Bitte zuerst eine Antwort wählen'}
          onPress={() => {
            if (bereit) {
              onWeiter();
            }
          }}
        />
        {onVorherige ? <Knopf titel="Vorherige Frage" art="link" onPress={onVorherige} /> : null}
      </View>
    </Bildschirm>
  );
}
