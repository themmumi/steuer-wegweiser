import type { Artikel } from '@/fragebogen/typen';

const UEBERBLICK = {
  titel: 'Finanzministerium: Arbeitnehmerveranlagung – Überblick',
  url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/verfahren-arbeitnehmerinnenveranlagung/arbeitnehmerinnenveranlagung.html',
};

const VERFAHREN = {
  titel: 'Finanzministerium: Das Verfahren beim Finanzamt',
  url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/verfahren-arbeitnehmerinnenveranlagung/verfahren-beim-finanzamt.html',
};

const ANTRAGSLOS = {
  titel: 'Finanzministerium: Antragslose Arbeitnehmerveranlagung',
  url: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/verfahren-arbeitnehmerinnenveranlagung/antragslose-arbeitnehmerinnenveranlagung.html',
};

export const grundwissen: readonly Artikel[] = [
  {
    id: 'was',
    titel: 'Was ist die Arbeitnehmerveranlagung?',
    absaetze: [
      'Die Lohnsteuer wird laufend vom Lohn abgezogen. Sie wird so berechnet, als würde man das ganze Jahr gleich viel verdienen.',
      'Mit der Arbeitnehmerveranlagung wird die Steuer für das ganze Jahr neu berechnet. Viele sagen dazu „Jahresausgleich“. Das führt häufig zu einer Gutschrift.',
      'Das lohnt sich zum Beispiel, wenn der Lohn im Jahr geschwankt hat, etwa nach einem Jobwechsel. Außerdem kann man Dinge angeben, die der Arbeitgeber nicht berücksichtigt hat: bestimmte Ausgaben für den Beruf, außergewöhnliche Belastungen wie Krankheitskosten und Absetzbeträge für Familien.',
      'Die Arbeitnehmerveranlagung ist entweder freiwillig oder Pflicht. Pflicht ist sie zum Beispiel, wenn man gleichzeitig von mehreren Arbeitgebern Lohn bekommen hat und das Einkommen im Jahr über einer bestimmten Grenze liegt.',
    ],
    quellen: [UEBERBLICK],
    geprueftAm: null,
  },
  {
    id: 'lohnzettel',
    titel: 'Lohnabrechnung und Lohnzettel',
    absaetze: [
      'Für den Lohn jedes Monats muss der Arbeitgeber eine Abrechnung aushändigen oder elektronisch zur Verfügung stellen. Darauf müssen unter anderem stehen: die Bruttobezüge, die Pflichtbeiträge zur Sozialversicherung, die Bemessungsgrundlage für die Lohnsteuer, die einbehaltene Lohnsteuer und ein berücksichtigter Familienbonus Plus.',
      'Schon bei der Lohnabrechnung berücksichtigt der Arbeitgeber zahlreiche Steuerbefreiungen und Steuerbegünstigungen. Das Finanzministerium nennt deshalb Umstände, die man dem Arbeitgeber bekannt geben soll, wenn sie sich ändern, zum Beispiel Familienstand, Kinder oder Pendlerpauschale.',
      'Nach Ablauf des Jahres übermittelt der Arbeitgeber dem Finanzamt einen Jahreslohnzettel mit allen Lohnzahlungen des Jahres, grundsätzlich elektronisch bis Ende Februar. Das amtliche Formular dafür heißt L 16.',
      'Im Lohnzettel trägt der Arbeitgeber auch manches ein, das in der Arbeitnehmerveranlagung dann automatisch zählt, zum Beispiel die Telearbeitstage.',
      'Den Lohnzettel muss man nicht ans Finanzamt schicken, denn das Finanzamt bekommt die Daten vom Arbeitgeber. Man kann die Lohnzettel im eigenen Steuerakt in FinanzOnline ansehen. Wer aus einer Stelle ausscheidet, kann vom Arbeitgeber einen Lohnzettel verlangen; er dient dann nur zur eigenen Information.',
    ],
    quellen: [
      {
        titel: 'Finanzministerium: Das Steuerbuch 2026',
        url: 'https://www.bmf.gv.at/dam/jcr:436f8c01-38e0-41bf-b904-c0e62a862bf1/251117_Steuerbuch2026_DE_BF.pdf',
      },
      {
        titel: 'oesterreich.gv.at: L 16 – Lohnzettel und Beitragsgrundlagennachweis',
        url: 'https://www.oesterreich.gv.at/de/lexicon/L/Seite.991654',
      },
      {
        titel: 'oesterreich.gv.at: Lohnzettel',
        url: 'https://www.oesterreich.gv.at/de/lexicon/L/Seite.990043',
      },
    ],
    geprueftAm: null,
    // Am 24.11.2026 aus dem Steuerbuch 2026 (gedruckte Seiten 46–47, 103 und 168) und den beiden Lexikon-Seiten geschrieben.
    quellenAbgleichAm: '2026-11-24',
  },
  {
    id: 'wie',
    titel: 'Wie und bis wann geht das?',
    absaetze: [
      'Den Antrag kann man fünf Jahre lang stellen: bis zum Ende des fünften Jahres nach dem Steuerjahr. Für das Jahr 2026 ist das der 31. Dezember 2031.',
      'Es gibt drei Wege: im Internet über FinanzOnline, mit dem Formular L 1 per Post oder persönlich beim Finanzamt.',
      'Lohnzettel und Belege muss man nicht mitschicken. Man muss sie aber sieben Jahre aufbewahren, weil das Finanzamt sie verlangen kann.',
      'Das Finanzamt kann den Antrag erst bearbeiten, wenn es die Jahreslohnzettel von den Arbeitgebern hat. Die Arbeitgeber müssen sie nicht vor Ende Februar des folgenden Jahres übermitteln.',
      'Damit eine Gutschrift ankommt, braucht das Finanzamt die Bankverbindung. Man gibt sie an, wenn sie dem Finanzamt noch nicht bekannt ist oder sich geändert hat.',
    ],
    quellen: [UEBERBLICK, VERFAHREN],
    geprueftAm: null,
  },
  {
    id: 'automatisch',
    titel: 'Wenn das Finanzamt von selbst rechnet',
    absaetze: [
      'Manchmal macht das Finanzamt die Arbeitnehmerveranlagung von selbst. Das heißt antragslose Arbeitnehmerveranlagung.',
      'Das passiert, wenn bis Ende Juni des folgenden Jahres kein Antrag eingelangt ist, das Finanzamt nur Einkünfte aus Lohn oder Gehalt annimmt und eine Gutschrift von mindestens fünf Euro herauskommt.',
      'Das Finanzamt kennt dabei nur, was ihm gemeldet wurde. Was man selbst angeben müsste, zum Beispiel Ausgaben für den Beruf, ist nicht dabei.',
      'Deshalb kann man trotzdem noch selbst eine Arbeitnehmerveranlagung abgeben: innerhalb von fünf Jahren nach Ablauf des Steuerjahres. Sie ersetzt dann die automatische.',
      'Beim ersten Mal schickt das Finanzamt vorher ein Schreiben und bittet, die Kontodaten bekannt zu geben oder zu überprüfen. Stimmen sie, muss man nichts weiter tun. In späteren Jahren kommt dieses Schreiben nicht mehr.',
    ],
    quellen: [ANTRAGSLOS],
    geprueftAm: null,
  },
  {
    id: 'zugang',
    pfade: ['A', 'B-LI', 'B-CH', 'C-CH'],
    titel: 'FinanzOnline und ID Austria',
    absaetze: [
      'FinanzOnline ist die Internetseite des Finanzamts. Dort kann man die Arbeitnehmerveranlagung selbst ausfüllen und abschicken.',
      'Der übliche Zugang ist die ID Austria. Mit ihr weist man im Internet nach, wer man ist. Dafür gibt es eine App für das Handy.',
      'Die ID Austria bekommt man bei Passbehörden, bei den meisten Gemeinden, bei Landespolizeidirektionen oder beim Finanzamt.',
      'Daneben gibt es noch den Zugang mit eigenen Zugangsdaten für FinanzOnline. Dafür braucht man eine zusätzliche Sicherung in zwei Schritten, die man nach dem Einloggen selbst einrichtet. Dieser Zugang wird schrittweise abgelöst: Spätestens ab 2029 geht FinanzOnline nur noch mit ID Austria.',
      'Diese App ist nicht mit FinanzOnline verbunden. Sie fragt nie nach Zugangsdaten.',
    ],
    quellen: [
      {
        titel: 'Finanzministerium: Zugang zu FinanzOnline',
        url: 'https://www.bmf.gv.at/public/informationen/fon-zugangsinformationen.html',
      },
      {
        titel: 'Finanzministerium: FinanzOnline mit ID Austria',
        url: 'https://www.bmf.gv.at/id-austria',
      },
      {
        titel: 'oesterreich.gv.at: App „ID Austria“',
        url: 'https://www.oesterreich.gv.at/ueber-oesterreichgvat/faq/app_digitales_amt.html',
      },
    ],
    geprueftAm: null,
  },
];
