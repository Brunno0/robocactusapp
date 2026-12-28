import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

test('o botão "Simbora" da Home abre o Módulo I', async () => {
  window.history.pushState({}, '', '/homepage');
  const user = userEvent.setup();
  render(<App />);

  // A Home e o Módulo I mostram um carregamento de 1 segundo antes do conteúdo.
  await user.click(
    await screen.findByRole('button', { name: 'Simbora' }, { timeout: 3000 })
  );

  // Esta seção só existe na página do Módulo I.
  expect(
    await screen.findByRole('button', { name: '1. Robótica' }, { timeout: 3000 })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe('/modulo1');
});
