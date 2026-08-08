import { z } from 'zod';

const channelSchema = z.enum(['whatsapp', 'email', 'linkedin', 'instagram', 'slack', 'other']);
const recipientSchema = z.enum(['boss', 'coworker', 'client', 'friend', 'family', 'other']);
const goalSchema = z.enum([
  'thank',
  'ask-help',
  'give-feedback',
  'follow-up',
  'invite',
  'apologize',
  'other',
]);
const toneSchema = z.enum(['professional', 'kind', 'fun', 'direct', 'empathetic', 'inspiring']);
const avoidanceSchema = z.enum(['rude', 'cold', 'too-formal', 'needy']);

export const emojiPreferenceSchema = z.enum(['use', 'avoid']);

export const messageGenerationSchema = z.object({
  channel: channelSchema.default('whatsapp'),
  recipient: recipientSchema.default('other'),
  goal: goalSchema.default('other'),
  situation: z.string().trim().min(1, 'Conte brevemente o que aconteceu.'),
  tones: z.array(toneSchema).default([]),
  avoidances: z.array(avoidanceSchema).default([]),
  emojiPreference: emojiPreferenceSchema.default('avoid'),
});
