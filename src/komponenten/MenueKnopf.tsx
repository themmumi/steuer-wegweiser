import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Abstand, MindestTippHoehe, Schrift } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

/** Knopf oben rechts: führt von jedem Bildschirm zurück ins Hauptmenü. Antworten bleiben gespeichert. */
export function MenueKnopf() {
  const router = useRouter();
  const farben = useFarben();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Hauptmenü"
      accessibilityHint="Zurück zum Hauptmenü. Ihre Antworten bleiben gespeichert."
      onPress={() => router.dismissTo('/')}
      style={({ pressed }) => [styles.knopf, { opacity: pressed ? 0.6 : 1 }]}>
      <Ionicons name="home-outline" size={22} color={farben.akzent} />
      <Text style={[Schrift.klein, styles.text, { color: farben.akzent }]}>Menü</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  knopf: {
    minHeight: MindestTippHoehe,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Abstand.xs,
    paddingHorizontal: Abstand.s,
  },
  text: {
    fontWeight: '700',
  },
});
