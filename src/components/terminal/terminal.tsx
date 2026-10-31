/**
 * Terminal UI primitives — zero external dependencies (only cn from #/lib/utils).
 *
 * @license MIT
 */

import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
} from 'react';

import { cn } from '#/lib/utils';

// ---------------------------------------------------------------------------
// Terminal (root)
// ---------------------------------------------------------------------------

export type TerminalProps = {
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

export type TerminalHeaderProps = {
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

export type TerminalBodyProps = HTMLAttributes<HTMLDivElement>;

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
        className={cn('flex-1 [scrollbar-width:thin] overflow-y-auto', className)}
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

export type TerminalLineProps = {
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
    <span className={cn('mr-2 text-moss select-none dark:text-emerald-400', className)}>
      $
    </span>
  );
}
