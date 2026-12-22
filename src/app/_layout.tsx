import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

import { useFarben } from '@/design/useFarben';
import { FragebogenAnbieter } from '@/fragebogen/zustand';
import { MenueKnopf } from '@/komponenten/MenueKnopf';
import { SpeicherHinweis } from '@/komponenten/SpeicherHinweis';
import { VorschauHinweis } from '@/komponenten/VorschauHinweis';

/**
 * Äußerer Rahmen der App. Jeder Bildschirm außer dem Hauptmenü hat oben links
 * „Zurück“ und oben rechts „Menü“, das direkt ins Hauptmenü führt. In der Web-Fassung
 * steht über allem der Vorschau-Hinweis.
 */
export default function Wurzel() {
  const farben = useFarben();

  return (
    <FragebogenAnbieter>
      <StatusBar style="auto" />
      <View style={styles.rahmen}>
        <VorschauHinweis />
        <SpeicherHinweis />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: farben.flaeche },
            headerTintColor: farben.akzent,
            headerTitleStyle: { color: farben.text, fontSize: 18, fontWeight: '700' },
            headerBackTitle: 'Zurück',
            headerShadowVisible: true,
            headerRight: () => <MenueKnopf />,
            contentStyle: { backgroundColor: farben.hintergrund },
          }}>
          <Stack.Screen name="index" options={{ title: 'Hauptmenü', headerShown: false }} />
          <Stack.Screen name="hinweis" options={{ title: 'Wichtiger Hinweis' }} />
          <Stack.Screen name="erfahrung" options={{ title: 'Erfahrung' }} />
          <Stack.Screen name="lage" options={{ title: 'Wohnen und Arbeiten' }} />
          <Stack.Screen name="kurzcheck" options={{ title: 'Kurz-Check' }} />
          <Stack.Screen name="abdeckung" options={{ title: 'Bitte beachten' }} />
          <Stack.Screen name="fragebogen" options={{ title: 'Fragen' }} />
          <Stack.Screen name="ergebnis" options={{ title: 'Mein Ergebnis' }} />
          <Stack.Screen name="ablauf" options={{ title: 'So geht es weiter' }} />
          <Stack.Screen name="themen" options={{ title: 'Alle Themen' }} />
          <Stack.Screen name="checkliste" options={{ title: 'Meine Unterlagen' }} />
          <Stack.Screen name="zettel" options={{ title: 'Mein Formular-Zettel' }} />
          <Stack.Screen name="hilfe/index" options={{ title: 'Hilfe' }} />
          <Stack.Screen name="hilfe/themen" options={{ title: 'Hilfe' }} />
          <Stack.Screen name="hilfe/[anliegen]" options={{ title: 'Hilfe' }} />
          <Stack.Screen name="grenzgaenger/index" options={{ title: 'Grenzgänger' }} />
          <Stack.Screen name="grenzgaenger/[art]" options={{ title: 'Grenzgänger' }} />
          <Stack.Screen name="grenzgaenger/fristen" options={{ title: 'Fristen' }} />
          <Stack.Screen name="erinnerungen" options={{ title: 'Erinnerungen' }} />
          <Stack.Screen name="begriffe" options={{ title: 'Begriffe erklärt' }} />
          <Stack.Screen name="belege/[thema]" options={{ title: 'Fotos von Belegen' }} />
          <Stack.Screen name="info" options={{ title: 'Über diese App' }} />
          <Stack.Screen name="uebersicht" options={{ title: 'Meine Antworten' }} />
          <Stack.Screen name="frage/[id]" options={{ title: 'Antwort ändern' }} />
          <Stack.Screen name="thema/[id]" options={{ title: 'Thema' }} />
          <Stack.Screen name="grundwissen/index" options={{ title: 'Gut zu wissen' }} />
          <Stack.Screen name="grundwissen/[id]" options={{ title: 'Gut zu wissen' }} />
        </Stack>
      </View>
    </FragebogenAnbieter>
  );
}

const styles = StyleSheet.create({
  rahmen: {
    flex: 1,
  },
});
