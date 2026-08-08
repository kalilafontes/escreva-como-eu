import type { ButtonHTMLAttributes } from 'react';

import { cn } from '../lib/cn';
import styles from './shared-ui.module.css';

interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'> {
  selected?: boolean;
}

export function Chip({ selected = false, className, children, type = 'button', ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(styles.chip, selected && styles.chipSelected, className)}
      {...props}
    >
      {children}
    </button>
  );
}
