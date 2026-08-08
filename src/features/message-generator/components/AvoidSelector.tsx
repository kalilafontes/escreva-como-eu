import { avoidanceOptions } from '../../../mocks/generator-options';
import type { Avoidance } from '../types/message-generator.types';
import styles from './GeneratorForm.module.css';

interface AvoidSelectorProps {
  value: Avoidance[];
  onChange: (value: Avoidance[]) => void;
}

export function AvoidSelector({ value, onChange }: AvoidSelectorProps) {
  function toggleAvoidance(avoidance: Avoidance) {
    onChange(
      value.includes(avoidance)
        ? value.filter((item) => item !== avoidance)
        : [...value, avoidance],
    );
  }

  return (
    <div className={styles.avoidGrid}>
      {avoidanceOptions.map((option) => (
        <label key={option.value} className={styles.checkOption}>
          <input
            type="checkbox"
            checked={value.includes(option.value)}
            onChange={() => toggleAvoidance(option.value)}
          />
          <span className={styles.customCheck} aria-hidden="true">
            ✓
          </span>
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  );
}
