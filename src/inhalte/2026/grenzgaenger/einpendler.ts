import type { Thema } from '@/fragebogen/typen';

import { AUSFUELLHILFE_L2, FORMULAR_L1, FORMULAR_STAND } from '../formular';
import {
  ABGLEICH,
  ABGLEICH_C_LI,
  AMS,
  BKA_FAMILIE,
  BMF_RUECKERSTATTUNG,
  BMF_STEUERPFLICHT,
  BSV_TELEARBEIT,
  DBA_LI,
  E9,
  EINPENDLER,
  LLV_TELEARBEIT,
  LSTR,
  OEGK,
  OE_EINPENDLER,
  OE_FAMILIE,
  STAND_L1I,
  STEUERBUCH,
  WKO_EINPENDLER,
} from './quellen';

/**
 * Themen für alle, die in Liechtenstein oder der Schweiz wohnen und in Österreich
 * arbeiten. Erklärt wird nur die österreichische Seite.
 */

export const cLiLohnsteuer: Thema = {
  id: 'c-li-lohnsteuer',
  titel: 'Lohnsteuer in Österreich (Wohnen in Liechtenstein)',
  pflicht: true,
  pfade: ['C-LI'],
  fragen: [
    {
      id: 'c-li-lohnsteuer.abzug',
      warum: 'Zu viel abgezogene Steuer kann man unter Umständen zurückverlangen.',
      text: 'Zieht Ihr Arbeitgeber in Österreich Lohnsteuer von Ihrem Lohn ab?',
      erklaerung: {
        begriff: 'Lohnsteuer bei Wohnsitz in Liechtenstein',
        text: 'Auf der österreichischen Lohnabrechnung steht, ob Lohnsteuer abgezogen wurde. Die Beiträge zur Sozialversicherung sind ein eigener Abzug.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'c-li-lohnsteuer.abzug', antworten: ['ja'] }]],
  kurzGesagt:
    'Wer in Liechtenstein wohnt, nahe der Grenze in Österreich arbeitet und täglich pendelt, wird grundsätzlich in Liechtenstein besteuert. Österreich darf nach dem Abkommen aber einen kleinen Teil des Lohns als Steuer abziehen. Zu viel abgezogene Steuer kann man zurückverlangen.',
  erklaerung: [
    'Das Abkommen mit Liechtenstein hat eine eigene Regel für Grenzgängerinnen und Grenzgänger. Sie gilt, wenn man nahe der Grenze wohnt und arbeitet und sich in der Regel an jedem Arbeitstag vom Wohnort zur Arbeit begibt. Der Lohn wird dann im Wohnland besteuert.',
    'Das Abkommen erlaubt aber auch dem Arbeitsland einen Abzug: Österreich darf höchstens 4 Prozent direkt vom Lohn einbehalten.',
    'Ob das geschieht, ist nicht einheitlich beschrieben. Laut Lohnsteuerrichtlinien und oesterreich.gv.at besteuert Österreich in diesem Fall nicht. Die Wirtschaftskammer beschreibt dagegen einen Abzug bis zu dieser Grenze. Was für den eigenen Lohn gilt, klärt man mit dem Arbeitgeber oder dem Finanzamt.',
    'Wurde mehr Steuer abgezogen, als das Abkommen erlaubt, kann man sie beim Finanzamt für Großbetriebe zurückverlangen. Das geht erst nach Ablauf des Jahres, in dem sie abgezogen wurde.',
    'Das Verfahren hat feste Schritte: Antrag im Internet ausfüllen und senden, ausdrucken und unterschreiben, von der Steuerbehörde im Wohnland bestätigen lassen und mit der Post einschicken.',
    'Für Lohn von einem öffentlichen Arbeitgeber gilt eine andere Regel.',
    'Pendelt man nicht täglich oder liegt der Arbeitsplatz nicht nahe der Grenze, gilt die eigene Regel nicht. Dann darf Österreich den Lohn als Arbeitsland besteuern.',
  ],
  belege: [
    'Lohnabrechnungen oder Lohnzettel aus Österreich',
    'Bestätigung der Steuerverwaltung in Liechtenstein, dass man dort ansässig ist',
    'Aufzeichnungen über Arbeitstage und das tägliche Pendeln',
  ],
  imFormular: null,
  finanzOnline: null,
  quellen: [DBA_LI, LSTR, OE_EINPENDLER, BMF_RUECKERSTATTUNG, WKO_EINPENDLER],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH_C_LI,
};

export const cChVeranlagung: Thema = {
  id: 'c-ch-veranlagung',
  titel: 'Arbeitnehmerveranlagung mit Wohnsitz in der Schweiz',
  pfade: ['C-CH'],
  fragen: [
    {
      id: 'c-ch-veranlagung.ausgaben',
      warum: 'In solchen Fällen könnte eine Arbeitnehmerveranlagung in Österreich ein Thema sein.',
      text: 'Hatten Sie 2026 Ausgaben für Ihre Arbeit in Österreich, oder hat Ihr Lohn dort stark geschwankt?',
      erklaerung: {
        begriff: 'Beschränkte Steuerpflicht',
        text: 'So heißt es, wenn man in Österreich arbeitet, dort aber nicht wohnt. Besteuert werden dann nur die Einkünfte aus Österreich.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'c-ch-veranlagung.ausgaben', antworten: ['ja'] }]],
  kurzGesagt:
    'Auch ohne Wohnsitz in Österreich kann man eine Arbeitnehmerveranlagung beantragen. Dabei wird dem Einkommen aber ein fester Betrag hinzugerechnet. Deshalb kann auch eine Nachzahlung herauskommen.',
  erklaerung: [
    'Wer in der Schweiz wohnt und in Österreich arbeitet, ist in Österreich grundsätzlich beschränkt steuerpflichtig. Der Arbeitgeber zieht die Lohnsteuer grundsätzlich wie bei allen anderen Beschäftigten ab.',
    'Eine freiwillige Arbeitnehmerveranlagung ist möglich. Dabei können Werbungskosten und Sonderausgaben mit Bezug zu Österreich zählen.',
    'Dem Einkommen wird dabei ein Betrag hinzugerechnet. Für 2026 sind das 11.077 Euro. In der laufenden Lohnabrechnung kommt dieser Betrag nicht vor.',
    'Kommt eine Nachzahlung heraus, kann man den Antrag wieder zurückziehen, wenn kein Grund für eine Pflichtveranlagung vorliegt. Gegen den Bescheid ist innerhalb eines Monats eine Beschwerde möglich.',
    'Der Antrag ist fünf Jahre lang möglich. Für 2026 ist das bis 31. Dezember 2031.',
  ],
  belege: [
    'Lohnzettel oder Lohnabrechnungen aus Österreich',
    'Rechnungen und Zahlungsbestätigungen für berufliche Ausgaben',
  ],
  imFormular: {
    stand: STAND_L1I,
    felder: [
      {
        punkt: '1.5.1',
        bezeichnung:
          'bei einer*einem Arbeitgeber*in beschäftigt, die*der einen Lohnsteuerabzug in Österreich vorgenommen hat (z.B. als Tagespendler*in)',
      },
      { punkt: '1.6.1', bezeichnung: 'Ansässigkeitsstaat' },
      {
        punkt: '5.2',
        bezeichnung:
          'Ich beantrage die Veranlagung für andere Bezüge aus nichtselbständiger Arbeit.',
      },
    ],
    beilagen: [],
    hinweise: [
      'Das L 1i ist eine Beilage zum Formular L 1.',
      'Laut Formular wird diese Veranlagung nur durchgeführt, wenn das passende Kästchen bei Punkt 5 angekreuzt ist.',
    ],
    quellen: [STEUERBUCH],
  },
  finanzOnline: null,
  quellen: [OE_EINPENDLER, BMF_STEUERPFLICHT, STEUERBUCH],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const cChOption: Thema = {
  id: 'c-ch-option',
  titel: 'Behandelt werden wie mit Wohnsitz in Österreich',
  pfade: ['C-CH'],
  fragen: [
    {
      id: 'c-ch-option.fast-alles',
      warum: 'Davon hängt mit ab, ob man in Österreich wie mit Wohnsitz behandelt werden kann.',
      text: 'Haben Sie 2026 fast Ihr ganzes Einkommen in Österreich verdient?',
      erklaerung: {
        begriff: 'Antrag auf unbeschränkte Steuerpflicht',
        text: 'Damit kann man in Österreich ähnlich behandelt werden wie mit einem Wohnsitz dort. Entscheidend ist, dass mindestens 90 Prozent der Einkünfte aus Österreich kommen oder die übrigen Einkünfte klein sind.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'c-ch-option.fast-alles', antworten: ['ja'] }]],
  kurzGesagt:
    'Wer fast alles in Österreich verdient, kann unter bestimmten Voraussetzungen beantragen, dort wie mit Wohnsitz behandelt zu werden. Ob das geht, hängt auch von der Staatsangehörigkeit ab.',
  erklaerung: [
    'Der Antrag kommt in Frage, wenn mindestens 90 Prozent der Einkünfte in Österreich erzielt werden oder die Einkünfte im Ausland eine Grenze nicht übersteigen. Für 2026 sind das 13.539 Euro.',
    'Besteuert werden weiter nur die Einkünfte aus Österreich. Der Betrag, der bei beschränkter Steuerpflicht hinzugerechnet wird, entfällt.',
    'Außerdem können dann persönliche Absetzbeträge wie der Familienbonus Plus und außergewöhnliche Belastungen in Frage kommen.',
    'Der Antrag ist Staatsangehörigen von EU- und EWR-Ländern vorbehalten und Staatsangehörigen von Ländern, deren Abkommen mit Österreich eine Benachteiligung verbietet. Die Lohnsteuerrichtlinien zählen dazu auch die Schweiz. Bei anderen Staatsangehörigkeiten gibt das Finanzamt Auskunft.',
    'Für den Antrag braucht man das Formular E 9. Darauf bestätigt die Steuerbehörde im Wohnland die Einkünfte dort.',
  ],
  belege: [
    'Formular E 9 mit Stempel der Steuerbehörde im Wohnland',
    'Lohnzettel aus Österreich',
    'Nachweise über alle Einkünfte außerhalb von Österreich',
  ],
  imFormular: {
    stand: STAND_L1I,
    felder: [
      {
        punkt: '6.2',
        bezeichnung:
          'Ich beantrage gemäß § 1 Abs. 4, als unbeschränkt steuerpflichtig in Österreich behandelt zu werden.',
      },
      {
        punkt: '6.3',
        bezeichnung: 'Einkünfte im Ansässigkeitsstaat, Summe (1) aus dem Formular E 9 in Euro',
      },
    ],
    beilagen: ['E 9 – Bescheinigung der ausländischen Steuerbehörde'],
    hinweise: ['Laut Formular müssen die Felder 6.1 bis 6.4 jedenfalls ausgefüllt sein.'],
    quellen: [STEUERBUCH, E9],
  },
  finanzOnline: null,
  quellen: [OE_EINPENDLER, LSTR, BMF_STEUERPFLICHT, E9],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const cPendlerpauschale: Thema = {
  id: 'c-arbeitsweg',
  titel: 'Arbeitsweg nach Österreich',
  pfade: ['C-CH'],
  fragen: [
    {
      id: 'c-arbeitsweg.weit',
      warum: 'Das Pendlerpauschale kann auch in Frage kommen, wenn man im Ausland wohnt.',
      text: 'Ist Ihr Weg zur Arbeit in Österreich mindestens 20 Kilometer lang, oder sind Bus und Bahn dafür kaum möglich?',
      erklaerung: {
        begriff: 'Arbeitsweg nach Österreich',
        text: 'Gemeint ist die einfache Strecke von der Wohnung bis zum Arbeitsplatz, auch der Teil vor der Grenze.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'c-arbeitsweg.weit', antworten: ['ja'] }]],
  kurzGesagt:
    'Das Pendlerpauschale kann auch in Frage kommen, wenn man im Ausland wohnt. Dann zählt die ganze Strecke bis zum Arbeitsplatz in Österreich.',
  erklaerung: [
    'Für das Pendlerpauschale ist es egal, ob die Wohnung in Österreich oder im Ausland liegt. Laut Lohnsteuerrichtlinien zählt die gesamte Fahrtstrecke.',
    'Sind Bus oder Bahn zumutbar, muss die einfache Strecke mindestens 20 Kilometer lang sein. Sind sie nicht zumutbar, reichen 2 Kilometer. Es kommt auch darauf an, an wie vielen Tagen im Monat man den Weg zurücklegt.',
    'Der Pendlerrechner im Internet gilt nur für Strecken innerhalb Österreichs. Für Strecken über die Grenze nennen die Lohnsteuerrichtlinien das Formular L 33.',
    'Der Arbeitgeber kann das Pendlerpauschale schon bei der Lohnabrechnung berücksichtigen. Sonst kann man es in der Arbeitnehmerveranlagung angeben.',
  ],
  belege: [
    'Adresse von Wohnung und Arbeitsplatz und die Kilometer der einfachen Strecke',
    'Lohnabrechnung – dort steht, ob der Arbeitgeber das Pendlerpauschale schon berücksichtigt hat',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [
      { punkt: '9.1', kennzahl: '718', bezeichnung: 'Pendlerpauschale' },
      { punkt: '9.2', kennzahl: '916', bezeichnung: 'Pendlereuro (Absetzbetrag)' },
    ],
    beilagen: [],
    hinweise: [],
    quellen: [FORMULAR_L1, AUSFUELLHILFE_L2],
  },
  finanzOnline: null,
  quellen: [
    LSTR,
    {
      titel: 'Finanzministerium: Allgemeines zum Pendlerpauschale',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/pendlerfoerderung-das-pendlerpauschale/allgemeines-zum-pendlerpauschale.html',
    },
  ],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const cKrankenversicherung: Thema = {
  id: 'c-krankenversicherung',
  titel: 'Zur Ärztin oder zum Arzt im Wohnland',
  pfade: EINPENDLER,
  fragen: [
    {
      id: 'c-krankenversicherung.wohnland',
      warum:
        'Dafür gibt es eine eigene Bescheinigung. Die App erklärt dann, woher man sie bekommt.',
      text: 'Möchten Sie auch dort zur Ärztin oder zum Arzt gehen, wo Sie wohnen?',
      erklaerung: {
        begriff: 'Wohnsitzbescheinigung',
        text: 'Damit kann die Krankenkasse im Wohnland mit der Krankenkasse im Arbeitsland abrechnen. Das Formular dafür heißt S1.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'c-krankenversicherung.wohnland', antworten: ['ja'] }]],
  kurzGesagt:
    'Wer in Österreich arbeitet, ist grundsätzlich hier krankenversichert. Mit einer Bescheinigung der Österreichischen Gesundheitskasse kann man auch im Wohnland behandelt werden.',
  erklaerung: [
    'Grundsätzlich ist man in dem Land krankenversichert, in dem man arbeitet. Bei Arbeit in Österreich bekommt man hier dieselben Leistungen wie Versicherte, die hier wohnen.',
    'Auch im Wohnland kann man sich behandeln lassen. Damit die Abrechnung klappt, stellt man bei der Österreichischen Gesundheitskasse einen Antrag auf Wohnsitzbescheinigung.',
    'Auch für Angehörige im Wohnland stellt man diesen Antrag bei der Österreichischen Gesundheitskasse. Wer als angehörig gilt, richtet sich nach den Regeln des Wohnlandes.',
    'Krankengeld und Wochengeld zahlt nur der Krankenversicherungsträger im Arbeitsland.',
    'Ob im Wohnland trotzdem eine eigene Versicherungspflicht besteht, erklärt diese App nicht. Das klärt die zuständige Stelle dort.',
  ],
  belege: ['e-card', 'Antrag auf Wohnsitzbescheinigung', 'Meldebestätigung im Wohnland'],
  imFormular: null,
  finanzOnline: null,
  quellen: [OEGK],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const cFamilie: Thema = {
  id: 'c-familie',
  titel: 'Kinder bei Arbeit in Österreich',
  pfade: EINPENDLER,
  fragen: [
    {
      id: 'c-familie.kind',
      warum:
        'Mit Kindern stellt sich die Frage, welches Land für das Geld für Kinder zuerst zuständig ist.',
      text: 'Haben Sie ein Kind, für das es 2026 in Österreich oder im Wohnland Geld gab oder geben könnte?',
      erklaerung: {
        begriff: 'Familienleistungen über die Grenze',
        text: 'Gemeint ist das regelmäßige Geld für Kinder: in Österreich die Familienbeihilfe, in Liechtenstein und der Schweiz die Kinderzulage.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'c-familie.kind', antworten: ['ja'] }]],
  kurzGesagt:
    'Arbeitet ein Elternteil in Österreich, kann Österreich für das Geld für Kinder zuständig sein, auch wenn die Familie im Ausland wohnt. Es kommt darauf an, wo beide Eltern arbeiten.',
  erklaerung: [
    'Es gilt eine feste Reihenfolge, wählen kann man nicht. Arbeitet nur ein Elternteil, ist zuerst das Land zuständig, in dem er arbeitet.',
    'Arbeiten die Eltern in verschiedenen Ländern und leben die Kinder in einem davon, ist zuerst dieses Land zuständig. Das andere Land kann einen Ausgleich zahlen, wenn seine Leistung höher ist.',
    'Ist Österreich an zweiter Stelle zuständig, beantragt man die Ausgleichszahlung mit dem Formular Beih38 beim Finanzamt Österreich.',
    'Laut Bundeskanzleramt stellt man den Antrag zuerst in dem Land, das zuerst zuständig ist.',
    'Ändert sich etwas, etwa durch eine neue Stelle oder einen Umzug, muss man das dem Finanzamt Österreich gleich melden.',
  ],
  belege: [
    'Geburtsurkunden der Kinder',
    'Nachweise über die Arbeit beider Elternteile',
    'Bescheide über Familienleistungen in beiden Ländern',
  ],
  imFormular: null,
  finanzOnline: null,
  quellen: [OE_FAMILIE, BKA_FAMILIE],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const cHomeoffice: Thema = {
  id: 'c-homeoffice',
  titel: 'Homeoffice im Wohnland',
  pflicht: true,
  pfade: EINPENDLER,
  fragen: [
    {
      id: 'c-homeoffice.tage',
      warum:
        'Homeoffice kann ändern, welches Land für Steuer und Sozialversicherung zuständig ist.',
      text: 'Arbeiten Sie für Ihren Arbeitgeber in Österreich manchmal von zu Hause in Ihrem Wohnland aus?',
      erklaerung: {
        begriff: 'Homeoffice im Wohnland',
        text: 'Gemeint sind Arbeitstage zu Hause in Liechtenstein oder der Schweiz für einen Arbeitgeber in Österreich. Antworten Sie auch bei einzelnen Tagen mit „Ja“.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'c-homeoffice.tage', antworten: ['ja'] }]],
  kurzGesagt:
    'Homeoffice im Wohnland kann ändern, welches Land für die Sozialversicherung und die Steuer zuständig ist. Für beides gelten verschiedene Regeln.',
  erklaerung: [
    'Bei der Sozialversicherung kommt es auf den Anteil an der Arbeitszeit an. Unter 25 Prozent zu Hause bleibt es grundsätzlich bei der Versicherung im Arbeitsland.',
    'Von 25 bis unter 50 Prozent kann es dabei bleiben, wenn ein Antrag nach dem europäischen Rahmenübereinkommen gestellt wird. Die Bescheinigung heißt A1.',
    'Ab 50 Prozent gilt diese Ausnahme nicht. Sie gilt auch nicht, wenn man im Wohnland regelmäßig noch eine andere Arbeit hat.',
    'Diese Regeln gelten nur für die Sozialversicherung, nicht für die Steuer.',
    'Welche Folgen Tage zu Hause für die Steuer haben, erklärt diese App bei Wohnsitz im Ausland nicht. Das klären das Finanzamt und die Steuerbehörde im Wohnland.',
  ],
  belege: [
    'Liste der Tage im Homeoffice und der Tage beim Arbeitgeber',
    'Bescheinigung A1, wenn es eine gibt',
  ],
  imFormular: null,
  finanzOnline: null,
  quellen: [BSV_TELEARBEIT, LLV_TELEARBEIT],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const cJobende: Thema = {
  id: 'c-jobende',
  titel: 'Wenn die Stelle in Österreich endet',
  pflicht: true,
  pfade: EINPENDLER,
  fragen: [
    {
      id: 'c-jobende.ende',
      warum: 'Für Arbeitslosengeld im Wohnland kann man eine Bestätigung aus Österreich brauchen.',
      text: 'Hat Ihre Stelle in Österreich 2026 geendet, oder endet sie bald?',
      erklaerung: {
        begriff: 'Bescheinigung U1 vom AMS',
        text: 'Damit bestätigt das AMS die Versicherungszeiten in Österreich. Das Wohnland kann sie für das Arbeitslosengeld verlangen.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'c-jobende.ende', antworten: ['ja'] }]],
  kurzGesagt:
    'Wer im Wohnland Arbeitslosengeld beantragt, kann dafür eine Bestätigung über die Arbeit in Österreich brauchen. Diese Bescheinigung beantragt man beim AMS.',
  erklaerung: [
    'Muss man im Wohnland die Versicherungszeiten aus Österreich nachweisen, beantragt man beim AMS die Bescheinigung U1.',
    'Ob und wie viel Arbeitslosengeld es im Wohnland gibt, richtet sich nach den Regeln dort. Das erklärt diese App nicht.',
  ],
  belege: ['Kündigung oder Auflösungsvereinbarung', 'Arbeitsbescheinigung', 'Lohnabrechnungen'],
  imFormular: null,
  finanzOnline: null,
  quellen: [AMS],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};
