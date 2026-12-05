import { Block } from './Block';
import { Schrifttext } from './Schrifttext';

/** Kasten „Auf gut Deutsch“: die Erklärung in ein, zwei einfachen Sätzen. */
export function KurzGesagt({ text }: { text: string }) {
  return (
    <Block titel="Auf gut Deutsch" ton="info" symbol="chatbubble-ellipses-outline">
      <Schrifttext>{text}</Schrifttext>
    </Block>
  );
}
