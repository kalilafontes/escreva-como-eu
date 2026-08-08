import { mockMessageGenerationResult } from '../../../mocks/message-versions';
import type { MessageGenerationService } from './message-generation.service';

const MOCK_GENERATION_DELAY_MS = 600;

export const mockMessageGenerationService: MessageGenerationService = {
  async generateMessages(input) {
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, MOCK_GENERATION_DELAY_MS);
    });

    const emojiSuffix = input.emojiPreference === 'use' ? ' ✨' : '';

    return {
      versions: mockMessageGenerationResult.versions.map((version) => ({
        ...version,
        content: `${version.content}${emojiSuffix}`,
      })),
      explanations: [...mockMessageGenerationResult.explanations],
    };
  },
};
