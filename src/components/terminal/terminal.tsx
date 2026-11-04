import { useInView, useReducedMotion } from 'motion/react';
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
    const followed = useRef(false);
    // Anchor the reveal delay to the FIRST time the panel enters the viewport,
    // not to mount: production hydration is fast, so a mount-anchored delay
    // gets spent while the terminal is still below the fold and the follow
    // scroll fires instantly when it finally becomes visible.
    const revealAt = useRef<number | null>(null);
    const reduce = useReducedMotion() ?? false;
    const inView = useInView(innerRef, { once: true, amount: 0.4 });
    const revealDelay = 1500;

    // Once per visit: remember when the panel was first seen. The listing
    // effect below consumes the delay relative to this moment.
    useEffect(() => {
      if (!inView || followed.current) {
        return;
      }
      followed.current = true;
      revealAt.current = performance.now();
    }, [inView]);

    // Follow new entries. Before the reveal delay elapsed, wait for the
    // remaining time instead of scrolling; after, jump straight to the tail.
    useEffect(() => {
      const el = innerRef.current;
      if (!el) {
        return;
      }
      const startedAt = revealAt.current;
      if (startedAt === null) {
        return; // not seen yet; nothing to reveal or follow
      }
      const elapsed = performance.now() - startedAt;
      if (elapsed < revealDelay) {
        const timer = setTimeout(() => {
          el.scrollTo({
            top: el.scrollHeight,
            behavior: reduce ? 'auto' : 'smooth',
          });
        }, revealDelay - elapsed);
        return () => clearTimeout(timer);
      }
      el.scrollTop = el.scrollHeight;
    }, [revision, inView, reduce]);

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
