import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('application shell', () => {
  it('shows all requested navigation links', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'Nova mensagem' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Histórico' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Favoritos' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Meu estilo' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Modelos' })).toBeVisible();
  });

  it('shows the writing profile progress', () => {
    render(<App />);

    expect(screen.getByText('72% configurado')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Editar meu estilo' })).toBeVisible();
  });
});
