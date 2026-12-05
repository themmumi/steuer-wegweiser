import Ionicons from '@expo/vector-icons/Ionicons';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Abstand, Rundung } from '@/design/masse';
import { type Ton, tonFarben } from '@/design/toene';
import { useFarben } from '@/design/useFarben';

import type { SymbolName } from './Karte';
import { Schrifttext } from './Schrifttext';

type Props = {
  titel: string;
  /** Kleines Symbol vor dem Titel. */
  symbol?: SymbolName;
  /** Bestimmt die Farbe der Kopfzeile, siehe `src/design/toene.ts`. */
  ton?: Ton;
  /** Kurze Angabe rechts in der Kopfzeile, z. B. „4 Themen“ oder „2 von 5“. */
  zahl?: string;
  /** Ohne Innenabstand, z. B. wenn eine `Liste` direkt im Block steht. */
  randlos?: boolean;
  children: ReactNode;
};

/**
 * Inhaltsblock der App: weiße Karte mit schmaler, farbiger Kopfzeile.
 * Alle Kästen in der App sehen so aus, damit man sie auf einen Blick erkennt.
 */
export function Block({ titel, symbol, ton = 'neutral', zahl, randlos, children }: Props) {
  const farben = useFarben();
  const { kopf, farbe } = tonFarben(ton, farben);

  return (
    <View style={[styles.block, { backgroundColor: farben.flaeche, borderColor: farben.rahmenLeise }]}>
      <View style={[styles.kopf, { backgroundColor: kopf }]}>
        {symbol ? <Ionicons name={symbol} size={20} color={farbe} /> : null}
        <Schrifttext art="blockTitel" style={styles.titel}>
          {titel}
        </Schrifttext>
        {zahl ? (
          <View style={[styles.zahl, { backgroundColor: farben.flaeche }]}>
            <Schrifttext art="klein" style={{ color: farbe, fontWeight: '700' }}>
              {zahl}
            </Schrifttext>
          </View>
        ) : null}
      </View>
      <View style={randlos ? null : styles.inhalt}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    borderRadius: Rundung,
    borderWidth: 1,
    overflow: 'hidden',
  },
  kopf: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Abstand.s,
    paddingVertical: Abstand.s + 2,
    paddingHorizontal: Abstand.m,
  },
  titel: {
    flex: 1,
  },
  zahl: {
    borderRadius: 999,
    paddingHorizontal: Abstand.s + 2,
    paddingVertical: 1,
  },
  inhalt: {
    gap: Abstand.s,
    padding: Abstand.m,
  },
});
