import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useClipboard } from './use-clipboard';

describe('useClipboard', () => {
  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
  });

  it('copies text and exposes the copied value', async () => {
    const { result } = renderHook(() => useClipboard());

    await act(() => result.current.copy('Mensagem pronta'));

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('Mensagem pronta');
    expect(result.current.copiedText).toBe('Mensagem pronta');
  });
});
