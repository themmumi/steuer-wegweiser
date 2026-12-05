import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';

import { Abstand, MindestTippHoehe, Rundung } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

import type { SymbolName } from './Karte';
import { Schrifttext } from './Schrifttext';

export type ListenEintrag = {
  schluessel: string;
  titel: string;
  /** Zweite Zeile unter dem Titel. */
  zusatz?: string;
  /** Kleines Symbol links, z. B. im Hauptmenü. */
  symbol?: SymbolName;
  onPress: () => void;
};

type Props = {
  eintraege: readonly ListenEintrag[];
  /** Für die Vorlesefunktion, z. B. „Öffnet die Erklärung“. */
  vorleseHinweis?: string;
  /** Kürzt den Zusatz auf so viele Zeilen, z. B. als Vorschau. */
  zusatzZeilen?: number;
  /** Ohne eigenen Rahmen, wenn die Liste in einem `Block` steht. */
  eingebettet?: boolean;
};

/**
 * Zusammenhängende Liste mit Trennlinien: so sehen alle antippbaren Listen der
 * App aus, vom Hauptmenü bis zu den Quellen.
 */
export function Liste({ eintraege, vorleseHinweis, zusatzZeilen, eingebettet }: Props) {
  const farben = useFarben();

  return (
    <View
      style={
        eingebettet
          ? null
          : [styles.liste, { backgroundColor: farben.flaeche, borderColor: farben.rahmenLeise }]
      }>
      {eintraege.map(({ schluessel, titel, zusatz, symbol, onPress }, i) => (
        <Pressable
          key={schluessel}
          accessibilityRole="button"
          accessibilityLabel={zusatz ? `${titel}. ${zusatz}` : titel}
          accessibilityHint={vorleseHinweis ?? 'Öffnet die Seite'}
          onPress={onPress}
          style={({ pressed }) => [
            styles.zeile,
            i > 0 ? { borderTopWidth: 1, borderTopColor: farben.rahmenLeise } : null,
            { opacity: pressed ? 0.7 : 1 },
          ]}>
          {symbol ? (
            <View style={[styles.symbol, { backgroundColor: farben.akzentFlaeche }]}>
              <Ionicons name={symbol} size={20} color={farben.akzent} />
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
          <Ionicons name="chevron-forward" size={20} color={farben.akzent} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  liste: {
    borderRadius: Rundung,
    borderWidth: 1,
    overflow: 'hidden',
  },
  zeile: {
    minHeight: MindestTippHoehe,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Abstand.m,
    paddingVertical: Abstand.s + 2,
    paddingHorizontal: Abstand.m,
  },
  symbol: {
    width: 36,
    height: 36,
    borderRadius: 10,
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
