import { useRouter } from 'expo-router';

import { Bildschirm } from '@/komponenten/Bildschirm';
import { Hinweisbox } from '@/komponenten/Hinweisbox';
import { Knopf } from '@/komponenten/Knopf';
import { Schrifttext } from '@/komponenten/Schrifttext';

/**
 * Vorläufiger Text. Der endgültige Wortlaut wird vor der Veröffentlichung
 * rechtlich geprüft (siehe docs/plan.md, Abschnitt 3).
 */
export default function Hinweis() {
  const router = useRouter();

  return (
    <Bildschirm
      fuss={<Knopf titel="Verstanden, weiter" onPress={() => router.push('/erfahrung')} />}>
      <Schrifttext art="titel">Bevor es losgeht</Schrifttext>
      <Hinweisbox titel="Das macht die App" ton="info" symbol="checkmark-circle-outline">
        <Schrifttext>
          Sie erklärt allgemein, was Arbeitnehmerinnen und Arbeitnehmer von der Steuer absetzen
          können, und zeigt, wo Sie es in FinanzOnline eintragen.
        </Schrifttext>
      </Hinweisbox>
      <Hinweisbox titel="Das macht die App nicht" symbol="close-circle-outline">
        <Schrifttext>
          Sie ist keine Steuerberatung. Sie prüft Ihren persönlichen Fall nicht und schickt nichts
          ans Finanzamt.
        </Schrifttext>
      </Hinweisbox>
      <Schrifttext>
        Für Ihre Angaben beim Finanzamt sind Sie selbst verantwortlich. Wenn Sie unsicher sind,
        fragen Sie das Finanzamt, die Arbeiterkammer oder eine Steuerberatung.
      </Schrifttext>
      <Schrifttext>
        Die Texte stammen aus amtlichen Quellen. Trotzdem können sie Fehler enthalten oder nicht
        mehr aktuell sein. Eine Gewähr gibt es nicht.
      </Schrifttext>
      <Schrifttext gedaempft>
        Diese App ist kein Angebot des Finanzamts und nicht mit FinanzOnline verbunden. Diese
        Hinweise finden Sie jederzeit im Hauptmenü unter „Über diese App“.
      </Schrifttext>
    </Bildschirm>
  );
}
