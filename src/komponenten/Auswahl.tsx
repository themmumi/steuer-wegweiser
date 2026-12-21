import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';

import { Abstand, MindestTippHoehe, Rundung } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

import { Schrifttext } from './Schrifttext';

export type Option<T extends string> = {
  wert: T;
  titel: string;
  /** Zweite, kleinere Zeile. */
  zusatz?: string;
};

type ZeileProps = Omit<Option<string>, 'wert'> & {
  an: boolean;
  /** Eine Antwort (runder Punkt) oder mehrere (Kästchen). */
  rolle: 'radio' | 'checkbox';
  onPress: () => void;
};

const SYMBOL = {
  radio: { an: 'radio-button-on', aus: 'radio-button-off' },
  checkbox: { an: 'checkbox', aus: 'square-outline' },
} as const;

function Zeile({ titel, zusatz, an, rolle, onPress }: ZeileProps) {
  const farben = useFarben();

  return (
    <Pressable
      accessibilityRole={rolle}
      accessibilityLabel={zusatz ? `${titel}. ${zusatz}` : titel}
      accessibilityState={{ checked: an }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.option,
        {
          backgroundColor: an ? farben.akzentFlaeche : farben.flaeche,
          borderColor: an ? farben.akzent : farben.rahmenLeise,
          opacity: pressed ? 0.7 : 1,
        },
      ]}>
      <Ionicons
        name={an ? SYMBOL[rolle].an : SYMBOL[rolle].aus}
        size={26}
        color={an ? farben.akzent : farben.rahmen}
      />
      <View style={styles.text}>
        <Schrifttext style={styles.titel}>{titel}</Schrifttext>
        {zusatz ? (
          <Schrifttext art="klein" gedaempft>
            {zusatz}
          </Schrifttext>
        ) : null}
      </View>
    </Pressable>
  );
}

type Props<T extends string> = {
  optionen: readonly Option<T>[];
  gewaehlt: T | undefined;
  onWahl: (wert: T) => void;
};

/**
 * Antworten zum Auswählen, wie Optionsfelder auf Papier. Ein Tipp wählt nur aus;
 * erst der Knopf darunter geht weiter. So kann man in Ruhe lesen und korrigieren.
 */
export function Auswahl<T extends string>({ optionen, gewaehlt, onWahl }: Props<T>) {
  return (
    <View accessibilityRole="radiogroup" style={styles.liste}>
      {optionen.map(({ wert, titel, zusatz }) => (
        <Zeile
          key={wert}
          rolle="radio"
          titel={titel}
          zusatz={zusatz}
          an={gewaehlt === wert}
          onPress={() => onWahl(wert)}
        />
      ))}
    </View>
  );
}

type MehrfachProps<T extends string> = {
  optionen: readonly Option<T>[];
  gewaehlt: readonly T[];
  /** Diese Antwort schließt alle anderen aus, z. B. „Weiß ich nicht“. */
  nurAllein?: T;
  onWahl: (werte: readonly T[]) => void;
};

/** Wie `Auswahl`, aber mehrere Antworten können zugleich gelten. */
export function MehrfachAuswahl<T extends string>({
  optionen,
  gewaehlt,
  nurAllein,
  onWahl,
}: MehrfachProps<T>) {
  const wechsle = (wert: T) => {
    if (gewaehlt.includes(wert)) {
      onWahl(gewaehlt.filter((w) => w !== wert));
    } else if (wert === nurAllein) {
      onWahl([wert]);
    } else {
      // Immer in der Reihenfolge der Antworten, nicht in der des Antippens.
      onWahl(
        optionen
          .map((o) => o.wert)
          .filter((w) => w === wert || (w !== nurAllein && gewaehlt.includes(w))),
      );
    }
  };

  return (
    <View style={styles.liste}>
      {optionen.map(({ wert, titel, zusatz }) => (
        <Zeile
          key={wert}
          rolle="checkbox"
          titel={titel}
          zusatz={zusatz}
          an={gewaehlt.includes(wert)}
          onPress={() => wechsle(wert)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  liste: {
    gap: Abstand.s,
  },
  option: {
    minHeight: MindestTippHoehe,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Abstand.m,
    paddingVertical: Abstand.s,
    paddingHorizontal: Abstand.m,
    borderRadius: Rundung,
    borderWidth: 2,
  },
  text: {
    flex: 1,
  },
  titel: {
    fontWeight: '600',
  },
});
