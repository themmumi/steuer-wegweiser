import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Linking, View } from 'react-native';

import { Abstand } from '@/design/masse';
import type { Erinnerung } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import { Abhaken } from '@/komponenten/Abhaken';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Hinweisbox } from '@/komponenten/Hinweisbox';
import { Karte } from '@/komponenten/Karte';
import { Knopf } from '@/komponenten/Knopf';
import { Schrifttext } from '@/komponenten/Schrifttext';
import { erinnerungenMoeglich, zustellung } from '@/speicher/erinnerungen';

type Meldung = { erinnerungId: string; art: 'verboten' | 'vorbei' | 'fehler' } | null;

function datumText(datum: Date): string {
  return datum.toLocaleDateString('de-AT', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Erinnerungen ein- und ausschalten – jede einzeln, jede kommt genau einmal. */
export default function Erinnerungen() {
  const router = useRouter();
  const { fragebogen, erinnerungen, schalteErinnerung } = useFragebogen();
  const [meldung, setMeldung] = useState<Meldung>(null);
  const jetzt = new Date();

  async function wechsel(erinnerung: Erinnerung, an: boolean) {
    setMeldung(null);
    try {
      const ergebnis = await schalteErinnerung(erinnerung, an);
      if (ergebnis === 'verboten' || ergebnis === 'vorbei') {
        setMeldung({ erinnerungId: erinnerung.id, art: ergebnis });
      }
    } catch {
      setMeldung({ erinnerungId: erinnerung.id, art: 'fehler' });
    }
  }

  const titelVon = (id: string) => fragebogen.grundwissen.find((a) => a.id === id)?.titel ?? id;

  return (
    <Bildschirm>
      <Schrifttext art="titel">Erinnerungen</Schrifttext>
      <Schrifttext>
        Viele schalten Benachrichtigungen aus, und das verstehen wir. Diese App schickt nur die
        Erinnerungen, die Sie hier selbst einschalten. Jede kommt genau einmal, an einem Termin,
        der für die Arbeitnehmerveranlagung {fragebogen.steuerjahr} wichtig ist.
      </Schrifttext>
      <Hinweisbox titel="Was Sie nie bekommen">
        <Schrifttext>
          Keine Werbung, keine Tipps, keine Aufforderung, die App zu öffnen. Die Erinnerungen werden
          nur auf diesem Gerät geplant; es gibt keinen Server, der sie verschickt.
        </Schrifttext>
      </Hinweisbox>

      {!erinnerungenMoeglich ? (
        <Schrifttext>
          Erinnerungen gehen nur in der App auf dem Handy oder Tablet, nicht im Browser.
        </Schrifttext>
      ) : (
        fragebogen.erinnerungen.map((erinnerung) => {
          const wann = zustellung(erinnerung);
          const vorbei = wann <= jetzt;
          const an = Boolean(erinnerungen[erinnerung.id]);
          const fehler = meldung?.erinnerungId === erinnerung.id ? meldung.art : null;
          return (
            <View key={erinnerung.id} style={{ gap: Abstand.s }}>
              <Schrifttext art="ueberschrift">{erinnerung.titel}</Schrifttext>
              <Schrifttext>{erinnerung.beschreibung}</Schrifttext>
              {vorbei && !an ? (
                <Schrifttext gedaempft>Dieser Termin ist schon vorbei.</Schrifttext>
              ) : (
                <Abhaken
                  text={`Am ${datumText(wann)} erinnern`}
                  erledigt={an}
                  onWechsel={(neu) => wechsel(erinnerung, neu)}
                />
              )}
              {fehler === 'verboten' ? (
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
              {fehler === 'vorbei' ? (
                <Schrifttext gedaempft>Dieser Termin ist schon vorbei.</Schrifttext>
              ) : null}
              {fehler === 'fehler' ? (
                <Schrifttext>Das hat nicht geklappt. Bitte noch einmal versuchen.</Schrifttext>
              ) : null}
              {erinnerung.belegtIn.map((id) => (
                <Karte
                  key={id}
                  titel={`Mehr dazu: ${titelVon(id)}`}
                  onPress={() =>
                    router.push({ pathname: '/grundwissen/[id]', params: { id } })
                  }
                />
              ))}
            </View>
          );
        })
      )}
    </Bildschirm>
  );
}
