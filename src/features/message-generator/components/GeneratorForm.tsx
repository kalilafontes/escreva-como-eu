import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import {
  channelOptions,
  goalOptions,
  recipientOptions,
} from '../../../mocks/generator-options';
import { Button } from '../../../shared/components/Button';
import { Chip } from '../../../shared/components/Chip';
import { SectionTitle } from '../../../shared/components/SectionTitle';
import { Step } from '../../../shared/components/Step';
import { TextArea } from '../../../shared/components/TextArea';
import { messageGenerationSchema } from '../lib/message-generator.schema';
import type {
  Channel,
  Goal,
  MessageGenerationInput,
  Recipient,
  SelectOption,
} from '../types/message-generator.types';
import { AvoidSelector } from './AvoidSelector';
import { EmojiSelector } from './EmojiSelector';
import styles from './GeneratorForm.module.css';
import { ToneSelector } from './ToneSelector';

const defaultValues: MessageGenerationInput = {
  channel: 'whatsapp',
  recipient: 'other',
  goal: 'other',
  situation: '',
  tones: [],
  avoidances: [],
  emojiPreference: 'avoid',
};

interface GeneratorFormProps {
  onGenerate: (input: MessageGenerationInput) => Promise<void>;
}

interface SingleChoiceProps<T extends string> {
  label: string;
  options: SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

function SingleChoice<T extends string>({ label, options, value, onChange }: SingleChoiceProps<T>) {
  return (
    <div className={styles.chipGroup} aria-label={label}>
      {options.map((option) => (
        <Chip
          key={option.value}
          selected={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Chip>
      ))}
    </div>
  );
}

export function GeneratorForm({ onGenerate }: GeneratorFormProps) {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof messageGenerationSchema>, undefined, MessageGenerationInput>({
    resolver: zodResolver(messageGenerationSchema),
    defaultValues,
  });

  return (
    <form className={styles.form} onSubmit={handleSubmit((input) => onGenerate(input))} noValidate>
      <SectionTitle
        eyebrow="Nova mensagem"
        title="Criar mensagem"
        subtitle="Responda algumas perguntas e deixe o resto com a gente."
      />

      <div className={styles.steps}>
        <Step number={1} title="Onde será usada?">
          <Controller
            control={control}
            name="channel"
            render={({ field }) => (
              <SingleChoice<Channel>
                label="Canal da mensagem"
                options={channelOptions}
                value={field.value ?? 'whatsapp'}
                onChange={field.onChange}
              />
            )}
          />
        </Step>

        <Step number={2} title="Quem vai receber?">
          <Controller
            control={control}
            name="recipient"
            render={({ field }) => (
              <SingleChoice<Recipient>
                label="Destinatário da mensagem"
                options={recipientOptions}
                value={field.value ?? 'other'}
                onChange={field.onChange}
              />
            )}
          />
        </Step>

        <Step number={3} title="Qual seu objetivo?">
          <Controller
            control={control}
            name="goal"
            render={({ field }) => (
              <SingleChoice<Goal>
                label="Objetivo da mensagem"
                options={goalOptions}
                value={field.value ?? 'other'}
                onChange={field.onChange}
              />
            )}
          />
        </Step>

        <Step
          number={4}
          title="O que aconteceu?"
          description="Conte só o necessário — nós organizamos o restante."
        >
          <TextArea
            label="O que aconteceu?"
            placeholder="Ex.: Uma colega me ajudou a concluir uma apresentação importante e quero agradecer sem soar formal demais."
            rows={6}
            error={errors.situation?.message}
            description="Quanto mais contexto, mais natural fica a mensagem."
            {...register('situation')}
          />
        </Step>

        <Step
          number={5}
          title="Como você quer soar?"
          description="Você pode combinar mais de um tom."
        >
          <Controller
            control={control}
            name="tones"
            render={({ field }) => (
              <ToneSelector value={field.value ?? []} onChange={field.onChange} />
            )}
          />
        </Step>

        <Step number={6} title="O que deseja evitar?">
          <Controller
            control={control}
            name="avoidances"
            render={({ field }) => (
              <AvoidSelector value={field.value ?? []} onChange={field.onChange} />
            )}
          />
        </Step>

        <Step
          number={7}
          title="Quer usar emojis?"
          description="A escolha será respeitada em todas as versões."
        >
          <Controller
            control={control}
            name="emojiPreference"
            render={({ field }) => (
              <EmojiSelector value={field.value ?? 'avoid'} onChange={field.onChange} />
            )}
          />
        </Step>
      </div>

      <div className={styles.submitArea}>
        <p>Você poderá editar qualquer versão depois.</p>
        <Button type="submit" size="lg" fullWidth disabled={isSubmitting} leadingIcon="✦">
          {isSubmitting ? 'Criando suas mensagens…' : 'Gerar minhas mensagens'}
        </Button>
      </div>
    </form>
  );
}
