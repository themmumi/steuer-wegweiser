import { Platform, StyleSheet, View } from 'react-native';

import { Abstand } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

import { Schrifttext } from './Schrifttext';

export const VORSCHAU_TEXT =
  'Vorschau eines privaten Projekts – noch nicht fachlich geprüft, kein Angebot, keine Steuerberatung.';

/**
 * Schmaler Streifen über jeder Seite der Web-Fassung. Er scrollt nicht mit und lässt sich
 * nicht schließen. In der App auf dem Handy erscheint er nicht.
 */
export function VorschauHinweis() {
  const farben = useFarben();

  if (Platform.OS !== 'web') return null;

  return (
    <View
      style={[
        styles.streifen,
        { backgroundColor: farben.hinweisFlaeche, borderBottomColor: farben.hinweisRahmen },
      ]}>
      <Schrifttext art="klein" style={styles.text}>
        {VORSCHAU_TEXT}
      </Schrifttext>
    </View>
  );
}

const styles = StyleSheet.create({
  streifen: {
    paddingHorizontal: Abstand.m,
    paddingVertical: Abstand.s,
    borderBottomWidth: 1,
  },
  text: {
    textAlign: 'center',
  },
});
