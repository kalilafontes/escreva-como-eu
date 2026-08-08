import type { ReactNode } from 'react';

import styles from './shared-ui.module.css';

interface StepProps {
  number: number;
  title: string;
  description?: string;
  children: ReactNode;
}

export function Step({ number, title, description, children }: StepProps) {
  const titleId = `message-step-${number}`;

  return (
    <section className={styles.step} aria-labelledby={titleId}>
      <div className={styles.stepHeading}>
        <span className={styles.stepNumber}>{String(number).padStart(2, '0')}</span>
        <div>
          <h2 id={titleId}>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
      </div>
      <div className={styles.stepContent}>{children}</div>
    </section>
  );
}
