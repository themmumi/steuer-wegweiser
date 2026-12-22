import type { FormularHinweis, Thema } from '@/fragebogen/typen';

import { KENNZAHLEN_LISTE_2026 } from '../formular';

import {
  ABGLEICH,
  AUSPENDLER,
  BMF_AUSLAND,
  BMF_VERANLAGUNG,
  DBA_CH_15,
  DBA_CH_23,
  DBA_LI,
  ESTG_45,
  L17,
  L17A,
  L1I_2025,
  LLV_BEIBLATT,
  SG_QUELLENSTEUER,
  SG_VERANLAGUNG,
  STAND_L17,
  STAND_L1I,
  STEUERBUCH,
  TG_QUELLENSTEUER,
} from './quellen';

/** Steuer-Themen für alle, die in Österreich wohnen und in Liechtenstein oder der Schweiz arbeiten. */

/** Wo die im Arbeitsland abgezogene Steuer steht – für beide Länder gleich. */
const STEUER_IM_L17: FormularHinweis = {
  stand: STAND_L17,
  felder: [{ punkt: '6', kennzahl: '358', bezeichnung: 'Einbehaltene Steuer' }],
  beilagen: [],
  hinweise: [
    'Ohne Formular L 17, also bei nur zwölf Monatslöhnen, steht die anzurechnende ausländische Steuer laut Steuerbuch im L 1i unter der Kennzahl 377. Diese Kennzahl nennt auch die Kennzahlenliste des Finanzministeriums für 2026; das L 1i für 2026 selbst war noch nicht erschienen.',
  ],
  quellen: [L17, STEUERBUCH, KENNZAHLEN_LISTE_2026],
};

export const grenzErklaerung: Thema = {
  id: 'grenz-erklaerung',
  titel: 'Steuererklärung in Österreich',
  pflicht: true,
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-erklaerung.lohn',
      warum: 'Bei Lohn aus dem Ausland kann eine Steuererklärung in Österreich Pflicht sein.',
      text: 'Haben Sie 2026 Lohn aus Liechtenstein oder der Schweiz bekommen?',
      erklaerung: {
        begriff: 'Lohn aus dem Ausland',
        text: 'Gemeint ist Lohn von einem Arbeitgeber in Liechtenstein oder der Schweiz, auch für wenige Monate. Beginnt die Arbeit dort erst im nächsten Jahr, antworten Sie mit „Nein“.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'grenz-erklaerung.lohn', antworten: ['ja'] }]],
  kurzGesagt:
    'Wer in Österreich wohnt und im Ausland Lohn ohne österreichische Lohnsteuer bekommt, muss ab einem bestimmten Einkommen selbst eine Steuererklärung in Österreich abgeben. Dabei kann Steuer nachzuzahlen sein.',
  erklaerung: [
    'Hier geht es nicht um etwas zum Absetzen, sondern um eine mögliche Pflicht.',
    'Wurde vom Lohn noch keine österreichische Lohnsteuer abgezogen, ist das ein Grund für eine Pflichtveranlagung. Das Finanzministerium nennt dabei ausdrücklich Grenzgängerinnen und Grenzgänger.',
    'Die Pflicht gilt, wenn das gesamte Einkommen im Jahr über einer Grenze liegt. Für 2026 sind das 14.769 Euro.',
    'Die Frist endet am 30. April des folgenden Jahres auf Papier und am 30. Juni über FinanzOnline.',
    'Die österreichische Steuer kommt erst mit dem Bescheid. Steuer, die im Arbeitsland abgezogen wurde, kann angerechnet werden; dafür gibt es ein eigenes Thema.',
    'Zum Formular L 1 gehört die Beilage L 1i. Bei 13 oder 14 Monatslöhnen kommt das Formular L 17 dazu. Das ist der Lohnausweis für das österreichische Finanzamt.',
  ],
  belege: [
    'Lohnausweis des Arbeitgebers für das ganze Jahr',
    'Formular L 17, oder die Auskunft des Arbeitgebers, dass er es elektronisch übermittelt',
    'Monatliche Lohnabrechnungen',
  ],
  imFormular: {
    stand: STAND_L1I,
    felder: [
      { punkt: '1.4.1', bezeichnung: 'Grenzgänger im Sinne des § 16 Abs. 1 Z 4 lit. g' },
      {
        punkt: '1.4.6',
        bezeichnung:
          'in einem Land tätig, für welches das Doppelbesteuerungsabkommen die Anrechnungsmethode vorsieht',
      },
      {
        punkt: '2.1.1',
        kennzahl: '359',
        bezeichnung:
          'Einkünfte ohne Ausgaben für ergonomisch geeignetes Mobiliar für Telearbeit (Einnahmen abzüglich Werbungskosten ohne Kennzahl 158)',
      },
      {
        punkt: '2.2.1',
        bezeichnung: 'Anzahl der Lohnausweise/Lohnbescheinigungen (Formular L 17)',
      },
    ],
    beilagen: ['L 17 – Lohnausweis für Lohn aus dem Ausland'],
    hinweise: [
      'Das L 1i ist eine Beilage zum Formular L 1.',
      'Punkt 2.1 gilt laut Formular für Einkünfte ohne Lohnausweis, also wenn kein Formular L 17 vorhanden ist. Einkünfte mit Sonderzahlungen müssen laut Formular in einem L 17 stehen; dann gilt Punkt 2.2.',
      'Hat der Arbeitgeber das L 17 elektronisch übermittelt, ist laut Steuerbuch kein weiteres nötig, wenn die Angaben richtig sind.',
    ],
    quellen: [STEUERBUCH, L1I_2025],
  },
  finanzOnline: null,
  quellen: [BMF_VERANLAGUNG, BMF_AUSLAND, STEUERBUCH],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const liAnrechnung: Thema = {
  id: 'li-anrechnung',
  titel: 'Steuerabzug in Liechtenstein',
  pfade: ['B-LI'],
  fragen: [
    {
      id: 'li-anrechnung.abzug',
      warum: 'Steuer, die Liechtenstein abzieht, kann in Österreich angerechnet werden.',
      text: 'Wurde Ihnen 2026 vom Lohn in Liechtenstein Steuer abgezogen?',
      erklaerung: {
        begriff: 'Quellensteuer in Liechtenstein',
        text: 'Das ist Steuer, die der Arbeitgeber direkt vom Lohn abzieht. Sie steht auf der Lohnabrechnung und im Lohnausweis.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'li-anrechnung.abzug', antworten: ['ja'] }]],
  kurzGesagt:
    'Liechtenstein darf vom Lohn einen kleinen Teil als Steuer einbehalten. Dieser Abzug kann in Österreich auf die Steuer angerechnet werden, wenn er richtig nachgewiesen ist.',
  erklaerung: [
    'Als Grenzgängerin oder Grenzgänger gilt nach dem Abkommen mit Liechtenstein, wer nahe der Grenze wohnt und arbeitet und sich in der Regel an jedem Arbeitstag vom Wohnort zur Arbeit begibt.',
    'Der Lohn wird dann im Wohnland besteuert, also in Österreich. Liechtenstein darf höchstens 4 Prozent direkt vom Lohn einbehalten.',
    'Österreich rechnet diesen Abzug auf die eigene Steuer an. Das Finanzamt berücksichtigt ihn bei 13 oder 14 Monatslöhnen nur mit einem vollständigen Formular L 17.',
    'Wurde mehr abgezogen, als das Abkommen erlaubt, rechnet Österreich den Rest nicht an. Zu viel abgezogene Steuer muss man laut Steuerbuch in dem Land zurückverlangen, das sie einbehalten hat.',
    'Für Beschäftigte aus Österreich gibt es in Liechtenstein ein eigenes Beiblatt zum Lohnausweis. Es zeigt unter anderem den 13. und 14. Monatslohn, die Sozialabzüge und die Quellensteuer.',
  ],
  belege: [
    'Lohnausweis aus Liechtenstein mit dem Beiblatt für österreichische Grenzgänger',
    'Lohnabrechnungen, auf denen der Steuerabzug steht',
  ],
  imFormular: STEUER_IM_L17,
  finanzOnline: null,
  quellen: [DBA_LI, STEUERBUCH, LLV_BEIBLATT],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const chAnrechnung: Thema = {
  id: 'ch-anrechnung',
  titel: 'Quellensteuer in der Schweiz',
  pfade: ['B-CH'],
  fragen: [
    {
      id: 'ch-anrechnung.abzug',
      warum:
        'Quellensteuer aus der Schweiz kann in Österreich bis zu einem Höchstbetrag angerechnet werden.',
      text: 'Wurde Ihnen 2026 vom Lohn in der Schweiz Quellensteuer abgezogen?',
      erklaerung: {
        begriff: 'Quellensteuer in der Schweiz',
        text: 'Das ist Steuer, die der Arbeitgeber direkt vom Lohn abzieht und dem Kanton überweist. Sie steht auf der Lohnabrechnung und im Lohnausweis.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'ch-anrechnung.abzug', antworten: ['ja'] }]],
  kurzGesagt:
    'Für Arbeit in der Schweiz zieht der Arbeitgeber Quellensteuer ab. Österreich besteuert denselben Lohn auch, rechnet die Schweizer Steuer aber bis zu einem Höchstbetrag an.',
  erklaerung: [
    'Mit der Schweiz gibt es keine eigene Grenzgängerregel für die Steuer mehr. Der frühere Absatz im Abkommen wurde aufgehoben. Ältere Texte beschreiben noch die alte Regel.',
    'Lohn für Arbeit in der Schweiz darf dort besteuert werden. Der Arbeitgeber zieht dafür Quellensteuer ab und überweist sie dem Kanton. Im Kanton St. Gallen richtet sich der Tarif nach Zivilstand, Zahl der Kinder und Konfession.',
    'Wer in Österreich wohnt, versteuert diesen Lohn auch in Österreich. Damit nicht doppelt gezahlt wird, rechnet Österreich die Schweizer Steuer an. Angerechnet wird höchstens der Teil der österreichischen Steuer, der auf diesen Lohn entfällt.',
    'Ist die österreichische Steuer höher als die Schweizer Quellensteuer, bleibt der Unterschied in Österreich zu zahlen.',
  ],
  belege: [
    'Lohnausweis aus der Schweiz',
    'Lohnabrechnungen oder eine Bestätigung über die abgezogene Quellensteuer',
  ],
  imFormular: STEUER_IM_L17,
  finanzOnline: null,
  quellen: [DBA_CH_15, DBA_CH_23, TG_QUELLENSTEUER, SG_QUELLENSTEUER],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const chVeranlagung: Thema = {
  id: 'ch-veranlagung',
  titel: 'Weitere Abzüge in der Schweiz',
  pfade: ['B-CH'],
  fragen: [
    {
      id: 'ch-veranlagung.fast-alles',
      warum:
        'Nur wer fast alles in der Schweiz verdient, kann dort unter Umständen weitere Abzüge beantragen.',
      text: 'Haben Sie 2026 fast Ihr ganzes Einkommen in der Schweiz verdient?',
      erklaerung: {
        begriff: 'Quasi-Ansässigkeit',
        text: 'So heißt es in der Schweiz, wenn mindestens 90 Prozent aller Einkünfte weltweit von dort kommen. Bei Verheirateten zählen die Einkünfte von beiden zusammen.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'ch-veranlagung.fast-alles', antworten: ['ja'] }]],
  kurzGesagt:
    'Wer fast alles in der Schweiz verdient, kann dort unter Umständen weitere Abzüge beantragen. Der Antrag hat eine strenge Frist und kann die Steuer auch erhöhen.',
  erklaerung: [
    'Manche Abzüge sind im Tarif der Schweizer Quellensteuer nicht enthalten. Dafür gibt es die nachträgliche ordentliche Veranlagung.',
    'Ohne Wohnsitz in der Schweiz kommt sie vor allem in Frage, wenn mindestens 90 Prozent der weltweiten Einkünfte in der Schweiz steuerbar sind. Die Einkünfte der Ehepartnerin oder des Ehepartners zählen mit.',
    'Der Antrag muss bis 31. März des folgenden Jahres beim Kanton sein. Danach ist das Recht darauf verloren. Man muss ihn jedes Jahr neu stellen.',
    'Das Formular des Kantons St. Gallen warnt: Die Steuer kann dadurch niedriger oder höher werden, und ein gestellter Antrag lässt sich nicht zurückziehen.',
    'Wie sich das auf die Anrechnung in Österreich auswirkt, erklärt diese App nicht. Das ist eine Frage für eine Steuerberatung.',
  ],
  belege: [
    'Antragsformular des Kantons, in dem die Arbeit liegt',
    'Nachweise über alle Einkünfte im In- und Ausland, auch der Ehepartnerin oder des Ehepartners',
  ],
  imFormular: null,
  finanzOnline: null,
  quellen: [SG_VERANLAGUNG],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const grenzSonderzahlungen: Thema = {
  id: 'grenz-sonderzahlungen',
  titel: '13. Lohn, 14. Lohn und Bonus',
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-sonderzahlungen.erhalten',
      warum:
        'Für solche Zahlungen gibt es in Österreich einen begünstigten Steuersatz und ein eigenes Formular.',
      text: 'Haben Sie 2026 neben den zwölf Monatslöhnen einen 13. oder 14. Lohn oder einen Bonus bekommen?',
      erklaerung: {
        begriff: 'Sonderzahlungen',
        text: 'Das sind Zahlungen, die zusätzlich zum Monatslohn kommen, zum Beispiel Weihnachtsgeld, Urlaubsgeld, eine Gratifikation oder ein 13. Monatslohn.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'grenz-sonderzahlungen.erhalten', antworten: ['ja'] }]],
  kurzGesagt:
    'Für Sonderzahlungen wie den 13. und 14. Lohn gibt es in Österreich einen begünstigten Steuersatz. Das Finanzamt berücksichtigt ihn nur, wenn das Formular L 17 vollständig ausgefüllt ist.',
  erklaerung: [
    'Für Sonderzahlungen gibt es in Österreich einen begünstigten Steuersatz. Er kann auch bei Lohn aus dem Ausland gelten.',
    'Wer 13 oder 14 Monatslöhne bekommen hat, muss laut Steuerbuch jedenfalls das Formular L 17 einreichen.',
    'Ohne vollständig ausgefülltes Formular L 17 berücksichtigt das Finanzamt weder den begünstigten Steuersatz noch die im Ausland abgezogene Steuer.',
    'Das L 17 soll grundsätzlich der Arbeitgeber elektronisch übermitteln. Dann braucht man kein weiteres beizulegen, wenn die Angaben richtig sind.',
    'Laut Ausfüllhilfe L 17a gehören Gratifikationen, Bonusse und Prämien, die nicht monatlich laufend gezahlt werden, zu den sonstigen Bezügen.',
    'Eine Mitarbeiterprämie für 2026 hat im L 17 einen eigenen Punkt und gehört laut L 17a nicht zu den sonstigen Bezügen. Laut L 17a ist sie bis 500 Euro im Jahr steuerfrei, wenn es eine zusätzliche Zahlung ist, die bisher üblicherweise nicht gewährt wurde.',
    'Im L 17 stehen alle Beträge in Euro. Laut L 17a wird grundsätzlich zum Kurs des Zahlungstages umgerechnet. Das Finanzministerium veröffentlicht jedes Jahr eine Kurstabelle „L 17b“, frühestens Mitte Jänner des folgenden Jahres.',
  ],
  belege: [
    'Lohnausweis, auf dem der 13. oder 14. Lohn getrennt steht',
    'Lohnabrechnungen der Monate mit Sonderzahlung',
  ],
  imFormular: {
    stand: STAND_L17,
    felder: [
      { punkt: '4', kennzahl: '350', bezeichnung: 'Bruttobezüge' },
      {
        punkt: '4.3',
        kennzahl: '351',
        bezeichnung:
          'Sonstige Bezüge, die neben dem laufenden Arbeitslohn nicht monatlich gewährt werden',
      },
      {
        punkt: '4.12',
        bezeichnung:
          'Mitarbeiterprämie gemäß § 124b Z 478 lit. f EStG 1988, wenn es sich dabei um eine zusätzliche Zahlung handelt, die üblicherweise bisher nicht gewährt wurde (Gesamtbetrag)',
      },
      {
        punkt: '5.2',
        kennzahl: '347',
        bezeichnung: 'Einbehaltene Sozialversicherungsbeiträge für Bezüge gemäß Kennzahl 351',
      },
    ],
    beilagen: [],
    hinweise: [],
    quellen: [L17, L17A],
  },
  finanzOnline: null,
  quellen: [STEUERBUCH, L17A],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const grenzVorauszahlung: Thema = {
  id: 'grenz-vorauszahlung',
  titel: 'Nachzahlung und Vorauszahlungen',
  pflicht: true,
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-vorauszahlung.bescheid',
      warum: 'Vorauszahlungen haben feste Termine. Die App erklärt dann, wie sie ablaufen.',
      text: 'Haben Sie vom Finanzamt schon einen Bescheid über Vorauszahlungen bekommen?',
      erklaerung: {
        begriff: 'Vorauszahlung',
        text: 'Das sind Teilbeträge für die Einkommensteuer, die man unter dem Jahr an das Finanzamt zahlt. Den Betrag legt das Finanzamt mit einem Bescheid fest.',
      },
    },
  ],
  relevantWenn: [
    [{ frageId: 'grenz-vorauszahlung.bescheid', antworten: ['ja'] }],
    // Auch ohne Bescheid wichtig: Wer Lohn aus dem Ausland hat, sollte es vorher wissen.
    [{ frageId: 'grenz-erklaerung.lohn', antworten: ['ja'] }],
  ],
  kurzGesagt:
    'Nach der Steuererklärung kann das Finanzamt Vorauszahlungen festsetzen. Dann können eine Nachzahlung für das alte Jahr und Vorauszahlungen für das neue Jahr zusammenkommen.',
  erklaerung: [
    'Bei Lohn ohne österreichische Lohnsteuer wird die Steuer erst nach der Steuererklärung berechnet. Sie kommt dann für das ganze Jahr auf einmal.',
    'Danach kann das Finanzamt Vorauszahlungen festsetzen. Grundlage ist das zuletzt veranlagte Jahr, mit einem kleinen Zuschlag. Wären es im Jahr höchstens 300 Euro, entfallen sie.',
    'Zu zahlen ist je ein Viertel am 15. Februar, 15. Mai, 15. August und 15. November.',
    'Im selben Jahr können also die Nachzahlung für das alte Jahr und die Vorauszahlungen für das neue zusammentreffen.',
    'Sinkt das Einkommen, kann man beim Finanzamt eine niedrigere Vorauszahlung beantragen. Für das laufende Jahr geht das bis 30. September.',
  ],
  belege: [
    'Letzter Einkommensteuerbescheid und Bescheid über die Vorauszahlungen',
    'Zahlungsbelege der Vorauszahlungen',
    'Aktuelle Lohnabrechnungen, wenn sich das Einkommen geändert hat',
  ],
  imFormular: null,
  finanzOnline: null,
  quellen: [ESTG_45, STEUERBUCH],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};
