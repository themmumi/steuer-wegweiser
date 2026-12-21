import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { erinnerungAusFrist, fristenListe, passendeFristen } from '@/fragebogen/fristen';
import { fuerPfade } from '@/fragebogen/pfade';
import { useFragebogen } from '@/fragebogen/zustand';
import { findeArt } from '@/inhalte/grenzgaengerArten';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Block } from '@/komponenten/Block';
import { DatumEingabe } from '@/komponenten/DatumEingabe';
import { datumText } from '@/komponenten/datumText';
import { ErinnerungSchalter } from '@/komponenten/ErinnerungSchalter';
import { Hinweisbox } from '@/komponenten/Hinweisbox';
import { Knopf } from '@/komponenten/Knopf';
import { Schrifttext } from '@/komponenten/Schrifttext';
import { VorleseKnopf } from '@/komponenten/VorleseKnopf';
import { erinnerungenMoeglich } from '@/speicher/erinnerungen';

/** Heute als JJJJ-MM-TT in Ortszeit. */
function heute(): string {
  const d = new Date();
  const zwei = (zahl: number) => String(zahl).padStart(2, '0');
  return `${d.getFullYear()}-${zwei(d.getMonth() + 1)}-${zwei(d.getDate())}`;
}

/**
 * Fristen für eine Art von Grenzgängern. Eigene Termine und Erinnerungen gibt es
 * nur, wenn die Art zur eigenen Lage passt; sonst ist es eine Seite zum Nachlesen.
 */
export default function GrenzgaengerFristen() {
  const router = useRouter();
  const { art: artId } = useLocalSearchParams<{ art?: string }>();
  const { gesamterFragebogen, lage, pfade, stichtage: eigene, setzeStichtage } = useFragebogen();
  const [aendern, setAendern] = useState(false);

  const art = findeArt(artId);
  const passt = art === undefined || pfade.includes(art.pfad);
  const fragebogen = fuerPfade(gesamterFragebogen, art ? [art.pfad] : pfade);
  const stichtage = passt ? eigene : {};
  const alle = fragebogen.fristen ?? [];
  const fristen = passt ? passendeFristen(alle, lage) : alle;
  const eintraege = fristenListe(fristen, stichtage, fragebogen.steuerjahr);
  const brauchtBeginn = passt && fristen.some((f) => f.bezug.art === 'stichtag');
  const beginn = stichtage.arbeitsbeginn;
  const ohneDatum = passt
    ? 'Dafür fehlt noch der Arbeitsbeginn.'
    : 'Diese Frist läuft ab dem Arbeitsbeginn.';
  const jetzt = heute();

  const vorlesen = eintraege.flatMap(({ frist, datum }) => [
    frist.titel,
    datum ? `Bis ${datumText(datum)}.` : ohneDatum,
    frist.beschreibung,
  ]);

  return (
    <Bildschirm>
      <Schrifttext art="titel">Fristen</Schrifttext>
      <Schrifttext>
        {art ? `${art.titel}: ${art.wer}.` : 'Für alle, die über die Grenze zur Arbeit fahren.'}
      </Schrifttext>

      {eintraege.length > 0 ? (
        <>
          <VorleseKnopf texte={['Fristen', ...vorlesen]} />
          <Hinweisbox titel="Nur zur Orientierung" ton="info" symbol="information-circle-outline">
            <Schrifttext>
              Die App rechnet die Termine nach allgemeinen Regeln aus. Verbindlich ist nur die
              Auskunft der zuständigen Stelle.
            </Schrifttext>
          </Hinweisbox>
        </>
      ) : null}

      {brauchtBeginn ? (
        <Block titel="Mein Arbeitsbeginn" symbol="briefcase-outline">
          {beginn && !aendern ? (
            <>
              <Schrifttext>{datumText(beginn)}</Schrifttext>
              <Knopf titel="Datum ändern" art="neben" onPress={() => setAendern(true)} />
              <Knopf
                titel="Datum entfernen"
                art="link"
                onPress={() => setzeStichtage({})}
              />
            </>
          ) : (
            <>
              <Schrifttext>
                Wann beginnt oder begann Ihre Arbeit im Ausland? Davon hängt ab, bis wann die
                Krankenversicherung zu klären ist. Bei einem Wechsel zählt hier die neue Stelle.
              </Schrifttext>
              <DatumEingabe
                wert={beginn}
                knopf="Datum speichern"
                onSpeichern={(datum) => {
                  setzeStichtage({ arbeitsbeginn: datum });
                  setAendern(false);
                }}
              />
              <Schrifttext art="klein" gedaempft>
                Das Datum bleibt auf Ihrem Gerät.
              </Schrifttext>
            </>
          )}
        </Block>
      ) : null}

      {eintraege.length > 0 ? (
        <Abschnitt titel="Termine">
          {eintraege.map(({ frist, datum }) => {
            const vorbei = datum !== null && datum < jetzt;
            const erinnerung = erinnerungAusFrist(frist, stichtage, fragebogen.steuerjahr);
            return (
              <Block
                key={frist.id}
                titel={frist.titel}
                symbol="calendar-outline"
                ton={datum && !vorbei ? 'info' : 'neutral'}>
                <Schrifttext style={{ fontWeight: '700' }}>
                  {datum === null
                    ? ohneDatum
                    : vorbei
                      ? `War bis ${datumText(datum)}`
                      : `Bis ${datumText(datum)}`}
                </Schrifttext>
                <Schrifttext>{frist.beschreibung}</Schrifttext>
                {vorbei ? (
                  <Schrifttext>
                    Dieser Termin ist vorbei. Was jetzt noch möglich ist, sagt die zuständige
                    Stelle.
                  </Schrifttext>
                ) : null}
                {passt && erinnerungenMoeglich && erinnerung && !vorbei ? (
                  <ErinnerungSchalter erinnerung={erinnerung} />
                ) : null}
                {frist.belegtIn.map((id) => (
                  <Knopf
                    key={id}
                    titel="Mehr dazu lesen"
                    art="link"
                    onPress={() =>
                      router.push({ pathname: '/grundwissen/[id]', params: { id } })
                    }
                  />
                ))}
              </Block>
            );
          })}
        </Abschnitt>
      ) : null}

    </Bildschirm>
  );
}
