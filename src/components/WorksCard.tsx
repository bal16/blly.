import { RiAddLine, RiArrowRightUpLine } from '@remixicon/react';
import { useState } from 'react';

import { cn } from '#/lib/utils';

export type WorkCardProps = {
  index: number;
  title: string;
  /** One-line impact statement — body of the open panel. */
  summary: string;
  /** Honest attribution: team project, thesis, capstone, plus the contribution focus. Optional. */
  role?: string;
  tags: string[];
  /** Public repo or live demo — linked from the open panel body. */
  href?: string;
  thumbnail: string;
  open: boolean;
  onSelect: () => void;
  onArrow: (step: 1 | -1) => void;
  buttonRef: (element: HTMLButtonElement | null) => void;
};

const ARROW_STEPS: Record<string, 1 | -1> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

// Collapsed: a narrow strip on desktop, a short row on mobile. Open: a wide
// panel with the backdrop photo (or skeleton) and the summary/role/tags/link
// stacked bottom-left. The full-surface button stays the toggle; the open
// body sits above it (z-20) and only its content column catches the pointer,
// so the rest of the panel can still be tapped to collapse.
export function WorkCard({
  index,
  title,
  summary,
  role,
  tags,
  href,
  thumbnail,
  open,
  onSelect,
  onArrow,
  buttonRef,
}: WorkCardProps) {
  const number = String(index + 1).padStart(2, '0');
  // The shot may not exist in public/shots/ yet — a failed load falls back
  // to the skeleton instead of showing a broken-image icon.
  const [shotFailed, setShotFailed] = useState(false);
  const hasShot = thumbnail !== '' && !shotFailed;

  return (
    <div
      id={`work-panel-${index}`}
      className={cn(
        'relative min-h-0 min-w-0 flex-1 basis-0 overflow-hidden rounded-3xl bg-accent',
        'transition-[flex-grow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
        'lg:min-h-[75svh]',
        open && 'flex-6 lg:flex-12',
      )}
    >
      {open &&
        (hasShot ? (
          // Backdrop photo with a scrim: text stays readable, image visible
          // toward the top.
          <div aria-hidden="true" className="absolute inset-0 z-0">
            <img
              src={thumbnail}
              alt=""
              loading="lazy"
              onError={() => setShotFailed(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-background/15" />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 flex flex-col gap-4 p-5 pt-16"
          >
            <div className="h-3 w-1/3 rounded-full bg-foreground/10" />
            <div className="h-3 w-1/4 rounded-full bg-foreground/10" />
            <div className="min-h-0 flex-1 rounded-2xl bg-foreground/5" />
          </div>
        ))}
      <button
        ref={buttonRef}
        type="button"
        onClick={onSelect}
        onKeyDown={(event) => {
          const step = ARROW_STEPS[event.key];
          if (step) {
            event.preventDefault();
            onArrow(step);
          }
        }}
        aria-expanded={open}
        aria-controls={`work-panel-${index}`}
        className={cn(
          'absolute inset-0 z-10 flex cursor-pointer items-center justify-between p-5 text-left',
          'focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none focus-visible:ring-inset',
          !open && 'lg:flex-col lg:items-center lg:justify-between lg:px-2.5',
        )}
      >
        <span className="font-display text-xs whitespace-nowrap text-muted-foreground">
          {number}
        </span>
        <span
          className={cn(
            'text-sm font-semibold tracking-widest uppercase',
            !open && 'lg:rotate-180 lg:[writing-mode:vertical-rl]',
            open && 'hidden',
          )}
        >
          {title}
        </span>
        <RiAddLine
          aria-hidden="true"
          className={cn(
            'size-4 shrink-0 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
            open && 'rotate-45',
          )}
        />
      </button>
      {open && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-5 lg:p-8">
          <div className="pointer-events-auto max-w-xl">
            <p className="text-sm text-balance text-foreground/90 sm:text-base">
              {summary}
            </p>
            {role ? <p className="mt-1.5 text-sm text-muted-foreground">{role}</p> : null}
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                {'View repository'}
                <RiArrowRightUpLine aria-hidden="true" className="size-4" />
              </a>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
