import { useRouter } from 'expo-router';

import { checkliste } from '@/fragebogen/logik';
import type { ErgebnisGruppe } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import { Abhaken } from '@/komponenten/Abhaken';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Block } from '@/komponenten/Block';
import { Liste } from '@/komponenten/Liste';
import { PdfKnopf } from '@/komponenten/PdfKnopf';
import { Schrifttext } from '@/komponenten/Schrifttext';
import { fotosMoeglich } from '@/speicher/belegfotos';

function anzahlText(anzahl: number): string {
  if (anzahl === 0) {
    return 'Noch keine Fotos';
  }
  return anzahl === 1 ? '1 Foto' : `${anzahl} Fotos`;
}

const ZUSATZ: Partial<Record<ErgebnisGruppe, string>> = {
  beachten: 'Das sollten Sie beachten',
  unklar: 'Bitte selbst prüfen',
};

/**
 * Unterlagen-Checkliste: die Belege aller Themen aus dem Ergebnis zum Abhaken.
 * Die Haken bleiben auf dem Gerät.
 */
export default function Checkliste() {
  const router = useRouter();
  const { fragebogen, gesamterFragebogen, antworten, abgehakt, hakeAb, belegFotos } = useFragebogen();
  const gruppen = checkliste(fragebogen, antworten);
  const alle = gruppen.flatMap((g) => g.punkte);
  const erledigt = alle.filter((p) => abgehakt.has(p.id)).length;
  // Fotos zu Themen, die nach den Antworten nicht mehr in der Liste stehen, gehen nicht verloren.
  const inListe = new Set(gruppen.map((g) => g.thema.id));
  const weitereFotos = gesamterFragebogen.themen.filter(
    (t) => !inListe.has(t.id) && (belegFotos[t.id]?.length ?? 0) > 0,
  );
  const zeigeFotos = (themaId: string) =>
    router.push({ pathname: '/belege/[thema]', params: { thema: themaId } });

  return (
    <Bildschirm>
      <Schrifttext art="titel">Meine Unterlagen</Schrifttext>
      {alle.length === 0 ? (
        <Schrifttext>Nach Ihren Antworten gibt es hier nichts bereitzulegen.</Schrifttext>
      ) : (
        <>
          <Schrifttext>
            Das sind die Unterlagen zu den Themen aus Ihrem Ergebnis. Haken Sie ab, was Sie schon
            bereitgelegt haben.
          </Schrifttext>
          <Schrifttext gedaempft>
            Erledigt: {erledigt} von {alle.length}. Die Haken bleiben nur auf diesem Gerät.
          </Schrifttext>
          {fotosMoeglich ? (
            <Schrifttext gedaempft>
              Zu jedem Thema können Sie Fotos von Belegen ablegen. Auch sie bleiben nur auf diesem
              Gerät.
            </Schrifttext>
          ) : (
            <Schrifttext gedaempft>
              Fotos von Belegen lassen sich nur in der App auf dem Handy oder Tablet ablegen.
            </Schrifttext>
          )}
        </>
      )}

      {gruppen.map(({ thema, gruppe, punkte }) => (
        <Block
          key={thema.id}
          titel={thema.titel}
          ton={gruppe === 'beachten' ? 'hinweis' : 'neutral'}
          symbol="folder-open-outline"
          zahl={`${punkte.filter((p) => abgehakt.has(p.id)).length} von ${punkte.length}`}>
          {ZUSATZ[gruppe] ? (
            <Schrifttext art="klein" gedaempft>
              {ZUSATZ[gruppe]}
            </Schrifttext>
          ) : null}
          {punkte.map((punkt) => (
            <Abhaken
              key={punkt.id}
              text={punkt.text}
              erledigt={abgehakt.has(punkt.id)}
              onWechsel={(neu) => hakeAb(punkt.id, neu)}
            />
          ))}
          <Liste
            eintraege={[
              ...(fotosMoeglich
                ? [
                    {
                      schluessel: 'fotos',
                      symbol: 'camera-outline' as const,
                      titel: 'Fotos von Belegen',
                      zusatz: anzahlText(belegFotos[thema.id]?.length ?? 0),
                      onPress: () => zeigeFotos(thema.id),
                    },
                  ]
                : []),
              {
                schluessel: 'erklaerung',
                symbol: 'document-text-outline',
                titel: 'Erklärung zum Thema',
                onPress: () => router.push({ pathname: '/thema/[id]', params: { id: thema.id } }),
              },
            ]}
          />
        </Block>
      ))}

      {weitereFotos.length > 0 ? (
        <Abschnitt titel="Fotos zu weiteren Themen">
          <Schrifttext art="klein" gedaempft>
            Diese Themen stehen nach Ihren jetzigen Antworten nicht mehr in der Liste. Die Fotos
            sind noch da.
          </Schrifttext>
          <Liste
            eintraege={weitereFotos.map((t) => ({
              schluessel: t.id,
              symbol: 'camera-outline' as const,
              titel: t.titel,
              zusatz: anzahlText(belegFotos[t.id]?.length ?? 0),
              onPress: () => zeigeFotos(t.id),
            }))}
          />
        </Abschnitt>
      ) : null}

      {alle.length > 0 ? <PdfKnopf /> : null}
    </Bildschirm>
  );
}
