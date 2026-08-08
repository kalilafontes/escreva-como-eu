import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { GeneratorForm } from './GeneratorForm';

describe('GeneratorForm', () => {
  it('includes Slack and submits the selected emoji preference', async () => {
    const user = userEvent.setup();
    const onGenerate = vi.fn().mockResolvedValue(undefined);
    render(<GeneratorForm onGenerate={onGenerate} />);

    await user.click(screen.getByRole('button', { name: 'Slack' }));
    await user.click(screen.getByRole('radio', { name: /^Usar emojis\b/i }));
    await user.type(
      screen.getByRole('textbox', { name: 'O que aconteceu?' }),
      'Quero agradecer o apoio.',
    );
    await user.click(screen.getByRole('button', { name: /Gerar minhas mensagens/i }));

    expect(onGenerate).toHaveBeenCalledWith(
      expect.objectContaining({ channel: 'slack', emojiPreference: 'use' }),
    );
  });

  it('submits multiple tones and avoidances', async () => {
    const user = userEvent.setup();
    const onGenerate = vi.fn().mockResolvedValue(undefined);
    render(<GeneratorForm onGenerate={onGenerate} />);

    await user.click(screen.getByRole('button', { name: 'Gentil' }));
    await user.click(screen.getByRole('button', { name: 'Empático' }));
    await user.click(screen.getByRole('checkbox', { name: 'Parecer frio' }));
    await user.type(
      screen.getByRole('textbox', { name: 'O que aconteceu?' }),
      'Preciso dar um retorno delicado.',
    );
    await user.click(screen.getByRole('button', { name: /Gerar minhas mensagens/i }));

    expect(onGenerate).toHaveBeenCalledWith(
      expect.objectContaining({ tones: ['kind', 'empathetic'], avoidances: ['cold'] }),
    );
  });

  it('shows a helpful error when the situation is empty', async () => {
    const user = userEvent.setup();
    render(<GeneratorForm onGenerate={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: /Gerar minhas mensagens/i }));

    expect(await screen.findByText('Conte brevemente o que aconteceu.')).toBeVisible();
  });
});
