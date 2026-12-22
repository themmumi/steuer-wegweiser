import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { gesamtFortschritt, lageSchritte, naechsterLageSchritt } from '@/fragebogen/pfade';
import type { Lage } from '@/fragebogen/typen';
import { useFragebogen } from '@/fragebogen/zustand';
import {
  lageFragen,
  LAND_TITEL,
  PHASE_TITEL,
  type LageFrageId,
} from '@/inhalte/lage';
import { AuswahlFrage, FrageAnsicht, MehrfachFrage } from '@/komponenten/FrageAnsicht';

/** Macht aus „Wert → Titel“ Antworten zum Auswählen, in derselben Reihenfolge. */
function optionen<T extends string>(titel: Readonly<Record<T, string>>) {
  return (Object.keys(titel) as T[]).map((wert) => ({ wert, titel: titel[wert] }));
}

const LAENDER = optionen(LAND_TITEL);
const PHASEN = optionen(PHASE_TITEL);

/**
 * Lage-Abfrage am Anfang: wo jemand wohnt und arbeitet. Danach zeigt die App nur
 * passende Inhalte. Mit `aendern=1` (Hauptmenü, „Meine Antworten“) geht es am Ende
 * dorthin zurück; `schritt` öffnet gleich eine bestimmte Frage.
 */
export default function LageAbfrage() {
  const router = useRouter();
  const { aendern, schritt: start } = useLocalSearchParams<{
    aendern?: string;
    schritt?: string;
  }>();
  const { fragebogen, antworten, lage, setzeLage } = useFragebogen();
  const [schritt, setSchritt] = useState<LageFrageId>(() => {
    const gewuenscht = lageSchritte(lage).find((s) => s === start);
    return gewuenscht ?? (aendern ? null : naechsterLageSchritt(lage)) ?? 'lage.wohnland';
  });

  const schritte = lageSchritte(lage);
  const position = schritte.indexOf(schritt);
  const { gesamt, gesamtSteht } = gesamtFortschritt(fragebogen, antworten, lage);

  const uebernimm = (teil: Partial<Lage>) => {
    const neu = setzeLage({ ...lage, ...teil });
    const danach = lageSchritte(neu);
    // Wer eine einzelne Frage ändert, sieht nur noch Fragen, die dadurch neu offen sind.
    const weiter = start ? naechsterLageSchritt(neu) : danach[danach.indexOf(schritt) + 1];
    if (weiter) {
      setSchritt(weiter);
    } else if (start) {
      router.dismissTo('/uebersicht');
    } else if (aendern) {
      router.dismissTo('/');
    } else {
      router.push('/kurzcheck');
    }
  };

  const rahmen = {
    kopf: 'Wohnen und Arbeiten',
    // Beim Ändern der Lage allein zählt der Weg durch den Fragebogen nicht.
    stand:
      start || aendern ? undefined : { nummer: position + 1, gesamt, ungefaehr: !gesamtSteht },
    frage: lageFragen(fragebogen.steuerjahr)[schritt],
    onVorherige:
      !start && position > 0 ? () => setSchritt(schritte[position - 1]) : undefined,
  };

  switch (schritt) {
    case 'lage.wohnland':
      return (
        <AuswahlFrage
          {...rahmen}
          optionen={LAENDER}
          gewaehlt={lage.wohnland}
          onAntwort={(wohnland) => uebernimm({ wohnland })}
        />
      );
    case 'lage.arbeitslaender':
      return (
        <MehrfachFrage
          {...rahmen}
          optionen={LAENDER}
          nurAllein="weissNicht"
          gewaehlt={lage.arbeitslaender ?? []}
          onAntwort={(arbeitslaender) => uebernimm({ arbeitslaender })}
        />
      );
    case 'lage.oeffentlich':
      return (
        <FrageAnsicht
          {...rahmen}
          gewaehlt={lage.oeffentlicherArbeitgeber}
          onAntwort={(oeffentlicherArbeitgeber) => uebernimm({ oeffentlicherArbeitgeber })}
        />
      );
    case 'lage.phase':
      return (
        <AuswahlFrage
          {...rahmen}
          optionen={PHASEN}
          gewaehlt={lage.phase}
          onAntwort={(phase) => uebernimm({ phase })}
        />
      );
  }
}
