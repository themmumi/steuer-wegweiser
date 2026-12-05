import { useRouter } from 'expo-router';

import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Karte } from '@/komponenten/Karte';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Liste der allgemeinen Texte zum Nachlesen. Die Texte selbst kommen aus src/inhalte/. */
export default function Grundwissen() {
  const router = useRouter();
  const { fragebogen } = useFragebogen();

  return (
    <Bildschirm>
      <Schrifttext art="titel">Gut zu wissen</Schrifttext>
      <Schrifttext>Hier steht kurz erklärt, wie die Arbeitnehmerveranlagung abläuft.</Schrifttext>
      {fragebogen.grundwissen.map((artikel) => (
        <Karte
          key={artikel.id}
          titel={artikel.titel}
          onPress={() => router.push({ pathname: '/grundwissen/[id]', params: { id: artikel.id } })}
        />
      ))}
    </Bildschirm>
  );
}
