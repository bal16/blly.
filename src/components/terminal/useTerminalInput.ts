import { useCallback, useRef, useState } from 'react';

import { acceptFirstWord, getAutosuggestion, getCompletion } from '#/lib/terminal';

import type { ChangeEvent, KeyboardEvent } from 'react';

/** Candidate list opened by Tab when `suggest` returns more than one match. */
type CompletionMenu = {
  matches: string[];
  /** -1 while the list is open but nothing is selected yet (zsh behaviour). */
  index: number;
  /** Prefix typed when the menu opened; used to highlight the known part. */
  base: string;
};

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
  const [menu, setMenu] = useState<CompletionMenu | null>(null);
  // fish only suggests at the end of the line; mid-line editing hides the ghost.
  const [caretAtEnd, setCaretAtEnd] = useState(true);
  const [composing, setComposing] = useState(false);
  // Mirrors the state above: two fast keydowns (Tab, Tab) can land before the
  // next render, so handlers must read the menu synchronously.
  const menuRef = useRef<CompletionMenu | null>(null);
  const draft = useRef('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Ghost is derived from render state: shown while not composing and the caret
  // is parked at the end of the line with no menu open.
  const ghost =
    complete && !composing && menu === null && caretAtEnd
      ? getAutosuggestion(value, history, complete)
      : null;

  const closeMenu = useCallback(() => {
    menuRef.current = null;
    setMenu(null);
  }, []);

  const syncCaret = useCallback(() => {
    const input = inputRef.current;
    if (!input) {
      return;
    }
    const start = input.selectionStart ?? 0;
    setCaretAtEnd(
      input.selectionStart === input.selectionEnd && start === input.value.length,
    );
  }, []);

  const setInput = useCallback(
    (next: string, keepMenu = false) => {
      setValue(next);
      setHistoryIndex(-1);
      if (!keepMenu) {
        closeMenu();
      }
      requestAnimationFrame(() => {
        const input = inputRef.current;
        if (!input) {
          return;
        }
        input.setSelectionRange(next.length, next.length);
        setCaretAtEnd(true);
      });
    },
    [closeMenu],
  );

  /** Advance the zsh-style selection; from -1, Tab selects the first item. */
  const moveMenu = useCallback(
    (delta: 1 | -1) => {
      const current = menuRef.current;
      if (!current) {
        return;
      }
      const index =
        current.index === -1
          ? delta === 1
            ? 0
            : current.matches.length - 1
          : (current.index + delta + current.matches.length) % current.matches.length;
      const next = { ...current, index };
      menuRef.current = next;
      setMenu(next);
      setInput(current.matches[index] ?? '', true);
    },
    [setInput],
  );

  /** Hover styles only: the pointer highlights without replacing the input. */
  const highlightMenu = useCallback((index: number) => {
    const current = menuRef.current;
    if (!current || current.index === index) {
      return;
    }
    const next = { ...current, index };
    menuRef.current = next;
    setMenu(next);
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      const open = menuRef.current !== null;

      if (event.key === 'Escape' && open) {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
        event.preventDefault();
        moveMenu(event.key === 'ArrowDown' ? 1 : -1);
        return;
      }

      if (event.key === 'Enter') {
        const current = menuRef.current;
        if (current) {
          if (current.index >= 0) {
            // One Enter inserts the highlighted candidate; the next one runs it.
            event.preventDefault();
            setInput(current.matches[current.index] ?? '');
            return;
          }
          closeMenu();
        }
        onSubmit(value);
        setValue('');
        draft.current = '';
        setHistoryIndex(-1);
        return;
      }

      if (event.key === 'Tab') {
        if (open) {
          event.preventDefault();
          moveMenu(event.shiftKey ? -1 : 1);
          return;
        }
        // Nothing to complete and no menu open: let focus travel instead of
        // trapping the keyboard inside the input.
        if (event.shiftKey || !complete) {
          return;
        }

        const { matches, lcp } = getCompletion(value, complete);
        if (matches.length === 0) {
          return;
        }

        event.preventDefault();

        if (matches.length === 1) {
          const only = matches[0] ?? '';
          setInput(only.includes(' ') ? only : `${only} `);
          return;
        }

        if (lcp.length > value.length) {
          setInput(lcp, true);
        }
        const next = {
          matches,
          index: -1,
          base: lcp.length > value.length ? lcp : value,
        };
        menuRef.current = next;
        setMenu(next);
        return;
      }

      if (
        event.key === 'ArrowRight' &&
        ghost &&
        caretAtEnd &&
        !event.shiftKey &&
        !event.metaKey &&
        !event.ctrlKey
      ) {
        event.preventDefault();
        setInput(event.altKey ? acceptFirstWord(value, ghost.value) : ghost.value);
        return;
      }

      // Only swallow Ctrl+F when there is something to accept; otherwise let
      // the browser keep its own shortcut (e.g. find).
      if (event.ctrlKey && event.key.toLowerCase() === 'f' && ghost && caretAtEnd) {
        event.preventDefault();
        setInput(ghost.value);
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
      }
    },
    [
      value,
      historyIndex,
      history,
      complete,
      onSubmit,
      ghost,
      caretAtEnd,
      closeMenu,
      moveMenu,
      setInput,
    ],
  );

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setValue(event.target.value);
      setHistoryIndex(-1);
      closeMenu();
      syncCaret();
    },
    [closeMenu, syncCaret],
  );

  const handleCompositionStart = useCallback(() => setComposing(true), []);
  const handleCompositionEnd = useCallback(() => setComposing(false), []);

  const reset = useCallback(() => {
    setValue('');
    draft.current = '';
    setHistoryIndex(-1);
    setComposing(false);
    setCaretAtEnd(true);
    closeMenu();
  }, [closeMenu]);

  return {
    value,
    setValue,
    inputRef,
    handleKeyDown,
    handleChange,
    handleCompositionStart,
    handleCompositionEnd,
    syncCaret,
    reset,
    /** Open menu state, rendered by TerminalInput. */
    menu,
    /** fish-style inline suggestion for the current value, or null. */
    ghost,
    setInput,
    highlightMenu,
  };
}
