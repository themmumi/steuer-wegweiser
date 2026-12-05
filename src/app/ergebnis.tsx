import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import type { Ton } from '@/design/toene';
import { ERGEBNIS_ABSCHNITTE as ABSCHNITTE } from '@/fragebogen/abschnitte';
import { ergebnis, ergebnisGruppe, kurzCheckHinweise } from '@/fragebogen/logik';
import type { ErgebnisGruppe } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import { AbdeckungsHinweise } from '@/komponenten/AbdeckungsHinweise';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Block } from '@/komponenten/Block';
import type { SymbolName } from '@/komponenten/Karte';
import { Knopf } from '@/komponenten/Knopf';
import { Liste } from '@/komponenten/Liste';
import { PdfKnopf } from '@/komponenten/PdfKnopf';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Farbe und Symbol je Stufe, damit man die Gruppen auf einen Blick unterscheidet. */
const AUSSEHEN: Record<ErgebnisGruppe, { ton: Ton; symbol: SymbolName }> = {
  beachten: { ton: 'hinweis', symbol: 'alert-circle' },
  koennteZutreffen: { ton: 'gut', symbol: 'checkmark-circle' },
  unklar: { ton: 'info', symbol: 'help-circle' },
  trifftNichtZu: { ton: 'ruhig', symbol: 'remove-circle' },
};

function anzahlText(anzahl: number): string {
  return anzahl === 1 ? '1 Thema' : `${anzahl} Themen`;
}

export default function Ergebnis() {
  const router = useRouter();
  const { fragebogen, antworten } = useFragebogen();
  const eintraege = ergebnis(fragebogen, antworten);

  return (
    <Bildschirm
      fuss={
        <>
          <Knopf
            titel="Meine Unterlagen"
            vorleseHinweis="Checkliste zum Abhaken, was Sie bereitlegen können"
            onPress={() => router.push('/checkliste')}
          />
          <Knopf titel="Antworten ändern" art="neben" onPress={() => router.push('/uebersicht')} />
          <PdfKnopf />
        </>
      }>
      <View style={{ gap: Abstand.xs }}>
        <Schrifttext art="titel">Ihr Ergebnis für {fragebogen.steuerjahr}</Schrifttext>
        <Schrifttext gedaempft>
          Das ist eine allgemeine Orientierung und keine Prüfung Ihres persönlichen Falls.
        </Schrifttext>
      </View>
      <AbdeckungsHinweise hinweise={kurzCheckHinweise(fragebogen, antworten)} />

      {ABSCHNITTE.map(({ status, titel, text }) => {
        const themen = eintraege.filter((e) => ergebnisGruppe(e) === status);
        if (themen.length === 0) {
          return null;
        }
        const { ton, symbol } = AUSSEHEN[status];
        return (
          <Block
            key={status}
            titel={titel}
            zahl={anzahlText(themen.length)}
            ton={ton}
            symbol={symbol}
            randlos>
            <View style={{ paddingHorizontal: Abstand.m, paddingTop: Abstand.s }}>
              <Schrifttext art="klein" gedaempft>
                {text}
              </Schrifttext>
            </View>
            <Liste
              eingebettet
              zusatzZeilen={2}
              vorleseHinweis="Öffnet die Erklärung"
              eintraege={themen.map(({ thema }) => ({
                schluessel: thema.id,
                titel: thema.titel,
                zusatz: thema.kurzGesagt,
                onPress: () => router.push({ pathname: '/thema/[id]', params: { id: thema.id } }),
              }))}
            />
          </Block>
        );
      })}

      <Schrifttext art="abschnitt" gedaempft>
        Wie geht es weiter?
      </Schrifttext>
    </Bildschirm>
  );
}
