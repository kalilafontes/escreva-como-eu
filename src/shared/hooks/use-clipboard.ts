import { useCallback, useEffect, useRef, useState } from 'react';

const COPIED_FEEDBACK_MS = 1800;

export function useClipboard() {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const copy = useCallback(async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedText(text);
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopiedText(null), COPIED_FEEDBACK_MS);
  }, []);

  return { copy, copiedText };
}
