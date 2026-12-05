import { Pressable, StyleSheet, Text } from 'react-native';

import { Abstand, MindestTippHoehe, Rundung, Schrift } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

type Props = {
  titel: string;
  onPress: () => void;
  /**
   * 'haupt' = gefüllt, für die eine wichtigste Aktion eines Bildschirms.
   * 'neben' = ruhige Fläche mit feinem Rand.
   * 'link'  = nur Text, linksbündig, für Nebensachen wie „Was heißt das?“.
   * Die Tippfläche ist bei allen drei Arten mindestens `MindestTippHoehe` hoch.
   */
  art?: 'haupt' | 'neben' | 'link';
  /** Zusätzliche Erklärung für die Vorlesefunktion. */
  vorleseHinweis?: string;
  /** Ausgegraut und nicht antippbar, z. B. „Weiter“, solange keine Antwort gewählt ist. */
  deaktiviert?: boolean;
};

export function Knopf({ titel, onPress, art = 'haupt', vorleseHinweis, deaktiviert }: Props) {
  const farben = useFarben();

  const aussehen = {
    haupt: {
      flaeche: { backgroundColor: farben.akzent, borderColor: farben.akzent },
      text: { color: farben.aufAkzent },
    },
    neben: {
      flaeche: { backgroundColor: farben.flaeche, borderColor: farben.rahmenLeise },
      text: { color: farben.akzent },
    },
    link: {
      flaeche: { backgroundColor: 'transparent', borderColor: 'transparent' },
      text: {
        color: farben.akzent,
        fontWeight: '600' as const,
        textDecorationLine: 'underline' as const,
      },
    },
  }[art];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={titel}
      accessibilityHint={vorleseHinweis}
      accessibilityState={{ disabled: !!deaktiviert }}
      disabled={deaktiviert}
      onPress={onPress}
      style={({ pressed }) => [
        styles.knopf,
        art === 'link' ? styles.link : null,
        aussehen.flaeche,
        { opacity: deaktiviert ? 0.4 : pressed ? 0.7 : 1 },
      ]}>
      <Text style={[Schrift.knopf, art === 'link' ? styles.linkText : styles.titel, aussehen.text]}>
        {titel}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  knopf: {
    minHeight: MindestTippHoehe,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Abstand.s,
    paddingHorizontal: Abstand.l,
    borderRadius: Rundung,
    borderWidth: 1,
  },
  link: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
    paddingHorizontal: 0,
  },
  titel: {
    textAlign: 'center',
  },
  linkText: {
    textAlign: 'left',
  },
});
