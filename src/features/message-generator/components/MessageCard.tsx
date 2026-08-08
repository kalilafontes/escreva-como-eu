import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

import { Button } from '../../../shared/components/Button';
import { TextArea } from '../../../shared/components/TextArea';
import { useClipboard } from '../../../shared/hooks/use-clipboard';
import type { MessageVersion } from '../types/message-generator.types';
import styles from './MessageCard.module.css';

interface MessageCardProps {
  version: MessageVersion;
  favorited?: boolean;
  onToggleFavorite: (id: MessageVersion['id']) => void;
}

export function MessageCard({ version, favorited = false, onToggleFavorite }: MessageCardProps) {
  const [content, setContent] = useState(version.content);
  const [draft, setDraft] = useState(version.content);
  const [editing, setEditing] = useState(false);
  const { copy, copiedText } = useClipboard();
  const copied = copiedText === content;

  useEffect(() => {
    setContent(version.content);
    setDraft(version.content);
    setEditing(false);
  }, [version.content]);

  function startEditing() {
    setDraft(content);
    setEditing(true);
  }

  function cancelEditing() {
    setDraft(content);
    setEditing(false);
  }

  function saveEditing() {
    const normalizedDraft = draft.trim();

    if (normalizedDraft) {
      setContent(normalizedDraft);
      setEditing(false);
    }
  }

  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.26, ease: 'easeOut' }}
    >
      <header className={styles.header}>
        <div>
          <span className={styles.versionDot} aria-hidden="true" />
          <h3>{version.label}</h3>
        </div>
        <button
          type="button"
          className={`${styles.iconButton} ${favorited ? styles.favoriteActive : ''}`}
          aria-label={`Favoritar ${version.label}`}
          aria-pressed={favorited}
          onClick={() => onToggleFavorite(version.id)}
        >
          <span aria-hidden="true">{favorited ? '♥' : '♡'}</span>
        </button>
      </header>

      {editing ? (
        <div className={styles.editor}>
          <TextArea
            label={`Editar ${version.label}`}
            value={draft}
            rows={6}
            onChange={(event) => setDraft(event.target.value)}
          />
          <div className={styles.editorActions}>
            <Button variant="ghost" size="sm" onClick={cancelEditing}>
              Cancelar
            </Button>
            <Button size="sm" onClick={saveEditing} disabled={!draft.trim()}>
              Salvar edição
            </Button>
          </div>
        </div>
      ) : (
        <p className={styles.content}>{content}</p>
      )}

      {!editing ? (
        <footer className={styles.actions}>
          <button
            type="button"
            className={styles.textAction}
            aria-label={copied ? `${version.label} copiada` : `Copiar ${version.label}`}
            onClick={() => void copy(content)}
          >
            <span aria-hidden="true">{copied ? '✓' : '▢'}</span>
            {copied ? 'Copiado' : 'Copiar'}
          </button>
          <button
            type="button"
            className={styles.textAction}
            aria-label={`Editar ${version.label}`}
            onClick={startEditing}
          >
            <span aria-hidden="true">✎</span>
            Editar
          </button>
        </footer>
      ) : null}
    </motion.article>
  );
}
