import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import { abschnittTitel } from '@/fragebogen/abschnitte';
import {
  formularZettel,
  ZETTEL_EINLEITUNG as EINLEITUNG,
  zettelFeldZeile,
  zettelUngeprueftText as ungeprueftText,
  type ZettelFormular,
} from '@/fragebogen/zettel';
import { useFragebogen } from '@/fragebogen/zustand';
import { Abschnitt } from '@/komponenten/Abschnitt';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Block } from '@/komponenten/Block';
import { Knopf } from '@/komponenten/Knopf';
import { Liste } from '@/komponenten/Liste';
import { PdfKnopf } from '@/komponenten/PdfKnopf';
import { Schrifttext } from '@/komponenten/Schrifttext';
import { VorleseKnopf } from '@/komponenten/VorleseKnopf';

/** Alles, was auf dem Zettel zu einem Formular steht, als Text: für Anzeige und Vorlesen gleich. */
function formularTexte(formular: ZettelFormular, steuerjahr: number): string[] {
  return [
    formular.name,
    ...(formular.ungeprueft ? [ungeprueftText(formular, steuerjahr)] : []),
    ...formular.eintraege.flatMap((e) => [
      e.thema.titel,
      ...(e.gruppe === 'beachten' ? [abschnittTitel('beachten')] : []),
      ...e.felder.map((f) => zettelFeldZeile(f, formular, steuerjahr)),
      ...e.hinweise,
    ]),
    ...(formular.beilagen.length > 0
      ? [`Beilagen zum ${formular.name}`, ...formular.beilagen.map((b) => `• ${b}`)]
      : []),
  ];
}

function FormularBlock({ formular, steuerjahr }: { formular: ZettelFormular; steuerjahr: number }) {
  return (
    <Block
      titel={formular.name}
      symbol="document-text-outline"
      ton={formular.ungeprueft ? 'hinweis' : 'neutral'}>
      {formular.ungeprueft ? (
        <Schrifttext style={{ fontWeight: '700' }}>{ungeprueftText(formular, steuerjahr)}</Schrifttext>
      ) : null}
      {formular.eintraege.map((e) => (
        <View key={e.thema.id} style={{ gap: Abstand.xs }}>
          <Schrifttext style={{ fontWeight: '700' }}>{e.thema.titel}</Schrifttext>
          {e.gruppe === 'beachten' ? (
            <Schrifttext art="klein" gedaempft>
              {abschnittTitel('beachten')}
            </Schrifttext>
          ) : null}
          {e.felder.map((f) => (
            <Schrifttext key={f.text}>
              {zettelFeldZeile(f, formular, steuerjahr)}
            </Schrifttext>
          ))}
          {e.hinweise.map((h) => (
            <Schrifttext key={h} gedaempft>
              {h}
            </Schrifttext>
          ))}
        </View>
      ))}
      {formular.beilagen.length > 0 ? (
        <View style={{ gap: Abstand.xs }}>
          <Schrifttext style={{ fontWeight: '700' }}>Beilagen zum {formular.name}</Schrifttext>
          {formular.beilagen.map((b) => (
            <Schrifttext key={b}>• {b}</Schrifttext>
          ))}
        </View>
      ) : null}
    </Block>
  );
}

/**
 * „Mein Formular-Zettel“: die Themen aus dem Ergebnis nach Formular geordnet, mit Kennzahl,
 * Punkt und Beilage. Sagt nur, wo etwas steht – nie, was man einträgt.
 */
export default function Zettel() {
  const router = useRouter();
  const { fragebogen, antworten } = useFragebogen();
  const jahr = fragebogen.steuerjahr;
  const { passend, selbstPruefen, ohneAngabe } = formularZettel(fragebogen, antworten);
  const leer = passend.length === 0 && selbstPruefen.length === 0;
  const stand = [...new Set([...passend, ...selbstPruefen].map((f) => f.stand))].join(', ');

  return (
    <Bildschirm
      fuss={
        <Knopf
          titel="Meine Unterlagen"
          vorleseHinweis="Checkliste zum Abhaken, was Sie bereitlegen können"
          onPress={() => router.push('/checkliste')}
        />
      }>
      <Schrifttext art="titel">Mein Formular-Zettel {jahr}</Schrifttext>
      <VorleseKnopf
        texte={[
          `Mein Formular-Zettel ${jahr}`,
          EINLEITUNG,
          ...passend.flatMap((f) => formularTexte(f, jahr)),
          ...(selbstPruefen.length > 0 ? ['Bitte selbst prüfen'] : []),
          ...selbstPruefen.flatMap((f) => formularTexte(f, jahr)),
        ]}
      />
      <Schrifttext>{EINLEITUNG}</Schrifttext>

      {leer ? (
        <Schrifttext gedaempft>
          Nach Ihren Antworten gibt es kein Thema, zu dem die App eine Stelle im Formular nennt.
        </Schrifttext>
      ) : (
        <Schrifttext art="klein" gedaempft>
          Nach dem {stand}. Punkte und Kennzahlen können sich von Jahr zu Jahr ändern. Die Kennzahl
          ist die Nummer, unter der ein Feld im Formular steht.
        </Schrifttext>
      )}

      {passend.length > 0 ? (
        <Abschnitt titel="Aus Ihrem Ergebnis">
          {passend.map((f) => (
            <FormularBlock key={f.name} formular={f} steuerjahr={jahr} />
          ))}
        </Abschnitt>
      ) : null}

      {selbstPruefen.length > 0 ? (
        <Abschnitt titel="Bitte selbst prüfen">
          <Schrifttext art="klein" gedaempft>
            Hier waren Sie nicht sicher. Lesen Sie zuerst die Erklärung zum Thema.
          </Schrifttext>
          {selbstPruefen.map((f) => (
            <FormularBlock key={f.name} formular={f} steuerjahr={jahr} />
          ))}
        </Abschnitt>
      ) : null}

      {ohneAngabe.length > 0 ? (
        <Abschnitt titel="Ohne Stelle im Formular">
          <Schrifttext art="klein" gedaempft>
            Zu diesen Themen nennt die App keine Stelle im Formular. Die Erklärung sagt, worauf es
            ankommt.
          </Schrifttext>
          <Liste
            vorleseHinweis="Öffnet die Erklärung"
            eintraege={ohneAngabe.map(({ thema }) => ({
              schluessel: thema.id,
              titel: thema.titel,
              onPress: () => router.push({ pathname: '/thema/[id]', params: { id: thema.id } }),
            }))}
          />
        </Abschnitt>
      ) : null}

      {leer ? null : <PdfKnopf />}
    </Bildschirm>
  );
}
