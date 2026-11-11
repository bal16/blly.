import { RiAddLine, RiArrowRightUpLine, RiExternalLinkLine } from '@remixicon/react';
import { useState } from 'react';

import { cn } from '#/lib/utils';

import type { ProjectLinkKind } from '#/data/projects';

export type WorkCardProps = {
  index: number;
  title: string;
  /** One-line impact statement — body of the open panel. */
  summary: string;
  /** The infra or cross-service claim behind the summary — the card's strongest line. */
  opsNote?: string;
  /** Honest attribution: team project, thesis, capstone, plus the contribution focus. */
  role?: string;
  tags: string[];
  /** Public repo or live demo — linked from the open panel body. */
  href?: string;
  hrefKind?: ProjectLinkKind;
  /** Live demo URL if available alongside or instead of the repository */
  demoHref?: string;
  /** Screenshot of the work; cards without a thumbnail rest on the skeleton. */
  thumbnail: string;
  thumbnailFit?: 'cover' | 'contain';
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

// Collapsed: a narrow strip on desktop, a short row on mobile. Open: an
// illustration zone on top and the text on its own solid surface below —
// text never overlays the image, so contrast survives every subject.
// The full-surface button stays the toggle; it sits between the illustration
// (z-0) and the text surface (z-20), so a tap on the illustration collapses
// and taps on text reach links.
export function WorkCard({
  index,
  title,
  summary,
  opsNote,
  role,
  tags,
  href,
  hrefKind,
  demoHref,
  thumbnail,
  thumbnailFit = 'cover',
  open,
  onSelect,
  onArrow,
  buttonRef,
}: WorkCardProps) {
  // The shot may not exist in public/shots/ yet — a failed load falls back
  // to the skeleton instead of showing a broken-image icon.
  const [shotFailed, setShotFailed] = useState(false);
  const hasShot = thumbnail !== '' && !shotFailed;

  return (
    <div
      id={`work-panel-${index}`}
      className={cn(
        'relative flex min-h-0 min-w-0 flex-1 basis-0 flex-col overflow-hidden rounded-2xl border border-border/60 bg-card sm:rounded-3xl',
        'transition-[flex-grow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
        'lg:min-h-[75svh]',
        open && 'flex-7 lg:flex-12',
      )}
    >
      {open &&
        (hasShot ? (
          // Screenshot as the illustration only: nothing renders over it.
          <div
            aria-hidden="true"
            className="relative h-32 shrink-0 sm:h-40 lg:h-auto lg:min-h-56 lg:flex-1"
          >
            <img
              src={thumbnail}
              alt=""
              loading="lazy"
              onError={() => setShotFailed(true)}
              className={cn(
                'absolute inset-0 h-full w-full',
                thumbnailFit === 'contain'
                  ? 'bg-card object-contain p-2'
                  : 'object-cover',
              )}
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="relative flex h-32 shrink-0 flex-col gap-3 p-4 sm:h-40 sm:p-5 lg:h-auto lg:min-h-56 lg:flex-1 lg:gap-4 lg:pt-10"
          >
            <div className="h-2.5 w-1/3 rounded-full bg-foreground/10" />
            <div className="h-2.5 w-1/4 rounded-full bg-foreground/10" />
            <div className="min-h-0 flex-1 rounded-xl bg-foreground/5 lg:rounded-2xl" />
          </div>
        ))}
      {!open && hasShot ? (
        // Collapsed: the work's own screenshot as a subtle veil over the accent,
        // with a protective scrim to ensure high text contrast against diagrams.
        <>
          <img
            aria-hidden="true"
            src={thumbnail}
            alt=""
            loading="lazy"
            onError={() => setShotFailed(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-20 blur-[1px] lg:opacity-40 lg:blur-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-card/60 backdrop-blur-[1px]"
          />
        </>
      ) : null}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          if (!open) {
            onSelect();
          }
        }}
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
          'absolute inset-0 z-10 flex cursor-pointer items-center justify-between p-3.5 text-left sm:p-5',
          'focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none focus-visible:ring-inset',
          !open && 'lg:flex-col lg:items-center lg:justify-between lg:px-2.5',
          open && 'pointer-events-none',
        )}
      >
        <span
          className={cn(
            'text-sm font-medium whitespace-nowrap',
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
        <div className="relative z-20 flex min-h-0 flex-1 flex-col justify-between overflow-y-auto bg-background p-4 sm:p-5 lg:overflow-visible lg:p-6">
          <div>
            <h3 className="text-base font-semibold text-foreground sm:text-lg">
              {title}
            </h3>
            <p className="mt-1 text-xs text-balance text-foreground sm:text-sm lg:text-base">
              {summary}
            </p>
            {opsNote ? (
              <p className="mt-1.5 text-xs font-medium text-foreground sm:text-sm">
                {opsNote}
              </p>
            ) : null}
            {role ? (
              <p className="mt-1 hidden text-xs text-muted-foreground sm:block">{role}</p>
            ) : null}
          </div>

          <div className="mt-2.5 sm:mt-3">
            <ul className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border px-2 py-0.5 text-xs text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
            {demoHref || href ? (
              <div className="mt-3 flex flex-wrap items-center gap-3 sm:gap-4">
                {demoHref ? (
                  <a
                    href={demoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:text-sm"
                  >
                    {'Live demo'}
                    <RiExternalLinkLine
                      aria-hidden="true"
                      className="size-3.5 sm:size-4"
                    />
                  </a>
                ) : null}
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      'inline-flex items-center gap-1.5 text-xs font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:text-sm',
                      demoHref && 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {hrefKind === 'demo' ? 'Live demo' : 'View repository'}
                    <RiArrowRightUpLine
                      aria-hidden="true"
                      className="size-3.5 sm:size-4"
                    />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
