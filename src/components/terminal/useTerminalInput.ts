import { useCallback, useRef, useState } from 'react';

import type { ChangeEvent, KeyboardEvent } from 'react';

export type UseTerminalInputOptions = {
  onSubmit: (value: string) => void;
  history?: string[];
  complete?: (partial: string) => string[];
};

export function useTerminalInput({
  onSubmit,
  history = [],
  complete,
}: UseTerminalInputOptions) {
  const [value, setValue] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  // Save draft before navigating history so Up then Down restores it.
  const draft = useRef('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        onSubmit(value);
        setValue('');
        draft.current = '';
        setHistoryIndex(-1);
        return;
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (history.length === 0) {
          return;
        }
        if (historyIndex === -1) {
          draft.current = value;
        }
        const next = Math.min(historyIndex + 1, history.length - 1);
        setHistoryIndex(next);
        setValue(history[history.length - 1 - next] ?? '');
        return;
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (historyIndex <= 0) {
          setHistoryIndex(-1);
          setValue(draft.current);
          return;
        }
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setValue(history[history.length - 1 - next] ?? '');
        return;
      }

      if (event.key === 'Tab') {
        event.preventDefault();
        if (!complete) {
          return;
        }
        const suggestions = complete(value);
        if (suggestions.length === 1 && suggestions[0]) {
          setValue(suggestions[0]);
        }
        return;
      }
    },
    [value, historyIndex, history, complete, onSubmit],
  );

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    setHistoryIndex(-1);
  }, []);

  const reset = useCallback(() => {
    setValue('');
    draft.current = '';
    setHistoryIndex(-1);
  }, []);

  return {
    value,
    setValue,
    inputRef,
    handleKeyDown,
    handleChange,
    reset,
  };
}
