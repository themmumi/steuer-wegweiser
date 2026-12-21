import { feldUngeprueft, formularUngeprueft } from '@/fragebogen/hilfe';
import type { FormularHinweis } from '@/fragebogen/typen';
import { feldText, formularName } from '@/fragebogen/zettel';

import { Block } from './Block';
import { Schrifttext } from './Schrifttext';

type Props = {
  /** Alle Formulare zum Thema; leer, solange nichts belegt ist. */
  formulare: readonly FormularHinweis[];
  finanzOnline: readonly string[] | null;
  steuerjahr: number;
};

type AngabenProps = { angaben: FormularHinweis; mitTitel: boolean; steuerjahr: number };

function FormularAngaben({ angaben, mitTitel, steuerjahr }: AngabenProps) {
  const ganzUngeprueft = formularUngeprueft(angaben, steuerjahr);
  return (
    <>
      {mitTitel ? (
        <Schrifttext style={{ fontWeight: '700' }}>{formularName(angaben.stand)}</Schrifttext>
      ) : null}
      {ganzUngeprueft && angaben.felder.length > 0 ? (
        <Schrifttext style={{ fontWeight: '700' }}>
          Für {steuerjahr} noch nicht geprüft: Diese Angaben sind nur im {angaben.stand} belegt.
        </Schrifttext>
      ) : null}
      {angaben.felder.map((feld) => (
        <Schrifttext key={feldText(feld)}>
          • {feldText(feld)}
          {!ganzUngeprueft && feldUngeprueft(feld, angaben, steuerjahr)
            ? ` (für ${steuerjahr} noch nicht geprüft)`
            : ''}
        </Schrifttext>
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
export function FormularWegweiser({ formulare, finanzOnline, steuerjahr }: Props) {
  return (
    <Block titel="Wo steht das in der Erklärung?" symbol="navigate-outline">
      {formulare.length > 0 ? (
        <>
          {formulare.map((angaben) => (
            <FormularAngaben
              key={angaben.stand}
              angaben={angaben}
              mitTitel={formulare.length > 1}
              steuerjahr={steuerjahr}
            />
          ))}
          <Schrifttext art="klein" gedaempft>
            Nach dem {formulare.map((f) => f.stand).join(', ')}. Punkte und Kennzahlen können sich
            von Jahr zu Jahr ändern. Die Kennzahl ist die Nummer, unter der ein Feld im Formular
            steht.
          </Schrifttext>
        </>
      ) : (
        <Schrifttext gedaempft>Zu diesem Thema nennt die App keine Stelle im Formular.</Schrifttext>
      )}

      {/* Den Weg durch FinanzOnline zeigt die App nur, wenn er belegt ist; versprochen wird er nicht. */}
      {finanzOnline
        ? finanzOnline.map((schritt, nr) => (
            <Schrifttext key={schritt}>
              {nr + 1}. {schritt}
            </Schrifttext>
          ))
        : null}
    </Block>
  );
}
