import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { useRef, useState } from 'react';
import { Platform, View } from 'react-native';

import { Abstand } from '@/design/masse';
import { ausdruckHtml } from '@/fragebogen/ausdruck';
import { useFragebogen } from '@/fragebogen/zustand';
import { raeumeNebenbeiAuf } from '@/speicher/zwischendateien';

import { Knopf } from './Knopf';
import { Schrifttext } from './Schrifttext';

/** Im Browser: das HTML in einem unsichtbaren Rahmen drucken („Als PDF speichern“ im Druckdialog). */
function druckeImBrowser(html: string) {
  const rahmen = document.createElement('iframe');
  rahmen.style.position = 'fixed';
  rahmen.style.width = '0';
  rahmen.style.height = '0';
  rahmen.style.border = '0';
  document.body.appendChild(rahmen);
  const dok = rahmen.contentWindow?.document;
  if (!dok || !rahmen.contentWindow) {
    rahmen.remove();
    throw new Error('Kein Druckrahmen');
  }
  dok.open();
  dok.write(html);
  dok.close();
  rahmen.contentWindow.focus();
  rahmen.contentWindow.print();
  setTimeout(() => rahmen.remove(), 1000);
}

/**
 * Erstellt auf dem Gerät ein PDF mit Ergebnis, Formular-Zettel und Unterlagen-Checkliste und
 * öffnet das Teilen-Menü (speichern, drucken, per Mail schicken). Nichts
 * verlässt das Gerät, außer man teilt es selbst.
 */
export function PdfKnopf() {
  const { fragebogen, antworten, abgehakt, lage } = useFragebogen();
  const [fehler, setFehler] = useState(false);
  const laeuft = useRef(false);

  async function erstelle() {
    if (laeuft.current) {
      return;
    }
    laeuft.current = true;
    setFehler(false);
    try {
      const html = ausdruckHtml(fragebogen, antworten, abgehakt, new Date(), lage);
      if (Platform.OS === 'web') {
        druckeImBrowser(html);
        return;
      }
      // Das vorige PDF weg. Das neue bleibt bis zum nächsten Start, weil eine andere App es nach
      // dem Teilen noch lesen könnte.
      raeumeNebenbeiAuf(['pdf']);
      const { uri } = await Print.printToFileAsync({ html });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          UTI: 'com.adobe.pdf',
          dialogTitle: 'Meine Übersicht teilen',
        });
      } else {
        await Print.printAsync({ uri });
      }
    } catch {
      setFehler(true);
    } finally {
      laeuft.current = false;
    }
  }

  return (
    <View style={{ gap: Abstand.s }}>
      <Knopf
        titel="Als PDF speichern oder teilen"
        art="neben"
        vorleseHinweis="Erstellt ein PDF mit Ihrem Ergebnis, dem Formular-Zettel und Ihrer Unterlagen-Liste"
        onPress={erstelle}
      />
      <Schrifttext gedaempft>
        Zum Ausdrucken, Aufheben oder für ein Beratungsgespräch. Das PDF entsteht auf diesem Gerät.
      </Schrifttext>
      {fehler ? (
        <Schrifttext>Das PDF konnte nicht erstellt werden. Bitte noch einmal versuchen.</Schrifttext>
      ) : null}
    </View>
  );
}
