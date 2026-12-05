import { useRouter } from 'expo-router';

import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Liste } from '@/komponenten/Liste';
import { Schrifttext } from '@/komponenten/Schrifttext';

/**
 * Alle Themen zum Nachlesen, unabhängig von den eigenen Antworten.
 * Die Liste beurteilt nichts; die Einordnung steht nur im Ergebnis.
 */
export default function AlleThemen() {
  const router = useRouter();
  const { fragebogen } = useFragebogen();

  return (
    <Bildschirm>
      <Schrifttext art="titel">Alle Themen</Schrifttext>
      <Schrifttext>
        Hier stehen alle Themen, die die App erklärt. Tippen Sie auf ein Thema, um mehr zu lesen.
      </Schrifttext>
      <Liste
        vorleseHinweis="Öffnet die Erklärung"
        eintraege={fragebogen.themen.map((thema) => ({
          schluessel: thema.id,
          titel: thema.titel,
          zusatz: thema.kurzGesagt,
          onPress: () => router.push({ pathname: '/thema/[id]', params: { id: thema.id } }),
        }))}
      />
    </Bildschirm>
  );
}
