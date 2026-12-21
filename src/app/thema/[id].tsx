import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { formulareVon } from '@/fragebogen/hilfe';
import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Block } from '@/komponenten/Block';
import { EntwurfHinweis } from '@/komponenten/EntwurfHinweis';
import { FormularWegweiser } from '@/komponenten/FormularWegweiser';
import { KurzGesagt } from '@/komponenten/KurzGesagt';
import { Liste } from '@/komponenten/Liste';
import { QuellenListe } from '@/komponenten/QuellenListe';
import { Schrifttext } from '@/komponenten/Schrifttext';
import { VorleseKnopf } from '@/komponenten/VorleseKnopf';

/** Erklärung zu einem Thema: kurz gesagt, worum es geht, welche Unterlagen, wo im Formular, Quellen. */
export default function ThemaDetail() {
  const router = useRouter();
  // `art`: Man kommt von der Seite einer Art von Grenzgängern.
  const { id, art } = useLocalSearchParams<{ id: string; art?: string }>();
  // Aus allen Themen: Unter „Grenzgänger“ kann man auch andere Arten nachlesen.
  const { gesamterFragebogen: fragebogen, erfahrung } = useFragebogen();
  const thema = fragebogen.themen.find((t) => t.id === id);

  if (!thema) {
    return (
      <Bildschirm>
        <Schrifttext art="titel">Dieses Thema gibt es nicht.</Schrifttext>
      </Bildschirm>
    );
  }

  // Quellen der Formular-Angaben mit anzeigen, ohne doppelte Einträge.
  const formulare = formulareVon(thema);
  const alleQuellen = [...thema.quellen, ...formulare.flatMap((f) => f.quellen)].filter(
    (quelle, i, liste) => liste.findIndex((q) => q.url === quelle.url) === i,
  );

  // Wer sich gut auskennt, sucht meist zuerst, wo es im Formular steht.
  const profi = erfahrung === 'profi';
  const wegweiser = (
    <FormularWegweiser
      formulare={formulare}
      finanzOnline={thema.finanzOnline}
      steuerjahr={fragebogen.steuerjahr}
    />
  );

  return (
    <Bildschirm>
      <Stack.Screen options={{ title: thema.titel }} />
      <Schrifttext art="titel">{thema.titel}</Schrifttext>
      <VorleseKnopf
        texte={[
          thema.titel,
          `Auf gut Deutsch: ${thema.kurzGesagt}`,
          'Worum geht es?',
          ...thema.erklaerung,
          'Das sollten Sie bereithalten:',
          ...thema.belege,
        ]}
      />

      <EntwurfHinweis
        geprueftAm={thema.geprueftAm}
        quellenAbgleichAm={thema.quellenAbgleichAm ?? fragebogen.quellenAbgleichAm}
      />

      <KurzGesagt text={thema.kurzGesagt} />

      {profi ? wegweiser : null}

      <Block titel="Worum geht es?" symbol="document-text-outline">
        {thema.erklaerung.map((absatz) => (
          <Schrifttext key={absatz}>{absatz}</Schrifttext>
        ))}
      </Block>

      <Block titel="Das sollten Sie bereithalten" symbol="folder-open-outline">
        {thema.belege.map((beleg) => (
          <Schrifttext key={beleg}>• {beleg}</Schrifttext>
        ))}
      </Block>

      {profi ? null : wegweiser}

      <Liste
        eintraege={[
          {
            schluessel: 'hilfe',
            symbol: 'call-outline',
            titel: 'Hilfe zu diesem Thema',
            zusatz: 'Wo man genauer nachlesen oder jemanden fragen kann',
            onPress: () =>
              router.push({
                pathname: '/hilfe/[anliegen]',
                params: { anliegen: 'thema', thema: thema.id, ...(art ? { art } : {}) },
              }),
          },
        ]}
      />

      <QuellenListe quellen={alleQuellen} />
    </Bildschirm>
  );
}
