import type { KurzCheckHinweis } from '@/fragebogen/typen';

import { Hinweisbox } from './Hinweisbox';
import { Schrifttext } from './Schrifttext';

/**
 * Alle Hinweise aus Lage und Kurz-Check in einem Block als Aufzählung: was die App
 * noch nicht erklärt. Punkte, bei denen man unsicher war, stehen darunter extra.
 */
export function AbdeckungsHinweise({ hinweise }: { hinweise: readonly KurzCheckHinweis[] }) {
  if (hinweise.length === 0) {
    return null;
  }
  const sicher = hinweise.filter((h) => h.sicher);
  const unsicher = hinweise.filter((h) => !h.sicher);

  return (
    <Hinweisbox titel="Das erklärt die App noch nicht" symbol="information-circle">
      {sicher.map(({ frage }) => (
        <Schrifttext key={frage.id}>• {frage.hinweis}</Schrifttext>
      ))}
      {unsicher.length > 0 ? (
        <>
          <Schrifttext style={{ fontWeight: '700' }}>Hier waren Sie nicht sicher:</Schrifttext>
          {unsicher.map(({ frage }) => (
            <Schrifttext key={frage.id}>• {frage.hinweis}</Schrifttext>
          ))}
        </>
      ) : null}
    </Hinweisbox>
  );
}
