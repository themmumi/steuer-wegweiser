import { useLocalSearchParams, useRouter } from 'expo-router';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import type { Erfahrung as ErfahrungWert } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { ERFAHRUNG_TITEL, ERFAHRUNG_WIRKUNG as BESCHREIBUNG } from '@/komponenten/erfahrungTexte';
import { Knopf } from '@/komponenten/Knopf';
import { Schrifttext } from '@/komponenten/Schrifttext';

/**
 * Fragt, wie viel Erfahrung jemand hat. Das ändert nur, wie viel die App von
 * sich aus erklärt – nie die Fragen oder das Ergebnis.
 * Mit `aendern=1` (vom Startbildschirm) geht es danach zurück zum Start.
 */
export default function Erfahrung() {
  const router = useRouter();
  const { aendern } = useLocalSearchParams<{ aendern?: string }>();
  const { erfahrung, setzeErfahrung } = useFragebogen();

  const waehle = (wert: ErfahrungWert) => {
    setzeErfahrung(wert);
    if (aendern) {
      router.dismissTo('/');
    } else if (wert === 'neu') {
      router.push({ pathname: '/grundwissen/[id]', params: { id: 'was', einstieg: '1' } });
    } else {
      router.push('/kurzcheck');
    }
  };

  return (
    <Bildschirm
      fuss={
        <View style={{ gap: Abstand.s }}>
          {(['neu', 'etwas', 'profi'] as const).map((wert) => (
            <Knopf
              key={wert}
              titel={ERFAHRUNG_TITEL[wert]}
              art={erfahrung === wert ? 'haupt' : 'neben'}
              vorleseHinweis={BESCHREIBUNG[wert]}
              onPress={() => waehle(wert)}
            />
          ))}
        </View>
      }>
      <Schrifttext art="titel">
        Haben Sie schon einmal eine Arbeitnehmerveranlagung gemacht?
      </Schrifttext>
      <Schrifttext>
        Davon hängt nur ab, wie viel die App von sich aus erklärt. Die Fragen und das Ergebnis
        bleiben gleich.
      </Schrifttext>
      {(['neu', 'etwas', 'profi'] as const).map((wert) => (
        <Schrifttext key={wert} gedaempft>
          {ERFAHRUNG_TITEL[wert]}: {BESCHREIBUNG[wert]}
        </Schrifttext>
      ))}
      <Schrifttext gedaempft>Sie können das jederzeit auf dem Startbildschirm ändern.</Schrifttext>
    </Bildschirm>
  );
}
