import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App', () => {
  it('renders the message generator page', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Criar mensagem' })).toBeVisible();
  });

  it('keeps the creation form and results region identifiable', () => {
    render(<App />);

    expect(screen.getByRole('main')).toBeVisible();
    expect(screen.getByRole('region', { name: 'Resultados das mensagens' })).toBeVisible();
  });

  it('opens and closes the mobile results drawer', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Ver mensagens' }));
    expect(screen.getByRole('button', { name: 'Fechar resultados' })).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Fechar resultados' }));
    expect(screen.queryByRole('button', { name: 'Fechar resultados' })).not.toBeInTheDocument();
  });
});
