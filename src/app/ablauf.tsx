import { useRouter } from 'expo-router';

import type { AblaufSchritt } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Block } from '@/komponenten/Block';
import { Hinweisbox } from '@/komponenten/Hinweisbox';
import { Knopf } from '@/komponenten/Knopf';
import { Liste } from '@/komponenten/Liste';
import { Schrifttext } from '@/komponenten/Schrifttext';
import { VorleseKnopf } from '@/komponenten/VorleseKnopf';

const EINLEITUNG =
  'Hier steht, wie es nach dem Ergebnis allgemein abläuft. Die App selbst schickt nichts ans Finanzamt.';

const SEITEN = {
  unterlagen: { titel: 'Meine Unterlagen öffnen', pfad: '/checkliste' },
  zettel: { titel: 'Mein Formular-Zettel öffnen', pfad: '/zettel' },
  fristen: { titel: 'Fristen ansehen', pfad: '/grenzgaenger/fristen' },
} as const satisfies Record<NonNullable<AblaufSchritt['seite']>, { titel: string; pfad: string }>;

/** „So geht es weiter“: die Schritte vom Ergebnis bis zum Finanzamt, passend zur Lage. */
export default function Ablauf() {
  const router = useRouter();
  const { fragebogen } = useFragebogen();
  const ablaeufe = fragebogen.ablaeufe ?? [];
  const belege = new Set(ablaeufe.flatMap((a) => a.schritte.flatMap((s) => s.belegtIn)));
  const texte = fragebogen.grundwissen.filter((g) => belege.has(g.id));

  return (
    <Bildschirm>
      <Schrifttext art="titel">So geht es weiter</Schrifttext>
      <VorleseKnopf
        texte={[
          'So geht es weiter',
          EINLEITUNG,
          ...ablaeufe.flatMap((a) => [
            a.titel,
            ...a.schritte.map((s, i) => `Schritt ${i + 1}: ${s.titel}. ${s.text}`),
          ]),
        ]}
      />
      <Schrifttext>{EINLEITUNG}</Schrifttext>

      {ablaeufe.map((ablauf) => (
        <Abschnitt key={ablauf.id} titel={ablauf.titel}>
          {ablauf.schritte.map(({ titel, text, seite }, i) => (
            <Block key={titel} titel={`${i + 1}. ${titel}`} ton="info">
              <Schrifttext>{text}</Schrifttext>
              {seite ? (
                <Knopf
                  titel={SEITEN[seite].titel}
                  art="link"
                  onPress={() => router.push(SEITEN[seite].pfad)}
                />
              ) : null}
            </Block>
          ))}
        </Abschnitt>
      ))}

      {texte.some((t) => t.geprueftAm === null) ? (
        <Hinweisbox titel="Entwurf" symbol="construct-outline">
          <Schrifttext>
            Eine Fachperson hat diesen Ablauf noch nicht geprüft. Er fasst die Texte unten zusammen;
            dort stehen auch die amtlichen Quellen.
          </Schrifttext>
        </Hinweisbox>
      ) : null}

      {texte.length > 0 ? (
        <Abschnitt titel="Genauer nachlesen">
          <Liste
            vorleseHinweis="Öffnet den Text"
            eintraege={texte.map(({ id, titel }) => ({
              schluessel: id,
              titel,
              onPress: () => router.push({ pathname: '/grundwissen/[id]', params: { id } }),
            }))}
          />
        </Abschnitt>
      ) : null}
    </Bildschirm>
  );
}
