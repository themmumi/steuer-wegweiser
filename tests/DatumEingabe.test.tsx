import { fireEvent, render, screen } from '@testing-library/react-native';

import { DatumEingabe } from '@/komponenten/DatumEingabe';

async function tippe(tag: string, monat: string, jahr: string) {
  await fireEvent.changeText(screen.getByLabelText('Tag'), tag);
  await fireEvent.changeText(screen.getByLabelText('Monat'), monat);
  await fireEvent.changeText(screen.getByLabelText('Jahr'), jahr);
  await fireEvent.press(screen.getByRole('button', { name: 'Speichern' }));
}

describe('DatumEingabe', () => {
  it('liefert ein gültiges Datum als JJJJ-MM-TT', async () => {
    const speichern = jest.fn();
    await render(<DatumEingabe knopf="Speichern" onSpeichern={speichern} />);
    await tippe('1', '3', '2026');
    expect(speichern).toHaveBeenCalledWith('2026-03-01');
  });

  it('meldet ein Datum, das es nicht gibt, und speichert es nicht', async () => {
    const speichern = jest.fn();
    await render(<DatumEingabe knopf="Speichern" onSpeichern={speichern} />);
    await tippe('31', '2', '2026');
    expect(speichern).not.toHaveBeenCalled();
    expect(screen.getByText(/Dieses Datum gibt es nicht/)).toBeTruthy();
    await tippe('1', '3', '26');
    expect(speichern).not.toHaveBeenCalled();
  });

  it('zeigt ein schon gespeichertes Datum', async () => {
    await render(<DatumEingabe wert="2026-03-01" knopf="Speichern" onSpeichern={jest.fn()} />);
    expect(screen.getByLabelText('Tag').props.value).toBe('1');
    expect(screen.getByLabelText('Jahr').props.value).toBe('2026');
  });
});
