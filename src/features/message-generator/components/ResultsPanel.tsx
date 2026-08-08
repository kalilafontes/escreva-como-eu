import { AnimatePresence, motion } from 'framer-motion';

import { Button } from '../../../shared/components/Button';
import { EmptyState } from '../../../shared/components/EmptyState';
import { Skeleton } from '../../../shared/components/Skeleton';
import type {
  MessageGenerationResult,
  MessageVersion,
} from '../types/message-generator.types';
import { MessageCard } from './MessageCard';
import styles from './ResultsPanel.module.css';

export type ResultStatus = 'idle' | 'loading' | 'success' | 'error';

interface ResultsPanelProps {
  status: ResultStatus;
  result: MessageGenerationResult | null;
  favoriteIds?: ReadonlySet<MessageVersion['id']>;
  onToggleFavorite: (id: MessageVersion['id']) => void;
  onRetry?: () => void;
}

function LoadingResults() {
  return (
    <div className={styles.loading} aria-busy="true" aria-label="Criando suas mensagens">
      {[0, 1, 2].map((item) => (
        <div className={styles.loadingCard} key={item}>
          <Skeleton className={styles.loadingTitle} />
          <Skeleton className={styles.loadingLine} />
          <Skeleton className={styles.loadingLineShort} />
        </div>
      ))}
    </div>
  );
}

export function ResultsPanel({
  status,
  result,
  favoriteIds = new Set(),
  onToggleFavorite,
  onRetry,
}: ResultsPanelProps) {
  return (
    <div className={styles.panel}>
      <header className={styles.panelHeader}>
        <div>
          <p>Resultado</p>
          <h2>{status === 'success' ? 'Suas mensagens' : 'Versões da mensagem'}</h2>
        </div>
        <span className={styles.aiBadge}>✦ IA</span>
      </header>

      <AnimatePresence mode="wait">
        {status === 'idle' ? (
          <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <EmptyState
              title="Suas versões aparecerão aqui"
              description="Preencha o contexto ao lado e nós criamos três maneiras de dizer o que você precisa."
            />
          </motion.div>
        ) : null}

        {status === 'loading' ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <LoadingResults />
          </motion.div>
        ) : null}

        {status === 'error' ? (
          <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className={styles.errorState}>
              <span aria-hidden="true">↺</span>
              <h3>Não conseguimos gerar agora</h3>
              <p>Tente novamente em alguns instantes.</p>
              {onRetry ? (
                <Button variant="secondary" onClick={onRetry}>
                  Tentar novamente
                </Button>
              ) : null}
            </div>
          </motion.div>
        ) : null}

        {status === 'success' && result ? (
          <motion.div
            key="success"
            className={styles.results}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {result.versions.map((version) => (
              <MessageCard
                key={version.id}
                version={version}
                favorited={favoriteIds.has(version.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}

            <section className={styles.explanation}>
              <div className={styles.explanationIcon} aria-hidden="true">
                ✦
              </div>
              <div>
                <h3>Por que essas mensagens funcionam?</h3>
                <ul>
                  {result.explanations.map((explanation) => (
                    <li key={explanation}>{explanation}</li>
                  ))}
                </ul>
              </div>
            </section>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
