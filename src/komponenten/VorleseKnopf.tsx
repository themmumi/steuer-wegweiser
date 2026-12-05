import * as Speech from 'expo-speech';
import { useEffect, useRef, useState } from 'react';

import { Knopf } from './Knopf';

/** Teilt zu lange Texte an Satzenden, damit jedes Stück unter der Grenze des Geräts bleibt. */
export function inStuecke(texte: readonly string[], grenze: number): string[] {
  const stuecke: string[] = [];
  for (const text of texte.map((t) => t.trim()).filter(Boolean)) {
    if (text.length <= grenze) {
      stuecke.push(text);
      continue;
    }
    let aktuell = '';
    for (const satz of text.split(/(?<=[.!?])\s+/)) {
      if (aktuell && (aktuell + ' ' + satz).length > grenze) {
        stuecke.push(aktuell);
        aktuell = '';
      }
      aktuell = aktuell ? `${aktuell} ${satz}` : satz;
      while (aktuell.length > grenze) {
        stuecke.push(aktuell.slice(0, grenze));
        aktuell = aktuell.slice(grenze);
      }
    }
    if (aktuell) {
      stuecke.push(aktuell);
    }
  }
  return stuecke;
}

type Props = {
  /** Was vorgelesen wird, in dieser Reihenfolge. */
  texte: readonly string[];
};

/**
 * Liest die Texte des Bildschirms mit der Sprachausgabe des Geräts vor.
 * Hört auf, wenn man den Bildschirm verlässt oder sich der Text ändert.
 */
export function VorleseKnopf({ texte }: Props) {
  const schluessel = texte.join('\n');
  // Merkt sich, welcher Text gerade gelesen wird; ändert sich der Text, gilt der Knopf als still.
  const [liestFuer, setLiestFuer] = useState<string | null>(null);
  const liest = liestFuer === schluessel;
  // Jeder Start bekommt eine Nummer; Rückmeldungen früherer Starts werden übergangen.
  const lauf = useRef(0);

  useEffect(() => {
    return () => {
      if (lauf.current > 0) {
        lauf.current += 1;
        void Speech.stop();
      }
    };
  }, [schluessel]);

  async function umschalten() {
    const nummer = ++lauf.current;
    await Speech.stop();
    if (liest) {
      setLiestFuer(null);
      return;
    }
    const stuecke = inStuecke(texte, Math.min(Speech.maxSpeechInputLength, 3000));
    if (stuecke.length === 0) {
      return;
    }
    const fertig = () => {
      if (lauf.current === nummer) {
        setLiestFuer(null);
      }
    };
    setLiestFuer(schluessel);
    stuecke.forEach((stueck, i) => {
      const letztes = i === stuecke.length - 1;
      Speech.speak(stueck, {
        language: 'de-DE',
        rate: 0.95,
        onDone: letztes ? fertig : undefined,
        onStopped: fertig,
        onError: fertig,
      });
    });
  }

  return (
    <Knopf
      titel={liest ? 'Vorlesen beenden' : 'Vorlesen'}
      art="link"
      vorleseHinweis={liest ? undefined : 'Liest den Text dieses Bildschirms laut vor'}
      onPress={umschalten}
    />
  );
}
