import type {
  MessageGenerationInput,
  MessageGenerationResult,
} from '../types/message-generator.types';

export interface MessageGenerationService {
  generateMessages(input: MessageGenerationInput): Promise<MessageGenerationResult>;
}
