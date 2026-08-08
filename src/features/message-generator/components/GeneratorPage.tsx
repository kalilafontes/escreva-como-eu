import { useState } from 'react';

import { mockMessageGenerationService } from '../services/mock-message-generation.service';
import type {
  MessageGenerationInput,
  MessageGenerationResult,
  MessageVersion,
} from '../types/message-generator.types';
import { GeneratorForm } from './GeneratorForm';
import styles from './GeneratorPage.module.css';
import { ResultsPanel, type ResultStatus } from './ResultsPanel';

export function GeneratorPage() {
  const [status, setStatus] = useState<ResultStatus>('idle');
  const [result, setResult] = useState<MessageGenerationResult | null>(null);
  const [lastInput, setLastInput] = useState<MessageGenerationInput | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<Set<MessageVersion['id']>>(() => new Set());
  const [drawerOpen, setDrawerOpen] = useState(false);

  async function generate(input: MessageGenerationInput) {
    setLastInput(input);
    setStatus('loading');
    setDrawerOpen(true);

    try {
      const generatedResult = await mockMessageGenerationService.generateMessages(input);
      setResult(generatedResult);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  function toggleFavorite(id: MessageVersion['id']) {
    setFavoriteIds((currentFavorites) => {
      const nextFavorites = new Set(currentFavorites);

      if (nextFavorites.has(id)) {
        nextFavorites.delete(id);
      } else {
        nextFavorites.add(id);
      }

      return nextFavorites;
    });
  }

  function retry() {
    if (lastInput) {
      void generate(lastInput);
    }
  }

  return (
    <div className={styles.generatorPage}>
      <div className={styles.generatorLayout}>
        <div className={styles.formColumn}>
          <GeneratorForm onGenerate={generate} />
        </div>

        <section
          id="message-results"
          aria-label="Resultados das mensagens"
          className={`${styles.resultsRegion} ${drawerOpen ? styles.resultsRegionOpen : ''}`}
        >
          {drawerOpen ? (
            <header className={styles.drawerHeader}>
              <div>
                <span aria-hidden="true">✦</span>
                <strong>Suas mensagens</strong>
              </div>
              <button
                type="button"
                className={styles.closeButton}
                aria-label="Fechar resultados"
                onClick={() => setDrawerOpen(false)}
              >
                <span aria-hidden="true">×</span>
              </button>
            </header>
          ) : null}

          <div className={styles.resultsScroll}>
            <ResultsPanel
              status={status}
              result={result}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
              onRetry={retry}
            />
          </div>
        </section>
      </div>

      {drawerOpen ? (
        <button
          type="button"
          className={styles.drawerBackdrop}
          aria-label="Fechar área de resultados"
          onClick={() => setDrawerOpen(false)}
        />
      ) : null}

      <button
        type="button"
        className={styles.mobileTrigger}
        aria-controls="message-results"
        aria-expanded={drawerOpen}
        onClick={() => setDrawerOpen(true)}
      >
        <span className={styles.triggerIcon} aria-hidden="true">
          ✦
        </span>
        <span>{status === 'success' ? '3 mensagens prontas' : 'Ver mensagens'}</span>
        <span aria-hidden="true">↑</span>
      </button>
    </div>
  );
}
