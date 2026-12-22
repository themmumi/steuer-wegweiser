import type { Thema } from '@/fragebogen/typen';

import { AUSFUELLHILFE_L2, FORMULAR_L1, FORMULAR_STAND } from '../formular';
import {
  ABGLEICH,
  ABGLEICH_FAMILIE,
  AHV_LI,
  AMS,
  AUSPENDLER,
  BAG,
  BKA_FAMILIE,
  BSV_FAMILIE,
  BSV_TELEARBEIT,
  DBA_LI,
  ESTG_33,
  ESTG_45,
  KMU_HOMEOFFICE,
  L17,
  LLV_KV,
  LLV_TELEARBEIT,
  LLV_U1,
  LSTR,
  OEGK,
  OE_FAMILIE,
  SG_KV,
  STAND_L17,
  STEUERBUCH,
  ZH_U1,
} from './quellen';

/** Krankenversicherung, Familie, Homeoffice und Jobende bei Arbeit in Liechtenstein oder der Schweiz. */

export const liKrankenversicherung: Thema = {
  id: 'li-krankenversicherung',
  titel: 'Krankenversicherung: Liechtenstein oder Österreich',
  pflicht: true,
  pfade: ['B-LI'],
  fragen: [
    {
      id: 'li-krankenversicherung.offen',
      warum:
        'Für den Antrag auf Befreiung gibt es eine kurze Frist. Die App zeigt dann, welche Wege es gibt.',
      text: 'Müssen Sie für die Arbeit in Liechtenstein noch klären, in welchem Land Sie krankenversichert sind?',
      erklaerung: {
        begriff: 'Befreiung von der Krankenversicherung',
        text: 'Wer in Liechtenstein arbeitet, ist grundsätzlich dort versichert. Auf Antrag ist eine Befreiung möglich, wenn man in Österreich gesetzlich oder gleichwertig versichert ist.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'li-krankenversicherung.offen', antworten: ['ja'] }]],
  kurzGesagt:
    'Wer in Liechtenstein zu arbeiten beginnt, hat drei Monate Zeit, dort eine Befreiung von der Krankenversicherung zu beantragen. Danach bleibt es bei der Versicherung in Liechtenstein.',
  erklaerung: [
    'Grundsätzlich ist man in dem Land krankenversichert, in dem man arbeitet. Für Grenzgängerinnen und Grenzgänger nach Liechtenstein gibt es eine Ausnahme.',
    'Wer in Österreich wohnt und dort gesetzlich oder gleichwertig versichert ist, kann sich in Liechtenstein befreien lassen. Das gilt auch für Angehörige, die nicht arbeiten.',
    'Der Antrag muss innerhalb von drei Monaten nach Beginn der Versicherungspflicht vollständig beim Amt für Gesundheit in Liechtenstein sein. Kommt er nicht rechtzeitig an, gilt die Versicherungspflicht in Liechtenstein.',
    'Die Befreiung kann man nicht widerrufen, außer man wechselt den Arbeitgeber.',
    'In Österreich gibt es dann zwei Wege: die Selbstversicherung bei der Österreichischen Gesundheitskasse, die als gleichwertig anerkannt wird, oder eine private Krankenversicherung, deren Gleichwertigkeit erst zu prüfen ist.',
    'Wer einmal privat versichert ist, kann als Grenzgängerin oder Grenzgänger laut Gesundheitskasse nicht mehr in deren Selbstversicherung wechseln.',
    'Krankengeld und Wochengeld zahlt nur der Krankenversicherungsträger im Arbeitsland.',
  ],
  belege: [
    'Arbeitsvertrag mit dem Datum des Arbeitsbeginns',
    'Nachweis über die Krankenversicherung in Österreich',
    'Kopie des Antrags auf Befreiung und die Antwort des Amts für Gesundheit',
  ],
  imFormular: null,
  finanzOnline: null,
  quellen: [LLV_KV, OEGK],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const chKrankenversicherung: Thema = {
  id: 'ch-krankenversicherung',
  titel: 'Krankenversicherung: Schweiz oder Österreich',
  pflicht: true,
  pfade: ['B-CH'],
  fragen: [
    {
      id: 'ch-krankenversicherung.offen',
      warum: 'Für die Wahl gibt es eine kurze Frist. Die App zeigt dann, welche Wege es gibt.',
      text: 'Müssen Sie für die Arbeit in der Schweiz noch klären, in welchem Land Sie krankenversichert sind?',
      erklaerung: {
        begriff: 'Optionsrecht',
        text: 'So heißt in der Schweiz das Recht, sich statt dort im Wohnland krankenversichern zu lassen. Dafür braucht es ein Gesuch bei der zuständigen Stelle im Kanton.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'ch-krankenversicherung.offen', antworten: ['ja'] }]],
  kurzGesagt:
    'Wer in der Schweiz zu arbeiten beginnt, hat drei Monate Zeit, sich für die Krankenversicherung in der Schweiz oder in Österreich zu entscheiden. Die Wahl lässt sich später kaum ändern.',
  erklaerung: [
    'Wer in der Schweiz arbeitet, muss sich grundsätzlich auch dort krankenversichern. Das gilt auch für Angehörige, die nicht arbeiten.',
    'Wer in Österreich wohnt, hat ein Optionsrecht und kann sich stattdessen in Österreich versichern. Dafür muss man innerhalb von drei Monaten nach Arbeitsbeginn ein Gesuch um Befreiung stellen, und zwar bei der zuständigen Stelle des Kantons, in dem man arbeitet.',
    'Das Bundesamt für Gesundheit beschreibt dieses Recht für Personen mit EU-Staatsangehörigkeit. Für andere können eigene Regeln gelten; Auskunft gibt die zuständige Stelle im Kanton.',
    'Nichts zu tun reicht nicht: Ohne ausdrückliches Gesuch ist die Wahl laut Bundesamt für Gesundheit nicht gültig.',
    'Der Kanton St. Gallen schreibt: Die Wahl ist unwiderruflich und gilt, solange man ohne Unterbrechung als Grenzgängerin oder Grenzgänger arbeitet.',
    'In Österreich gibt es zwei Wege: die Selbstversicherung bei der Österreichischen Gesundheitskasse, die als gleichwertig anerkannt wird, oder eine private Krankenversicherung, deren Gleichwertigkeit erst zu prüfen ist. Wer einmal privat versichert ist, kann laut Gesundheitskasse nicht mehr in deren Selbstversicherung wechseln.',
    'Auch wer in der Schweiz versichert ist, kann in Österreich zur Ärztin oder zum Arzt gehen. Dafür stellt der Versicherungsträger in der Schweiz auf Antrag eine Bescheinigung aus, das Formular S1.',
  ],
  belege: [
    'Arbeitsvertrag und Grenzgängerbewilligung',
    'Nachweis über die Krankenversicherung in Österreich',
    'Kopie des Gesuchs um Befreiung und die Antwort der zuständigen Stelle',
  ],
  imFormular: null,
  finanzOnline: null,
  quellen: [BAG, SG_KV, OEGK],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const grenzFamilie: Thema = {
  id: 'grenz-familie',
  titel: 'Kinder bei Arbeit im Ausland',
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-familie.kind',
      warum:
        'Mit Kindern stellt sich die Frage, welches Land für das Geld für Kinder zuerst zuständig ist.',
      text: 'Haben Sie ein Kind, für das es 2026 Familienbeihilfe oder Kinderzulage gab oder geben könnte?',
      erklaerung: {
        begriff: 'Kinderzulage',
        text: 'So heißt in Liechtenstein und der Schweiz das regelmäßige Geld für Kinder. In Österreich heißt es Familienbeihilfe.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'grenz-familie.kind', antworten: ['ja'] }]],
  kurzGesagt:
    'Arbeitet ein Elternteil im Ausland, ist für das Geld für Kinder oft zuerst dieses Land zuständig. Das andere Land kann einen Unterschied ausgleichen.',
  erklaerung: [
    'Es gilt eine feste Reihenfolge, wählen kann man nicht. Arbeitet nur ein Elternteil, ist zuerst das Land zuständig, in dem er arbeitet.',
    'Arbeiten die Eltern in verschiedenen Ländern und leben die Kinder in einem davon, ist zuerst dieses Land zuständig. Das andere Land kann einen Ausgleich zahlen, wenn seine Leistung höher ist.',
    'In Österreich heißt der Ausgleich Ausgleichszahlung. Man beantragt sie mit dem Formular Beih38 beim Finanzamt Österreich. In Liechtenstein heißt er Differenzausgleich und kann nach Ablauf des Kalenderjahres geltend gemacht werden. In der Schweiz heißt er Differenzzahlung.',
    'Laut Bundeskanzleramt stellt man den Antrag zuerst in dem Land, das zuerst zuständig ist.',
    'Der Familienbonus Plus setzt grundsätzlich österreichische Familienbeihilfe voraus. Eine Ausgleichszahlung gilt laut Steuerbuch auch als Bezug. Wohnt das Kind in Österreich, reicht es, dass die Voraussetzungen für eine Ausgleichszahlung dem Grunde nach erfüllt sind.',
    'Ändert sich etwas, etwa durch eine neue Stelle oder einen Umzug, kann sich auch das zuständige Land ändern. Das muss man dem Finanzamt Österreich gleich melden.',
  ],
  belege: [
    'Bescheid oder Bestätigung über die Kinderzulage im Arbeitsland',
    'Antrag und Antwort zur Ausgleichszahlung in Österreich',
    'Nachweise über die Arbeit beider Elternteile',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [],
    beilagen: [
      'L 1k – für den Familienbonus Plus und den Unterhaltsabsetzbetrag; für jedes Kind eine eigene Beilage',
    ],
    hinweise: [
      'Die Ausgleichszahlung steht nicht in der Steuererklärung. Dafür gibt es das eigene Formular Beih38.',
    ],
    quellen: [AUSFUELLHILFE_L2, BKA_FAMILIE],
  },
  finanzOnline: null,
  quellen: [OE_FAMILIE, BKA_FAMILIE, AHV_LI, BSV_FAMILIE, STEUERBUCH],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const grenzAbsetzbetraege: Thema = {
  id: 'grenz-absetzbetraege',
  titel: 'Absetzbeträge für Familien',
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-absetzbetraege.unterhalt',
      warum: 'Bei Unterhalt für ein Kind könnte ein Absetzbetrag in Frage kommen.',
      text: 'Haben Sie 2026 Unterhalt für ein Kind gezahlt, das nicht bei Ihnen wohnt?',
      erklaerung: {
        begriff: 'Unterhalt bei Arbeit im Ausland',
        text: 'Gemeint sind regelmäßige Zahlungen für ein Kind, das in einem anderen Haushalt lebt. Viele sagen dazu „Alimente“.',
      },
    },
  ],
  relevantWenn: [
    [{ frageId: 'grenz-familie.kind', antworten: ['ja'] }],
    [{ frageId: 'grenz-absetzbetraege.unterhalt', antworten: ['ja'] }],
  ],
  kurzGesagt:
    'Die österreichischen Absetzbeträge für Familien können auch bei Lohn aus dem Ausland in Frage kommen. Kinderzulage aus dem Ausland allein reicht für Alleinverdienende und Alleinerziehende aber nicht.',
  erklaerung: [
    'Ein Absetzbetrag wird direkt von der Steuer abgezogen. Diese Absetzbeträge setzen voraus, dass man in Österreich unbeschränkt steuerpflichtig ist. Das ist man grundsätzlich, wenn man hier wohnt.',
    'Der Alleinverdienerabsetzbetrag ist für Personen mit mindestens einem Kind gedacht, die mehr als sechs Monate im Jahr verheiratet sind oder in einer Partnerschaft leben. Die Partnerin oder der Partner darf nur wenig verdienen und muss grundsätzlich auch in Österreich unbeschränkt steuerpflichtig sein.',
    'Der Alleinerzieherabsetzbetrag ist für Personen gedacht, die mit mindestens einem Kind mehr als sechs Monate im Jahr nicht mit einer Partnerin oder einem Partner zusammenleben.',
    'Für beide muss mehr als sechs Monate lang Anspruch auf österreichische Familienbeihilfe bestehen. Laut Lohnsteuerrichtlinien reicht es, wenn der Anspruch dem Grunde nach besteht, etwa wenn wegen der Regeln zwischen den Staaten zuerst das andere Land zuständig ist. Familienleistungen aus dem Ausland allein reichen nicht.',
    'Der Unterhaltsabsetzbetrag ist für Personen gedacht, die für ein Kind in einem anderen Haushalt den gesetzlichen Unterhalt zahlen. Das Kind muss in der EU, im EWR oder in der Schweiz leben; Liechtenstein gehört zum EWR. Weder man selbst noch die Partnerin oder der Partner im selben Haushalt darf für dieses Kind Familienbeihilfe bekommen.',
    'Zum Familienbonus Plus steht mehr beim Thema „Kinder bei Arbeit im Ausland“.',
  ],
  belege: [
    'Name, Geburtsdatum und Sozialversicherungsnummer des Kindes',
    'Bescheid oder Mitteilung über Familienbeihilfe oder Ausgleichszahlung in Österreich',
    'Nachweis über das Einkommen der Partnerin oder des Partners',
    'Bei Unterhalt: Zahlungsnachweise und die Vereinbarung oder der Beschluss über die Höhe',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [
      {
        punkt: '5.1.1',
        bezeichnung:
          'Alleinverdienerabsetzbetrag wird beantragt und ich erkläre, dass mein*e Partner*in diesen nicht in Anspruch nimmt.',
      },
      { punkt: '5.1.2', bezeichnung: 'Alleinerzieherabsetzbetrag wird beantragt.' },
      {
        punkt: '5.1.3',
        bezeichnung:
          'Anzahl der Kinder, für die ich oder mein*e Partner*in für mindestens sieben Monate die Familienbeihilfe bezogen habe/hat',
      },
    ],
    beilagen: [
      'L 1k – für den Familienbonus Plus und den Unterhaltsabsetzbetrag; für jedes Kind eine eigene Beilage',
    ],
    hinweise: [
      'Das Formular fragt bei Punkt 5.1.3 nach bezogener Familienbeihilfe. Wie das zu verstehen ist, wenn nur im Ausland Kinderzulage ausgezahlt wurde, sagt das Formular nicht. Das muss man für den eigenen Fall mit dem Finanzamt klären.',
    ],
    quellen: [FORMULAR_L1, AUSFUELLHILFE_L2],
  },
  finanzOnline: null,
  quellen: [LSTR, ESTG_33, STEUERBUCH],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH_FAMILIE,
};

export const grenzHomeoffice: Thema = {
  id: 'grenz-homeoffice',
  titel: 'Homeoffice in Österreich',
  pflicht: true,
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-homeoffice.tage',
      warum:
        'Homeoffice kann ändern, welches Land für Steuer und Sozialversicherung zuständig ist.',
      text: 'Arbeiten Sie für Ihren Arbeitgeber im Ausland manchmal von zu Hause in Österreich aus?',
      erklaerung: {
        begriff: 'Homeoffice über die Grenze',
        text: 'Gemeint sind Arbeitstage zu Hause in Österreich, obwohl der Arbeitgeber in Liechtenstein oder der Schweiz ist. Antworten Sie auch bei einzelnen Tagen mit „Ja“.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'grenz-homeoffice.tage', antworten: ['ja'] }]],
  kurzGesagt:
    'Homeoffice in Österreich kann ändern, welches Land für Sozialversicherung und Steuer zuständig ist. Für beides gelten verschiedene Regeln.',
  erklaerung: [
    'Bei der Sozialversicherung kommt es auf den Anteil an der Arbeitszeit an. Unter 25 Prozent zu Hause bleibt es grundsätzlich bei der Versicherung im Arbeitsland.',
    'Von 25 bis unter 50 Prozent kann es dabei bleiben, wenn ein Antrag nach dem europäischen Rahmenübereinkommen gestellt wird. Die Bescheinigung heißt A1. Sie gilt höchstens drei Jahre und wirkt höchstens drei Monate zurück.',
    'Ab 50 Prozent gilt diese Ausnahme nicht. Sie gilt auch nicht, wenn man in Österreich regelmäßig noch eine andere Arbeit hat.',
    'Diese Regeln gelten nur für die Sozialversicherung, nicht für die Steuer.',
    'Steuer bei Arbeit in Liechtenstein: Das Abkommen stellt darauf ab, dass man sich in der Regel an jedem Arbeitstag zur Arbeit über die Grenze begibt. Was Tage zu Hause dafür bedeuten, sagen die gelesenen amtlichen Unterlagen nicht eindeutig. Das muss man für den eigenen Fall mit dem Finanzamt oder einer Steuerberatung klären.',
    'Steuer bei Arbeit in der Schweiz: Laut dem KMU-Portal des Schweizer Bundes gibt es für Homeoffice zwischen Österreich und der Schweiz keine besondere Steuerregel. Lohn für Arbeit zu Hause in Österreich wird in Österreich besteuert.',
    'Das Formular L 17 fragt nach der Zahl der Telearbeitstage.',
  ],
  belege: [
    'Liste der Tage im Homeoffice und der Tage beim Arbeitgeber',
    'Vereinbarung mit dem Arbeitgeber über Homeoffice',
    'Bescheinigung A1, wenn es eine gibt',
  ],
  imFormular: {
    stand: STAND_L17,
    felder: [{ bezeichnung: 'Telearbeitstage' }],
    beilagen: [],
    hinweise: [],
    quellen: [L17],
  },
  finanzOnline: null,
  quellen: [BSV_TELEARBEIT, LLV_TELEARBEIT, KMU_HOMEOFFICE, DBA_LI],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};

export const grenzJobende: Thema = {
  id: 'grenz-jobende',
  titel: 'Wenn die Stelle im Ausland endet',
  pflicht: true,
  pfade: AUSPENDLER,
  fragen: [
    {
      id: 'grenz-jobende.ende',
      warum: 'Wer danach Arbeitslosengeld beantragt, braucht eine Bestätigung aus dem Arbeitsland.',
      text: 'Hat Ihre Stelle in Liechtenstein oder der Schweiz 2026 geendet, oder endet sie bald?',
      erklaerung: {
        begriff: 'Formular PD U1',
        text: 'Damit bestätigt das Arbeitsland, wie lange man dort beschäftigt und versichert war. Es wird für das Arbeitslosengeld im Wohnland gebraucht.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'grenz-jobende.ende', antworten: ['ja'] }]],
  kurzGesagt:
    'Wer über die Grenze gearbeitet hat und arbeitslos wird, stellt den Antrag auf Arbeitslosengeld in Österreich beim AMS. Dafür braucht es eine Bestätigung aus dem Arbeitsland.',
  erklaerung: [
    'Wer in Österreich wohnt und die Stelle in Liechtenstein oder der Schweiz verliert, beantragt das Arbeitslosengeld im Wohnland, also beim AMS.',
    'Das AMS rechnet die Versicherungszeiten in Österreich, in den EWR-Ländern und in der Schweiz zusammen.',
    'Liechtenstein: Man verlangt vom Arbeitgeber die Arbeitgeberbescheinigung und die Lohnabrechnungen der letzten zwölf Monate. Beides schickt man per E-Mail an die Arbeitslosenversicherung in Liechtenstein, die dann das Formular PD U1 ausstellt.',
    'Schweiz: Das Formular PD U1 stellt eine Arbeitslosenkasse aus. Im Kanton Zürich wählt man eine Kasse im letzten Arbeitskanton und legt einen Antrag, die Arbeitgeberbescheinigung und Lohnabrechnungen der letzten drei Jahre vor.',
    'Mit der Arbeit endet auch die Grundlage für die Krankenversicherung im Arbeitsland; sie ist dann neu zu klären. Laufende Vorauszahlungen an das Finanzamt kann man auf Antrag anpassen lassen.',
  ],
  belege: [
    'Kündigung oder Auflösungsvereinbarung',
    'Arbeitgeberbescheinigung',
    'Lohnabrechnungen der letzten Jahre',
    'Formular PD U1, sobald es da ist',
  ],
  imFormular: null,
  finanzOnline: null,
  quellen: [AMS, LLV_U1, ZH_U1, BAG, OEGK, ESTG_45],
  geprueftAm: null,
  quellenAbgleichAm: ABGLEICH,
};
