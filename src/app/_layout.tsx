import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useFarben } from '@/design/useFarben';
import { FragebogenAnbieter } from '@/fragebogen/zustand';

/** Äußerer Rahmen der App: Kopfzeile mit Titel und „Zurück“ auf jedem Bildschirm. */
export default function Wurzel() {
  const farben = useFarben();

  return (
    <FragebogenAnbieter>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: farben.hintergrund },
          headerTintColor: farben.akzent,
          headerTitleStyle: { color: farben.text, fontSize: 20, fontWeight: '700' },
          headerBackTitle: 'Zurück',
          headerShadowVisible: false,
          contentStyle: { backgroundColor: farben.hintergrund },
        }}>
        <Stack.Screen name="index" options={{ title: 'Willkommen' }} />
        <Stack.Screen name="hinweis" options={{ title: 'Wichtiger Hinweis' }} />
        <Stack.Screen name="erfahrung" options={{ title: 'Erfahrung' }} />
        <Stack.Screen name="kurzcheck" options={{ title: 'Kurz-Check' }} />
        <Stack.Screen name="abdeckung" options={{ title: 'Bitte beachten' }} />
        <Stack.Screen name="fragebogen" options={{ title: 'Fragen' }} />
        <Stack.Screen name="ergebnis" options={{ title: 'Ergebnis' }} />
        <Stack.Screen name="checkliste" options={{ title: 'Meine Unterlagen' }} />
        <Stack.Screen name="hilfe/index" options={{ title: 'Hilfe' }} />
        <Stack.Screen name="hilfe/themen" options={{ title: 'Hilfe' }} />
        <Stack.Screen name="hilfe/[anliegen]" options={{ title: 'Hilfe' }} />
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
    </FragebogenAnbieter>
  );
}
