import type { FormularFeld, FormularHinweis } from '@/fragebogen/typen';

import { Block } from './Block';
import { Schrifttext } from './Schrifttext';

type Props = {
  /** Alle Formulare zum Thema; leer, solange nichts belegt ist. */
  formulare: readonly FormularHinweis[];
  finanzOnline: readonly string[] | null;
};

function feldText(feld: FormularFeld): string {
  const nummern = [
    feld.kennzahl ? `Kennzahl ${feld.kennzahl}` : null,
    feld.punkt ? `Punkt ${feld.punkt}` : null,
  ].filter(Boolean);
  return nummern.length > 0 ? `${nummern.join(', ')}: ${feld.bezeichnung}` : feld.bezeichnung;
}

/** „Formular L 1 für 2025“ → „Formular L 1“ */
function formularName(stand: string): string {
  return stand.replace(/ für \d{4}$/, '');
}

function FormularAngaben({ angaben, mitTitel }: { angaben: FormularHinweis; mitTitel: boolean }) {
  return (
    <>
      {mitTitel ? (
        <Schrifttext style={{ fontWeight: '700' }}>{formularName(angaben.stand)}</Schrifttext>
      ) : null}
      {angaben.felder.map((feld) => (
        <Schrifttext key={feldText(feld)}>• {feldText(feld)}</Schrifttext>
      ))}
      {angaben.beilagen.length > 0 ? (
        <>
          <Schrifttext style={{ fontWeight: '700' }}>
            Beilagen zum {formularName(angaben.stand)}
          </Schrifttext>
          {angaben.beilagen.map((beilage) => (
            <Schrifttext key={beilage}>• {beilage}</Schrifttext>
          ))}
        </>
      ) : null}
      {angaben.hinweise.map((hinweis) => (
        <Schrifttext key={hinweis}>{hinweis}</Schrifttext>
      ))}
    </>
  );
}

/** Sagt, wo ein Thema in den Formularen steht – nie, was man eintragen soll. */
export function FormularWegweiser({ formulare, finanzOnline }: Props) {
  return (
    <Block titel="Wo steht das in der Erklärung?" symbol="navigate-outline">
      {formulare.length > 0 ? (
        <>
          {formulare.map((angaben) => (
            <FormularAngaben
              key={angaben.stand}
              angaben={angaben}
              mitTitel={formulare.length > 1}
            />
          ))}
          <Schrifttext art="klein" gedaempft>
            Nach dem {formulare.map((f) => f.stand).join(', ')}. Punkte und Kennzahlen können sich
            von Jahr zu Jahr ändern. Die Kennzahl ist die Nummer, unter der ein Feld im Formular
            steht.
          </Schrifttext>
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
        <Schrifttext art="klein" gedaempft>
          Der Weg durch FinanzOnline wird noch ergänzt.
        </Schrifttext>
      )}
    </Block>
  );
}
