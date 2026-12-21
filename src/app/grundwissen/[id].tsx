import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { EntwurfHinweis } from '@/komponenten/EntwurfHinweis';
import { Knopf } from '@/komponenten/Knopf';
import { QuellenListe } from '@/komponenten/QuellenListe';
import { Schrifttext } from '@/komponenten/Schrifttext';
import { VorleseKnopf } from '@/komponenten/VorleseKnopf';

/** Ein allgemeiner Text zum Nachlesen, mit Quellen. */
export default function GrundwissenArtikel() {
  const router = useRouter();
  // `einstieg=1`: Der Text kommt beim ersten Mal vor den Fragen (Erfahrung „noch nie“).
  const { id, einstieg } = useLocalSearchParams<{ id: string; einstieg?: string }>();
  // Aus allen Texten: Eine eingeschaltete Erinnerung kann auf einen Text verweisen, der
  // nicht mehr zur Lage passt.
  const { gesamterFragebogen: fragebogen } = useFragebogen();
  const artikel = fragebogen.grundwissen.find((a) => a.id === id);

  if (!artikel) {
    return (
      <Bildschirm>
        <Schrifttext art="titel">Diesen Text gibt es nicht.</Schrifttext>
      </Bildschirm>
    );
  }

  return (
    <Bildschirm
      fuss={
        einstieg ? (
          <Knopf titel="Weiter zu den Fragen" onPress={() => router.push('/lage')} />
        ) : undefined
      }>
      <Stack.Screen options={{ title: 'Gut zu wissen' }} />
      <Schrifttext art="titel">{artikel.titel}</Schrifttext>
      <VorleseKnopf texte={[artikel.titel, ...artikel.absaetze]} />

      <EntwurfHinweis
        geprueftAm={artikel.geprueftAm}
        quellenAbgleichAm={artikel.quellenAbgleichAm ?? fragebogen.quellenAbgleichAm}
      />

      <View style={{ gap: Abstand.m }}>
        {artikel.absaetze.map((absatz) => (
          <Schrifttext key={absatz}>{absatz}</Schrifttext>
        ))}
      </View>

      <QuellenListe quellen={artikel.quellen} />
    </Bildschirm>
  );
}
