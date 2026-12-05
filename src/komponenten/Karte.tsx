import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Abstand, MindestTippHoehe, Rundung, SymbolGroesse } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

import { Schrifttext } from './Schrifttext';

export type SymbolName = ComponentProps<typeof Ionicons>['name'];

type Props = {
  titel: string;
  /** Zweite Zeile unter dem Titel. */
  zusatz?: string;
  /** Symbol links, z. B. im Hauptmenü. */
  symbol?: SymbolName;
  /** Mit `onPress` wird die Karte antippbar und zeigt einen Pfeil. */
  onPress?: () => void;
  /** Für die Vorlesefunktion; ohne Angabe „Öffnet die Seite“. */
  vorleseHinweis?: string;
  /** Zeigt vom Zusatz nur so viele Zeilen, z. B. als Vorschau in einer Liste. */
  zusatzZeilen?: number;
};

/** Eintrag in einer Liste, z. B. ein Punkt im Hauptmenü oder ein Thema im Ergebnis. */
export function Karte({ titel, zusatz, symbol, onPress, vorleseHinweis, zusatzZeilen }: Props) {
  const farben = useFarben();
  const inhalt = (
    <>
      {symbol ? (
        <View style={[styles.symbol, { backgroundColor: farben.akzentFlaeche }]}>
          <Ionicons name={symbol} size={SymbolGroesse} color={farben.akzent} />
        </View>
      ) : null}
      <View style={styles.text}>
        <Schrifttext style={styles.titel}>{titel}</Schrifttext>
        {zusatz ? (
          <Schrifttext art="klein" gedaempft numberOfLines={zusatzZeilen}>
            {zusatz}
          </Schrifttext>
        ) : null}
      </View>
      {onPress ? (
        <Ionicons name="chevron-forward" size={22} color={farben.akzent} />
      ) : null}
    </>
  );
  const rahmen = [styles.karte, { backgroundColor: farben.flaeche, borderColor: farben.rahmenLeise }];

  if (!onPress) {
    return <View style={rahmen}>{inhalt}</View>;
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={zusatz ? `${titel}. ${zusatz}` : titel}
      accessibilityHint={vorleseHinweis ?? 'Öffnet die Seite'}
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
    paddingVertical: Abstand.m,
    paddingHorizontal: Abstand.m,
    borderRadius: Rundung,
    borderWidth: 1,
  },
  symbol: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: 2,
  },
  titel: {
    fontWeight: '700',
  },
});
