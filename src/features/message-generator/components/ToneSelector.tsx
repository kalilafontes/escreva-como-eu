import type { Tone } from '../types/message-generator.types';
import { toneOptions } from '../../../mocks/generator-options';
import { Chip } from '../../../shared/components/Chip';
import styles from './GeneratorForm.module.css';

interface ToneSelectorProps {
  value: Tone[];
  onChange: (value: Tone[]) => void;
}

export function ToneSelector({ value, onChange }: ToneSelectorProps) {
  function toggleTone(tone: Tone) {
    onChange(value.includes(tone) ? value.filter((item) => item !== tone) : [...value, tone]);
  }

  return (
    <div className={styles.chipGroup} aria-label="Tons da mensagem">
      {toneOptions.map((option) => (
        <Chip
          key={option.value}
          selected={value.includes(option.value)}
          onClick={() => toggleTone(option.value)}
        >
          {option.label}
        </Chip>
      ))}
    </div>
  );
}
