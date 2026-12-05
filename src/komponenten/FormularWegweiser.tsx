import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import type { FormularFeld, FormularHinweis } from '@/fragebogen/typen';

import { Schrifttext } from './Schrifttext';

type Props = {
  imFormular: FormularHinweis | null;
  finanzOnline: readonly string[] | null;
};

function feldText(feld: FormularFeld): string {
  const nummern = [
    feld.kennzahl ? `Kennzahl ${feld.kennzahl}` : null,
    feld.punkt ? `Punkt ${feld.punkt}` : null,
  ].filter(Boolean);
  return nummern.length > 0 ? `${nummern.join(', ')}: ${feld.bezeichnung}` : feld.bezeichnung;
}

/** Sagt, wo ein Thema im Formular steht – nie, was man eintragen soll. */
export function FormularWegweiser({ imFormular, finanzOnline }: Props) {
  return (
    <View style={{ gap: Abstand.m }}>
      <Schrifttext art="ueberschrift">Wo steht das in der Erklärung?</Schrifttext>

      {imFormular ? (
        <>
          <Schrifttext gedaempft>
            Nach dem {imFormular.stand}. Punkte und Kennzahlen können sich von Jahr zu Jahr ändern.
            Die Kennzahl ist die Nummer, unter der ein Feld im Formular steht.
          </Schrifttext>
          {imFormular.felder.map((feld) => (
            <Schrifttext key={feldText(feld)}>• {feldText(feld)}</Schrifttext>
          ))}
          {imFormular.beilagen.length > 0 ? (
            <>
              <Schrifttext style={{ fontWeight: '700' }}>Beilagen zum Formular L 1</Schrifttext>
              {imFormular.beilagen.map((beilage) => (
                <Schrifttext key={beilage}>• {beilage}</Schrifttext>
              ))}
            </>
          ) : null}
          {imFormular.hinweise.map((hinweis) => (
            <Schrifttext key={hinweis}>{hinweis}</Schrifttext>
          ))}
        </>
      ) : (
        <Schrifttext gedaempft>Wo das im Formular steht, wird noch ergänzt.</Schrifttext>
      )}

      {finanzOnline ? (
        finanzOnline.map((schritt, nr) => (
          <Schrifttext key={schritt}>
            {nr + 1}. {schritt}
          </Schrifttext>
        ))
      ) : (
        <Schrifttext gedaempft>Der Weg durch FinanzOnline wird noch ergänzt.</Schrifttext>
      )}
    </View>
  );
}
