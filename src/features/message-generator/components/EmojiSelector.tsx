import { emojiOptions } from '../../../mocks/generator-options';
import type { EmojiPreference } from '../types/message-generator.types';
import styles from './GeneratorForm.module.css';

interface EmojiSelectorProps {
  value: EmojiPreference;
  onChange: (value: EmojiPreference) => void;
}

export function EmojiSelector({ value, onChange }: EmojiSelectorProps) {
  return (
    <div className={styles.emojiGrid} role="radiogroup" aria-label="Preferência de emojis">
      {emojiOptions.map((option) => {
        const selected = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            className={`${styles.emojiOption} ${selected ? styles.emojiOptionSelected : ''}`}
            onClick={() => onChange(option.value)}
          >
            <span className={styles.emojiPreview} aria-hidden="true">
              {option.value === 'use' ? '✨' : 'Aa'}
            </span>
            <span className={styles.emojiCopy}>
              <strong>{option.label}</strong>
              <small>{option.description}</small>
            </span>
            <span className={styles.radioMark} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
