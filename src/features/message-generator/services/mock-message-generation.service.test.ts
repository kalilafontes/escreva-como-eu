import { describe, expect, it } from 'vitest';

import type { MessageGenerationInput } from '../types/message-generator.types';
import { mockMessageGenerationService } from './mock-message-generation.service';

const validInput: MessageGenerationInput = {
  channel: 'slack',
  recipient: 'coworker',
  goal: 'thank',
  situation: 'Uma colega revisou minha apresentação.',
  tones: ['kind'],
  avoidances: ['too-formal'],
  emojiPreference: 'avoid',
};

describe('mockMessageGenerationService', () => {
  it('returns three named message versions and explanations', async () => {
    const result = await mockMessageGenerationService.generateMessages(validInput);

    expect(result.versions.map((version) => version.id)).toEqual(['natural', 'short', 'fun']);
    expect(result.explanations).toHaveLength(3);
  });

  it('adds an emoji only when the input requests it', async () => {
    const withoutEmoji = await mockMessageGenerationService.generateMessages(validInput);
    const withEmoji = await mockMessageGenerationService.generateMessages({
      ...validInput,
      emojiPreference: 'use',
    });

    expect(withoutEmoji.versions[0]?.content).not.toContain('✨');
    expect(withEmoji.versions[0]?.content).toContain('✨');
  });
});
