import { useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import { Abstand, Rundung } from '@/design/masse';
import { useFarben } from '@/design/useFarben';
import { begriffe, sucheBegriffe } from '@/fragebogen/begriffe';
import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Knopf } from '@/komponenten/Knopf';
import { Schrifttext } from '@/komponenten/Schrifttext';
import { Suchfeld } from '@/komponenten/Suchfeld';

/** Lexikon: alle Erklärungen hinter „Was heißt das?“ an einem Ort, mit Suche. */
export default function Begriffe() {
  const { fragebogen } = useFragebogen();
  const farben = useFarben();
  const [suche, setSuche] = useState('');
  const alle = begriffe(fragebogen);
  const treffer = sucheBegriffe(alle, suche);

  return (
    <Bildschirm>
      <Schrifttext art="titel">Begriffe erklärt</Schrifttext>
      <Schrifttext>
        Hier stehen wichtige Grundbegriffe und alle Erklärungen aus den Fragen an einem Ort. Die
        Suche läuft nur auf diesem Gerät.
      </Schrifttext>
      <Suchfeld wert={suche} onAenderung={setSuche} platzhalter="Begriff suchen" />
      <Schrifttext gedaempft accessibilityLiveRegion="polite">
        {treffer.length === alle.length
          ? `${alle.length} Begriffe`
          : treffer.length === 0
            ? 'Dazu gibt es keine Erklärung. Versuchen Sie ein anderes Wort.'
            : `${treffer.length} von ${alle.length} Begriffen`}
      </Schrifttext>

      {treffer.map((eintrag) => (
        <View
          key={`${eintrag.bereich}|${eintrag.begriff}`}
          style={[styles.eintrag, { backgroundColor: farben.flaeche, borderColor: farben.rahmenLeise }]}>
          <Schrifttext art="ueberschrift">{eintrag.begriff}</Schrifttext>
          <Schrifttext>{eintrag.text}</Schrifttext>
          {eintrag.frage ? (
            <Schrifttext art="klein" gedaempft>
              {eintrag.bereich} · Bei der Frage: „{eintrag.frage}“
            </Schrifttext>
          ) : (
            <Schrifttext art="klein" gedaempft>
              {eintrag.bereich}
            </Schrifttext>
          )}
          {eintrag.quellen?.map((q) => (
            <Knopf
              key={q.url}
              art="link"
              titel={`Quelle: ${q.titel}`}
              onPress={() => Linking.openURL(q.url)}
              vorleseHinweis="Öffnet die amtliche Seite im Browser"
            />
          ))}
        </View>
      ))}
    </Bildschirm>
  );
}

const styles = StyleSheet.create({
  eintrag: {
    gap: Abstand.s,
    padding: Abstand.m,
    borderRadius: Rundung,
    borderWidth: 1,
  },
});
