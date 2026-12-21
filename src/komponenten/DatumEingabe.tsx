import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Abstand, MindestTippHoehe, Rundung, Schrift } from '@/design/masse';
import { useFarben } from '@/design/useFarben';
import { datumAusTeilen } from '@/fragebogen/fristen';

import { Knopf } from './Knopf';
import { Schrifttext } from './Schrifttext';

type Props = {
  /** Bisheriges Datum, JJJJ-MM-TT. */
  wert?: string;
  /** Wird nur mit einem gültigen Datum aufgerufen (JJJJ-MM-TT). */
  onSpeichern: (datum: string) => void;
  /** Steht auf dem Knopf. */
  knopf: string;
};

const FELDER = [
  { titel: 'Tag', laenge: 2, beispiel: '1' },
  { titel: 'Monat', laenge: 2, beispiel: '3' },
  { titel: 'Jahr', laenge: 4, beispiel: '2026' },
] as const;

/** Ein Datum mit drei Zahlenfeldern: Tag, Monat, Jahr. Schickt nichts weg. */
export function DatumEingabe({ wert, onSpeichern, knopf }: Props) {
  const farben = useFarben();
  const [teile, setTeile] = useState<readonly string[]>(() =>
    wert ? wert.split('-').reverse().map((t) => String(Number(t))) : ['', '', ''],
  );
  const [falsch, setFalsch] = useState(false);

  const speichere = () => {
    const datum = datumAusTeilen(teile[0], teile[1], teile[2]);
    setFalsch(datum === null);
    if (datum) {
      onSpeichern(datum);
    }
  };

  return (
    <View style={styles.rahmen}>
      <View style={styles.reihe}>
        {FELDER.map(({ titel, laenge, beispiel }, i) => (
          <View key={titel} style={laenge === 4 ? styles.breit : styles.schmal}>
            <Schrifttext art="klein">{titel}</Schrifttext>
            <TextInput
              value={teile[i]}
              onChangeText={(text) => {
                setFalsch(false);
                setTeile(teile.map((t, j) => (j === i ? text.replace(/\D/g, '') : t)));
              }}
              accessibilityLabel={titel}
              placeholder={beispiel}
              placeholderTextColor={farben.textGedaempft}
              keyboardType="number-pad"
              maxLength={laenge}
              style={[
                Schrift.text,
                styles.feld,
                {
                  color: farben.text,
                  backgroundColor: farben.flaeche,
                  borderColor: farben.rahmen,
                },
              ]}
            />
          </View>
        ))}
      </View>
      {falsch ? (
        <View accessibilityLiveRegion="polite">
          <Schrifttext>
            Dieses Datum gibt es nicht. Bitte Tag, Monat und Jahr mit vier Ziffern prüfen.
          </Schrifttext>
        </View>
      ) : null}
      <Knopf titel={knopf} art="neben" onPress={speichere} />
    </View>
  );
}

const styles = StyleSheet.create({
  rahmen: {
    gap: Abstand.m,
  },
  reihe: {
    flexDirection: 'row',
    gap: Abstand.s,
  },
  schmal: {
    flex: 1,
    gap: Abstand.xs,
  },
  breit: {
    flex: 1.5,
    gap: Abstand.xs,
  },
  feld: {
    minHeight: MindestTippHoehe,
    minWidth: 0,
    width: '100%',
    paddingHorizontal: Abstand.m,
    paddingVertical: Abstand.s,
    borderRadius: Rundung,
    borderWidth: 1,
  },
});
