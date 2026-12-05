import { Directory, File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

/**
 * Fotos von Belegen, abgelegt im Dokumente-Ordner der App:
 * `belege/<Steuerjahr>/<Thema-ID>/<Zeitstempel>.jpg`. Der Ordner selbst ist
 * die Liste – es gibt keinen zweiten Eintrag, der auseinanderlaufen könnte.
 * Die Fotos verlassen das Gerät nicht. Im Browser gibt es diese Ablage nicht.
 */

export const fotosMoeglich = Platform.OS !== 'web';

/** Foto-Adressen pro Thema-ID. */
export type BelegFotos = Readonly<Record<string, readonly string[]>>;

function belegOrdner(): Directory {
  return new Directory(Paths.document, 'belege');
}

function jahresOrdner(steuerjahr: number): Directory {
  return new Directory(belegOrdner(), String(steuerjahr));
}

/** Thema-IDs werden Ordnernamen – nur Buchstaben, Ziffern und Bindestrich, damit kein Pfad entsteht. */
const ORDNERNAME = /^[a-z0-9-]+$/i;

/** Liegt die Adresse in der Beleg-Ablage? Schützt davor, anderswo etwas zu löschen. */
function inAblage(uri: string): boolean {
  return uri.startsWith(`${belegOrdner().uri.replace(/\/$/, '')}/`) && !/(^|\/)\.\.(\/|$)/.test(uri);
}

/** Liest alle Fotos eines Steuerjahres, nach Thema, älteste zuerst. Bei Fehlern: keine. */
export function ladeBelegFotos(steuerjahr: number): BelegFotos {
  if (!fotosMoeglich) {
    return {};
  }
  try {
    const jahr = jahresOrdner(steuerjahr);
    if (!jahr.exists) {
      return {};
    }
    const ergebnis: Record<string, string[]> = {};
    for (const eintrag of jahr.list()) {
      if (!(eintrag instanceof Directory)) {
        continue;
      }
      const fotos = eintrag
        .list()
        .filter((f): f is File => f instanceof File)
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((f) => f.uri);
      if (fotos.length > 0) {
        ergebnis[eintrag.name] = fotos;
      }
    }
    return ergebnis;
  } catch {
    return {};
  }
}

/** Kopiert ein Foto (z. B. aus der Kamera, liegt nur im Zwischenspeicher) in die Ablage. */
export async function legeBelegFotoAb(
  steuerjahr: number,
  themaId: string,
  quelleUri: string,
): Promise<string> {
  if (!ORDNERNAME.test(themaId)) {
    throw new Error('Ungültige Thema-ID');
  }
  const ordner = new Directory(jahresOrdner(steuerjahr), themaId);
  ordner.create({ intermediates: true, idempotent: true });
  const endung = /\.(png|heic|jpe?g)$/i.exec(quelleUri)?.[0]?.toLowerCase() ?? '.jpg';
  const ziel = new File(ordner, `${Date.now()}${endung}`);
  await new File(quelleUri).copy(ziel);
  return ziel.uri;
}

/** Löscht ein Foto – nur innerhalb der Beleg-Ablage, alles andere wird abgelehnt. */
export function loescheBelegFoto(uri: string): void {
  if (!inAblage(uri)) {
    throw new Error('Foto liegt nicht in der Beleg-Ablage');
  }
  const foto = new File(uri);
  if (foto.exists) {
    foto.delete();
  }
}

/** Entfernt alle Fotos eines Steuerjahres. */
export function loescheAlleBelegFotos(steuerjahr: number): void {
  if (!fotosMoeglich) {
    return;
  }
  const jahr = jahresOrdner(steuerjahr);
  if (jahr.exists) {
    jahr.delete();
  }
}
