import * as ImagePicker from 'expo-image-picker';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, View } from 'react-native';

import { Abstand, Rundung } from '@/design/masse';
import { useFarben } from '@/design/useFarben';
import { useFragebogen } from '@/fragebogen/zustand';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { Hinweisbox } from '@/komponenten/Hinweisbox';
import { Knopf } from '@/komponenten/Knopf';
import { Schrifttext } from '@/komponenten/Schrifttext';
import { fotosMoeglich } from '@/speicher/belegfotos';
import { raeumeNebenbeiAuf } from '@/speicher/zwischendateien';

type Meldung = 'kameraVerboten' | 'fehler' | 'nichtGeloescht' | null;

/** Fotos von Belegen zu einem Thema: aufnehmen, aus den Fotos wählen, ansehen, löschen. */
export default function BelegFotos() {
  const { thema: themaId } = useLocalSearchParams<{ thema: string }>();
  const { gesamterFragebogen, belegFotos, fotoHinzufuegen, fotoLoeschen } = useFragebogen();
  const farben = useFarben();
  const [meldung, setMeldung] = useState<Meldung>(null);
  const [loeschenGefragt, setLoeschenGefragt] = useState<string | null>(null);
  const thema = gesamterFragebogen.themen.find((t) => t.id === themaId);

  if (!thema) {
    return (
      <Bildschirm>
        <Schrifttext art="titel">Dieses Thema gibt es nicht.</Schrifttext>
      </Bildschirm>
    );
  }

  const fotos = belegFotos[thema.id] ?? [];

  async function uebernimm(ergebnis: ImagePicker.ImagePickerResult) {
    if (ergebnis.canceled) {
      return;
    }
    try {
      for (const foto of ergebnis.assets) {
        await fotoHinzufuegen(thema!.id, foto.uri);
      }
    } finally {
      // Die Kopien aus Kamera und Fotoauswahl werden nicht mehr gebraucht.
      raeumeNebenbeiAuf(['fotos']);
    }
  }

  async function aufnehmen() {
    setMeldung(null);
    try {
      const erlaubt = await ImagePicker.requestCameraPermissionsAsync();
      if (!erlaubt.granted) {
        setMeldung('kameraVerboten');
        return;
      }
      await uebernimm(await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.7 }));
    } catch {
      setMeldung('fehler');
    }
  }

  async function auswaehlen() {
    setMeldung(null);
    try {
      await uebernimm(
        await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          quality: 0.7,
          allowsMultipleSelection: true,
        }),
      );
    } catch {
      setMeldung('fehler');
    }
  }

  if (!fotosMoeglich) {
    return (
      <Bildschirm>
        <Stack.Screen options={{ title: 'Fotos von Belegen' }} />
        <Schrifttext art="titel">{thema.titel}</Schrifttext>
        <Schrifttext>
          Fotos von Belegen lassen sich nur in der App auf dem Handy oder Tablet ablegen, nicht im
          Browser.
        </Schrifttext>
      </Bildschirm>
    );
  }

  return (
    <Bildschirm
      fuss={
        <View style={{ gap: Abstand.s }}>
          <Knopf titel="Foto aufnehmen" onPress={aufnehmen} />
          <Knopf titel="Aus meinen Fotos wählen" art="neben" onPress={auswaehlen} />
        </View>
      }>
      <Stack.Screen options={{ title: 'Fotos von Belegen' }} />
      <Schrifttext art="titel">{thema.titel}</Schrifttext>
      <Schrifttext>
        Fotografieren Sie Rechnungen, Bestätigungen und andere Unterlagen zu diesem Thema. So haben
        Sie alles beisammen, wenn Sie die Arbeitnehmerveranlagung machen.
      </Schrifttext>
      <Schrifttext gedaempft>
        Die Fotos bleiben nur auf diesem Gerät. Bewahren Sie die Originale trotzdem auf.
      </Schrifttext>

      {meldung === 'kameraVerboten' ? (
        <Hinweisbox titel="Die Kamera ist für diese App gesperrt">
          <Schrifttext>
            Das lässt sich in den Einstellungen des Handys bei dieser App ändern. Sie können auch
            ein Foto aus Ihren Fotos wählen.
          </Schrifttext>
        </Hinweisbox>
      ) : null}
      {meldung === 'fehler' ? (
        <Hinweisbox titel="Das hat nicht geklappt">
          <Schrifttext>Das Foto konnte nicht abgelegt werden. Bitte noch einmal versuchen.</Schrifttext>
        </Hinweisbox>
      ) : null}

      {meldung === 'nichtGeloescht' ? (
        <Hinweisbox titel="Das hat nicht geklappt">
          <Schrifttext>Das Foto konnte nicht gelöscht werden. Bitte noch einmal versuchen.</Schrifttext>
        </Hinweisbox>
      ) : null}

      {fotos.length === 0 ? (
        <Schrifttext gedaempft>Noch keine Fotos.</Schrifttext>
      ) : (
        fotos.map((uri, i) => (
          <View key={uri} style={{ gap: Abstand.s }}>
            <Image
              source={{ uri }}
              accessibilityLabel={`Foto ${i + 1} von ${fotos.length}`}
              resizeMode="contain"
              style={{
                width: '100%',
                aspectRatio: 3 / 4,
                borderRadius: Rundung,
                backgroundColor: farben.flaeche,
              }}
            />
            {loeschenGefragt === uri ? (
              <Hinweisbox titel="Dieses Foto wirklich löschen?">
                <Schrifttext>Das lässt sich nicht rückgängig machen.</Schrifttext>
                <Knopf
                  titel="Ja, Foto löschen"
                  onPress={() => {
                    setMeldung(fotoLoeschen(thema.id, uri) ? null : 'nichtGeloescht');
                    setLoeschenGefragt(null);
                  }}
                />
                <Knopf titel="Nein, behalten" art="neben" onPress={() => setLoeschenGefragt(null)} />
              </Hinweisbox>
            ) : (
              <Knopf
                titel="Foto löschen"
                art="link"
                vorleseHinweis={`Löscht Foto ${i + 1}`}
                onPress={() => setLoeschenGefragt(uri)}
              />
            )}
          </View>
        ))
      )}
    </Bildschirm>
  );
}
