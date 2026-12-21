import type { Frist } from '@/fragebogen/typen';

import { AUSPENDLER } from './quellen';

/**
 * Fristen für Grenzgängerinnen und Grenzgänger zum Steuerjahr 2026. Jede stützt sich
 * auf einen Grundwissen-Text (`belegtIn`). Bei „drei Monate ab Arbeitsbeginn“ zeigt
 * die App den Tag davor (`tage: -1`), damit die Orientierung nie zu spät liegt.
 */
export const grenzFristen: readonly Frist[] = [
  {
    id: 'li-krankenversicherung',
    pfade: ['B-LI'],
    titel: 'Befreiung von der Krankenversicherung in Liechtenstein',
    beschreibung:
      'Wer in Österreich versichert sein will, beantragt die Befreiung innerhalb von drei Monaten beim Amt für Gesundheit in Liechtenstein. Gerechnet wird ab Beginn der Versicherungspflicht, in der Regel ab Arbeitsbeginn.',
    mitteilung: {
      titel: 'Krankenversicherung klären',
      text: 'Die Frist für die Befreiung in Liechtenstein läuft bald ab. Mehr dazu in der App.',
    },
    bezug: { art: 'stichtag', ab: 'arbeitsbeginn', monate: 3, tage: -1 },
    vorlaufTage: 30,
    belegtIn: ['li-versicherung'],
  },
  {
    id: 'ch-krankenversicherung',
    pfade: ['B-CH'],
    titel: 'Krankenversicherung bei Arbeit in der Schweiz wählen',
    beschreibung:
      'Wer in Österreich versichert sein will, stellt das Gesuch um Befreiung innerhalb von drei Monaten nach Arbeitsbeginn bei der zuständigen Stelle des Kantons, in dem die Arbeit liegt.',
    mitteilung: {
      titel: 'Krankenversicherung klären',
      text: 'Die Frist für das Gesuch um Befreiung in der Schweiz läuft bald ab. Mehr dazu in der App.',
    },
    bezug: { art: 'stichtag', ab: 'arbeitsbeginn', monate: 3, tage: -1 },
    vorlaufTage: 30,
    belegtIn: ['ch-versicherung'],
  },
  {
    id: 'ch-veranlagung',
    pfade: ['B-CH'],
    titel: 'Antrag auf weitere Abzüge in der Schweiz',
    beschreibung:
      'Nur wichtig, wenn fast das ganze Einkommen aus der Schweiz kommt. Der Antrag auf nachträgliche ordentliche Veranlagung für 2026 geht an den Kanton, in dem die Arbeit liegt.',
    mitteilung: {
      titel: 'Schweizer Antrag für 2026',
      text: 'Die Frist für die nachträgliche ordentliche Veranlagung endet am 31. März. Mehr dazu in der App.',
    },
    bezug: { art: 'jahresende', monate: 3 },
    vorlaufTage: 30,
    belegtIn: ['ch-veranlagung-frist'],
  },
  {
    id: 'erklaerung-papier',
    pfade: AUSPENDLER,
    titel: 'Steuererklärung für 2026 auf Papier',
    beschreibung:
      'Gilt, wenn man zur Veranlagung verpflichtet ist und die Formulare auf Papier abgibt. Zuständig ist das Finanzamt Österreich.',
    mitteilung: {
      titel: 'Steuererklärung für 2026',
      text: 'Auf Papier endet die Frist für eine Pflichtveranlagung am 30. April. Mehr dazu in der App.',
    },
    bezug: { art: 'jahresende', monate: 4 },
    vorlaufTage: 30,
    belegtIn: ['grenz-steuerfristen'],
  },
  {
    id: 'erklaerung-online',
    pfade: AUSPENDLER,
    titel: 'Steuererklärung für 2026 über FinanzOnline',
    beschreibung:
      'Gilt, wenn man zur Veranlagung verpflichtet ist und über FinanzOnline einreicht. Zuständig ist das Finanzamt Österreich.',
    mitteilung: {
      titel: 'Steuererklärung für 2026',
      text: 'Über FinanzOnline endet die Frist für eine Pflichtveranlagung am 30. Juni. Mehr dazu in der App.',
    },
    bezug: { art: 'jahresende', monate: 6 },
    vorlaufTage: 30,
    belegtIn: ['grenz-steuerfristen'],
  },
  {
    id: 'vorauszahlung-aendern',
    pfade: AUSPENDLER,
    titel: 'Vorauszahlungen für 2027 ändern lassen',
    beschreibung:
      'Nur wichtig, wenn das Finanzamt Vorauszahlungen festgesetzt hat und das Einkommen sinkt. Der Antrag geht an das Finanzamt Österreich.',
    mitteilung: {
      titel: 'Vorauszahlungen für 2027',
      text: 'Bis 30. September kann man eine Änderung für das laufende Jahr beantragen. Mehr dazu in der App.',
    },
    bezug: { art: 'jahresende', monate: 9 },
    vorlaufTage: 30,
    belegtIn: ['grenz-steuerfristen'],
  },
  {
    id: 'c-ch-antrag',
    pfade: ['C-CH'],
    titel: 'Freiwillige Arbeitnehmerveranlagung für 2026',
    beschreibung:
      'Gilt, wenn keine Pflicht zur Veranlagung besteht. Zuständig ist das Finanzamt Österreich.',
    mitteilung: {
      titel: 'Arbeitnehmerveranlagung für 2026',
      text: 'Die Frist für den freiwilligen Antrag endet am 31. Dezember. Mehr dazu in der App.',
    },
    bezug: { art: 'jahresende', monate: 60 },
    vorlaufTage: 90,
    belegtIn: ['c-ch-antrag'],
  },
];
