import { Linking } from 'react-native';

import type { Quelle } from '@/fragebogen/typen';

import { Block } from './Block';
import { Liste } from './Liste';

/** Amtliche Quellen eines Textes; ein Tipp öffnet die Seite im Browser. */
export function QuellenListe({ quellen }: { quellen: readonly Quelle[] }) {
  return (
    <Block titel="Amtliche Quellen" symbol="library-outline" randlos>
      <Liste
        eingebettet
        vorleseHinweis="Öffnet die amtliche Seite im Browser"
        eintraege={quellen.map((quelle) => ({
          schluessel: quelle.url,
          titel: quelle.titel,
          onPress: () => void Linking.openURL(quelle.url),
        }))}
      />
    </Block>
  );
}
