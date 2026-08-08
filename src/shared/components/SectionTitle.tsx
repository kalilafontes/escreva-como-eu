import styles from './shared-ui.module.css';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}

export function SectionTitle({ title, subtitle, eyebrow }: SectionTitleProps) {
  return (
    <header className={styles.sectionTitle}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h1>{title}</h1>
      {subtitle ? <p>{subtitle}</p> : null}
    </header>
  );
}
