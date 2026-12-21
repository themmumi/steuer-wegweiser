import { useRouter } from 'expo-router';

import {
  antwortUebersicht,
  naechsteKurzCheckFrage,
  naechsteOffeneFrage,
} from '@/fragebogen/logik';
import { lageAntwortText, lageSchritte, naechsterLageSchritt } from '@/fragebogen/pfade';
import { useFragebogen } from '@/fragebogen/zustand';
import { lageFragen } from '@/inhalte/lage';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { ANTWORT_TITEL } from '@/komponenten/FrageAnsicht';
import { Knopf } from '@/komponenten/Knopf';
import { Liste } from '@/komponenten/Liste';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Alle Fragen mit der gegebenen Antwort. Ein Tipp auf eine Frage ändert die Antwort. */
export default function Uebersicht() {
  const router = useRouter();
  const { fragebogen, antworten, lage } = useFragebogen();
  const gruppen = antwortUebersicht(fragebogen, antworten);
  const lageTexte = lageFragen(fragebogen.steuerjahr);
  const lageOffen = naechsterLageSchritt(lage) !== null;
  const kurzCheckOffen = naechsteKurzCheckFrage(fragebogen, antworten) !== null;
  const fragenOffen = naechsteOffeneFrage(fragebogen, antworten) !== null;

  return (
    <Bildschirm
      fuss={
        lageOffen || kurzCheckOffen || fragenOffen ? (
          <Knopf
            titel="Offene Fragen beantworten"
            onPress={() =>
              router.replace(lageOffen ? '/lage' : kurzCheckOffen ? '/kurzcheck' : '/fragebogen')
            }
          />
        ) : (
          <Knopf titel="Zum Ergebnis" onPress={() => router.dismissTo('/ergebnis')} />
        )
      }>
      <Schrifttext art="titel">Meine Antworten</Schrifttext>
      <Schrifttext>Tippen Sie auf eine Frage, um die Antwort zu ändern.</Schrifttext>

      <Abschnitt titel="Wo ich wohne und arbeite">
        <Liste
          vorleseHinweis="Öffnet die Frage zum Ändern"
          eintraege={lageSchritte(lage).map((schritt) => {
            const antwort = lageAntwortText(lage, schritt);
            return {
              schluessel: schritt,
              titel: lageTexte[schritt].text,
              zusatz: antwort ? `Ihre Antwort: ${antwort}` : 'Noch nicht beantwortet',
              onPress: () =>
                router.push({ pathname: '/lage', params: { aendern: '1', schritt } }),
            };
          })}
        />
      </Abschnitt>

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
