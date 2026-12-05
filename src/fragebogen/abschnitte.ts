import type { ErgebnisGruppe } from './typen';

/** Die Abschnitte des Ergebnisses in ihrer Reihenfolge – für Bildschirm und PDF gleich. */
export const ERGEBNIS_ABSCHNITTE: readonly { status: ErgebnisGruppe; titel: string; text: string }[] =
  [
    {
      status: 'beachten',
      titel: 'Das sollten Sie beachten',
      text: 'Hier geht es nicht um Geld zurück, sondern um etwas, das Sie tun müssen könnten.',
    },
    {
      status: 'koennteZutreffen',
      titel: 'Das könnte für Sie in Frage kommen',
      text: 'Tippen Sie auf ein Thema. Dort steht, worauf es ankommt und welche Unterlagen Sie brauchen.',
    },
    {
      status: 'unklar',
      titel: 'Bitte selbst prüfen',
      text: 'Hier waren Sie nicht sicher. Lesen Sie die Erklärung und entscheiden Sie dann.',
    },
    {
      status: 'trifftNichtZu',
      titel: 'Nach Ihren Antworten eher nicht',
      text: 'Sie können die Erklärung trotzdem lesen.',
    },
  ];

export function abschnittTitel(status: ErgebnisGruppe): string {
  return ERGEBNIS_ABSCHNITTE.find((a) => a.status === status)?.titel ?? '';
}
