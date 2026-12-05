import { View } from 'react-native';

import { Abstand } from '@/design/masse';
import { useFragebogen } from '@/fragebogen/zustand';
import { anbieter } from '@/inhalte/anbieter';
import { Bildschirm } from '@/komponenten/Bildschirm';
import { datumText } from '@/komponenten/EntwurfHinweis';
import { Schrifttext } from '@/komponenten/Schrifttext';

const FEHLT = 'Wird vor der Veröffentlichung ergänzt.';

/**
 * Dauerhaft erreichbare Hinweise: was die App ist und nicht ist, Gewähr, Stand
 * der Inhalte, Umgang mit Daten und wer hinter der App steht.
 * Vorläufiger Wortlaut – vor der Veröffentlichung rechtlich prüfen lassen
 * (docs/pruefung-rechtlich.md).
 */
export default function Info() {
  const { fragebogen } = useFragebogen();
  const texte = [...fragebogen.themen, ...fragebogen.grundwissen];
  const geprueft = texte.filter((t) => t.geprueftAm !== null).length;

  return (
    <Bildschirm>
      <Schrifttext art="titel">Über diese App</Schrifttext>

      <View style={{ gap: Abstand.m }}>
        <Schrifttext art="ueberschrift">Was die App ist</Schrifttext>
        <Schrifttext>
          Die App gibt allgemeine Informationen zur Arbeitnehmerveranlagung. Sie ist keine
          Steuerberatung. Sie prüft Ihren persönlichen Fall nicht, füllt nichts für Sie aus und
          schickt nichts ans Finanzamt.
        </Schrifttext>
        <Schrifttext>
          Das Ergebnis zeigt nur, welche Themen nach Ihren Antworten eine Rolle spielen könnten. Ob
          etwas in Ihrem Fall tatsächlich gilt, entscheidet das Finanzamt.
        </Schrifttext>
        <Schrifttext>
          Für Ihre Angaben beim Finanzamt sind Sie selbst verantwortlich. Wenn Sie unsicher sind,
          fragen Sie das Finanzamt, die Arbeiterkammer oder eine Steuerberatung.
        </Schrifttext>
        <Schrifttext>
          Diese App ist kein Angebot des Finanzamts und nicht mit FinanzOnline verbunden.
        </Schrifttext>
      </View>

      <View style={{ gap: Abstand.m }}>
        <Schrifttext art="ueberschrift">Keine Gewähr</Schrifttext>
        <Schrifttext>
          Die Texte wurden sorgfältig aus amtlichen Quellen zusammengestellt. Trotzdem können sie
          Fehler enthalten, unvollständig sein oder nicht mehr aktuell sein. Maßgeblich sind immer
          die Gesetze und die Auskünfte des Finanzamts.
        </Schrifttext>
      </View>

      <View style={{ gap: Abstand.m }}>
        <Schrifttext art="ueberschrift">Stand der Inhalte</Schrifttext>
        <Schrifttext>Die Inhalte gelten für das Steuerjahr {fragebogen.steuerjahr}.</Schrifttext>
        {fragebogen.quellenAbgleichAm ? (
          <Schrifttext>
            Zuletzt mit den amtlichen Quellen verglichen am{' '}
            {datumText(fragebogen.quellenAbgleichAm)}.
          </Schrifttext>
        ) : null}
        <Schrifttext>
          Von einer Fachperson geprüft: {geprueft} von {texte.length} Texten. Ungeprüfte Texte sind
          als „Entwurf“ gekennzeichnet.
        </Schrifttext>
      </View>

      <View style={{ gap: Abstand.m }}>
        <Schrifttext art="ueberschrift">Ihre Daten</Schrifttext>
        <Schrifttext>
          Ihre Antworten, die Haken in der Unterlagen-Checkliste, Fotos von Belegen, eingeschaltete
          Erinnerungen und Ihre Wahl, wie viel die App erklärt, werden nur auf diesem Gerät
          gespeichert. Auch Erinnerungen plant nur dieses Gerät; es gibt keine Push-Nachrichten. Es gibt kein Konto und keinen Server.
          Die App überträgt nichts davon und verwendet keine Dienste, die Ihr Verhalten auswerten.
        </Schrifttext>
        <Schrifttext>
          Mit „Alles löschen“ auf dem Startbildschirm entfernen Sie all das von diesem Gerät.
        </Schrifttext>
        <Schrifttext>
          Wenn Sie eine Quelle antippen, öffnet sich die Seite in Ihrem Browser. Ab dann gelten die
          Regeln dieser Seite.
        </Schrifttext>
        <Schrifttext>
          Wenn Ihr Handy Sicherungen anlegt, zum Beispiel in einer Cloud, können die gespeicherten
          Antworten und Fotos darin enthalten sein.
        </Schrifttext>
      </View>

      <View style={{ gap: Abstand.m }}>
        <Schrifttext art="ueberschrift">Wer hinter der App steht</Schrifttext>
        <Schrifttext>Name: {anbieter.name ?? FEHLT}</Schrifttext>
        <Schrifttext>Ort: {anbieter.ort ?? FEHLT}</Schrifttext>
        <Schrifttext>Kontakt: {anbieter.kontakt ?? FEHLT}</Schrifttext>
        <Schrifttext>Zweck: {anbieter.zweck}</Schrifttext>
        <Schrifttext>Grundlegende Richtung: {anbieter.richtung}</Schrifttext>
      </View>
    </Bildschirm>
  );
}
