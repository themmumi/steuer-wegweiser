import { Pressable, StyleSheet, View } from 'react-native';

import { Abstand, MindestTippHoehe, Rundung } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

import { Schrifttext } from './Schrifttext';

type Props = {
  titel: string;
  /** Zweite Zeile unter dem Titel. */
  zusatz?: string;
  /** Mit `onPress` wird die Karte antippbar und zeigt einen Pfeil. */
  onPress?: () => void;
};

/** Eintrag in einer Liste, z. B. ein Thema im Ergebnis. */
export function Karte({ titel, zusatz, onPress }: Props) {
  const farben = useFarben();
  const inhalt = (
    <>
      <View style={styles.text}>
        <Schrifttext style={styles.titel}>{titel}</Schrifttext>
        {zusatz ? <Schrifttext art="klein" gedaempft>{zusatz}</Schrifttext> : null}
      </View>
      {onPress ? (
        <Schrifttext art="titel" style={{ color: farben.akzent }} accessibilityElementsHidden>
          ›
        </Schrifttext>
      ) : null}
    </>
  );
  const rahmen = [styles.karte, { backgroundColor: farben.flaeche, borderColor: farben.rahmen }];

  if (!onPress) {
    return <View style={rahmen}>{inhalt}</View>;
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={zusatz ? `${titel}. ${zusatz}` : titel}
      accessibilityHint="Öffnet die Erklärung"
      onPress={onPress}
      style={({ pressed }) => [rahmen, { opacity: pressed ? 0.7 : 1 }]}>
      {inhalt}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  karte: {
    minHeight: MindestTippHoehe,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Abstand.m,
    padding: Abstand.m,
    borderRadius: Rundung,
    borderWidth: 1,
  },
  text: {
    flex: 1,
    gap: Abstand.xs,
  },
  titel: {
    fontWeight: '700',
  },
});
