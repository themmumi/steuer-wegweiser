/** „Weiß ich nicht“ ist immer eine erlaubte Antwort. */
export type Antwort = 'ja' | 'nein' | 'weissNicht';

/** Bisher gegebene Antworten, nach Frage-ID. */
export type Antworten = Readonly<Partial<Record<string, Antwort>>>;

/** Erfüllt, wenn die genannte Frage sichtbar ist und eine der Antworten gegeben wurde. */
export type Bedingung = {
  frageId: string;
  antworten: readonly Antwort[];
};

export type Frage = {
  /** Eindeutig im ganzen Fragebogen, z. B. „arbeitsweg.weit“. */
  id: string;
  text: string;
  /** Inhalt hinter „Was heißt das?“. */
  erklaerung?: { begriff: string; text: string };
  /** Ohne Angabe wird die Frage immer gestellt. Darf nur auf frühere Fragen verweisen. */
  zeigeWenn?: Bedingung;
};

export type Quelle = {
  titel: string;
  url: string;
};

/** Ein Feld im Formular, mit der Bezeichnung so, wie die Quelle sie nennt. */
export type FormularFeld = {
  /** Nummer des Punktes im Formular, z. B. „9.1“, falls die Quelle sie nennt. */
  punkt?: string;
  /** Kennzahl des Feldes, z. B. „718“, falls es eine gibt. */
  kennzahl?: string;
  bezeichnung: string;
};

/**
 * Wegweiser zum Formular: sagt nur, WO etwas steht – nie, was man eintragen soll.
 * Punkte und Kennzahlen können sich von Jahr zu Jahr ändern, deshalb steht der Stand dabei.
 */
export type FormularHinweis = {
  /** Nach welchem Formular die Angaben belegt sind, z. B. „Formular L 1 für 2025“. */
  stand: string;
  felder: readonly FormularFeld[];
  /** Beilagen zum L 1, die für das Thema gebraucht werden, mit kurzem Zweck. */
  beilagen: readonly string[];
  /** Hinweise aus der amtlichen Ausfüllhilfe. */
  hinweise: readonly string[];
  /** Amtliche Quellen für die Angaben. Mindestens eine. */
  quellen: readonly Quelle[];
};

export type Thema = {
  id: string;
  titel: string;
  /**
   * `true`, wenn das Thema kein Vorteil ist, sondern auf eine mögliche Pflicht
   * hinweist. Es steht im Ergebnis dann unter „Das sollten Sie beachten“.
   */
  pflicht?: boolean;
  fragen: readonly Frage[];
  /**
   * Wann das Thema in Frage kommen könnte: Oder-Gruppen von Und-Bedingungen.
   * Es reicht, wenn eine Gruppe vollständig erfüllt ist.
   */
  relevantWenn: readonly (readonly Bedingung[])[];
  /**
   * „Auf gut Deutsch“: ein, zwei einfache Sätze, die die Erklärung zusammenfassen.
   * Sagt nichts, was nicht in `erklaerung` steht, nennt keinen Betrag und spricht niemanden an.
   */
  kurzGesagt: string;
  /** Allgemeine Erklärung in Absätzen. Nie eine Aussage über den Einzelfall. */
  erklaerung: readonly string[];
  /** Unterlagen, die man bereithalten sollte. */
  belege: readonly string[];
  /** Wo das Thema im Formular L 1 steht; `null`, solange das nicht belegt ist. */
  imFormular: FormularHinweis | null;
  /** Schritte in FinanzOnline; `null`, solange der Weg noch nicht ausgearbeitet ist. */
  finanzOnline: readonly string[] | null;
  /** Amtliche Quellen, auf denen der Text beruht. Mindestens eine. */
  quellen: readonly Quelle[];
  /** Datum der fachlichen Prüfung (JJJJ-MM-TT); `null` = Entwurf, noch nicht geprüft. */
  geprueftAm: string | null;
  /**
   * Eigenes Datum des Quellenabgleichs, wenn das Thema später dazukam oder später
   * neu belegt wurde. Ohne Angabe gilt `quellenAbgleichAm` des Fragebogens.
   */
  quellenAbgleichAm?: string;
};

/**
 * Frage des Kurz-Checks am Anfang. Sie erkennt Fälle, die die App noch nicht
 * abdeckt. Bei „Ja“ oder „Weiß ich nicht“ zeigt die App den Hinweis – sie
 * schließt aber niemanden aus.
 */
export type KurzCheckFrage = Pick<Frage, 'id' | 'text' | 'erklaerung'> & {
  /** Sagt, was die App nicht erklärt. Keine Steueraussage, nur der Umfang der App. */
  hinweis: string;
};

export type KurzCheckHinweis = {
  frage: KurzCheckFrage;
  /** `true` bei „Ja“, `false` bei „Weiß ich nicht“. */
  sicher: boolean;
};

/** Allgemeiner Text zum Nachlesen, unabhängig von den Antworten. */
export type Artikel = {
  id: string;
  titel: string;
  absaetze: readonly string[];
  /** Amtliche Quellen, auf denen der Text beruht. Mindestens eine. */
  quellen: readonly Quelle[];
  /** Datum der fachlichen Prüfung (JJJJ-MM-TT); `null` = Entwurf, noch nicht geprüft. */
  geprueftAm: string | null;
  /** Eigenes Datum des Quellenabgleichs wie bei `Thema`; sonst gilt das des Fragebogens. */
  quellenAbgleichAm?: string;
};

/**
 * Grundbegriff im Lexikon „Begriffe erklärt“, der zu keiner Frage gehört.
 * Erklärt nur allgemein, was der Begriff bedeutet – ohne Betrag, ohne Einzelfall.
 */
export type Grundbegriff = {
  begriff: string;
  text: string;
  /** Amtliche Quellen, auf denen der Text beruht. Mindestens eine. */
  quellen: readonly Quelle[];
  /** Datum der fachlichen Prüfung (JJJJ-MM-TT); `null` = Entwurf, noch nicht geprüft. */
  geprueftAm: string | null;
  /** Eigenes Datum des Quellenabgleichs wie bei `Thema`. */
  quellenAbgleichAm?: string;
};

/**
 * Eine Erinnerung, die man selbst einschalten kann. Sie kommt genau einmal, an
 * einem festen Termin, und sagt nur, was in einem Grundwissen-Text belegt steht.
 */
export type Erinnerung = {
  id: string;
  /** Name in der App, z. B. „Belege sammeln“. */
  titel: string;
  /** Was die Erinnerung sagt und warum dieser Termin – für die Liste in der App. */
  beschreibung: string;
  /** Text der Mitteilung auf dem Sperrbildschirm. Ohne Betrag, ohne Versprechen. */
  mitteilung: { titel: string; text: string };
  /** Termin JJJJ-MM-TT; zugestellt wird um 9 Uhr Ortszeit. */
  datum: string;
  /** IDs der Grundwissen-Texte, die die Aussagen belegen; leer, wenn sie keine Steueraussage macht. */
  belegtIn: readonly string[];
};

export type Fragebogen = {
  steuerjahr: number;
  /**
   * Wann alle Texte zuletzt Aussage für Aussage mit ihren amtlichen Quellen
   * verglichen wurden (JJJJ-MM-TT). Das ersetzt nicht die Prüfung durch eine
   * Fachperson (`geprueftAm`).
   */
  quellenAbgleichAm: string | null;
  grundwissen: readonly Artikel[];
  erinnerungen: readonly Erinnerung[];
  /** Grundbegriffe für das Lexikon, zusätzlich zu den Erklärungen bei den Fragen. */
  grundbegriffe: readonly Grundbegriff[];
  kurzCheck: readonly KurzCheckFrage[];
  themen: readonly Thema[];
};

export type ThemaStatus = 'koennteZutreffen' | 'unklar' | 'trifftNichtZu';

/** Abschnitt im Ergebnis. „beachten“ ist für Pflicht-Themen, die zutreffen könnten. */
export type ErgebnisGruppe = 'beachten' | ThemaStatus;

export type ThemaErgebnis = {
  thema: Thema;
  status: ThemaStatus;
};

/**
 * Wie viel Erfahrung jemand mit der Arbeitnehmerveranlagung hat. Ändert nur,
 * wie viel die App von sich aus erklärt – nie die Fragen oder das Ergebnis.
 */
export type Erfahrung = 'neu' | 'etwas' | 'profi';

/** Ein Punkt der Unterlagen-Checkliste. Die ID bleibt gleich, solange sich der Text nicht ändert. */
export type ChecklistenPunkt = { id: string; text: string };

/** Unterlagen zu einem Thema, das im Ergebnis nicht unter „eher nicht“ steht. */
export type ChecklistenGruppe = {
  thema: Thema;
  gruppe: ErgebnisGruppe;
  punkte: readonly ChecklistenPunkt[];
};
