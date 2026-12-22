import type { Thema } from '@/fragebogen/typen';

import { FORMULAR_L1, FORMULAR_STAND } from './formular';

export const spenden: Thema = {
  id: 'spenden',
  pfade: ['A', 'B-LI', 'B-CH'],
  titel: 'Spenden und Kirchenbeitrag',
  fragen: [
    {
      id: 'spenden.gezahlt',
      warum:
        'Vieles davon wird dem Finanzamt automatisch gemeldet. Die App erklärt, was dafür nötig ist.',
      text: 'Haben Sie 2026 Geld gespendet oder Kirchenbeitrag gezahlt?',
      erklaerung: {
        begriff: 'Spenden',
        text: 'Gemeint sind Spenden an Organisationen wie Rettung, Feuerwehr oder Hilfsvereine. Nicht jede Organisation zählt – das Finanzministerium führt eine Liste.',
      },
    },
  ],
  relevantWenn: [[{ frageId: 'spenden.gezahlt', antworten: ['ja'] }]],
  kurzGesagt:
    'Spenden an begünstigte Organisationen in Österreich und Kirchenbeiträge meldet der Empfänger selbst an das Finanzamt, wenn man ihm Vorname, Nachname und Geburtsdatum bekannt gegeben hat. Dann muss man sie nicht selbst eintragen.',
  erklaerung: [
    'Spenden an begünstigte Organisationen und Kirchenbeiträge melden die Empfänger selbst an das Finanzamt. Wurde richtig gemeldet, braucht man diese Beträge nicht mehr selbst in die Arbeitnehmerveranlagung einzutragen.',
    'Damit die Meldung klappt, muss man der Organisation den Vornamen, den Nachnamen und das Geburtsdatum richtig bekannt geben. Der Name wird mit dem Melderegister verglichen. Ohne diese Angaben wird die Zahlung bei Organisationen in Österreich grundsätzlich nicht berücksichtigt.',
    'Welche Beträge gemeldet wurden, kann man in FinanzOnline ansehen. Fehlt etwas oder stimmt ein Betrag nicht, wendet man sich an die Organisation; sie soll die Meldung berichtigen. Gelingt das nicht, bleibt ausnahmsweise der Weg über das Finanzamt.',
    'Für Zahlungen an Empfänger ohne Einrichtung in Österreich gibt es diese automatische Meldung nicht.',
  ],
  belege: [
    'Zahlungsbestätigungen – zum Vergleich mit den gemeldeten Beträgen',
    'Bei Fehlern: die Kontaktdaten der Organisation',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [],
    beilagen: [
      'L 1d – für Sonderausgaben, die nicht schon über die Datenübermittlung automatisch berücksichtigt werden',
    ],
    hinweise: [
      'Laut Formular werden inländische Kirchenbeiträge und Spenden an begünstigte inländische Empfänger aufgrund der Datenübermittlung automatisch berücksichtigt und müssen nicht erklärt werden.',
    ],
    quellen: [FORMULAR_L1],
  },
  finanzOnline: null,
  quellen: [
    {
      titel:
        'Finanzministerium: Fragen und Antworten zur automatischen Datenübermittlung bei Sonderausgaben',
      url: 'https://www.bmf.gv.at/themen/steuern/spenden-gemeinnuetzigkeit/informationen-fuer-spenderinnen-und-spender/faq-automatische-datenuebermittlung-sa.html',
    },
  ],
  geprueftAm: null,
  quellenAbgleichAm: '2026-12-21',
};
