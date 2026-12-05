import { StyleSheet, TextInput } from 'react-native';

import { Abstand, MindestTippHoehe, Rundung, Schrift } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

type Props = {
  wert: string;
  onAenderung: (text: string) => void;
  /** Steht im leeren Feld und wird vorgelesen. */
  platzhalter: string;
};

/** Eingabefeld zum Durchsuchen einer Liste auf dem Gerät. Schickt nichts weg. */
export function Suchfeld({ wert, onAenderung, platzhalter }: Props) {
  const farben = useFarben();

  return (
    <TextInput
      value={wert}
      onChangeText={onAenderung}
      placeholder={platzhalter}
      placeholderTextColor={farben.textGedaempft}
      accessibilityLabel={platzhalter}
      autoCorrect={false}
      autoCapitalize="none"
      clearButtonMode="while-editing"
      returnKeyType="search"
      style={[
        Schrift.text,
        styles.feld,
        { color: farben.text, backgroundColor: farben.flaeche, borderColor: farben.rahmen },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  feld: {
    minHeight: MindestTippHoehe,
    paddingHorizontal: Abstand.m,
    paddingVertical: Abstand.s,
    borderRadius: Rundung,
    borderWidth: 1,
  },
});
