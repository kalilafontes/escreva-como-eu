import { forwardRef, type TextareaHTMLAttributes } from 'react';

import { cn } from '../lib/cn';
import styles from './shared-ui.module.css';

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  description?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { id, label, error, description, className, ...props },
  ref,
) {
  const fieldId = id ?? 'message-situation';
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;

  return (
    <div className={styles.field}>
      <label htmlFor={fieldId} className={styles.visuallyHidden}>
        {label}
      </label>
      <textarea
        ref={ref}
        id={fieldId}
        className={cn(styles.textArea, error && styles.textAreaError, className)}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId ?? descriptionId}
        {...props}
      />
      <div className={styles.fieldMeta}>
        {error ? (
          <p id={errorId} className={styles.errorText} role="alert">
            {error}
          </p>
        ) : description ? (
          <p id={descriptionId}>{description}</p>
        ) : (
          <span />
        )}
        {typeof props.maxLength === 'number' ? (
          <span>{`${String(props.value ?? '').length}/${props.maxLength}`}</span>
        ) : null}
      </div>
    </div>
  );
});
