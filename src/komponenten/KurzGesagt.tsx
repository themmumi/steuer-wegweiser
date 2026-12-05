import { StyleSheet, View } from 'react-native';

import { Abstand, Rundung } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

import { Schrifttext } from './Schrifttext';

/** Kasten „Auf gut Deutsch“: die Erklärung in ein, zwei einfachen Sätzen. */
export function KurzGesagt({ text }: { text: string }) {
  const farben = useFarben();

  return (
    <View style={[styles.box, { backgroundColor: farben.flaeche, borderColor: farben.akzent }]}>
      <Schrifttext art="ueberschrift">Auf gut Deutsch</Schrifttext>
      <Schrifttext>{text}</Schrifttext>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    gap: Abstand.s,
    padding: Abstand.m,
    borderRadius: Rundung,
    borderLeftWidth: 6,
  },
});
