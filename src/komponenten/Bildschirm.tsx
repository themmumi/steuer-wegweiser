import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Abstand, MaxInhaltsBreite } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

type Props = {
  /** Inhalt des Bildschirms; scrollt, wenn er nicht auf die Seite passt. */
  children: ReactNode;
  /** Knöpfe, die immer am unteren Rand sichtbar bleiben. */
  fuss?: ReactNode;
};

/**
 * Rahmen für jeden Bildschirm: sicherer Rand, scrollbarer Inhalt, Knöpfe unten.
 * Der Inhalt scrollt immer, damit auch bei sehr großer Schrift nichts abgeschnitten wird.
 */
export function Bildschirm({ children, fuss }: Props) {
  const farben = useFarben();

  return (
    <SafeAreaView
      edges={['bottom', 'left', 'right']}
      style={[styles.rahmen, { backgroundColor: farben.hintergrund }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.inhalt}>{children}</View>
      </ScrollView>
      {fuss ? (
        <View style={[styles.fussRand, { borderTopColor: farben.flaeche }]}>
          <View style={styles.fuss}>{fuss}</View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  rahmen: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    alignItems: 'center',
    padding: Abstand.l,
  },
  inhalt: {
    width: '100%',
    maxWidth: MaxInhaltsBreite,
    gap: Abstand.xl,
  },
  fussRand: {
    alignItems: 'center',
    paddingHorizontal: Abstand.l,
    paddingTop: Abstand.m,
    paddingBottom: Abstand.l,
    borderTopWidth: 1,
  },
  fuss: {
    width: '100%',
    maxWidth: MaxInhaltsBreite,
    gap: Abstand.s,
  },
});
