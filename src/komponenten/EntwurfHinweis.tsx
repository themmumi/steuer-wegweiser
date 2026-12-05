import { Hinweisbox } from './Hinweisbox';
import { Schrifttext } from './Schrifttext';

type Props = {
  /** Datum der Prüfung durch eine Fachperson (JJJJ-MM-TT) oder `null`. */
  geprueftAm: string | null;
  /** Datum des letzten Abgleichs mit den amtlichen Quellen (JJJJ-MM-TT) oder `null`. */
  quellenAbgleichAm: string | null;
};

/** Macht aus „2026-11-17“ die Schreibweise „17.11.2026“. */
export function datumText(isoDatum: string): string {
  const [jahr, monat, tag] = isoDatum.split('-');
  return `${Number(tag)}.${Number(monat)}.${jahr}`;
}

/** Kasten „Entwurf“: erscheint, solange keine Fachperson den Text geprüft hat. */
export function EntwurfHinweis({ geprueftAm, quellenAbgleichAm }: Props) {
  if (geprueftAm !== null) {
    return null;
  }
  return (
    <Hinweisbox titel="Entwurf" symbol="construct-outline">
      <Schrifttext>Eine Fachperson hat diesen Text noch nicht geprüft.</Schrifttext>
      {quellenAbgleichAm ? (
        <Schrifttext>
          Er wurde am {datumText(quellenAbgleichAm)} mit den amtlichen Quellen unten verglichen.
        </Schrifttext>
      ) : null}
    </Hinweisbox>
  );
}
