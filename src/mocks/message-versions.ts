import type { MessageGenerationResult } from '../features/message-generator/types/message-generator.types';

export const mockMessageGenerationResult: MessageGenerationResult = {
  versions: [
    {
      id: 'natural',
      label: 'Versão Natural',
      content: 'Oi! Queria te agradecer pela ajuda e pela disponibilidade. Fez toda a diferença para mim.',
    },
    {
      id: 'short',
      label: 'Versão Curta',
      content: 'Obrigada pela ajuda — fez toda a diferença!',
    },
    {
      id: 'fun',
      label: 'Versão Divertida',
      content: 'Passando para registrar meu muito obrigada: você salvou meu dia!',
    },
  ],
  explanations: [
    'Começa com proximidade e vai direto ao ponto.',
    'Mantém o agradecimento claro sem soar formal demais.',
    'Equilibra leveza e cuidado para um texto natural.',
  ],
};
