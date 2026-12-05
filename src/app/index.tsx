import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import { fortschritt, naechsteKurzCheckFrage, naechsteOffeneFrage } from '@/fragebogen/logik';
import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { ERFAHRUNG_TITEL } from '@/komponenten/erfahrungTexte';
import { Hinweisbox } from '@/komponenten/Hinweisbox';
import { Karte } from '@/komponenten/Karte';
import { Knopf } from '@/komponenten/Knopf';
import { Schrifttext } from '@/komponenten/Schrifttext';

function erinnerungAnzahl(anzahl: number): string {
  if (anzahl === 0) {
    return 'Aus · nur wenige, nützliche Termine im Jahr';
  }
  return anzahl === 1 ? '1 Erinnerung eingeschaltet' : `${anzahl} Erinnerungen eingeschaltet`;
}

export default function Willkommen() {
  const router = useRouter();
  const { fragebogen, antworten, erfahrung, erinnerungen, zuruecksetzen } = useFragebogen();
  // Der Kurz-Check zählt beim Fortschritt mit.
  const offeneKurzCheckFrage = naechsteKurzCheckFrage(fragebogen, antworten);
  const fragenTeil = fortschritt(fragebogen, antworten);
  const kurzCheckBeantwortet = fragebogen.kurzCheck.filter(
    (f) => antworten[f.id] !== undefined,
  ).length;
  const beantwortet = kurzCheckBeantwortet + fragenTeil.beantwortet;
  const gesamt = fragebogen.kurzCheck.length + fragenTeil.gesamt;
  const angefangen = beantwortet > 0;
  const fertig = !offeneKurzCheckFrage && naechsteOffeneFrage(fragebogen, antworten) === null;
  const weiter = () => {
    if (fertig) {
      router.push('/ergebnis');
    } else {
      router.push(offeneKurzCheckFrage ? '/kurzcheck' : '/fragebogen');
    }
  };
  const [loeschenGefragt, setLoeschenGefragt] = useState(false);

  return (
    <Bildschirm
      fuss={
        angefangen ? (
          <View style={{ gap: Abstand.s }}>
            {loeschenGefragt ? (
              <>
                <Knopf
                  titel="Ja, alles löschen"
                  vorleseHinweis="Löscht alle Antworten von diesem Gerät"
                  onPress={() => {
                    zuruecksetzen();
                    setLoeschenGefragt(false);
                  }}
                />
                <Knopf
                  titel="Nein, behalten"
                  art="neben"
                  onPress={() => setLoeschenGefragt(false)}
                />
              </>
            ) : (
              <>
                <Knopf titel={fertig ? 'Ergebnis ansehen' : 'Weitermachen'} onPress={weiter} />
                <Knopf titel="Alles löschen" art="link" onPress={() => setLoeschenGefragt(true)} />
              </>
            )}
          </View>
        ) : (
          <Knopf titel="Los geht's" onPress={() => router.push('/hinweis')} />
        )
      }>
      <Schrifttext art="titel">Geld vom Finanzamt zurückholen</Schrifttext>
      {angefangen && loeschenGefragt ? (
        <Hinweisbox titel="Wirklich alles löschen?">
          <Schrifttext>
            Alle Ihre Antworten, die Haken in der Checkliste, die Fotos von Belegen, die
            Erinnerungen und die Wahl, wie viel die App erklärt, werden von diesem Gerät gelöscht. Das lässt sich nicht rückgängig machen.
          </Schrifttext>
        </Hinweisbox>
      ) : null}
      {angefangen && !loeschenGefragt ? (
        fertig ? (
          <Hinweisbox titel="Sie haben alle Fragen beantwortet">
            <Schrifttext>
              Ihr Ergebnis ist gespeichert. Sie können es ansehen oder Ihre Antworten ändern.
            </Schrifttext>
          </Hinweisbox>
        ) : (
          <Hinweisbox titel="Sie haben schon angefangen">
            <Schrifttext>
              Beantwortet: {beantwortet} von {gesamt} Fragen. Sie können dort weitermachen, wo Sie
              aufgehört haben.
            </Schrifttext>
          </Hinweisbox>
        )
      ) : null}
      <Schrifttext>
        Viele Arbeitnehmerinnen und Arbeitnehmer bekommen Geld zurück, wenn sie die
        Arbeitnehmerveranlagung machen. Viele sagen dazu „Jahresausgleich“.
      </Schrifttext>
      <Schrifttext>
        Diese App stellt Ihnen einfache Fragen. Am Ende sehen Sie, welche Themen für Sie in Frage
        kommen könnten und wo Sie diese in FinanzOnline selbst eintragen.
      </Schrifttext>
      <Schrifttext gedaempft>Ihre Antworten bleiben auf Ihrem Gerät.</Schrifttext>
      {angefangen ? (
        <Karte
          titel="Meine Antworten"
          zusatz="Alle Fragen ansehen und Antworten ändern"
          onPress={() => router.push('/uebersicht')}
        />
      ) : null}
      <Karte
        titel="Gut zu wissen"
        zusatz="Was ist die Arbeitnehmerveranlagung, und wie läuft sie ab?"
        onPress={() => router.push('/grundwissen')}
      />
      <Karte
        titel="Wo bekomme ich Hilfe?"
        zusatz="Finanzamt, Arbeiterkammer, Steuerberatung – gezielt für Ihr Anliegen"
        onPress={() => router.push('/hilfe')}
      />
      <Karte
        titel="Erinnerungen"
        zusatz={erinnerungAnzahl(Object.keys(erinnerungen).length)}
        onPress={() => router.push('/erinnerungen')}
      />
      <Karte
        titel="Begriffe erklärt"
        zusatz="Alle Erklärungen aus den Fragen, mit Suche"
        onPress={() => router.push('/begriffe')}
      />
      <Karte
        titel="Wie viel soll die App erklären?"
        zusatz={erfahrung ? `Gewählt: ${ERFAHRUNG_TITEL[erfahrung]}` : 'Noch nicht gewählt'}
        onPress={() => router.push({ pathname: '/erfahrung', params: { aendern: '1' } })}
      />
      <Karte
        titel="Über diese App"
        zusatz="Was die App ist, Ihre Daten, wer dahinter steht"
        onPress={() => router.push('/info')}
      />
    </Bildschirm>
  );
}
