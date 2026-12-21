import { useRouter } from 'expo-router';

import { erinnerungAusFrist, passendeFristen } from '@/fragebogen/fristen';
import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Block } from '@/komponenten/Block';
import { ErinnerungSchalter } from '@/komponenten/ErinnerungSchalter';
import { Hinweisbox } from '@/komponenten/Hinweisbox';
import { Karte } from '@/komponenten/Karte';
import { Schrifttext } from '@/komponenten/Schrifttext';
import { erinnerungenMoeglich } from '@/speicher/erinnerungen';

/** Erinnerungen ein- und ausschalten – jede einzeln, jede kommt genau einmal. */
export default function Erinnerungen() {
  const router = useRouter();
  const { fragebogen, gesamterFragebogen, lage, stichtage, erinnerungen } = useFragebogen();

  // Eingeschaltete bleiben sichtbar, auch wenn sie nicht mehr zur Lage passen – sonst
  // könnte man sie nicht mehr ausschalten.
  const passend = new Set([
    ...fragebogen.erinnerungen.map((e) => e.id),
    ...passendeFristen(fragebogen.fristen ?? [], lage).map((f) => `frist-${f.id}`),
  ]);
  const ausFristen = (gesamterFragebogen.fristen ?? []).flatMap(
    (f) => erinnerungAusFrist(f, stichtage, gesamterFragebogen.steuerjahr) ?? [],
  );
  const gezeigte = [...gesamterFragebogen.erinnerungen, ...ausFristen].filter(
    (e) => passend.has(e.id) || Boolean(erinnerungen[e.id]),
  );
  const titelVon = (id: string) =>
    gesamterFragebogen.grundwissen.find((a) => a.id === id)?.titel ?? id;

  return (
    <Bildschirm>
      <Schrifttext art="titel">Erinnerungen</Schrifttext>
      <Schrifttext>
        Viele schalten Benachrichtigungen aus, und das verstehen wir. Diese App schickt nur die
        Erinnerungen, die Sie hier selbst einschalten. Jede kommt genau einmal, an einem Termin,
        der rund um das Steuerjahr {fragebogen.steuerjahr} wichtig ist.
      </Schrifttext>
      <Hinweisbox titel="Was Sie nie bekommen" ton="info" symbol="shield-checkmark-outline">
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
        gezeigte.map((erinnerung) => (
          <Block key={erinnerung.id} titel={erinnerung.titel} symbol="alarm-outline">
            <Schrifttext>{erinnerung.beschreibung}</Schrifttext>
            <ErinnerungSchalter erinnerung={erinnerung} />
            {erinnerung.belegtIn.map((id) => (
              <Karte
                key={id}
                titel={`Mehr dazu: ${titelVon(id)}`}
                onPress={() => router.push({ pathname: '/grundwissen/[id]', params: { id } })}
              />
            ))}
          </Block>
        ))
      )}
    </Bildschirm>
  );
}
