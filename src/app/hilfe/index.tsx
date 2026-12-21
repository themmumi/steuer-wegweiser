import { useRouter } from 'expo-router';

import { stellenFuer } from '@/fragebogen/hilfe';
import { useFragebogen } from '@/fragebogen/zustand';
import { anliegen } from '@/inhalte/anlaufstellen';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Liste } from '@/komponenten/Liste';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Schritt 1: Wobei braucht man Hilfe? Danach zeigt die App nur die passenden Stellen. */
export default function HilfeAuswahl() {
  const router = useRouter();
  const { pfade } = useFragebogen();

  return (
    <Bildschirm>
      <Schrifttext art="titel">Wo bekomme ich Hilfe?</Schrifttext>
      <Schrifttext>
        Wählen Sie, wobei Sie Hilfe brauchen. Die App zeigt dann nur die Stellen, die dabei
        weiterhelfen, mit Telefonnummer und dem direkten Weg dorthin.
      </Schrifttext>
      <Liste
        eintraege={anliegen.filter((a) => stellenFuer(a, pfade).length > 0).map((eintrag) => ({
          schluessel: eintrag.id,
          titel: eintrag.titel,
          zusatz: eintrag.zusatz,
          onPress: () =>
            eintrag.id === 'thema'
              ? router.push('/hilfe/themen')
              : router.push({ pathname: '/hilfe/[anliegen]', params: { anliegen: eintrag.id } }),
        }))}
      />
    </Bildschirm>
  );
}
