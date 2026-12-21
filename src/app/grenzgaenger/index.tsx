import { useRouter } from 'expo-router';

import { useFragebogen } from '@/fragebogen/zustand';
import { ARTEN_GRUPPEN } from '@/inhalte/grenzgaengerArten';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Liste } from '@/komponenten/Liste';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Welche Arten von Grenzgängern es gibt; jede führt auf ihre eigene Seite. */
export default function GrenzgaengerArten() {
  const router = useRouter();
  const { pfade } = useFragebogen();

  return (
    <Bildschirm>
      <Schrifttext art="titel">Arbeiten über die Grenze</Schrifttext>
      <Schrifttext>
        Es kommt darauf an, wo man wohnt und wo man arbeitet. Für jede Art gelten eigene Regeln.
      </Schrifttext>
      {ARTEN_GRUPPEN.map((gruppe) => (
        <Abschnitt key={gruppe.id} titel={gruppe.titel}>
          <Schrifttext>{gruppe.erklaerung}</Schrifttext>
          <Liste
            eintraege={gruppe.arten.map((art) => ({
              schluessel: art.id,
              symbol: gruppe.id === 'auspendler' ? ('exit-outline' as const) : ('enter-outline' as const),
              titel: art.titel,
              zusatz: pfade.includes(art.pfad) ? `${art.wer} · Ihre Angabe` : art.wer,
              onPress: () =>
                router.push({ pathname: '/grenzgaenger/[art]', params: { art: art.id } }),
            }))}
          />
        </Abschnitt>
      ))}
    </Bildschirm>
  );
}
