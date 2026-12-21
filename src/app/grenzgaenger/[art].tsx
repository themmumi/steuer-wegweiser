import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { fuerPfade } from '@/fragebogen/pfade';
import { useFragebogen } from '@/fragebogen/zustand';
import { findeArt } from '@/inhalte/grenzgaengerArten';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Hinweisbox } from '@/komponenten/Hinweisbox';
import { Knopf } from '@/komponenten/Knopf';
import { Liste } from '@/komponenten/Liste';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Alles zu einer Art von Grenzgängern: Themen, Fristen, Texte zum Nachlesen, Stellen. */
export default function GrenzgaengerArtSeite() {
  const router = useRouter();
  const { art: artId } = useLocalSearchParams<{ art: string }>();
  const { gesamterFragebogen, pfade } = useFragebogen();
  const art = findeArt(artId);

  if (!art) {
    return (
      <Bildschirm>
        <Schrifttext art="titel">Diese Seite gibt es nicht.</Schrifttext>
      </Bildschirm>
    );
  }

  const inhalte = fuerPfade(gesamterFragebogen, [art.pfad]);

  return (
    <Bildschirm>
      <Stack.Screen options={{ title: 'Grenzgänger' }} />
      <Schrifttext art="titel">{art.titel}</Schrifttext>
      <Schrifttext style={{ fontWeight: '700' }}>{art.wer}</Schrifttext>
      <Schrifttext>{art.umfang}</Schrifttext>

      {pfade.includes(art.pfad) ? null : (
        <Hinweisbox titel="Nur zum Nachlesen" ton="info" symbol="information-circle-outline">
          <Schrifttext>
            Bei „Wo ich wohne und arbeite“ ist das nicht ausgewählt. Der Fragebogen richtet sich
            nach dieser Auswahl.
          </Schrifttext>
          <Knopf
            titel="Auswahl ansehen oder ändern"
            art="link"
            onPress={() => router.push({ pathname: '/lage', params: { aendern: '1' } })}
          />
        </Hinweisbox>
      )}

      {(inhalte.fristen ?? []).length > 0 ? (
        <Abschnitt titel="Fristen">
          <Liste
            eintraege={[
              {
                schluessel: 'fristen',
                symbol: 'calendar-outline',
                titel: 'Alle Fristen ansehen',
                zusatz: 'Was bis wann zu tun ist',
                onPress: () =>
                  router.push({ pathname: '/grenzgaenger/fristen', params: { art: art.id } }),
              },
            ]}
          />
        </Abschnitt>
      ) : null}

      <Abschnitt titel="Themen">
        <Liste
          vorleseHinweis="Öffnet die Erklärung"
          eintraege={inhalte.themen.map((thema) => ({
            schluessel: thema.id,
            titel: thema.titel,
            onPress: () =>
              router.push({ pathname: '/thema/[id]', params: { id: thema.id, art: art.id } }),
          }))}
        />
      </Abschnitt>

      <Abschnitt titel="Gut zu wissen">
        <Liste
          eintraege={[
            ...inhalte.grundwissen.map((a) => ({
              schluessel: a.id,
              symbol: 'bulb-outline' as const,
              titel: a.titel,
              onPress: () => router.push({ pathname: '/grundwissen/[id]', params: { id: a.id } }),
            })),
            {
              schluessel: 'hilfe',
              symbol: 'call-outline' as const,
              titel: 'Welche Stelle ist zuständig?',
              zusatz: 'Ämter und Kassen mit dem direkten Weg dorthin',
              onPress: () =>
                router.push({
                  pathname: '/hilfe/[anliegen]',
                  params: { anliegen: 'grenze', art: art.id },
                }),
            },
          ]}
        />
      </Abschnitt>
    </Bildschirm>
  );
}
