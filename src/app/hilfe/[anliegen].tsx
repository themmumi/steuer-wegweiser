import { Stack, useLocalSearchParams } from 'expo-router';
import { Linking } from 'react-native';

import { findeAnliegen, nachlesenZu, stellenFuer } from '@/fragebogen/hilfe';
import { giltFuer } from '@/fragebogen/pfade';
import { useFragebogen } from '@/fragebogen/zustand';
import { findeArt } from '@/inhalte/grenzgaengerArten';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { AnlaufstelleKarte } from '@/komponenten/AnlaufstelleKarte';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Liste } from '@/komponenten/Liste';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Ergebnis der Abfrage: erst selbst nachlesen (bei einem Thema), dann wer weiterhilft. */
export default function HilfeErgebnis() {
  const { anliegen: anliegenId, thema: themaId, art: artId } = useLocalSearchParams<{
    anliegen: string;
    thema?: string;
    art?: string;
  }>();
  const { gesamterFragebogen: fragebogen, pfade: eigenePfade } = useFragebogen();
  const eintrag = findeAnliegen(anliegenId);
  const thema = themaId ? fragebogen.themen.find((t) => t.id === themaId) : undefined;

  // Stellen passend zu dem, was man gerade liest, auch wenn es nicht die eigene Lage ist.
  const art = findeArt(artId);
  const themaFremd = thema !== undefined && !giltFuer(thema, eigenePfade);
  const pfade = art ? [art.pfad] : themaFremd ? (thema.pfade ?? ['A' as const]) : eigenePfade;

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
        {stellenFuer(eintrag, pfade, thema?.id).map((stelle) => (
          <AnlaufstelleKarte key={stelle.id} stelle={stelle} />
        ))}
      </Abschnitt>
    </Bildschirm>
  );
}
