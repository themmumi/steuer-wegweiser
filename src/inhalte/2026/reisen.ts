import type { Thema } from '@/fragebogen/typen';

import { FORMULAR_L1, FORMULAR_STAND } from './formular';

export const reisen: Thema = {
  id: 'reisen',
  titel: 'Dienstreisen und Spesen',
  fragen: [
    {
      id: 'reisen.unterwegs',
      warum: 'Kosten für Dienstreisen können zählen, der normale Weg zur Arbeit gehört nicht dazu.',
      nurArbeitInOesterreich: true,
      text: 'Waren Sie 2026 beruflich unterwegs, zum Beispiel bei Kunden, auf Baustellen, auf Schulungen oder auf Dienstreisen?',
      erklaerung: {
        begriff: 'Beruflich unterwegs',
        text: 'Gemeint sind Fahrten und Reisen für den Beruf an einen anderen Ort als Ihre übliche Arbeitsstätte. Der normale Weg von der Wohnung zur Arbeit zählt hier nicht; dafür gibt es das Thema „Weg zur Arbeit“.',
      },
    },
    {
      id: 'reisen.selbst',
      warum: 'Es können nur Kosten zählen, die der Arbeitgeber nicht ersetzt hat.',
      text: 'Haben Sie dabei Kosten selbst bezahlt, die Ihr Arbeitgeber nicht oder nur zum Teil ersetzt hat?',
      erklaerung: {
        begriff: 'Kosten selbst bezahlt',
        text: 'Zum Beispiel Fahrten mit dem eigenen Auto, Bahntickets, Essen unterwegs oder Übernachtungen. Was der Arbeitgeber ersetzt hat, zum Beispiel als Kilometergeld, Tagesgeld oder Nächtigungsgeld, zählt hier nicht. Viele sagen zu solchen Ersätzen „Spesen“.',
      },
      zeigeWenn: { frageId: 'reisen.unterwegs', antworten: ['ja', 'weissNicht'] },
    },
  ],
  relevantWenn: [
    [
      { frageId: 'reisen.unterwegs', antworten: ['ja'] },
      { frageId: 'reisen.selbst', antworten: ['ja'] },
    ],
  ],
  kurzGesagt:
    'Wer beruflich unterwegs war und dafür Kosten selbst getragen hat, die der Arbeitgeber nicht ersetzt hat, kann sie unter Umständen als Werbungskosten angeben. Der normale Weg zur Arbeit gehört nicht dazu.',
  erklaerung: [
    'Für eine Dienstreise kann der Arbeitgeber Fahrtkosten, zum Beispiel Kilometergeld, sowie Tagesgelder und Nächtigungskosten innerhalb bestimmter Grenzen steuerfrei ersetzen.',
    'Ersetzt der Arbeitgeber nichts oder nur einen Teil davon, kann man die eigenen Ausgaben ganz oder zum Teil als Werbungskosten geltend machen. Das heißt Differenzwerbungskosten. Steuerfreie Ersätze des Arbeitgebers werden dabei abgezogen.',
    'Kosten für berufliche Fahrten zählen, soweit der Arbeitgeber sie nicht ersetzt, auch bei kurzen Strecken. Fahrten zwischen Wohnung und Arbeitsstätte gehören nicht dazu; sie sind mit dem Verkehrsabsetzbetrag und gegebenenfalls mit dem Pendlerpauschale und dem Pendlereuro abgegolten.',
    'Für Fahrten mit dem eigenen Auto kann man Kilometergeld oder die tatsächlichen Kosten nach der beruflichen Nutzung ansetzen. Als Nachweis dient ein Fahrtenbuch; es geht auch mit anderen Unterlagen, etwa der Reisekostenabrechnung gegenüber dem Arbeitgeber.',
    'Für Tagesgelder und Nächtigungskosten gelten strengere Voraussetzungen: Die Reise muss in eine Richtung mindestens 25 Kilometer weit führen und im Inland mehr als drei Stunden dauern. Wer immer wieder an denselben Ort fährt, begründet dort nach einer Anfangsphase einen neuen Mittelpunkt der Tätigkeit; dann zählen keine Tagesgelder mehr.',
    'Ein Pauschalbetrag für Werbungskosten ist schon in der Lohnsteuer eingerechnet. Ausgaben wie diese wirken sich deshalb erst aus, wenn die Ausgaben für den Beruf im Jahr zusammen höher sind als dieser Pauschalbetrag.',
  ],
  belege: [
    'Reisekosten- oder Spesenabrechnungen des Arbeitgebers – dort steht, was er ersetzt hat',
    'Fahrtenbuch, wenn Sie mit dem eigenen Auto gefahren sind: Datum, Kilometerstand, Start und Ziel, Zweck und beruflich gefahrene Kilometer',
    'Tickets, Rechnungen und Hotelrechnungen',
    'Bei jeder Reise: wann sie begonnen und wann sie geendet hat',
  ],
  imFormular: {
    stand: FORMULAR_STAND,
    felder: [
      {
        punkt: '10.2.5',
        kennzahl: '721',
        bezeichnung:
          'Beruflich veranlasste Reisekosten (ohne Fahrtkosten Wohnung/Arbeitsstätte und Familienheimfahrten)',
      },
    ],
    beilagen: [],
    hinweise: [],
    quellen: [FORMULAR_L1],
  },
  finanzOnline: null,
  quellen: [
    {
      titel: 'Finanzministerium: Das Steuerbuch 2026 (Kapitel Dienstreisen und Reisekosten)',
      url: 'https://www.bmf.gv.at/dam/jcr:436f8c01-38e0-41bf-b904-c0e62a862bf1/251117_Steuerbuch2026_DE_BF.pdf',
    },
    {
      titel: 'Finanzministerium: ABC der Werbungskosten',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/werbungskosten/abc-der-werbungskosten.html',
    },
    {
      titel: 'Finanzministerium: Werbungskosten – Überblick',
      url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/was-kann-ich-geltend-machen/werbungskosten/werbungskosten-ueberblick.html',
    },
  ],
  geprueftAm: null,
  // Am 23.11.2026 direkt aus dem Steuerbuch 2026 (Seiten 61–64 und 97–100) geschrieben und abgeglichen.
  quellenAbgleichAm: '2026-11-23',
};
