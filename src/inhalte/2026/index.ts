import type { Fragebogen } from '@/fragebogen/typen';

import { ablaeufe } from './ablauf';
import { arbeitgeber } from './arbeitgeber';
import { arbeitsmittel } from './arbeitsmittel';
import { arbeitsweg } from './arbeitsweg';
import { beitraege } from './beitraege';
import { bildung } from './bildung';
import { einkommen } from './einkommen';
import { erinnerungen } from './erinnerungen';
import { familie } from './familie';
import { grundbegriffe } from './grundbegriffe';
import { grundwissen } from './grundwissen';
import {
  chKrankenversicherung,
  grenzAbsetzbetraege,
  grenzFamilie,
  grenzHomeoffice,
  grenzJobende,
  liKrankenversicherung,
} from './grenzgaenger/auspendlerAlltag';
import {
  grenzArbeitsweg,
  grenzAusgaben,
  grenzGewerkschaft,
  grenzKvBeitraege,
  grenzPensionskasse,
} from './grenzgaenger/auspendlerAusgaben';
import {
  chAnrechnung,
  chVeranlagung,
  grenzErklaerung,
  grenzSonderzahlungen,
  grenzVorauszahlung,
  liAnrechnung,
} from './grenzgaenger/auspendlerSteuer';
import {
  cChOption,
  cChVeranlagung,
  cFamilie,
  cHomeoffice,
  cJobende,
  cKrankenversicherung,
  cLiLohnsteuer,
  cPendlerpauschale,
} from './grenzgaenger/einpendler';
import { grenzFristen } from './grenzgaenger/fristen';
import { grenzGrundbegriffe, grenzGrundwissen } from './grenzgaenger/grundwissen';
import { krankheit } from './krankheit';
import { kurzCheck } from './kurzcheck';
import { reisen } from './reisen';
import { spenden } from './spenden';
import { telearbeit } from './telearbeit';

/** Die Reihenfolge hier ist die Reihenfolge der Fragen in der App. */
export const fragebogen2026: Fragebogen = {
  steuerjahr: 2026,
  // Erst eintragen, wenn die Inhalte eines Pfades vollständig und belegt sind.
  fertigePfade: ['A', 'B-LI', 'B-CH', 'C-LI', 'C-CH'],
  quellenAbgleichAm: '2026-11-17',
  grundwissen: [...grenzGrundwissen, ...grundwissen],
  erinnerungen,
  grundbegriffe: [...grundbegriffe, ...grenzGrundbegriffe],
  fristen: grenzFristen,
  ablaeufe,
  kurzCheck,
  themen: [
    // Arbeit über die Grenze zuerst: Daraus ergeben sich Pflichten mit Fristen.
    grenzErklaerung,
    liKrankenversicherung,
    chKrankenversicherung,
    liAnrechnung,
    chAnrechnung,
    chVeranlagung,
    grenzSonderzahlungen,
    grenzVorauszahlung,
    grenzArbeitsweg,
    grenzHomeoffice,
    grenzAusgaben,
    grenzGewerkschaft,
    grenzKvBeitraege,
    grenzPensionskasse,
    grenzFamilie,
    grenzAbsetzbetraege,
    grenzJobende,
    cLiLohnsteuer,
    cChVeranlagung,
    cChOption,
    cPendlerpauschale,
    cKrankenversicherung,
    cHomeoffice,
    cFamilie,
    cJobende,
    arbeitsweg,
    telearbeit,
    arbeitsmittel,
    bildung,
    reisen,
    beitraege,
    familie,
    spenden,
    krankheit,
    einkommen,
    arbeitgeber,
  ],
};
