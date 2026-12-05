import { Linking, StyleSheet, View } from 'react-native';

import { Abstand, Rundung } from '@/design/masse';
import { useFarben } from '@/design/useFarben';
import type { Anlaufstelle } from '@/inhalte/anlaufstellen';

import { Knopf } from './Knopf';
import { Schrifttext } from './Schrifttext';

function datumText(iso: string): string {
  const [j, m, t] = iso.split('-');
  return `${t}.${m}.${j}`;
}

/** Eine Anlaufstelle: was sie tut, für wen, und Knöpfe zum Anrufen oder Öffnen der Seite. */
export function AnlaufstelleKarte({ stelle }: { stelle: Anlaufstelle }) {
  const farben = useFarben();

  return (
    <View style={[styles.karte, { backgroundColor: farben.flaeche, borderColor: farben.rahmenLeise }]}>
      <Schrifttext art="ueberschrift">{stelle.name}</Schrifttext>
      <Schrifttext>{stelle.wasSieTut}</Schrifttext>
      {stelle.fuerWen ? (
        <Schrifttext>
          <Schrifttext style={{ fontWeight: '700' }}>Für wen: </Schrifttext>
          {stelle.fuerWen}
        </Schrifttext>
      ) : null}
      {stelle.voraussetzung ? (
        <Schrifttext>
          <Schrifttext style={{ fontWeight: '700' }}>Vorher nötig: </Schrifttext>
          {stelle.voraussetzung}
        </Schrifttext>
      ) : null}
      {stelle.kontakte.map((kontakt) =>
        kontakt.art === 'telefon' ? (
          <Knopf
            key={kontakt.nummer}
            titel={kontakt.titel}
            art="neben"
            vorleseHinweis="Startet einen Anruf"
            onPress={() => void Linking.openURL(`tel:${kontakt.nummer}`)}
          />
        ) : (
          <Knopf
            key={kontakt.url}
            titel={kontakt.titel}
            art="neben"
            vorleseHinweis="Öffnet die Seite im Browser"
            onPress={() => void Linking.openURL(kontakt.url)}
          />
        ),
      )}
      <Schrifttext art="klein" gedaempft>
        Angaben von der Seite „{stelle.quelle.titel}“, Stand {datumText(stelle.abgleichAm)}. Zeiten
        zur Erreichbarkeit stehen dort.
      </Schrifttext>
    </View>
  );
}

const styles = StyleSheet.create({
  karte: {
    gap: Abstand.s,
    padding: Abstand.m,
    borderRadius: Rundung,
    borderWidth: 1,
  },
});
