import type {
  Avoidance,
  Channel,
  EmojiPreference,
  Goal,
  Recipient,
  SelectOption,
  Tone,
} from '../features/message-generator/types/message-generator.types';

export const channelOptions: SelectOption<Channel>[] = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'email', label: 'Email' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'slack', label: 'Slack' },
  { value: 'other', label: 'Outro' },
];

export const recipientOptions: SelectOption<Recipient>[] = [
  { value: 'boss', label: 'Chefe' },
  { value: 'coworker', label: 'Colega' },
  { value: 'client', label: 'Cliente' },
  { value: 'friend', label: 'Amigo' },
  { value: 'family', label: 'Família' },
  { value: 'other', label: 'Outro' },
];

export const goalOptions: SelectOption<Goal>[] = [
  { value: 'thank', label: 'Agradecer' },
  { value: 'ask-help', label: 'Pedir ajuda' },
  { value: 'give-feedback', label: 'Dar feedback' },
  { value: 'follow-up', label: 'Cobrar' },
  { value: 'invite', label: 'Convidar' },
  { value: 'apologize', label: 'Pedir desculpas' },
  { value: 'other', label: 'Outro' },
];

export const toneOptions: SelectOption<Tone>[] = [
  { value: 'professional', label: 'Profissional' },
  { value: 'kind', label: 'Gentil' },
  { value: 'fun', label: 'Divertido' },
  { value: 'direct', label: 'Direto' },
  { value: 'empathetic', label: 'Empático' },
  { value: 'inspiring', label: 'Inspirador' },
];

export const avoidanceOptions: SelectOption<Avoidance>[] = [
  { value: 'rude', label: 'Parecer grosseiro' },
  { value: 'cold', label: 'Parecer frio' },
  { value: 'too-formal', label: 'Parecer formal demais' },
  { value: 'needy', label: 'Parecer carente' },
];

export const emojiOptions: SelectOption<EmojiPreference>[] = [
  { value: 'use', label: 'Usar emojis', description: 'Com moderação e conforme o contexto.' },
  { value: 'avoid', label: 'Não usar emojis', description: 'Mantém a mensagem sem emojis.' },
];
