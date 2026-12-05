import { StyleSheet, View } from 'react-native';

import { Abstand } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

import { Schrifttext } from './Schrifttext';

type Props = {
  /** Text über dem Balken, z. B. „Frage 3 von 12“. */
  text: string;
  /** Zwischen 0 und 1. */
  anteil: number;
};

/** Schmaler Balken, der zeigt, wie weit man ist. */
export function Fortschritt({ text, anteil }: Props) {
  const farben = useFarben();
  const prozent = Math.round(Math.max(0, Math.min(1, anteil)) * 100);

  return (
    <View style={styles.rahmen}>
      <Schrifttext art="klein" gedaempft>
        {text}
      </Schrifttext>
      <View
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: 100, now: prozent }}
        style={[styles.spur, { backgroundColor: farben.rahmenLeise }]}>
        <View style={[styles.balken, { width: `${prozent}%`, backgroundColor: farben.akzent }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  rahmen: {
    gap: Abstand.xs,
  },
  spur: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  balken: {
    height: 8,
    borderRadius: 4,
  },
});
