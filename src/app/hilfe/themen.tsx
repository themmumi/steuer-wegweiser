import { useRouter } from 'expo-router';

import { themenZurAuswahl } from '@/fragebogen/hilfe';
import type { Thema } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Liste } from '@/komponenten/Liste';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Schritt 2 bei „Frage zu einem Thema“: welches Thema? */
export default function HilfeThemen() {
  const router = useRouter();
  const { fragebogen, antworten } = useFragebogen();
  const { eigene, weitere } = themenZurAuswahl(fragebogen, antworten);

  const liste = (themen: Thema[]) => (
    <Liste
      eintraege={themen.map((thema) => ({
        schluessel: thema.id,
        titel: thema.titel,
        onPress: () =>
          router.push({
            pathname: '/hilfe/[anliegen]',
            params: { anliegen: 'thema', thema: thema.id },
          }),
      }))}
    />
  );

  return (
    <Bildschirm>
      <Schrifttext art="titel">Zu welchem Thema?</Schrifttext>
      {eigene.length > 0 ? (
        <Abschnitt titel="Aus Ihrem Ergebnis">{liste(eigene)}</Abschnitt>
      ) : null}
      {weitere.length > 0 ? (
        <Abschnitt titel={eigene.length > 0 ? 'Weitere Themen' : 'Alle Themen'}>
          {liste(weitere)}
        </Abschnitt>
      ) : null}
    </Bildschirm>
  );
}
