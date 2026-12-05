import type { Fragebogen } from '@/fragebogen/typen';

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
import { krankheit } from './krankheit';
import { kurzCheck } from './kurzcheck';
import { reisen } from './reisen';
import { spenden } from './spenden';
import { telearbeit } from './telearbeit';

/** Die Reihenfolge hier ist die Reihenfolge der Fragen in der App. */
export const fragebogen2026: Fragebogen = {
  steuerjahr: 2026,
  quellenAbgleichAm: '2026-11-17',
  grundwissen,
  erinnerungen,
  grundbegriffe,
  kurzCheck,
  themen: [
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
