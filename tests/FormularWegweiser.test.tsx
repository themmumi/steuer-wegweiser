import { render, screen } from '@testing-library/react-native';

import type { FormularHinweis } from '@/fragebogen/typen';
import { FormularWegweiser } from '@/komponenten/FormularWegweiser';

const quelle = { titel: 'Formular', url: 'https://formulare.bmf.gv.at/' };

const l1: FormularHinweis = {
  stand: 'Formular L 1 für 2026',
  felder: [
    { punkt: '10.2.4', kennzahl: '720', bezeichnung: 'Fachliteratur' },
    { kennzahl: '730', bezeichnung: 'Krankheitskosten', ungeprueft: true },
  ],
  beilagen: [],
  hinweise: [],
  quellen: [quelle],
};

const l1i: FormularHinweis = {
  stand: 'Formular L 1i für 2025',
  felder: [{ kennzahl: '544', bezeichnung: 'Werbungskosten' }],
  beilagen: [],
  hinweise: [],
  quellen: [quelle],
};

describe('FormularWegweiser', () => {
  it('markiert einzelne Felder, die für das Steuerjahr nicht belegt sind', async () => {
    await render(<FormularWegweiser formulare={[l1]} finanzOnline={null} steuerjahr={2026} />);

    expect(screen.getByText('• Kennzahl 720, Punkt 10.2.4: Fachliteratur')).toBeTruthy();
    expect(screen.getByText(/Kennzahl 730: Krankheitskosten \(für 2026 noch nicht geprüft/)).toBeTruthy();
  });

  it('markiert ein ganzes Formular aus einem früheren Jahr', async () => {
    await render(
      <FormularWegweiser formulare={[l1, l1i]} finanzOnline={null} steuerjahr={2026} />,
    );

    expect(
      screen.getByText('Für 2026 noch nicht geprüft: Diese Angaben sind nur im Formular L 1i für 2025 belegt.'),
    ).toBeTruthy();
    expect(screen.getByText('• Kennzahl 544: Werbungskosten')).toBeTruthy();
  });

  it('verspricht keinen Weg durch FinanzOnline, solange er nicht belegt ist', async () => {
    await render(<FormularWegweiser formulare={[l1]} finanzOnline={null} steuerjahr={2026} />);

    expect(screen.queryByText(/FinanzOnline/)).toBeNull();
  });
});
