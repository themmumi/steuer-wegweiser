import { fireEvent, render, screen } from '@testing-library/react-native';

import { MindestTippHoehe } from '@/design/masse';
import { Knopf } from '@/komponenten/Knopf';

describe('Knopf', () => {
  it('zeigt den Titel und ist für die Vorlesefunktion ein Knopf', async () => {
    await render(<Knopf titel="Weiter" onPress={() => {}} />);

    expect(screen.getByRole('button', { name: 'Weiter' })).toBeTruthy();
  });

  it('ruft onPress beim Antippen auf', async () => {
    const onPress = jest.fn();
    await render(<Knopf titel="Weiter" onPress={onPress} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Weiter' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it.each(['haupt', 'neben', 'link'] as const)(
    'ist auch als „%s“ ein Knopf mit Mindest-Tipphöhe',
    async (art) => {
      await render(<Knopf titel="Weiter" art={art} onPress={() => {}} />);

      const knopf = screen.getByRole('button', { name: 'Weiter' });
      const stile = [knopf.props.style].flat(Infinity);
      expect(stile.some((s) => s?.minHeight === MindestTippHoehe)).toBe(true);
    },
  );

  it('ist mindestens so hoch wie die Mindest-Tipphöhe', () => {
    expect(MindestTippHoehe).toBeGreaterThanOrEqual(48);
  });
});
