import { useRouter } from 'expo-router';
import { useState } from 'react';

import { sichtbareFragen } from '@/fragebogen/logik';
import { gesamtFortschritt } from '@/fragebogen/pfade';
import type { Antwort } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import { FrageAnsicht } from '@/komponenten/FrageAnsicht';
import { mitArbeitsort } from '@/komponenten/mitArbeitsort';

/** Zeigt immer genau eine Frage. Die Fragen selbst kommen aus src/inhalte/. */
export default function FragebogenBildschirm() {
  const router = useRouter();
  const { fragebogen, antworten, lage, pfade, beantworte } = useFragebogen();
  // Wer zurückkommt, landet bei der ersten offenen Frage – oder bei der letzten, wenn alles beantwortet ist.
  const [index, setIndex] = useState(() => {
    const anfangs = sichtbareFragen(fragebogen, antworten);
    const offen = anfangs.findIndex((f) => antworten[f.id] === undefined);
    return offen === -1 ? anfangs.length - 1 : offen;
  });

  const fragen = sichtbareFragen(fragebogen, antworten);
  const position = Math.min(index, fragen.length - 1);
  const frage = fragen[position];
  const thema = fragebogen.themen.find((t) => t.fragen.some((f) => f.id === frage.id));

  const { lage: lageTeil, kurzCheck, gesamt } = gesamtFortschritt(fragebogen, antworten, lage);
  const davor = lageTeil.gesamt + kurzCheck.gesamt;

  const waehle = (antwort: Antwort) => {
    const neueFragen = sichtbareFragen(fragebogen, beantworte(frage.id, antwort));
    if (position + 1 < neueFragen.length) {
      setIndex(position + 1);
    } else {
      router.push('/ergebnis');
    }
  };

  return (
    <FrageAnsicht
      kopf={thema?.titel ?? 'Fragen'}
      stand={{ nummer: davor + position + 1, gesamt }}
      frage={mitArbeitsort(frage, pfade)}
      gewaehlt={antworten[frage.id]}
      onAntwort={waehle}
      onVorherige={position > 0 ? () => setIndex(position - 1) : undefined}
    />
  );
}
