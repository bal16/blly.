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
    const mounted = useRef(false);
    const followed = useRef(false);
    const reduce = useReducedMotion() ?? false;
    const inView = useInView(innerRef, { once: true, amount: 0.4 });
    // Waktu mulai delay 1.5 detik; pakai ref agar tidak jadi dependency berubah tiap render.
    const startedDelayAt = useRef(0);

    useEffect(() => {
      const el = innerRef.current;
      if (!el) {
        return;
      }

      // Mulai timer delay 1.5 detik sekali saja per kunjungan halaman.
      // Delay ini selalu jalan, terlepas dari followOnEnter, biar user bisa baca
      // welcome commands sebelum terminal digulir ke bawah.
      if (!mounted.current) {
        mounted.current = true;
        const timeout = setTimeout(() => {
          el.scrollTop = el.scrollHeight;
        }, 1500);
        // catat waktu mulai delay bi effect kedua tahu jeda sudah lewat
        startedDelayAt.current = performance.now();
        return () => clearTimeout(timeout);
      }

      // Setelah jeda 1.5 detik, jangan lagi scroll di sini:
      // effect kedua (di bawah) akan menangani scroll saat inView terpicu,
      // asalkan jeda belum pernah dijalankan (followed.current masih false).
      // Jika jeda sudah lewat (mulai > 1500ms yang lalu), biarkan effect kedua scroll.
      const delayElapsed = performance.now() - (startedDelayAt.current ?? 0);
      if (delayElapsed < 1500) {
        return; // masih dalam jeda, biarkan effect kedua nanti
      }

      // Setelah jeda, scroll ke bawah (revisit atau skrip panjang tanpa jeda)
      el.scrollTop = el.scrollHeight;
    }, [revision]);

    // Satu kali per kunjungan: panel masuk viewport -> scrollTo bottom.
    // Smooth kecuali pengguna memilih reduced motion (lompat instan).
    useEffect(() => {
      if (!inView || followed.current) {
        return;
      }
      followed.current = true;
      // Jika masih dalam jeda 1.5 detik dari mount (lihat effect di atas),
      // jangan double-scroll; tunggu effect pertama selesaai.
      const now = performance.now();
      const delayStart = startedDelayAt.current ?? 0;
      if (now - delayStart < 1500) {
        return;
      }
      innerRef.current?.scrollTo({
        top: innerRef.current.scrollHeight,
        behavior: reduce ? 'auto' : 'smooth',
      });
    }, [inView, followed, startedDelayAt, reduce]);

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
