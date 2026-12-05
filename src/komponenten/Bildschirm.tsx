import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Abstand, MaxInhaltsBreite } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

type Props = {
  /** Inhalt des Bildschirms; scrollt, wenn er nicht auf die Seite passt. */
  children: ReactNode;
  /** Knöpfe am Ende des Inhalts. Sie scrollen mit und verdecken nie den Text. */
  fuss?: ReactNode;
};

/**
 * Rahmen für jeden Bildschirm: sicherer Rand, scrollbarer Inhalt, Knöpfe am Ende.
 * Der Inhalt scrollt immer, damit auch bei sehr großer Schrift nichts abgeschnitten wird.
 */
export function Bildschirm({ children, fuss }: Props) {
  const farben = useFarben();

  return (
    <SafeAreaView
      edges={['bottom', 'left', 'right']}
      style={[styles.rahmen, { backgroundColor: farben.hintergrund }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.inhalt}>
          {children}
          {fuss ? <View style={styles.fuss}>{fuss}</View> : null}
        </View>
      </ScrollView>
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
    paddingHorizontal: Abstand.m,
    paddingTop: Abstand.m,
    paddingBottom: Abstand.xxl,
  },
  inhalt: {
    width: '100%',
    maxWidth: MaxInhaltsBreite,
    gap: Abstand.l,
  },
  fuss: {
    gap: Abstand.s,
    marginTop: Abstand.s,
  },
});
