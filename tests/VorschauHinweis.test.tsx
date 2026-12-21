import { render, screen } from '@testing-library/react-native';
import { Platform } from 'react-native';

import { VORSCHAU_TEXT, VorschauHinweis } from '@/komponenten/VorschauHinweis';

describe('VorschauHinweis', () => {
  afterEach(() => jest.restoreAllMocks());

  it('zeigt den Vorschau-Hinweis im Web', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    await render(<VorschauHinweis />);

    expect(screen.getByText(VORSCHAU_TEXT)).toBeTruthy();
    expect(VORSCHAU_TEXT).toContain('noch nicht fachlich geprüft');
  });

  it('zeigt auf dem Handy keinen Vorschau-Hinweis', async () => {
    await render(<VorschauHinweis />);

    expect(screen.queryByText(VORSCHAU_TEXT)).toBeNull();
  });
});
