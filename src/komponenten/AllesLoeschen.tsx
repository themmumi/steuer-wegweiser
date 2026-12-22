import { useState } from 'react';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import { useFragebogen } from '@/fragebogen/zustand';

import { Hinweisbox } from './Hinweisbox';
import { Knopf } from './Knopf';
import { Schrifttext } from './Schrifttext';

type Stand = 'ruhe' | 'gefragt' | 'laeuft' | 'geloescht' | 'fehler';

/** „Alles löschen“ mit Rückfrage; sagt danach, ob es geklappt hat. */
export function AllesLoeschen() {
  const { zuruecksetzen } = useFragebogen();
  const [stand, setStand] = useState<Stand>('ruhe');

  async function loesche() {
    setStand('laeuft');
    setStand((await zuruecksetzen()) ? 'geloescht' : 'fehler');
  }

  if (stand === 'gefragt' || stand === 'laeuft') {
    return (
      <View style={{ gap: Abstand.s }}>
        <Hinweisbox titel="Wirklich alles löschen?" symbol="trash-outline">
          <Schrifttext>
            Wo Sie wohnen und arbeiten, Ihr Arbeitsbeginn, alle Ihre Antworten, die Haken in der
            Checkliste, die Fotos von Belegen, die Erinnerungen und die Wahl, wie viel die App
            erklärt, werden von diesem Gerät gelöscht. Das lässt sich nicht rückgängig machen.
          </Schrifttext>
        </Hinweisbox>
        <Knopf
          titel="Ja, alles löschen"
          art="neben"
          deaktiviert={stand === 'laeuft'}
          vorleseHinweis="Löscht alle Antworten von diesem Gerät"
          onPress={() => void loesche()}
        />
        <Knopf titel="Nein, behalten" art="link" onPress={() => setStand('ruhe')} />
      </View>
    );
  }

  return (
    <View style={{ gap: Abstand.s }}>
      {stand === 'geloescht' ? (
        <Hinweisbox titel="Alles gelöscht" ton="gut" symbol="checkmark-circle">
          <Schrifttext>Auf diesem Gerät sind keine Angaben von Ihnen mehr gespeichert.</Schrifttext>
        </Hinweisbox>
      ) : null}
      {stand === 'fehler' ? (
        <Hinweisbox titel="Nicht alles gelöscht">
          <Schrifttext>
            Ein Teil Ihrer Angaben ließ sich nicht löschen und liegt noch auf diesem Gerät. Bitte
            versuchen Sie es noch einmal.
          </Schrifttext>
        </Hinweisbox>
      ) : null}
      <Knopf
        titel={stand === 'fehler' ? 'Noch einmal löschen' : 'Alles löschen'}
        art="link"
        onPress={() => setStand('gefragt')}
      />
    </View>
  );
}
