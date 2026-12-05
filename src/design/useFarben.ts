import { useColorScheme } from 'react-native';

import { Farben, type Farbschema } from './farben';

/** Liefert die Farben passend zur Hell-/Dunkel-Einstellung des Geräts. */
export function useFarben(): Farbschema {
  return useColorScheme() === 'dark' ? Farben.dunkel : Farben.hell;
}
