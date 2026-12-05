import type { KurzCheckHinweis } from '@/fragebogen/typen';

import { Hinweisbox } from './Hinweisbox';
import { Schrifttext } from './Schrifttext';

/** Zeigt pro Hinweis aus dem Kurz-Check einen Kasten: was die App noch nicht erklärt. */
export function AbdeckungsHinweise({ hinweise }: { hinweise: readonly KurzCheckHinweis[] }) {
  return (
    <>
      {hinweise.map(({ frage, sicher }) => (
        <Hinweisbox
          key={frage.id}
          titel={sicher ? 'Das erklärt die App noch nicht' : 'Hier waren Sie nicht sicher'}>
          <Schrifttext>{frage.hinweis}</Schrifttext>
        </Hinweisbox>
      ))}
    </>
  );
}
