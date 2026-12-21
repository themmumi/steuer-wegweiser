import { fireEvent, render, screen } from '@testing-library/react-native';

import { FrageAnsicht, MehrfachFrage } from '@/komponenten/FrageAnsicht';

// Nur die Erfahrung wird gebraucht; der echte Zustand würde den Gerätespeicher laden.
jest.mock('@/fragebogen/zustand', () => ({ useFragebogen: () => ({ erfahrung: 'etwas' }) }));

const frage = { id: 'test-frage', text: 'Fahren Sie mit dem Auto zur Arbeit?' };

async function zeige(props: Partial<Parameters<typeof FrageAnsicht>[0]> = {}) {
  const onAntwort = jest.fn();
  await render(
    <FrageAnsicht
      kopf="Weg zur Arbeit"
      stand={{ nummer: 2, gesamt: 10 }}
      frage={frage}
      gewaehlt={undefined}
      onAntwort={onAntwort}
      {...props}
    />,
  );
  return onAntwort;
}

// Der erste Test trägt den Kaltstart (Übersetzen, erster Aufbau) und kommt im Gesamtlauf
// nahe an die üblichen 5 s heran.
const KALTSTART_ZEIT = 15000;

describe('FrageAnsicht', () => {
  it('geht erst nach einer Wahl mit „Weiter“ weiter', async () => {
    const onAntwort = await zeige();

    await fireEvent.press(screen.getByRole('button', { name: 'Weiter' }));
    expect(onAntwort).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByRole('radio', { name: 'Nein' }));
    expect(onAntwort).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByRole('button', { name: 'Weiter' }));
    expect(onAntwort).toHaveBeenCalledWith('nein');
  }, KALTSTART_ZEIT);

  it('übernimmt eine schon gegebene Antwort', async () => {
    const onAntwort = await zeige({ gewaehlt: 'weissNicht' });

    expect(screen.getByRole('radio', { name: 'Weiß ich nicht' }).props.accessibilityState).toEqual(
      expect.objectContaining({ checked: true }),
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Weiter' }));
    expect(onAntwort).toHaveBeenCalledWith('weissNicht');
  });

  it('heißt „Vorherige Frage“', async () => {
    const onVorherige = jest.fn();
    await zeige({ onVorherige });

    await fireEvent.press(screen.getByRole('button', { name: 'Vorherige Frage' }));
    expect(onVorherige).toHaveBeenCalledTimes(1);
  });
});

describe('MehrfachFrage', () => {
  it('erlaubt mehrere Antworten, „Weiß ich nicht“ aber nur allein', async () => {
    const onAntwort = jest.fn();
    await render(
      <MehrfachFrage
        kopf="Test"
        frage={frage}
        optionen={[
          { wert: 'a', titel: 'Eins' },
          { wert: 'b', titel: 'Zwei' },
          { wert: 'w', titel: 'Weiß ich nicht' },
        ]}
        nurAllein="w"
        gewaehlt={[]}
        onAntwort={onAntwort}
      />,
    );
    const tippe = async (name: string) => fireEvent.press(screen.getByRole('checkbox', { name }));
    const weiter = async () => fireEvent.press(screen.getByRole('button', { name: 'Weiter' }));

    await weiter();
    expect(onAntwort).not.toHaveBeenCalled();

    await tippe('Zwei');
    await tippe('Eins');
    await weiter();
    expect(onAntwort).toHaveBeenLastCalledWith(['a', 'b']);

    await tippe('Weiß ich nicht');
    await weiter();
    expect(onAntwort).toHaveBeenLastCalledWith(['w']);

    await tippe('Eins');
    await weiter();
    expect(onAntwort).toHaveBeenLastCalledWith(['a']);
  });
});
