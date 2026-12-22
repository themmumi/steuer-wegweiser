/** „Weiß ich nicht“ ist immer eine erlaubte Antwort. */
export type Antwort = 'ja' | 'nein' | 'weissNicht';

/** Länder, nach denen die Lage-Abfrage unterscheidet. */
export type Land = 'oesterreich' | 'liechtenstein' | 'schweiz' | 'anderes';

/** Wo jemand mit der Arbeit über die Grenze gerade steht. */
export type Phase = 'vorBeginn' | 'erstesJahr' | 'laufend' | 'wechsel' | 'pension';

/**
 * Wo jemand wohnt und arbeitet. Ein fehlendes Feld heißt: noch nicht beantwortet.
 * Steuert nur, welche Inhalte die App zeigt – keine Beurteilung des Einzelfalls.
 */
export type Lage = {
  wohnland?: Land | 'weissNicht';
  /** Mehrere möglich, etwa nach einem Wechsel im Lauf des Jahres. */
  arbeitslaender?: readonly (Land | 'weissNicht')[];
  /** Nur bei Wohnen in Österreich und Arbeit in Liechtenstein gefragt. */
  oeffentlicherArbeitgeber?: Antwort;
  /** Nur gefragt, wenn jemand für die Arbeit über die Grenze geht. */
  phase?: Phase | 'weissNicht';
};

/**
 * Pfad durch die Inhalte, nach Wohnland und Arbeitsland:
 * A = Österreich/Österreich, B = Wohnen in Österreich, Arbeit in LI oder CH,
 * C = Wohnen in LI oder CH, Arbeit in Österreich.
 */
export type Pfad = 'A' | 'B-LI' | 'B-CH' | 'C-LI' | 'C-CH';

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
  /**
   * „Warum fragen wir das?“: ein Satz, wofür die Antwort gebraucht wird. Ohne Betrag und ohne
   * Anrede; sagt zur Steuer nichts, was nicht auch im Thema steht.
   */
  warum?: string;
  /**
   * `true`, wenn nur die Arbeit in Österreich gemeint ist. Wer auch im Ausland arbeitet,
   * bekommt das bei der Frage dazugesagt.
   */
  nurArbeitInOesterreich?: true;
  /**
   * Steht die Antwort durch eine frühere Frage schon fest, gilt sie auch hier und die Frage
   * entfällt. Nur, wenn beide Fragen bei diesen Antworten wirklich dasselbe bedeuten.
   */
  uebernimmt?: Bedingung;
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
  /**
   * `true`, wenn das Feld nur in einem Formular eines früheren Jahres belegt ist und für das
   * Steuerjahr noch nicht geprüft wurde. Die App zeigt das sichtbar an. Steht `stand` des
   * Formulars auf einem früheren Jahr, gilt jedes Feld als ungeprüft.
   */
  ungeprueft?: true;
};

/**
 * Wegweiser zum Formular: sagt nur, WO etwas steht – nie, was man eintragen soll.
 * Punkte und Kennzahlen können sich von Jahr zu Jahr ändern, deshalb steht der Stand dabei.
 */
export type FormularHinweis = {
  /**
   * Nach welchem Formular die Angaben belegt sind, z. B. „Formular L 1 für 2026“. Endet mit dem
   * Jahr. Ist es nicht das Steuerjahr, zeigt die App die Angaben als ungeprüft.
   */
  stand: string;
  felder: readonly FormularFeld[];
  /** Beilagen zu diesem Formular, die für das Thema gebraucht werden, mit kurzem Zweck. */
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
  /** Für welche Pfade der Eintrag gilt; ohne Angabe nur für Pfad A. */
  pfade?: readonly Pfad[];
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
  /** Weitere Formulare neben `imFormular`, z. B. L 1i und L 17 bei Arbeit im Ausland. */
  weitereFormulare?: readonly FormularHinweis[];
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
export type KurzCheckFrage = Pick<Frage, 'id' | 'text' | 'erklaerung' | 'warum'> & {
  /** Sagt, was die App nicht erklärt. Keine Steueraussage, nur der Umfang der App. */
  hinweis: string;
};

export type KurzCheckHinweis = {
  /** Eine Frage des Kurz-Checks oder ein Hinweis aus der Lage-Abfrage. */
  frage: Pick<KurzCheckFrage, 'id' | 'hinweis'>;
  /** `true` bei „Ja“, `false` bei „Weiß ich nicht“. */
  sicher: boolean;
};

/** Allgemeiner Text zum Nachlesen, unabhängig von den Antworten. */
export type Artikel = {
  id: string;
  /** Für welche Pfade der Eintrag gilt; ohne Angabe nur für Pfad A. */
  pfade?: readonly Pfad[];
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
  /** Für welche Pfade der Eintrag gilt; ohne Angabe nur für Pfad A. */
  pfade?: readonly Pfad[];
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
  /** Für welche Pfade der Eintrag gilt; ohne Angabe nur für Pfad A. */
  pfade?: readonly Pfad[];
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

/** Eigene Termine, von denen Fristen abhängen (JJJJ-MM-TT). Bleiben auf dem Gerät. */
export type Stichtage = {
  arbeitsbeginn?: string;
  versicherungsbeginn?: string;
};

/** Wovon eine Frist abhängt. Monate zählen vor Tagen; ohne Angabe gilt 0. */
export type FristBezug =
  | { art: 'stichtag'; ab: keyof Stichtage; monate?: number; tage?: number }
  /** Ab dem 31. Dezember des Steuerjahrs. */
  | { art: 'jahresende'; monate?: number; tage?: number }
  /** Fester Termin, JJJJ-MM-TT. */
  | { art: 'termin'; datum: string };

/**
 * Eine Frist, die man kennen sollte. Das errechnete Datum ist nur eine
 * Orientierung; verbindlich ist die Auskunft der zuständigen Stelle.
 */
export type Frist = {
  id: string;
  pfade: readonly Pfad[];
  titel: string;
  /** Worum es geht und welche Stelle zuständig ist. Ohne Betrag. */
  beschreibung: string;
  /** Text der Mitteilung, falls jemand sich erinnern lässt. */
  mitteilung: { titel: string; text: string };
  bezug: FristBezug;
  /** Wie viele Tage vor der Frist die Erinnerung kommt. */
  vorlaufTage: number;
  /** IDs der Grundwissen-Texte, die die Frist belegen. Mindestens einer. */
  belegtIn: readonly string[];
};

/** Ein Schritt nach dem Ergebnis. Fasst nur zusammen, was in `belegtIn` steht. */
export type AblaufSchritt = {
  titel: string;
  /** Allgemein, ohne Betrag und ohne Anrede. */
  text: string;
  /** IDs der Grundwissen-Texte, die den Schritt belegen. Mindestens einer. */
  belegtIn: readonly string[];
  /** Bildschirm, der bei diesem Schritt hilft. */
  seite?: 'unterlagen' | 'zettel' | 'fristen';
};

/** „So geht es weiter“ für einen Pfad: die Schritte vom Ergebnis bis zum Finanzamt. */
export type Ablauf = {
  id: string;
  pfade: readonly Pfad[];
  /** Entfällt, wenn auch einer dieser Pfade gilt; dann passt dessen eigener Ablauf. */
  nichtMit?: readonly Pfad[];
  titel: string;
  schritte: readonly AblaufSchritt[];
};

export type Fragebogen = {
  steuerjahr: number;
  /**
   * Pfade, deren Inhalte fertig sind; ohne Angabe nur A. Für andere Pfade zeigt
   * die App die Inhalte von A und sagt, dass sie den Fall noch nicht erklärt.
   */
  fertigePfade?: readonly Pfad[];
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
  /** Fristen für Grenzgängerinnen und Grenzgänger; ohne Angabe keine. */
  fristen?: readonly Frist[];
  /** Was nach dem Ergebnis kommt; ohne Angabe nichts. */
  ablaeufe?: readonly Ablauf[];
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
