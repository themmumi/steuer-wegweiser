import type { Antwort, Frage, Land, Pfad, Phase } from '@/fragebogen/typen';

/**
 * Texte der Lage-Abfrage: wo jemand wohnt und arbeitet. Sie fragen nur und
 * sagen nichts zur Steuer. Die Hinweise nennen nur, was die App nicht abdeckt.
 */

export type LageFrageId =
  | 'lage.wohnland'
  | 'lage.arbeitslaender'
  | 'lage.oeffentlich'
  | 'lage.phase';

export type LageFrage = Pick<Frage, 'text' | 'erklaerung' | 'warum'> & {
  id: LageFrageId;
  /** Kleine Zeile unter der Frage. */
  zusatz?: string;
};

export function lageFragen(steuerjahr: number): Readonly<Record<LageFrageId, LageFrage>> {
  return {
    'lage.wohnland': {
      id: 'lage.wohnland',
      warum: 'Vom Wohnland hängt ab, welche Regeln gelten und welche Themen die App zeigt.',
      text: `Wo wohnen Sie ${steuerjahr}?`,
      erklaerung: {
        begriff: 'Wohnland',
        text: 'Gemeint ist das Land, in dem Sie zu Hause sind. Sind Sie in diesem Jahr in ein anderes Land gezogen, wählen Sie „Weiß ich nicht“.',
      },
    },
    'lage.arbeitslaender': {
      id: 'lage.arbeitslaender',
      warum: 'Vom Arbeitsland hängt ab, welche Regeln gelten und welche Themen die App zeigt.',
      text: `Wo arbeiten Sie ${steuerjahr}?`,
      zusatz: 'Mehrere Antworten sind möglich.',
      erklaerung: {
        begriff: 'Arbeitsland',
        text: 'Gemeint ist das Land, in dem Ihr Arbeitsplatz beim Arbeitgeber liegt. Haben Sie in diesem Jahr gewechselt, wählen Sie alle Länder. Beginnt die Arbeit erst, zählt sie auch schon.',
      },
    },
    'lage.oeffentlich': {
      id: 'lage.oeffentlich',
      warum:
        'Bei öffentlichen Arbeitgebern gelten eigene Regeln, die diese App noch nicht erklärt.',
      text: 'Arbeiten Sie in Liechtenstein bei einem öffentlichen Arbeitgeber?',
      erklaerung: {
        begriff: 'Öffentlicher Arbeitgeber',
        text: 'Zum Beispiel das Land Liechtenstein oder eine Gemeinde. Ein privates Unternehmen gehört nicht dazu.',
      },
    },
    'lage.phase': {
      id: 'lage.phase',
      warum: 'Davon hängt ab, welche Fristen die App unter „Fristen“ zeigt.',
      text: 'Wo stehen Sie gerade mit der Arbeit über die Grenze?',
    },
  };
}

export const LAND_TITEL: Readonly<Record<Land | 'weissNicht', string>> = {
  oesterreich: 'Österreich',
  liechtenstein: 'Liechtenstein',
  schweiz: 'Schweiz',
  anderes: 'Ein anderes Land',
  weissNicht: 'Weiß ich nicht',
};

export const PHASE_TITEL: Readonly<Record<Phase | 'weissNicht', string>> = {
  vorBeginn: 'Ich fange bald an',
  erstesJahr: 'Ich bin im ersten Jahr',
  laufend: 'Ich mache das schon länger',
  wechsel: 'Ich wechsle oder höre auf',
  pension: 'Ich gehe in Pension oder bin es schon',
  weissNicht: 'Weiß ich nicht',
};

export const OEFFENTLICH_TITEL: Readonly<Record<Antwort, string>> = {
  ja: 'Ja',
  nein: 'Nein',
  weissNicht: 'Weiß ich nicht',
};

/** Hinweis, solange die Inhalte eines Pfades noch nicht fertig sind. */
export const PFAD_HINWEIS: Readonly<Record<Exclude<Pfad, 'A'>, string>> = {
  'B-LI':
    'Wohnen in Österreich und Arbeiten in Liechtenstein erklärt diese App noch nicht. Dafür gelten eigene Regeln.',
  'B-CH':
    'Wohnen in Österreich und Arbeiten in der Schweiz erklärt diese App noch nicht. Dafür gelten eigene Regeln.',
  'C-LI':
    'Wohnen in Liechtenstein und Arbeiten in Österreich erklärt diese App noch nicht. Dafür gelten eigene Regeln.',
  'C-CH':
    'Wohnen in der Schweiz und Arbeiten in Österreich erklärt diese App noch nicht. Dafür gelten eigene Regeln.',
};

/** Warum ein Fall ganz oder zum Teil außerhalb der App liegt. */
export type AbdeckungsGrund = 'anderesLand' | 'ohneOesterreich' | 'oeffentlich' | 'laenderUnklar';

export const GRUND_HINWEIS: Readonly<Record<AbdeckungsGrund, string>> = {
  anderesLand:
    'Wohnen oder Arbeiten in einem anderen Land als Österreich, Liechtenstein oder der Schweiz erklärt diese App noch nicht. Dafür gelten eigene Regeln.',
  ohneOesterreich:
    'Wohnen und Arbeiten außerhalb von Österreich erklärt diese App noch nicht. Dafür gelten eigene Regeln.',
  oeffentlich:
    'Arbeit bei einem öffentlichen Arbeitgeber in Liechtenstein erklärt diese App noch nicht. Dafür gelten eigene Regeln.',
  laenderUnklar:
    'Wohnen oder Arbeiten außerhalb von Österreich erklärt diese App noch nicht in jedem Fall.',
};
