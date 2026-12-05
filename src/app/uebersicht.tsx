import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import {
  antwortUebersicht,
  naechsteKurzCheckFrage,
  naechsteOffeneFrage,
} from '@/fragebogen/logik';
import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { ANTWORT_TITEL } from '@/komponenten/FrageAnsicht';
import { Karte } from '@/komponenten/Karte';
import { Knopf } from '@/komponenten/Knopf';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Alle Fragen mit der gegebenen Antwort. Ein Tipp auf eine Frage ändert die Antwort. */
export default function Uebersicht() {
  const router = useRouter();
  const { fragebogen, antworten } = useFragebogen();
  const gruppen = antwortUebersicht(fragebogen, antworten);
  const kurzCheckOffen = naechsteKurzCheckFrage(fragebogen, antworten) !== null;
  const fragenOffen = naechsteOffeneFrage(fragebogen, antworten) !== null;

  return (
    <Bildschirm
      fuss={
        kurzCheckOffen || fragenOffen ? (
          <Knopf
            titel="Offene Fragen beantworten"
            onPress={() => router.replace(kurzCheckOffen ? '/kurzcheck' : '/fragebogen')}
          />
        ) : (
          <Knopf titel="Zum Ergebnis" onPress={() => router.dismissTo('/ergebnis')} />
        )
      }>
      <Schrifttext art="titel">Meine Antworten</Schrifttext>
      <Schrifttext>Tippen Sie auf eine Frage, um die Antwort zu ändern.</Schrifttext>

      {gruppen.map((gruppe) => (
        <View key={gruppe.titel} style={{ gap: Abstand.m }}>
          <Schrifttext art="ueberschrift">{gruppe.titel}</Schrifttext>
          {gruppe.fragen.map(({ frage, antwort }) => (
            <Karte
              key={frage.id}
              titel={frage.text}
              zusatz={antwort ? `Ihre Antwort: ${ANTWORT_TITEL[antwort]}` : 'Noch nicht beantwortet'}
              onPress={() => router.push({ pathname: '/frage/[id]', params: { id: frage.id } })}
            />
          ))}
        </View>
      ))}
    </Bildschirm>
  );
}
