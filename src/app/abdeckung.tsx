import { useRouter } from 'expo-router';

import { abdeckungsHinweise } from '@/fragebogen/pfade';
import { useFragebogen } from '@/fragebogen/zustand';
import { AbdeckungsHinweise } from '@/komponenten/AbdeckungsHinweise';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Karte } from '@/komponenten/Karte';
import { Knopf } from '@/komponenten/Knopf';
import { Schrifttext } from '@/komponenten/Schrifttext';

/**
 * Sagt ehrlich, was die App im Fall dieser Person noch nicht erklärt, und nennt
 * Anlaufstellen. Niemand wird ausgeschlossen: Die Fragen gehen danach weiter.
 */
export default function Abdeckung() {
  const router = useRouter();
  const { fragebogen, antworten, lage } = useFragebogen();
  const hinweise = abdeckungsHinweise(fragebogen, antworten, lage);

  return (
    <Bildschirm fuss={<Knopf titel="Weiter zu den Fragen" onPress={() => router.push('/fragebogen')} />}>
      <Schrifttext art="titel">Bitte beachten Sie</Schrifttext>
      <Schrifttext>Diese App deckt noch nicht jeden Fall ab.</Schrifttext>
      <AbdeckungsHinweise hinweise={hinweise} />
      <Schrifttext>
        Bei diesen Punkten helfen Ihnen das Finanzamt, die Arbeiterkammer oder eine Steuerberatung.
      </Schrifttext>
      <Karte
        titel="Wer bei meinem Fall weiterhilft"
        zusatz="Mit Telefonnummer und dem direkten Weg dorthin"
        onPress={() =>
          router.push({ pathname: '/hilfe/[anliegen]', params: { anliegen: 'komplex' } })
        }
      />
      <Schrifttext>
        Die Fragen in dieser App können Sie trotzdem durchgehen. Das Ergebnis ist dann aber nicht
        vollständig.
      </Schrifttext>
    </Bildschirm>
  );
}
