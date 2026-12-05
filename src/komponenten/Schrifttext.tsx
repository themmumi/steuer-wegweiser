import { Text, type TextProps } from 'react-native';

import { Schrift, type Schriftart } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

type Props = TextProps & {
  art?: Schriftart;
  gedaempft?: boolean;
};

/** Einziger Baustein für Text. Hält Schriftgröße und Farbe in der ganzen App einheitlich. */
export function Schrifttext({ art = 'text', gedaempft = false, style, ...rest }: Props) {
  const farben = useFarben();
  const istUeberschrift = art !== 'text' && art !== 'klein' && art !== 'knopf';

  return (
    <Text
      accessibilityRole={istUeberschrift ? 'header' : undefined}
      style={[Schrift[art], { color: gedaempft ? farben.textGedaempft : farben.text }, style]}
      {...rest}
    />
  );
}
