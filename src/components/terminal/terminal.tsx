/**
 * Terminal UI primitives — zero external dependencies (only cn from #/lib/utils).
 *
 * @license MIT
 */

import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';

import { cn } from '#/lib/utils';

// ---------------------------------------------------------------------------
// Terminal (root)
// ---------------------------------------------------------------------------

type TerminalProps = {
  children: ReactNode;
  className?: string;
};

export function Terminal({ children, className }: TerminalProps) {
  return (
    <div
      className={cn(
        'flex flex-col overflow-hidden rounded-2xl border border-border bg-background font-mono text-sm',
        className,
      )}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// TerminalHeader — traffic-light dots + title
// ---------------------------------------------------------------------------

type TerminalHeaderProps = {
  children: ReactNode;
  className?: string;
};

export function TerminalHeader({ children, className }: TerminalHeaderProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2.5',
        className,
      )}
    >
      {/* Traffic-light dots (decorative) */}
      <span aria-hidden="true" className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-red-500/70" />
        <span className="size-2.5 rounded-full bg-yellow-500/70" />
        <span className="size-2.5 rounded-full bg-green-500/70" />
      </span>
      <span className="flex-1 text-center text-xs text-muted-foreground">{children}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// TerminalBody — scrollable output area
// ---------------------------------------------------------------------------

type TerminalBodyProps = HTMLAttributes<HTMLDivElement>;

export const TerminalBody = forwardRef<HTMLDivElement, TerminalBodyProps>(
  function TerminalBody({ children, className, ...rest }, ref) {
    const innerRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom whenever children update.
    useEffect(() => {
      const el = innerRef.current;
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    });

    return (
      <div
        ref={(node) => {
          innerRef.current = node;
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }}
        className={cn('flex-1 overflow-y-auto [scrollbar-width:thin]', className)}
        {...rest}
      >
        {children}
      </div>
    );
  },
);

// ---------------------------------------------------------------------------
// TerminalLine — single output line
// ---------------------------------------------------------------------------

type TerminalLineProps = {
  children: ReactNode;
  className?: string;
  /** If true, renders with whitespace-pre so indentation is preserved. */
  preserve?: boolean;
};

export function TerminalLine({ children, className, preserve }: TerminalLineProps) {
  return (
    <div className={cn(preserve ? 'whitespace-pre' : 'whitespace-pre-wrap', className)}>
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// TerminalPrompt — the `$` glyph
// ---------------------------------------------------------------------------

export function TerminalPrompt({ className }: { className?: string }) {
  return (
    <span className={cn('mr-2 select-none text-moss dark:text-emerald-400', className)}>
      $
    </span>
  );
}

// ---------------------------------------------------------------------------
// TerminalInput — controlled input with history nav + Tab completion
// ---------------------------------------------------------------------------

type TerminalInputProps = {
  onSubmit: (value: string) => void;
  history?: string[];
  complete?: (partial: string) => string[];
  className?: string;
  'aria-label'?: string;
};

export function TerminalInput({
  onSubmit,
  history = [],
  complete,
  className,
  'aria-label': ariaLabel,
}: TerminalInputProps) {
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
        if (suggestions.length === 1) {
          setValue(suggestions[0]);
        }
        return;
      }
    },
    [value, historyIndex, history, complete, onSubmit],
  );

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <TerminalPrompt />
      <input
        ref={inputRef}
        type="text"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setHistoryIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        aria-label={ariaLabel ?? 'Terminal command input'}
        className={cn(
          'flex-1 bg-transparent text-foreground caret-foreground outline-none',
          'placeholder:text-muted-foreground/50',
        )}
        placeholder="type a command…"
      />
    </div>
  );
}
