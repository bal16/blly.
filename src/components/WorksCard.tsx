import { RiAddLine } from '@remixicon/react';

import { cn } from '#/lib/utils';

export type WorkCardProps = {
  index: number;
  title: string;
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

// Collapsed: narrow strip (desktop) / short row (mobile). Open: wide panel.
// The whole surface is the toggle for now — real case-study links will move
// into the panel body once the entries in #/data/projects are filled
// (sitemap §3).
export function WorkCard({
  index,
  title,
  thumbnail,
  open,
  onSelect,
  onArrow,
  buttonRef,
}: WorkCardProps) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <div
      id={`work-panel-${index}`}
      className={cn(
        'relative min-h-0 min-w-0 flex-1 basis-0 overflow-hidden rounded-3xl bg-accent',
        'transition-[flex-grow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
        'sm:min-h-[75svh]',
        open && 'flex-6 sm:flex-12',
      )}
    >
      {open &&
        (thumbnail ? (
          // Backdrop photo with a scrim: text stays readable, image visible
          // toward the top. Empty thumbnail falls back to the skeleton.
          <div aria-hidden="true" className="absolute inset-0 z-0">
            <img
              src={thumbnail}
              alt=""
              loading="lazy"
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
          !open && 'sm:flex-col sm:items-center sm:justify-between',
        )}
      >
        <span className="font-display text-xs text-muted-foreground">{number}</span>
        <span
          className={cn(
            'text-sm font-semibold tracking-widest uppercase',
            !open && 'sm:[writing-mode:vertical-rl]',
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
    </div>
  );
}
