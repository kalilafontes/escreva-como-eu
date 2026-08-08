import { describe, expect, it } from 'vitest';

import { messageGenerationSchema } from './message-generator.schema';

describe('messageGenerationSchema', () => {
  it('requires a non-empty situation', () => {
    expect(() => messageGenerationSchema.parse({ situation: '' })).toThrow(
      'Conte brevemente o que aconteceu.',
    );
  });

  it('defaults emoji preference to avoid', () => {
    const result = messageGenerationSchema.parse({ situation: 'Quero agradecer pela ajuda.' });

    expect(result.emojiPreference).toBe('avoid');
  });
});
