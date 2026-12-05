import { useRouter } from 'expo-router';

import {
  antwortUebersicht,
  naechsteKurzCheckFrage,
  naechsteOffeneFrage,
} from '@/fragebogen/logik';
import { useFragebogen } from '@/fragebogen/zustand';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { ANTWORT_TITEL } from '@/komponenten/FrageAnsicht';
import { Knopf } from '@/komponenten/Knopf';
import { Liste } from '@/komponenten/Liste';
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
        <Abschnitt key={gruppe.titel} titel={gruppe.titel}>
          <Liste
            vorleseHinweis="Öffnet die Frage zum Ändern"
            eintraege={gruppe.fragen.map(({ frage, antwort }) => ({
              schluessel: frage.id,
              titel: frage.text,
              zusatz: antwort ? `Ihre Antwort: ${ANTWORT_TITEL[antwort]}` : 'Noch nicht beantwortet',
              onPress: () => router.push({ pathname: '/frage/[id]', params: { id: frage.id } }),
            }))}
          />
        </Abschnitt>
      ))}
    </Bildschirm>
  );
}
