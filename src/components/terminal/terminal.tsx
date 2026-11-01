import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
} from 'react';

import { cn } from '#/lib/utils';

export type TerminalProps = {
  children: ReactNode;
  className?: string;
};

export function Terminal({ children, className }: TerminalProps) {
  return (
    <div
      className={cn(
        'flex flex-col overflow-hidden rounded-2xl border border-border bg-background font-mono text-xs sm:text-sm',
        className,
      )}
    >
      {children}
    </div>
  );
}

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
      <span aria-hidden="true" className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-red-500/70" />
        <span className="size-2.5 rounded-full bg-yellow-500/70" />
        <span className="size-2.5 rounded-full bg-green-500/70" />
      </span>
      <span className="flex-1 text-center text-xs text-muted-foreground">{children}</span>
    </div>
  );
}

export type TerminalBodyProps = HTMLAttributes<HTMLDivElement> & {
  /** Bumped whenever output grows; the body follows new entries, not renders. */
  revision?: number;
};

export const TerminalBody = forwardRef<HTMLDivElement, TerminalBodyProps>(
  function TerminalBody({ children, className, revision, ...rest }, ref) {
    const innerRef = useRef<HTMLDivElement>(null);
    const mounted = useRef(false);

    // A replayed script is longer than the panel, so the first paint stays at
    // the top — the welcome and the command list are what a reader should
    // meet. After that, new output pulls the view down like a real shell.
    useEffect(() => {
      const el = innerRef.current;
      if (!el) {
        return;
      }

      if (!mounted.current) {
        mounted.current = true;
        el.scrollTop = 0;
        return;
      }

      el.scrollTop = el.scrollHeight;
    }, [revision]);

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
        className={cn('flex-1 scrollbar-thin overflow-x-auto overflow-y-auto', className)}
        {...rest}
      >
        {children}
      </div>
    );
  },
);

export type TerminalLineProps = {
  children: ReactNode;
  className?: string;
  preserve?: boolean;
};

export function TerminalLine({ children, className, preserve }: TerminalLineProps) {
  return (
    <div className={cn(preserve ? 'whitespace-pre' : 'whitespace-pre-wrap', className)}>
      {children}
    </div>
  );
}

export function TerminalPrompt({ className }: { className?: string }) {
  return (
    <span className={cn('mr-2 text-moss select-none dark:text-emerald-400', className)}>
      $
    </span>
  );
}
