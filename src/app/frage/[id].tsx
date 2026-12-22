import { useLocalSearchParams, useRouter } from 'expo-router';

import { antwortUebersicht } from '@/fragebogen/logik';
import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { FrageAnsicht } from '@/komponenten/FrageAnsicht';
import { mitArbeitsort } from '@/komponenten/mitArbeitsort';
import { Schrifttext } from '@/komponenten/Schrifttext';

/** Eine einzelne Frage zum Ändern der Antwort; danach geht es zurück zur Übersicht. */
export default function EinzelneFrage() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { fragebogen, antworten, pfade, beantworte } = useFragebogen();

  const gruppe = antwortUebersicht(fragebogen, antworten).find((g) =>
    g.fragen.some((f) => f.frage.id === id),
  );
  const frage = gruppe?.fragen.find((f) => f.frage.id === id)?.frage;

  if (!gruppe || !frage) {
    return (
      <Bildschirm>
        <Schrifttext art="titel">Diese Frage wird gerade nicht gestellt.</Schrifttext>
      </Bildschirm>
    );
  }

  return (
    <FrageAnsicht
      kopf={`${gruppe.titel} · Antwort ändern`}
      frage={mitArbeitsort(frage, pfade)}
      gewaehlt={antworten[frage.id]}
      weiterTitel="Antwort speichern"
      onAntwort={(antwort) => {
        beantworte(frage.id, antwort);
        // Geht zurück zur Übersicht – oder ersetzt diesen Bildschirm durch sie, falls sie nicht darunter liegt.
        router.dismissTo('/uebersicht');
      }}
    />
  );
}
