import { Stack, useLocalSearchParams } from 'expo-router';
import { Linking } from 'react-native';

import { findeAnliegen, nachlesenZu, stellenFuer } from '@/fragebogen/hilfe';
import { useFragebogen } from '@/fragebogen/zustand';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { AnlaufstelleKarte } from '@/komponenten/AnlaufstelleKarte';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Liste } from '@/komponenten/Liste';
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
        <Abschnitt titel="Selbst nachlesen">
          <Liste
            vorleseHinweis="Öffnet die amtliche Seite im Browser"
            eintraege={nachlesenZu(thema).map((seite) => ({
              schluessel: seite.url,
              symbol: 'open-outline' as const,
              titel: seite.titel,
              zusatz: seite.zusatz,
              onPress: () => void Linking.openURL(seite.url),
            }))}
          />
        </Abschnitt>
      ) : null}

      <Abschnitt titel={thema ? 'Jemanden fragen' : 'Wer weiterhilft'}>
        {thema ? (
          <Schrifttext art="klein" gedaempft>
            Nennen Sie am Telefon oder beim Termin gleich das Thema „{thema.titel}“.
          </Schrifttext>
        ) : null}
        {stellenFuer(eintrag).map((stelle) => (
          <AnlaufstelleKarte key={stelle.id} stelle={stelle} />
        ))}
      </Abschnitt>
    </Bildschirm>
  );
}
