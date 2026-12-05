import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import type { Erfahrung as ErfahrungWert } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import { Auswahl } from '@/komponenten/Auswahl';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { ERFAHRUNG_TITEL, ERFAHRUNG_WIRKUNG as BESCHREIBUNG } from '@/komponenten/erfahrungTexte';
import { Knopf } from '@/komponenten/Knopf';
import { Schrifttext } from '@/komponenten/Schrifttext';

const OPTIONEN = (['neu', 'etwas', 'profi'] as const).map((wert) => ({
  wert,
  titel: ERFAHRUNG_TITEL[wert],
  zusatz: BESCHREIBUNG[wert],
}));

/**
 * Fragt, wie viel Erfahrung jemand hat. Das ändert nur, wie viel die App von
 * sich aus erklärt – nie die Fragen oder das Ergebnis.
 * Mit `aendern=1` (aus dem Hauptmenü) geht es danach zurück ins Hauptmenü.
 */
export default function Erfahrung() {
  const router = useRouter();
  const { aendern } = useLocalSearchParams<{ aendern?: string }>();
  const { erfahrung, setzeErfahrung } = useFragebogen();
  const [auswahl, setAuswahl] = useState<ErfahrungWert | undefined>(erfahrung ?? undefined);

  const weiter = () => {
    if (!auswahl) {
      return;
    }
    setzeErfahrung(auswahl);
    if (aendern) {
      router.dismissTo('/');
    } else if (auswahl === 'neu') {
      router.push({ pathname: '/grundwissen/[id]', params: { id: 'was', einstieg: '1' } });
    } else {
      router.push('/kurzcheck');
    }
  };

  return (
    <Bildschirm>
      <Schrifttext art="titel">
        Haben Sie schon einmal eine Arbeitnehmerveranlagung gemacht?
      </Schrifttext>
      <Schrifttext>
        Davon hängt nur ab, wie viel die App von sich aus erklärt. Die Fragen und das Ergebnis
        bleiben gleich.
      </Schrifttext>
      <Auswahl optionen={OPTIONEN} gewaehlt={auswahl} onWahl={setAuswahl} />
      <Knopf
        titel={aendern ? 'Speichern' : 'Weiter'}
        deaktiviert={!auswahl}
        vorleseHinweis={auswahl ? undefined : 'Bitte zuerst eine Antwort wählen'}
        onPress={weiter}
      />
      <Schrifttext art="klein" gedaempft>
        Sie können das jederzeit im Hauptmenü unter „Einstellungen“ ändern.
      </Schrifttext>
    </Bildschirm>
  );
}
