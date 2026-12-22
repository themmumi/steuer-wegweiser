import { StyleSheet, View } from 'react-native';

import { Abstand } from '@/design/masse';
import { useFarben } from '@/design/useFarben';
import { useFragebogen } from '@/fragebogen/zustand';

import { Knopf } from './Knopf';
import { Schrifttext } from './Schrifttext';

/**
 * Streifen über jeder Seite, solange sich eine Änderung nicht auf dem Gerät ablegen ließ.
 * Er verschwindet, sobald das Speichern klappt.
 */
export function SpeicherHinweis() {
  const farben = useFarben();
  const { speichernFehlgeschlagen, nochmalSpeichern } = useFragebogen();

  if (!speichernFehlgeschlagen) {
    return null;
  }

  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.streifen,
        { backgroundColor: farben.hinweisFlaeche, borderBottomColor: farben.hinweisRahmen },
      ]}>
      <Schrifttext>
        Ihre letzte Änderung konnte nicht gespeichert werden. Wenn Sie die App jetzt schließen,
        geht sie verloren.
      </Schrifttext>
      <Knopf titel="Noch einmal speichern" art="link" onPress={nochmalSpeichern} />
    </View>
  );
}

const styles = StyleSheet.create({
  streifen: {
    paddingHorizontal: Abstand.m,
    paddingVertical: Abstand.s,
    borderBottomWidth: 1,
  },
});
