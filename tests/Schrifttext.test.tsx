import { render, screen } from '@testing-library/react-native';

import { Schrifttext } from '@/komponenten/Schrifttext';

describe('Schrifttext', () => {
  it('erlaubt in Titeln eine Trennung von „Arbeitnehmerveranlagung“', async () => {
    await render(<Schrifttext art="titel">Was ist die Arbeitnehmerveranlagung?</Schrifttext>);

    expect(screen.getByText('Was ist die Arbeitnehmer­veranlagung?')).toBeTruthy();
  });

  it('lässt normalen Text unverändert', async () => {
    await render(<Schrifttext>Arbeitnehmerveranlagung</Schrifttext>);

    expect(screen.getByText('Arbeitnehmerveranlagung')).toBeTruthy();
  });
});
