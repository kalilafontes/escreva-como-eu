import { mockWritingProfile } from '../../../mocks/profile';
import { Button } from '../../../shared/components/Button';
import styles from './WritingProfileCard.module.css';

export function WritingProfileCard() {
  const { completionPercentage } = mockWritingProfile;

  return (
    <section className={styles.card} aria-labelledby="writing-profile-title">
      <div className={styles.heading}>
        <div>
          <p className={styles.kicker}>Seu estilo</p>
          <h2 id="writing-profile-title">{completionPercentage}% configurado</h2>
        </div>
        <span className={styles.spark} aria-hidden="true">
          ✦
        </span>
      </div>
      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-label="Configuração do seu estilo"
        aria-valuenow={completionPercentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span className={styles.progressValue} style={{ width: `${completionPercentage}%` }} />
      </div>
      <Button variant="secondary" size="sm" fullWidth>
        Editar meu estilo
      </Button>
    </section>
  );
}
