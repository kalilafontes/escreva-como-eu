import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { mockMessageGenerationResult } from '../../../mocks/message-versions';
import { ResultsPanel } from './ResultsPanel';

describe('ResultsPanel', () => {
  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
  });

  it('renders an empty state before generation', async () => {
    render(<ResultsPanel status="idle" result={null} onToggleFavorite={vi.fn()} />);

    await waitFor(() => expect(screen.getByText('Suas versões aparecerão aqui')).toBeVisible());
  });

  it('renders three versions and an explanation card after generation', async () => {
    render(
      <ResultsPanel
        status="success"
        result={mockMessageGenerationResult}
        onToggleFavorite={vi.fn()}
      />,
    );

    await waitFor(() => expect(screen.getByText('Versão Natural')).toBeVisible());
    expect(screen.getByText('Versão Curta')).toBeVisible();
    expect(screen.getByText('Versão Divertida')).toBeVisible();
    expect(screen.getByText('Por que essas mensagens funcionam?')).toBeVisible();
  });

  it('allows a generated version to be edited inline', async () => {
    const user = userEvent.setup();
    render(
      <ResultsPanel
        status="success"
        result={mockMessageGenerationResult}
        onToggleFavorite={vi.fn()}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Editar Versão Natural' }));
    const editor = screen.getByRole('textbox', { name: 'Editar Versão Natural' });
    await user.clear(editor);
    await user.type(editor, 'Obrigada por toda a ajuda!');
    await user.click(screen.getByRole('button', { name: 'Salvar edição' }));

    expect(screen.getByText('Obrigada por toda a ajuda!')).toBeVisible();
  });

  it('provides copy and favorite actions for a generated version', async () => {
    const user = userEvent.setup();
    const onToggleFavorite = vi.fn();
    render(
      <ResultsPanel
        status="success"
        result={mockMessageGenerationResult}
        onToggleFavorite={onToggleFavorite}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Copiar Versão Natural' }));
    await user.click(screen.getByRole('button', { name: 'Favoritar Versão Natural' }));

    expect(screen.getByRole('button', { name: 'Versão Natural copiada' })).toBeVisible();
    expect(onToggleFavorite).toHaveBeenCalledWith('natural');
  });
});
