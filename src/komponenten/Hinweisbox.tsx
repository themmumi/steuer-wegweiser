import type { ReactNode } from 'react';

import type { Ton } from '@/design/toene';

import { Block } from './Block';
import type { SymbolName } from './Karte';

type Props = {
  titel: string;
  /** Standard: gelber Hinweis mit Ausrufezeichen. */
  ton?: Ton;
  symbol?: SymbolName;
  children: ReactNode;
};

/** Hervorgehobener Hinweis; ein `Block` mit gelber Kopfzeile, wenn nichts anderes gewählt ist. */
export function Hinweisbox({ titel, ton = 'hinweis', symbol = 'alert-circle', children }: Props) {
  return (
    <Block titel={titel} ton={ton} symbol={symbol}>
      {children}
    </Block>
  );
}
