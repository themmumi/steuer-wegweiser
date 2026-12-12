import { Text, type TextProps } from 'react-native';

import { Schrift, type Schriftart } from '@/design/masse';
import { useFarben } from '@/design/useFarben';

type Props = TextProps & {
  art?: Schriftart;
  gedaempft?: boolean;
};

/** Dieses Wort ist in großer Schrift breiter als ein Handy; hier darf es getrennt werden. */
const LANGES_WORT = /Arbeitnehmerveranlagung/g;
const MIT_TRENNSTELLE = 'Arbeitnehmer\u00ADveranlagung';

/** Einziger Baustein für Text. Hält Schriftgröße und Farbe in der ganzen App einheitlich. */
export function Schrifttext({ art = 'text', gedaempft = false, style, children, ...rest }: Props) {
  const farben = useFarben();
  const istUeberschrift = art !== 'text' && art !== 'klein' && art !== 'knopf';

  return (
    <Text
      accessibilityRole={istUeberschrift ? 'header' : undefined}
      style={[Schrift[art], { color: gedaempft ? farben.textGedaempft : farben.text }, style]}
      {...rest}>
      {istUeberschrift && typeof children === 'string'
        ? children.replace(LANGES_WORT, MIT_TRENNSTELLE)
        : children}
    </Text>
  );
}
