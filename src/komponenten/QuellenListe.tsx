import { Linking, View } from 'react-native';

import { Abstand } from '@/design/masse';
import type { Quelle } from '@/fragebogen/typen';

import { Karte } from './Karte';
import { Schrifttext } from './Schrifttext';

/** Amtliche Quellen eines Textes; ein Tipp öffnet die Seite im Browser. */
export function QuellenListe({ quellen }: { quellen: readonly Quelle[] }) {
  return (
    <View style={{ gap: Abstand.m }}>
      <Schrifttext art="ueberschrift">Amtliche Quellen</Schrifttext>
      <Schrifttext gedaempft>Ein Tipp öffnet die Seite im Browser.</Schrifttext>
      {quellen.map((quelle) => (
        <Karte key={quelle.url} titel={quelle.titel} onPress={() => Linking.openURL(quelle.url)} />
      ))}
    </View>
  );
}
