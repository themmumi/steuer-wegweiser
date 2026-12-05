import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Abstand, Rundung } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

import { Schrifttext } from './Schrifttext';

type Props = {
  titel: string;
  children: ReactNode;
};

/** Hervorgehobener Kasten für wichtige Hinweise. */
export function Hinweisbox({ titel, children }: Props) {
  const farben = useFarben();

  return (
    <View
      style={[styles.box, { backgroundColor: farben.hinweisFlaeche, borderColor: farben.hinweisRahmen }]}>
      <Schrifttext art="ueberschrift">{titel}</Schrifttext>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    gap: Abstand.s,
    padding: Abstand.m,
    borderRadius: Rundung,
    borderWidth: 2,
  },
});
