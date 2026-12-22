import type { Ablauf } from '@/fragebogen/typen';

/**
 * „So geht es weiter“: der Ablauf nach dem Ergebnis. Die Schritte fassen nur zusammen, was im
 * Grundwissen (`belegtIn`) mit amtlicher Quelle steht. Den Weg durch die Menüs von FinanzOnline
 * nennen sie nicht, solange er nicht belegt ist.
 */
export const ablaeufe: readonly Ablauf[] = [
  {
    id: 'veranlagung',
    pfade: ['A'],
    // Mit Lohn aus dem Ausland gelten andere Formulare und Termine, siehe unten.
    nichtMit: ['B-LI', 'B-CH'],
    titel: 'Von den Unterlagen bis zum Absenden',
    schritte: [
      {
        titel: 'Unterlagen sammeln',
        text: 'Die Checkliste zeigt, was zu den eigenen Themen passt. Mitschicken muss man die Belege nicht, aber sieben Jahre aufbewahren.',
        belegtIn: ['wie'],
        seite: 'unterlagen',
      },
      {
        titel: 'Jahreslohnzettel abwarten',
        text: 'Der Arbeitgeber schickt den Lohnzettel selbst an das Finanzamt, grundsätzlich bis Ende Februar 2027. Erst dann kann das Finanzamt den Antrag bearbeiten.',
        belegtIn: ['lohnzettel', 'wie'],
      },
      {
        titel: 'Einen Weg wählen',
        text: 'Es gibt drei Wege: im Internet über FinanzOnline, mit dem Formular L 1 per Post oder persönlich beim Finanzamt. Der übliche Zugang zu FinanzOnline ist die ID Austria.',
        belegtIn: ['wie', 'zugang'],
      },
      {
        titel: 'Formular ausfüllen',
        text: 'Der Formular-Zettel zeigt, wo die eigenen Themen im Formular stehen. Für eine Gutschrift braucht das Finanzamt außerdem die Bankverbindung, wenn es sie noch nicht kennt.',
        belegtIn: ['wie'],
        seite: 'zettel',
      },
      {
        titel: 'Absenden',
        text: 'Für einen freiwilligen Antrag zum Jahr 2026 ist bis 31. Dezember 2031 Zeit. Ist die Arbeitnehmerveranlagung Pflicht, gelten andere Fristen; sie stehen beim Thema „Mehrere Arbeitgeber“.',
        belegtIn: ['wie', 'was'],
      },
    ],
  },
  {
    id: 'grenz-erklaerung',
    pfade: ['B-LI', 'B-CH'],
    titel: 'Steuererklärung mit Lohn aus dem Ausland',
    schritte: [
      {
        titel: 'Unterlagen sammeln',
        text: 'Die Checkliste zeigt, was zu den eigenen Themen passt. Mitschicken muss man die Belege nicht, aber sieben Jahre aufbewahren.',
        belegtIn: ['grenz-steuerfristen'],
        seite: 'unterlagen',
      },
      {
        titel: 'Im Lohnbüro nach dem L 17 fragen',
        text: 'Das L 17 ist der Lohnausweis für das österreichische Finanzamt. Grundsätzlich soll es der Arbeitgeber elektronisch übermitteln. Ob er das macht, weiß das Lohnbüro.',
        belegtIn: ['grenz-formulare'],
      },
      {
        titel: 'Formulare ausfüllen',
        text: 'Zum Formular L 1 gehört bei Lohn aus dem Ausland die Beilage L 1i. Beide gibt es auch in FinanzOnline. Der Formular-Zettel zeigt, wo die eigenen Themen stehen.',
        belegtIn: ['grenz-formulare', 'zugang'],
        seite: 'zettel',
      },
      {
        titel: 'Rechtzeitig abgeben',
        text: 'Ist die Erklärung für 2026 Pflicht, muss sie bis 30. April 2027 auf Papier oder bis 30. Juni 2027 über FinanzOnline beim Finanzamt sein.',
        belegtIn: ['grenz-steuerfristen'],
        seite: 'fristen',
      },
      {
        titel: 'Bescheid lesen',
        text: 'Nach dem Bescheid kann das Finanzamt Vorauszahlungen für das laufende Jahr festsetzen. Sie sind in vier Teilen zu zahlen.',
        belegtIn: ['grenz-steuerfristen'],
      },
    ],
  },
  {
    id: 'c-ch-antrag',
    pfade: ['C-CH'],
    titel: 'Arbeitnehmerveranlagung ohne Wohnsitz in Österreich',
    schritte: [
      {
        titel: 'Formulare vorbereiten',
        text: 'Gebraucht wird das Formular L 1 mit der Beilage L 1i. Wer wie mit Wohnsitz in Österreich behandelt werden möchte, braucht zusätzlich das Formular E 9 mit einer Bestätigung der Steuerbehörde im Wohnland.',
        belegtIn: ['c-ch-antrag'],
        seite: 'zettel',
      },
      {
        titel: 'Unterlagen sammeln',
        text: 'Die Checkliste zeigt, was zu den eigenen Themen passt.',
        belegtIn: ['c-ch-antrag'],
        seite: 'unterlagen',
      },
      {
        titel: 'Absenden',
        text: 'Besteht keine Pflicht zur Veranlagung, ist für das Jahr 2026 bis 31. Dezember 2031 Zeit.',
        belegtIn: ['c-ch-antrag'],
      },
      {
        titel: 'Bescheid lesen',
        text: 'Es kann auch eine Nachzahlung herauskommen. Gegen den Bescheid kann man innerhalb eines Monats Beschwerde einlegen. Einen freiwilligen Antrag kann man auch wieder zurückziehen.',
        belegtIn: ['c-ch-antrag'],
      },
    ],
  },
  {
    id: 'c-li-rueckerstattung',
    pfade: ['C-LI'],
    titel: 'Zu viel abgezogene Lohnsteuer zurückverlangen',
    schritte: [
      {
        titel: 'Das Jahresende abwarten',
        text: 'Möglich ist der Antrag erst nach Ablauf des Jahres, in dem die Steuer abgezogen wurde.',
        belegtIn: ['c-li-rueckerstattung'],
      },
      {
        titel: 'Unterlagen sammeln',
        text: 'Die Checkliste zeigt, was zu den eigenen Themen passt.',
        belegtIn: ['c-li-rueckerstattung'],
        seite: 'unterlagen',
      },
      {
        titel: 'Antrag im Internet ausfüllen',
        text: 'Man füllt den Antrag im Internet aus und sendet ihn ab. Das Finanzministerium nennt das Vorausmeldung.',
        belegtIn: ['c-li-rueckerstattung'],
      },
      {
        titel: 'Ausdruck bestätigen lassen',
        text: 'Man druckt die Vorausmeldung mit der Bestätigung der Übermittlung aus und unterschreibt sie. Die Steuerbehörde im Wohnland bestätigt darauf, dass man dort ansässig ist.',
        belegtIn: ['c-li-rueckerstattung'],
      },
      {
        titel: 'Mit der Post schicken',
        text: 'Alles zusammen geht mit der Post an das Finanzamt für Großbetriebe. Anders eingebrachte Anträge sind nicht zulässig.',
        belegtIn: ['c-li-rueckerstattung'],
      },
    ],
  },
];
