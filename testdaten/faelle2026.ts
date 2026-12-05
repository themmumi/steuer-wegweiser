import type { Antworten, ThemaStatus } from '@/fragebogen/typen';

/**
 * Erfundene Beispielfälle für den Fragebogen 2026. Keine echten Personen.
 * `erwartet` nennt pro Thema den Status, den die Logik liefern soll.
 */
export type Testfall = {
  name: string;
  antworten: Antworten;
  /** Fragen, die in diesem Fall gestellt werden, in Reihenfolge. */
  gestellteFragen: string[];
  erwartet: Record<string, ThemaStatus>;
};

/**
 * Alle Fragen nach dem Arbeitsweg, in der Reihenfolge der App. Die Folgefrage
 * zu den Reisekosten kommt nur, wenn jemand beruflich unterwegs war (oder es nicht weiß).
 */
const nachDemArbeitsweg = (mitReiseFolgefrage: boolean) => [
  'telearbeit.tage',
  'arbeitsmittel.gekauft',
  'bildung.bezahlt',
  'reisen.unterwegs',
  ...(mitReiseFolgefrage ? ['reisen.selbst'] : []),
  'beitraege.gezahlt',
  'familie.kind',
  'familie.unterhalt',
  'spenden.gezahlt',
  'krankheit.kosten',
  'krankheit.behinderung',
  'einkommen.gering',
  'arbeitgeber.gleichzeitig',
];

export const faelle2026: Testfall[] = [
  {
    name: 'Erika Musterfrau: langer Arbeitsweg, zwei Kinder, spendet, sonst nichts',
    antworten: {
      'arbeitsweg.weit': 'ja',
      'telearbeit.tage': 'nein',
      'arbeitsmittel.gekauft': 'nein',
      'bildung.bezahlt': 'nein',
      'reisen.unterwegs': 'nein',
      'beitraege.gezahlt': 'nein',
      'familie.kind': 'ja',
      'familie.unterhalt': 'nein',
      'spenden.gezahlt': 'ja',
      'krankheit.kosten': 'nein',
      'krankheit.behinderung': 'nein',
      'einkommen.gering': 'nein',
      'arbeitgeber.gleichzeitig': 'nein',
    },
    gestellteFragen: ['arbeitsweg.weit', ...nachDemArbeitsweg(false)],
    erwartet: {
      arbeitsweg: 'koennteZutreffen',
      telearbeit: 'trifftNichtZu',
      arbeitsmittel: 'trifftNichtZu',
      bildung: 'trifftNichtZu',
      reisen: 'trifftNichtZu',
      beitraege: 'trifftNichtZu',
      familie: 'koennteZutreffen',
      spenden: 'koennteZutreffen',
      krankheit: 'trifftNichtZu',
      einkommen: 'trifftNichtZu',
      arbeitgeber: 'trifftNichtZu',
    },
  },
  {
    name: 'Max Mustermann: kurzer Weg ohne Bus, Homeoffice, Kurs, Gewerkschaft, zahlt Unterhalt, zwei Stellen',
    antworten: {
      'arbeitsweg.weit': 'nein',
      'arbeitsweg.oeffis': 'ja',
      'telearbeit.tage': 'ja',
      'arbeitsmittel.gekauft': 'ja',
      'bildung.bezahlt': 'ja',
      'reisen.unterwegs': 'ja',
      'reisen.selbst': 'ja',
      'beitraege.gezahlt': 'ja',
      'familie.kind': 'nein',
      'familie.unterhalt': 'ja',
      'spenden.gezahlt': 'nein',
      'krankheit.kosten': 'ja',
      'krankheit.behinderung': 'nein',
      'einkommen.gering': 'nein',
      'arbeitgeber.gleichzeitig': 'ja',
    },
    gestellteFragen: ['arbeitsweg.weit', 'arbeitsweg.oeffis', ...nachDemArbeitsweg(true)],
    erwartet: {
      arbeitsweg: 'koennteZutreffen',
      telearbeit: 'koennteZutreffen',
      arbeitsmittel: 'koennteZutreffen',
      bildung: 'koennteZutreffen',
      reisen: 'koennteZutreffen',
      beitraege: 'koennteZutreffen',
      familie: 'koennteZutreffen',
      spenden: 'trifftNichtZu',
      krankheit: 'koennteZutreffen',
      einkommen: 'trifftNichtZu',
      arbeitgeber: 'koennteZutreffen',
    },
  },
  {
    name: 'Lehrling Lena Beispiel: kurzer Weg mit Bus, wenig verdient, sonst nichts',
    antworten: {
      'arbeitsweg.weit': 'nein',
      'arbeitsweg.oeffis': 'nein',
      'telearbeit.tage': 'nein',
      'arbeitsmittel.gekauft': 'nein',
      'bildung.bezahlt': 'nein',
      'reisen.unterwegs': 'nein',
      'beitraege.gezahlt': 'nein',
      'familie.kind': 'nein',
      'familie.unterhalt': 'nein',
      'spenden.gezahlt': 'nein',
      'krankheit.kosten': 'nein',
      'krankheit.behinderung': 'nein',
      'einkommen.gering': 'ja',
      'arbeitgeber.gleichzeitig': 'nein',
    },
    gestellteFragen: ['arbeitsweg.weit', 'arbeitsweg.oeffis', ...nachDemArbeitsweg(false)],
    erwartet: {
      arbeitsweg: 'trifftNichtZu',
      telearbeit: 'trifftNichtZu',
      arbeitsmittel: 'trifftNichtZu',
      bildung: 'trifftNichtZu',
      reisen: 'trifftNichtZu',
      beitraege: 'trifftNichtZu',
      familie: 'trifftNichtZu',
      spenden: 'trifftNichtZu',
      krankheit: 'trifftNichtZu',
      einkommen: 'koennteZutreffen',
      arbeitgeber: 'trifftNichtZu',
    },
  },
  {
    name: 'Franz Probe, 61: Behindertenpass, bei vielem unsicher',
    antworten: {
      'arbeitsweg.weit': 'weissNicht',
      'arbeitsweg.oeffis': 'nein',
      'telearbeit.tage': 'weissNicht',
      'arbeitsmittel.gekauft': 'weissNicht',
      'bildung.bezahlt': 'weissNicht',
      'reisen.unterwegs': 'weissNicht',
      'reisen.selbst': 'weissNicht',
      'beitraege.gezahlt': 'weissNicht',
      'familie.kind': 'nein',
      'familie.unterhalt': 'weissNicht',
      'spenden.gezahlt': 'weissNicht',
      'krankheit.kosten': 'weissNicht',
      'krankheit.behinderung': 'ja',
      'einkommen.gering': 'nein',
      'arbeitgeber.gleichzeitig': 'weissNicht',
    },
    gestellteFragen: ['arbeitsweg.weit', 'arbeitsweg.oeffis', ...nachDemArbeitsweg(true)],
    erwartet: {
      arbeitsweg: 'unklar',
      telearbeit: 'unklar',
      arbeitsmittel: 'unklar',
      bildung: 'unklar',
      reisen: 'unklar',
      beitraege: 'unklar',
      familie: 'unklar',
      spenden: 'unklar',
      krankheit: 'koennteZutreffen',
      einkommen: 'trifftNichtZu',
      arbeitgeber: 'unklar',
    },
  },
];
