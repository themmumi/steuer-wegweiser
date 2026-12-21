import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Abstand } from '@/design/masse';
import { useFarben } from '@/design/useFarben';
import { fortschritt, naechsteKurzCheckFrage, naechsteOffeneFrage } from '@/fragebogen/logik';
import {
  istBeantwortet,
  lageAntwortText,
  lageSchritte,
  naechsterLageSchritt,
} from '@/fragebogen/pfade';
import { useFragebogen } from '@/fragebogen/zustand';
import { GRENZGAENGER_ARTEN } from '@/inhalte/grenzgaengerArten';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Block } from '@/komponenten/Block';
import { ERFAHRUNG_TITEL } from '@/komponenten/erfahrungTexte';
import { Fortschritt } from '@/komponenten/Fortschritt';
import { Hinweisbox } from '@/komponenten/Hinweisbox';
import { Knopf } from '@/komponenten/Knopf';
import { Liste } from '@/komponenten/Liste';
import { Schrifttext } from '@/komponenten/Schrifttext';

function erinnerungAnzahl(anzahl: number): string {
  if (anzahl === 0) {
    return 'Aus · nur wenige, nützliche Termine im Jahr';
  }
  return anzahl === 1 ? '1 Erinnerung eingeschaltet' : `${anzahl} Erinnerungen eingeschaltet`;
}

/**
 * Hauptmenü: Von hier aus erreicht man alles. Der Fragebogen ist ein Punkt davon,
 * oben hervorgehoben mit dem aktuellen Stand.
 */
export default function Hauptmenue() {
  const router = useRouter();
  const farben = useFarben();
  const { fragebogen, lage, pfade, antworten, erfahrung, erinnerungen, zuruecksetzen } = useFragebogen();

  const eigeneArten = GRENZGAENGER_ARTEN.filter((art) => pfade.includes(art.pfad));
  const nurUeberGrenze = !pfade.includes('A');

  // Lage-Abfrage und Kurz-Check zählen beim Fortschritt mit.
  const lageOffen = naechsterLageSchritt(lage) !== null;
  const lageFragen = lageSchritte(lage);
  const lageBeantwortet = lageFragen.filter((s) => istBeantwortet(lage, s)).length;
  const offeneKurzCheckFrage = naechsteKurzCheckFrage(fragebogen, antworten);
  const fragenTeil = fortschritt(fragebogen, antworten);
  const kurzCheckBeantwortet = fragebogen.kurzCheck.filter(
    (f) => antworten[f.id] !== undefined,
  ).length;
  const beantwortet = lageBeantwortet + kurzCheckBeantwortet + fragenTeil.beantwortet;
  const gesamt = lageFragen.length + fragebogen.kurzCheck.length + fragenTeil.gesamt;
  const angefangen = beantwortet > 0;
  const fertig =
    !lageOffen && !offeneKurzCheckFrage && naechsteOffeneFrage(fragebogen, antworten) === null;

  const fragebogenOeffnen = () => {
    if (fertig) {
      router.push('/ergebnis');
    } else if (!erfahrung) {
      // Beim ersten Mal: kurzer Hinweis, was die App ist, dann die Frage nach der Erfahrung.
      router.push('/hinweis');
    } else if (lageOffen) {
      router.push('/lage');
    } else {
      router.push(offeneKurzCheckFrage ? '/kurzcheck' : '/fragebogen');
    }
  };
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: farben.hintergrund }}>
      <Bildschirm>
        <View style={{ gap: Abstand.xs }}>
          <Schrifttext art="klein" gedaempft>
            Steuer-Wegweiser · Steuerjahr {fragebogen.steuerjahr}
          </Schrifttext>
          <Schrifttext art="titel">
            {nurUeberGrenze ? 'Steuer bei Arbeit über die Grenze' : 'Geld vom Finanzamt zurückholen'}
          </Schrifttext>
        </View>

        <Block
          titel={fertig ? 'Alle Fragen beantwortet' : 'Fragebogen'}
          ton={fertig ? 'gut' : 'info'}
          symbol={fertig ? 'checkmark-circle' : 'clipboard-outline'}
          zahl={angefangen && !fertig ? `${beantwortet} von ${gesamt}` : undefined}>
          {fertig ? (
            <Schrifttext>
              Ihr Ergebnis ist gespeichert. Sie können es jederzeit ansehen oder Antworten ändern.
            </Schrifttext>
          ) : angefangen ? (
            <Fortschritt
              text="Sie können dort weitermachen, wo Sie aufgehört haben."
              anteil={beantwortet / gesamt}
            />
          ) : (
            <Schrifttext>
              Viele bekommen Geld zurück, wenn sie die Arbeitnehmerveranlagung machen. Ein paar
              einfache Fragen zeigen, welche Themen für Sie in Frage kommen könnten.
            </Schrifttext>
          )}
          <Knopf
            titel={fertig ? 'Mein Ergebnis ansehen' : angefangen ? 'Weitermachen' : 'Fragebogen starten'}
            onPress={fragebogenOeffnen}
          />
          <Schrifttext art="klein" gedaempft>
            Ihre Antworten bleiben auf Ihrem Gerät.
          </Schrifttext>
        </Block>

        {angefangen ? (
          <Abschnitt titel="Mein Stand">
            <Liste
              eintraege={[
                {
                  schluessel: 'antworten',
                  symbol: 'list-outline',
                  titel: 'Meine Antworten',
                  zusatz: 'Alle Fragen ansehen und Antworten ändern',
                  onPress: () => router.push('/uebersicht'),
                },
                ...(fertig
                  ? [
                      {
                        schluessel: 'unterlagen',
                        symbol: 'folder-open-outline' as const,
                        titel: 'Meine Unterlagen',
                        zusatz: 'Checkliste zum Abhaken, was Sie bereitlegen können',
                        onPress: () => router.push('/checkliste'),
                      },
                      {
                        schluessel: 'zettel',
                        symbol: 'navigate-outline' as const,
                        titel: 'Mein Formular-Zettel',
                        zusatz: 'Wo die Themen aus Ihrem Ergebnis in der Erklärung stehen',
                        onPress: () => router.push('/zettel'),
                      },
                    ]
                  : []),
              ]}
            />
          </Abschnitt>
        ) : null}

        <Abschnitt titel="Grenzgänger">
          <Liste
            eintraege={[
              ...eigeneArten.map((art) => ({
                schluessel: art.id,
                symbol: 'swap-horizontal-outline' as const,
                titel: art.titel,
                zusatz: `${art.wer} · Ihre Angabe`,
                onPress: () =>
                  router.push({ pathname: '/grenzgaenger/[art]', params: { art: art.id } }),
              })),
              {
                schluessel: 'grenzgaenger',
                symbol: 'git-compare-outline',
                titel: eigeneArten.length > 0 ? 'Alle Arten von Grenzgängern' : 'Arbeiten über die Grenze',
                zusatz: 'Auspendler und Einpendler, Liechtenstein und Schweiz',
                onPress: () => router.push('/grenzgaenger'),
              },
            ]}
          />
        </Abschnitt>

        <Abschnitt titel="Nachlesen">
          <Liste
            eintraege={[
              {
                schluessel: 'grundwissen',
                symbol: 'bulb-outline',
                titel: 'Gut zu wissen',
                zusatz: nurUeberGrenze
                  ? 'Regeln, Termine und Formulare kurz erklärt'
                  : 'Was die Arbeitnehmerveranlagung ist und wie sie abläuft',
                onPress: () => router.push('/grundwissen'),
              },
              {
                schluessel: 'themen',
                symbol: 'albums-outline',
                titel: 'Alle Themen',
                zusatz: nurUeberGrenze
                  ? 'Steuer, Krankenversicherung, Familie und mehr'
                  : 'Weg zur Arbeit, Familie, Spenden und mehr',
                onPress: () => router.push('/themen'),
              },
              {
                schluessel: 'begriffe',
                symbol: 'book-outline',
                titel: 'Begriffe erklärt',
                zusatz: 'Alle Erklärungen an einem Ort, mit Suche',
                onPress: () => router.push('/begriffe'),
              },
            ]}
          />
        </Abschnitt>

        <Abschnitt titel="Unterstützung">
          <Liste
            eintraege={[
              {
                schluessel: 'hilfe',
                symbol: 'call-outline',
                titel: 'Wo bekomme ich Hilfe?',
                zusatz: nurUeberGrenze
                  ? 'Finanzamt, Krankenkasse, Ämter, Steuerberatung'
                  : 'Finanzamt, Arbeiterkammer, Steuerberatung',
                onPress: () => router.push('/hilfe'),
              },
              {
                schluessel: 'erinnerungen',
                symbol: 'alarm-outline',
                titel: 'Erinnerungen',
                zusatz: erinnerungAnzahl(Object.keys(erinnerungen).length),
                onPress: () => router.push('/erinnerungen'),
              },
            ]}
          />
        </Abschnitt>

        <Abschnitt titel="Einstellungen">
          <Liste
            eintraege={[
              {
                schluessel: 'lage',
                symbol: 'location-outline',
                titel: 'Wo ich wohne und arbeite',
                zusatz: lageOffen
                  ? 'Noch nicht gewählt'
                  : `Wohnen: ${lageAntwortText(lage, 'lage.wohnland')} · Arbeiten: ${lageAntwortText(lage, 'lage.arbeitslaender')}`,
                onPress: () => router.push({ pathname: '/lage', params: { aendern: '1' } }),
              },
              {
                schluessel: 'erfahrung',
                symbol: 'options-outline',
                titel: 'Wie viel soll die App erklären?',
                zusatz: erfahrung ? `Gewählt: ${ERFAHRUNG_TITEL[erfahrung]}` : 'Noch nicht gewählt',
                onPress: () =>
                  router.push({ pathname: '/erfahrung', params: { aendern: '1' } }),
              },
              {
                schluessel: 'info',
                symbol: 'information-circle-outline',
                titel: 'Über diese App',
                zusatz: 'Was die App ist, Ihre Daten, wer dahinter steht',
                onPress: () => router.push('/info'),
              },
            ]}
          />
        </Abschnitt>

        {angefangen ? (
          loeschenGefragt ? (
            <View style={{ gap: Abstand.s }}>
              <Hinweisbox titel="Wirklich alles löschen?" symbol="trash-outline">
                <Schrifttext>
                  Wo Sie wohnen und arbeiten, Ihr Arbeitsbeginn, alle Ihre Antworten, die Haken in
                  der Checkliste, die Fotos von Belegen, die Erinnerungen und die Wahl, wie viel die App erklärt, werden von diesem Gerät
                  gelöscht. Das lässt sich nicht rückgängig machen.
                </Schrifttext>
              </Hinweisbox>
              <Knopf
                titel="Ja, alles löschen"
                art="neben"
                vorleseHinweis="Löscht alle Antworten von diesem Gerät"
                onPress={() => {
                  zuruecksetzen();
                  setLoeschenGefragt(false);
                }}
              />
              <Knopf titel="Nein, behalten" art="link" onPress={() => setLoeschenGefragt(false)} />
            </View>
          ) : (
            <Knopf titel="Alles löschen" art="link" onPress={() => setLoeschenGefragt(true)} />
          )
        ) : null}
      </Bildschirm>
    </SafeAreaView>
  );
}
