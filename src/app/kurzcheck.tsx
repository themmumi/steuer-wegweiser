import { useRouter } from 'expo-router';
import { useState } from 'react';

import { abdeckungsHinweise, gesamtFortschritt } from '@/fragebogen/pfade';
import type { Antwort } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import { FrageAnsicht } from '@/komponenten/FrageAnsicht';

/**
 * Kurz-Check vor dem Fragebogen: erkennt Fälle, die die App noch nicht abdeckt.
 * Danach geht es entweder zu den Hinweisen oder direkt zu den Fragen.
 */
export default function KurzCheck() {
  const router = useRouter();
  const { fragebogen, antworten, beantworte, lage } = useFragebogen();
  const fragen = fragebogen.kurzCheck;
  const [index, setIndex] = useState(() => {
    const offen = fragen.findIndex((f) => antworten[f.id] === undefined);
    return offen === -1 ? fragen.length - 1 : offen;
  });
  const frage = fragen[index];
  const { lage: davor, gesamt } = gesamtFortschritt(fragebogen, antworten, lage);

  const waehle = (antwort: Antwort) => {
    const neu = beantworte(frage.id, antwort);
    if (index + 1 < fragen.length) {
      setIndex(index + 1);
    } else if (abdeckungsHinweise(fragebogen, neu, lage).length > 0) {
      router.push('/abdeckung');
    } else {
      router.push('/fragebogen');
    }
  };

  return (
    <FrageAnsicht
      kopf="Kurz-Check"
      stand={{ nummer: davor.gesamt + index + 1, gesamt }}
      frage={frage}
      gewaehlt={antworten[frage.id]}
      onAntwort={waehle}
      onVorherige={index > 0 ? () => setIndex(index - 1) : undefined}
    />
  );
}
