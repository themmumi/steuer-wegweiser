import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import { ERGEBNIS_ABSCHNITTE as ABSCHNITTE } from '@/fragebogen/abschnitte';
import { ergebnis, ergebnisGruppe, kurzCheckHinweise } from '@/fragebogen/logik';
import { useFragebogen } from '@/fragebogen/zustand';
import { AbdeckungsHinweise } from '@/komponenten/AbdeckungsHinweise';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Karte } from '@/komponenten/Karte';
import { Knopf } from '@/komponenten/Knopf';
import { PdfKnopf } from '@/komponenten/PdfKnopf';
import { Schrifttext } from '@/komponenten/Schrifttext';

export default function Ergebnis() {
  const router = useRouter();
  const { fragebogen, antworten, zuruecksetzen } = useFragebogen();
  const eintraege = ergebnis(fragebogen, antworten);

  return (
    <Bildschirm
      fuss={
        <View style={{ gap: Abstand.s }}>
          <Knopf titel="Antworten ändern" art="neben" onPress={() => router.push('/uebersicht')} />
          <Knopf
            titel="Neu anfangen"
            art="link"
            vorleseHinweis="Löscht alle Antworten"
            onPress={() => {
              zuruecksetzen();
              router.dismissTo('/');
            }}
          />
        </View>
      }>
      <Schrifttext art="titel">Ihr Ergebnis für {fragebogen.steuerjahr}</Schrifttext>
      <Schrifttext gedaempft>
        Das ist eine allgemeine Orientierung und keine Prüfung Ihres persönlichen Falls.
      </Schrifttext>
      <AbdeckungsHinweise hinweise={kurzCheckHinweise(fragebogen, antworten)} />

      {ABSCHNITTE.map(({ status, titel, text }) => {
        const themen = eintraege.filter((e) => ergebnisGruppe(e) === status);
        if (themen.length === 0) {
          return null;
        }
        return (
          <View key={status} style={{ gap: Abstand.m }}>
            <Schrifttext art="ueberschrift">{titel}</Schrifttext>
            <Schrifttext>{text}</Schrifttext>
            {themen.map(({ thema }) => (
              <Karte
                key={thema.id}
                titel={thema.titel}
                onPress={() => router.push({ pathname: '/thema/[id]', params: { id: thema.id } })}
              />
            ))}
          </View>
        );
      })}

      <View style={{ gap: Abstand.m }}>
        <Schrifttext art="ueberschrift">Wie geht es weiter?</Schrifttext>
        <Karte
          titel="Meine Unterlagen"
          zusatz="Checkliste zum Abhaken: was Sie für Ihre Themen bereitlegen können"
          onPress={() => router.push('/checkliste')}
        />
        <PdfKnopf />
        <Karte
          titel="Wo bekomme ich Hilfe?"
          zusatz="Wer bei Ihrer Frage weiterhilft, mit Telefonnummer"
          onPress={() => router.push('/hilfe')}
        />
        <Karte
          titel="Erinnerungen"
          zusatz="Zum Beispiel, wenn der Lohnzettel beim Finanzamt sein sollte"
          onPress={() => router.push('/erinnerungen')}
        />
        <Karte
          titel="Gut zu wissen"
          zusatz="Wie und bis wann die Arbeitnehmerveranlagung geht"
          onPress={() => router.push('/grundwissen')}
        />
        <Karte
          titel="Begriffe erklärt"
          zusatz="Alle Erklärungen aus den Fragen, mit Suche"
          onPress={() => router.push('/begriffe')}
        />
        <Karte
          titel="Über diese App"
          zusatz="Was dieses Ergebnis bedeutet und was nicht"
          onPress={() => router.push('/info')}
        />
      </View>
    </Bildschirm>
  );
}
