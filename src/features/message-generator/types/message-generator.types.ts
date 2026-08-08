export type Channel = 'whatsapp' | 'email' | 'linkedin' | 'instagram' | 'slack' | 'other';

export type Recipient = 'boss' | 'coworker' | 'client' | 'friend' | 'family' | 'other';

export type Goal =
  | 'thank'
  | 'ask-help'
  | 'give-feedback'
  | 'follow-up'
  | 'invite'
  | 'apologize'
  | 'other';

export type Tone = 'professional' | 'kind' | 'fun' | 'direct' | 'empathetic' | 'inspiring';

export type Avoidance = 'rude' | 'cold' | 'too-formal' | 'needy';

export type EmojiPreference = 'use' | 'avoid';

export interface MessageGenerationInput {
  channel: Channel;
  recipient: Recipient;
  goal: Goal;
  situation: string;
  tones: Tone[];
  avoidances: Avoidance[];
  emojiPreference: EmojiPreference;
}

export interface MessageVersion {
  id: 'natural' | 'short' | 'fun';
  label: string;
  content: string;
}

export interface MessageGenerationResult {
  versions: MessageVersion[];
  explanations: string[];
}

export interface SelectOption<T extends string> {
  value: T;
  label: string;
  description?: string;
}
