import { fireEvent, render, screen } from '@testing-library/react-native';
import * as Speech from 'expo-speech';

import { inStuecke, VorleseKnopf } from '@/komponenten/VorleseKnopf';

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(() => Promise.resolve()),
  maxSpeechInputLength: 4000,
}));

const speak = Speech.speak as jest.Mock;
const stop = Speech.stop as jest.Mock;

beforeEach(() => {
  speak.mockClear();
  stop.mockClear();
});

describe('inStuecke', () => {
  it('lässt kurze Texte ganz und überspringt leere', () => {
    expect(inStuecke(['Eins.', '  ', 'Zwei.'], 100)).toEqual(['Eins.', 'Zwei.']);
  });

  it('teilt lange Texte an Satzenden, kein Stück ist zu lang', () => {
    const stuecke = inStuecke(['Erster Satz. Zweiter Satz. Dritter Satz.'], 26);
    expect(stuecke).toEqual(['Erster Satz. Zweiter Satz.', 'Dritter Satz.']);
    const ohnePunkt = inStuecke(['x'.repeat(25)], 10);
    expect(ohnePunkt.every((s) => s.length <= 10)).toBe(true);
    expect(ohnePunkt.join('')).toBe('x'.repeat(25));
  });
});

describe('VorleseKnopf', () => {
  it('liest auf Deutsch vor und lässt sich wieder beenden', async () => {
    await render(<VorleseKnopf texte={['Titel', 'Absatz']} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Vorlesen' }));
    expect(speak).toHaveBeenCalledTimes(2);
    expect(speak.mock.calls[0][0]).toBe('Titel');
    expect(speak.mock.calls[0][1].language).toBe('de-DE');

    await fireEvent.press(screen.getByRole('button', { name: 'Vorlesen beenden' }));
    expect(stop).toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Vorlesen' })).toBeTruthy();
  });

  it('hört auf, wenn der Bildschirm verlassen wird', async () => {
    const { unmount } = await render(<VorleseKnopf texte={['Text']} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Vorlesen' }));
    stop.mockClear();

    await unmount();
    expect(stop).toHaveBeenCalled();
  });
});
