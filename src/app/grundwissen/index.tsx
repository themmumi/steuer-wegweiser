import { useRouter } from 'expo-router';

import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Liste } from '@/komponenten/Liste';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Liste der allgemeinen Texte zum Nachlesen. Die Texte selbst kommen aus src/inhalte/. */
export default function Grundwissen() {
  const router = useRouter();
  const { fragebogen, pfade } = useFragebogen();

  return (
    <Bildschirm>
      <Schrifttext art="titel">Gut zu wissen</Schrifttext>
      <Schrifttext>
        {pfade.includes('A')
          ? 'Hier steht kurz erklärt, wie die Arbeitnehmerveranlagung abläuft.'
          : 'Hier steht kurz erklärt, was bei der Arbeit über die Grenze wichtig ist.'}
      </Schrifttext>
      <Liste
        eintraege={fragebogen.grundwissen.map((artikel) => ({
          schluessel: artikel.id,
          symbol: 'bulb-outline' as const,
          titel: artikel.titel,
          onPress: () =>
            router.push({ pathname: '/grundwissen/[id]', params: { id: artikel.id } }),
        }))}
      />
    </Bildschirm>
  );
}
