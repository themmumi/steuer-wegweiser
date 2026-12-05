import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';

import { Abstand, MindestTippHoehe, Rundung } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

import { Schrifttext } from './Schrifttext';

type Option<T extends string> = {
  wert: T;
  titel: string;
  /** Zweite, kleinere Zeile. */
  zusatz?: string;
};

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
  const farben = useFarben();

  return (
    <View accessibilityRole="radiogroup" style={styles.liste}>
      {optionen.map(({ wert, titel, zusatz }) => {
        const an = gewaehlt === wert;
        return (
          <Pressable
            key={wert}
            accessibilityRole="radio"
            accessibilityLabel={zusatz ? `${titel}. ${zusatz}` : titel}
            accessibilityState={{ checked: an }}
            onPress={() => onWahl(wert)}
            style={({ pressed }) => [
              styles.option,
              {
                backgroundColor: an ? farben.akzentFlaeche : farben.flaeche,
                borderColor: an ? farben.akzent : farben.rahmenLeise,
                opacity: pressed ? 0.7 : 1,
              },
            ]}>
            <Ionicons
              name={an ? 'radio-button-on' : 'radio-button-off'}
              size={26}
              color={an ? farben.akzent : farben.rahmen}
            />
            <View style={styles.text}>
              <Schrifttext style={styles.titel}>{titel}</Schrifttext>
              {zusatz ? <Schrifttext art="klein" gedaempft>{zusatz}</Schrifttext> : null}
            </View>
          </Pressable>
        );
      })}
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
