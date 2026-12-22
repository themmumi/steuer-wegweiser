import { Directory, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

/**
 * Räumt auf, was PDF, Kamera und Fotoauswahl im Zwischenspeicher der App zurücklassen:
 * erzeugte PDFs und die Zwischenkopien von Fotos. Beides kann heikle Angaben enthalten.
 * Die Namen legen `expo-print` und `expo-image-picker` fest.
 */

const ORDNER = { pdf: 'Print', fotos: 'ImagePicker' } as const;

/** Wirft, wenn sich etwas nicht löschen lässt. Im Browser gibt es diese Dateien nicht. */
export function raeumeZwischendateienAuf(
  was: readonly (keyof typeof ORDNER)[] = ['pdf', 'fotos'],
): void {
  if (Platform.OS === 'web') {
    return;
  }
  for (const art of was) {
    const ordner = new Directory(Paths.cache, ORDNER[art]);
    if (ordner.exists) {
      ordner.delete();
    }
  }
}

/** Dasselbe nebenbei: Bleibt etwas liegen, versucht es der nächste Start noch einmal. */
export function raeumeNebenbeiAuf(was?: readonly (keyof typeof ORDNER)[]): void {
  try {
    raeumeZwischendateienAuf(was);
  } catch {
    // Der nächste Start räumt auf.
  }
}
