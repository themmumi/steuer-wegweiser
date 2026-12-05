import { Pressable, StyleSheet, View } from 'react-native';

import { Abstand, MindestTippHoehe, Rundung } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

import { Schrifttext } from './Schrifttext';

type Props = {
  text: string;
  erledigt: boolean;
  onWechsel: (erledigt: boolean) => void;
};

/** Ein Punkt zum Abhaken; die ganze Zeile ist die Tippfläche. */
export function Abhaken({ text, erledigt, onWechsel }: Props) {
  const farben = useFarben();

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: erledigt }}
      accessibilityLabel={text}
      onPress={() => onWechsel(!erledigt)}
      style={({ pressed }) => [
        styles.zeile,
        { borderColor: farben.rahmenLeise, opacity: pressed ? 0.7 : 1 },
      ]}>
      <View
        style={[
          styles.kaestchen,
          {
            borderColor: erledigt ? farben.akzent : farben.rahmen,
            backgroundColor: erledigt ? farben.akzent : 'transparent',
          },
        ]}>
        {erledigt ? (
          <Schrifttext style={{ color: farben.aufAkzent, fontWeight: '700' }}>✓</Schrifttext>
        ) : null}
      </View>
      <Schrifttext style={styles.text} gedaempft={erledigt}>
        {text}
      </Schrifttext>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  zeile: {
    minHeight: MindestTippHoehe,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Abstand.m,
    paddingVertical: Abstand.s,
    paddingHorizontal: Abstand.m,
    borderRadius: Rundung,
    borderWidth: 1,
  },
  kaestchen: {
    minWidth: 28,
    minHeight: 28,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
  },
});
