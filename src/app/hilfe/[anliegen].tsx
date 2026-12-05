import { Stack, useLocalSearchParams } from 'expo-router';
import { Linking, View } from 'react-native';

import { Abstand } from '@/design/masse';
import { findeAnliegen, nachlesenZu, stellenFuer } from '@/fragebogen/hilfe';
import { useFragebogen } from '@/fragebogen/zustand';
import { AnlaufstelleKarte } from '@/komponenten/AnlaufstelleKarte';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Karte } from '@/komponenten/Karte';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Ergebnis der Abfrage: erst selbst nachlesen (bei einem Thema), dann wer weiterhilft. */
export default function HilfeErgebnis() {
  const { anliegen: anliegenId, thema: themaId } = useLocalSearchParams<{
    anliegen: string;
    thema?: string;
  }>();
  const { fragebogen } = useFragebogen();
  const eintrag = findeAnliegen(anliegenId);
  const thema = themaId ? fragebogen.themen.find((t) => t.id === themaId) : undefined;

  if (!eintrag) {
    return (
      <Bildschirm>
        <Schrifttext art="titel">Diese Auswahl gibt es nicht.</Schrifttext>
      </Bildschirm>
    );
  }

  return (
    <Bildschirm>
      <Stack.Screen options={{ title: 'Hilfe' }} />
      <Schrifttext art="titel">{thema ? `Hilfe zu: ${thema.titel}` : eintrag.titel}</Schrifttext>

      {thema ? (
        <View style={{ gap: Abstand.m }}>
          <Schrifttext art="ueberschrift">Selbst nachlesen</Schrifttext>
          <Schrifttext>
            Diese amtlichen Seiten gehören genau zu diesem Thema. Ein Tipp öffnet die Seite.
          </Schrifttext>
          {nachlesenZu(thema).map((seite) => (
            <Karte
              key={seite.url}
              titel={seite.titel}
              zusatz={seite.zusatz}
              onPress={() => void Linking.openURL(seite.url)}
            />
          ))}
        </View>
      ) : null}

      <View style={{ gap: Abstand.m }}>
        <Schrifttext art="ueberschrift">{thema ? 'Jemanden fragen' : 'Wer weiterhilft'}</Schrifttext>
        {thema ? (
          <Schrifttext>
            Nennen Sie am Telefon oder beim Termin gleich das Thema „{thema.titel}“.
          </Schrifttext>
        ) : null}
        {stellenFuer(eintrag).map((stelle) => (
          <AnlaufstelleKarte key={stelle.id} stelle={stelle} />
        ))}
      </View>
    </Bildschirm>
  );
}
