import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Abstand } from '@/design/masse';

import { Schrifttext } from './Schrifttext';

/** Gruppe mit ruhiger Beschriftung darüber, z. B. „Nachlesen“ im Hauptmenü. */
export function Abschnitt({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <View style={{ gap: Abstand.s }}>
      <Schrifttext art="abschnitt" gedaempft style={{ paddingHorizontal: Abstand.xs }}>
        {titel}
      </Schrifttext>
      {children}
    </View>
  );
}
