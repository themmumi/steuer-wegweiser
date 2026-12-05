import type { Grundbegriff, Quelle } from '@/fragebogen/typen';

// Jede Aussage ist am 24.11.2026 mit der genannten Seite abgeglichen worden.
const ABGLEICH = '2026-11-24';

const lexikonWerbungskosten: Quelle = {
  titel: 'oesterreich.gv.at – Lexikon: Werbungskosten',
  url: 'https://www.oesterreich.gv.at/de/lexicon/W/Seite.991363',
};
const bmfWerbungskosten: Quelle = {
  titel: 'BMF – Werbungskosten Überblick',
  url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/werbungskosten/werbungskosten-ueberblick.html',
};
const bmfSonderausgaben: Quelle = {
  titel: 'BMF – Sonderausgaben Überblick',
  url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/sonderausgaben/sonderausgaben-ueberblick.html',
};
const bmfAussergewoehnlich: Quelle = {
  titel: 'BMF – Außergewöhnliche Belastungen Überblick',
  url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/aussergewoehnliche-belastungen/aussergewoehnliche-belastungen-ueberblick.html',
};
const lexikonEinkommensteuer: Quelle = {
  titel: 'oesterreich.gv.at – Lexikon: Einkommensteuer',
  url: 'https://www.oesterreich.gv.at/de/lexicon/E/Seite.991646',
};
const lexikonAbsetzbetrag: Quelle = {
  titel: 'oesterreich.gv.at – Lexikon: Absetzbetrag',
  url: 'https://www.oesterreich.gv.at/lexicon/A/Seite.991612.html',
};
const lexikonFreibetrag: Quelle = {
  titel: 'oesterreich.gv.at – Lexikon: Freibetrag',
  url: 'https://www.oesterreich.gv.at/de/lexicon/F/Seite.991106',
};
const lexikonLohnzettel: Quelle = {
  titel: 'oesterreich.gv.at – Lexikon: Lohnzettel',
  url: 'https://www.oesterreich.gv.at/de/lexicon/L/Seite.990043',
};
const lexikonL16: Quelle = {
  titel: 'oesterreich.gv.at – Lexikon: L16 – Lohnzettel und Beitragsgrundlagennachweis',
  url: 'https://www.oesterreich.gv.at/de/lexicon/L/Seite.991654',
};

/** Grundbegriffe, die in vielen Themen vorkommen, aber zu keiner einzelnen Frage gehören. */
export const grundbegriffe: readonly Grundbegriff[] = [
  {
    begriff: 'Werbungskosten',
    text:
      'Kosten, die durch die Arbeit als Arbeitnehmerin oder Arbeitnehmer entstehen – zum Beispiel ' +
      'für einen Computer, Fachbücher oder Arbeitskleidung. Gemeint sind Ausgaben, die mit dieser ' +
      'Arbeit in unmittelbarem Zusammenhang stehen.',
    quellen: [lexikonWerbungskosten, bmfWerbungskosten],
    geprueftAm: null,
    quellenAbgleichAm: ABGLEICH,
  },
  {
    begriff: 'Sonderausgaben',
    text:
      'Bestimmte private Ausgaben, die das Einkommensteuergesetz aufzählt und steuerlich begünstigt – ' +
      'zum Beispiel Kirchenbeiträge, Spenden an bestimmte Organisationen oder Kosten für die ' +
      'Steuerberatung. Sind solche Ausgaben zugleich Werbungskosten, zählen sie als Werbungskosten.',
    quellen: [bmfSonderausgaben, lexikonEinkommensteuer],
    geprueftAm: null,
    quellenAbgleichAm: ABGLEICH,
  },
  {
    begriff: 'Außergewöhnliche Belastungen',
    text:
      'Ausgaben für das eigene Leben, die das Gesetz ausdrücklich zum Abzug zulässt – ohne diese ' +
      'Regel wären sie nicht absetzbar. Wie die Sonderausgaben werden sie vom Gesamtbetrag der ' +
      'Einkünfte abgezogen.',
    quellen: [bmfAussergewoehnlich, lexikonEinkommensteuer],
    geprueftAm: null,
    quellenAbgleichAm: ABGLEICH,
  },
  {
    begriff: 'Absetzbetrag',
    text:
      'Ein Betrag, der in voller Höhe direkt von der Einkommensteuer abgezogen wird. Ein ' +
      'Absetzbetrag ist etwas anderes als ein Freibetrag.',
    quellen: [lexikonAbsetzbetrag],
    geprueftAm: null,
    quellenAbgleichAm: ABGLEICH,
  },
  {
    begriff: 'Freibetrag',
    text:
      'Ein Betrag, der bei der Arbeitnehmerveranlagung vom Einkommen abgezogen wird, bevor die ' +
      'Steuer berechnet wird. Dadurch wird die Grundlage kleiner, aus der sich die Steuer ergibt. ' +
      'Beispiele sind Werbungskosten und Sonderausgaben.',
    quellen: [lexikonFreibetrag],
    geprueftAm: null,
    quellenAbgleichAm: ABGLEICH,
  },
  {
    begriff: 'Lohnzettel (L 16)',
    text:
      'Eine Aufstellung aller Lohnzahlungen eines Kalenderjahres. Die Arbeitgeberin oder der ' +
      'Arbeitgeber stellt den Lohnzettel nach Ablauf des Jahres aus und übermittelt ihn an das ' +
      'Finanzamt.',
    quellen: [lexikonLohnzettel, lexikonL16],
    geprueftAm: null,
    quellenAbgleichAm: ABGLEICH,
  },
];
