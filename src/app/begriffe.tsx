import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { Abstand, MindestTippHoehe, Rundung } from '@/design/masse';
import { useFarben } from '@/design/useFarben';
import { begriffe, sucheBegriffe } from '@/fragebogen/begriffe';
import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Knopf } from '@/komponenten/Knopf';
import { Schrifttext } from '@/komponenten/Schrifttext';
import { Suchfeld } from '@/komponenten/Suchfeld';

/**
 * Lexikon: alle Erklärungen hinter „Was heißt das?“ an einem Ort, mit Suche.
 * Die Begriffe stehen als Liste; ein Tipp klappt die Erklärung auf.
 */
export default function Begriffe() {
  const { fragebogen } = useFragebogen();
  const farben = useFarben();
  const [suche, setSuche] = useState('');
  const [offen, setOffen] = useState<Set<string>>(new Set());
  const alle = begriffe(fragebogen);
  const treffer = sucheBegriffe(alle, suche);
  // Bei einer Suche stehen die Treffer gleich aufgeklappt da.
  const suchtGerade = suche.trim().length > 0;

  const umschalten = (schluessel: string) => {
    const neu = new Set(offen);
    if (neu.has(schluessel)) {
      neu.delete(schluessel);
    } else {
      neu.add(schluessel);
    }
    setOffen(neu);
  };

  return (
    <Bildschirm>
      <Schrifttext art="titel">Begriffe erklärt</Schrifttext>
      <Schrifttext>
        Wichtige Grundbegriffe und alle Erklärungen aus den Fragen. Tippen Sie auf einen Begriff.
      </Schrifttext>
      <Suchfeld wert={suche} onAenderung={setSuche} platzhalter="Begriff suchen" />
      <Schrifttext art="klein" gedaempft accessibilityLiveRegion="polite">
        {treffer.length === alle.length
          ? `${alle.length} Begriffe · Die Suche läuft nur auf diesem Gerät.`
          : treffer.length === 0
            ? 'Dazu gibt es keine Erklärung. Versuchen Sie ein anderes Wort.'
            : `${treffer.length} von ${alle.length} Begriffen`}
      </Schrifttext>

      {treffer.length > 0 ? (
        <View style={[styles.liste, { backgroundColor: farben.flaeche, borderColor: farben.rahmenLeise }]}>
          {treffer.map((eintrag, i) => {
            const schluessel = `${eintrag.bereich}|${eintrag.begriff}`;
            const aufgeklappt = suchtGerade || offen.has(schluessel);
            return (
              <View
                key={schluessel}
                style={i > 0 ? [styles.trenner, { borderTopColor: farben.rahmenLeise }] : null}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={eintrag.begriff}
                  accessibilityState={{ expanded: aufgeklappt }}
                  accessibilityHint={aufgeklappt ? 'Erklärung schließen' : 'Erklärung öffnen'}
                  onPress={() => umschalten(schluessel)}
                  style={({ pressed }) => [styles.zeile, { opacity: pressed ? 0.7 : 1 }]}>
                  <View style={{ flex: 1 }}>
                    <Schrifttext style={styles.begriff}>{eintrag.begriff}</Schrifttext>
                    <Schrifttext art="klein" gedaempft>
                      {eintrag.bereich}
                    </Schrifttext>
                  </View>
                  <Ionicons
                    name={aufgeklappt ? 'chevron-up' : 'chevron-down'}
                    size={22}
                    color={farben.akzent}
                  />
                </Pressable>
                {aufgeklappt ? (
                  <View style={styles.erklaerung}>
                    <Schrifttext>{eintrag.text}</Schrifttext>
                    {eintrag.frage ? (
                      <Schrifttext art="klein" gedaempft>
                        Bei der Frage: „{eintrag.frage}“
                      </Schrifttext>
                  ) : null}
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
              ) : null}
            </View>
          );
        })}
      </View>
      ) : null}
    </Bildschirm>
  );
}

const styles = StyleSheet.create({
  liste: {
    borderRadius: Rundung,
    borderWidth: 1,
    overflow: 'hidden',
  },
  trenner: {
    borderTopWidth: 1,
  },
  zeile: {
    minHeight: MindestTippHoehe,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Abstand.m,
    paddingVertical: Abstand.s,
    paddingHorizontal: Abstand.m,
  },
  begriff: {
    fontWeight: '700',
  },
  erklaerung: {
    gap: Abstand.s,
    paddingHorizontal: Abstand.m,
    paddingBottom: Abstand.m,
  },
});
