import { useState } from 'react';
import { Linking } from 'react-native';

import type { Erinnerung } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import { zustellung } from '@/speicher/erinnerungen';

import { Abhaken } from './Abhaken';
import { datumText } from './datumText';
import { Hinweisbox } from './Hinweisbox';
import { Knopf } from './Knopf';
import { Schrifttext } from './Schrifttext';

/** Schaltet eine einzelne Erinnerung ein oder aus und sagt, wenn das nicht geht. */
export function ErinnerungSchalter({ erinnerung }: { erinnerung: Erinnerung }) {
  const { erinnerungen, schalteErinnerung } = useFragebogen();
  const [meldung, setMeldung] = useState<'verboten' | 'vorbei' | 'fehler' | null>(null);
  const wann = zustellung(erinnerung);
  const an = Boolean(erinnerungen[erinnerung.id]);

  async function wechsel(neu: boolean) {
    setMeldung(null);
    try {
      const ergebnis = await schalteErinnerung(erinnerung, neu);
      if (ergebnis === 'verboten' || ergebnis === 'vorbei') {
        setMeldung(ergebnis);
      }
    } catch {
      setMeldung('fehler');
    }
  }

  return (
    <>
      {wann <= new Date() && !an ? (
        <Schrifttext gedaempft>Dieser Termin ist schon vorbei.</Schrifttext>
      ) : (
        <Abhaken text={`Am ${datumText(wann)} erinnern`} erledigt={an} onWechsel={wechsel} />
      )}
      {meldung === 'verboten' ? (
        <Hinweisbox titel="Mitteilungen sind für diese App ausgeschaltet">
          <Schrifttext>
            Das lässt sich in den Einstellungen des Handys bei dieser App ändern.
          </Schrifttext>
          <Knopf
            titel="Einstellungen öffnen"
            art="neben"
            onPress={() => void Linking.openSettings()}
          />
        </Hinweisbox>
      ) : null}
      {meldung === 'vorbei' ? (
        <Schrifttext gedaempft>Dieser Termin ist schon vorbei.</Schrifttext>
      ) : null}
      {meldung === 'fehler' ? (
        <Schrifttext>Das hat nicht geklappt. Bitte noch einmal versuchen.</Schrifttext>
      ) : null}
    </>
  );
}
