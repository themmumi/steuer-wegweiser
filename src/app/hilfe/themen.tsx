import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import { themenZurAuswahl } from '@/fragebogen/hilfe';
import type { Thema } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Karte } from '@/komponenten/Karte';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Schritt 2 bei „Frage zu einem Thema“: welches Thema? */
export default function HilfeThemen() {
  const router = useRouter();
  const { fragebogen, antworten } = useFragebogen();
  const { eigene, weitere } = themenZurAuswahl(fragebogen, antworten);

  const liste = (themen: Thema[]) =>
    themen.map((thema) => (
      <Karte
        key={thema.id}
        titel={thema.titel}
        onPress={() =>
          router.push({ pathname: '/hilfe/[anliegen]', params: { anliegen: 'thema', thema: thema.id } })
        }
      />
    ));

  return (
    <Bildschirm>
      <Schrifttext art="titel">Zu welchem Thema?</Schrifttext>
      {eigene.length > 0 ? (
        <View style={{ gap: Abstand.m }}>
          <Schrifttext art="ueberschrift">Aus Ihrem Ergebnis</Schrifttext>
          {liste(eigene)}
        </View>
      ) : null}
      {weitere.length > 0 ? (
        <View style={{ gap: Abstand.m }}>
          <Schrifttext art="ueberschrift">{eigene.length > 0 ? 'Weitere Themen' : 'Alle Themen'}</Schrifttext>
          {liste(weitere)}
        </View>
      ) : null}
    </Bildschirm>
  );
}
