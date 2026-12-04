import { RiExternalLinkLine, RiGithubFill } from '@remixicon/react';
import { useState } from 'react';

import { useContent } from '#/components/ContentProvider';
import { RevealItem } from '#/components/Reveal';
import { TerminalShell } from '#/components/terminal';
import { sectionsById } from '#/data/sections';
import { cn } from '#/lib/utils';

import type { PlaygroundItem } from '#/lib/content';

const ALL = 'all';

function ExperimentRow({ item }: { item: PlaygroundItem }) {
  const demoUrl = item.demoHref ?? (item.hrefKind === 'demo' ? item.href : undefined);
  const sourceUrl =
    item.href && (item.hrefKind !== 'demo' || item.demoHref) ? item.href : undefined;
  const isClickable = Boolean(demoUrl || sourceUrl);

  return (
    <div
      className={cn(
        'group relative block rounded-xl p-2.5 transition-colors',
        isClickable && 'hover:bg-accent',
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
        <h4 className="text-base font-semibold text-foreground">{item.title}</h4>
        <div className="flex shrink-0 items-center gap-3">
          {demoUrl ? (
            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.title} live demo`}
              className={cn(
                'inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground',
                'after:absolute after:inset-0 after:rounded-xl after:content-[""]',
              )}
            >
              {'Live demo'}
              <RiExternalLinkLine aria-hidden="true" className="size-4" />
            </a>
          ) : null}
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.title} source code`}
              className={cn(
                'inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground',
                demoUrl
                  ? 'relative z-10 hover:underline'
                  : 'after:absolute after:inset-0 after:rounded-xl after:content-[""]',
              )}
            >
              {'Source'}
              <RiGithubFill aria-hidden="true" className="size-4" />
            </a>
          ) : null}
        </div>
      </div>
      <p className="mt-0.5 text-base text-muted-foreground">{item.summary}</p>
      {item.role ? <p className="mt-1 text-sm text-foreground/80">{item.role}</p> : null}
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {item.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border px-2.5 py-0.5 text-[13px] text-muted-foreground"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PlaygroundTeaser() {
  const { playground } = useContent();
  const filters = [ALL, ...playground.groups.map((group) => group.label)];
  const [filter, setFilter] = useState<string>(ALL);
  const groups =
    filter === ALL
      ? playground.groups
      : playground.groups.filter((group) => group.label === filter);

  const bases = groups.map((_, index) =>
    groups.slice(0, index).reduce((sum, group) => sum + group.items.length, 0),
  );

  return (
    <section id={sectionsById.playground.id} className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {'Playground'}
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{playground.intro}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-10">
          <div className="min-w-0">
            <TerminalShell script={playground.terminalScript} />
          </div>

          <div className="min-w-0">
            <fieldset className="min-w-0">
              <legend className="sr-only">{'Filter experiments'}</legend>
              <div className="flex flex-wrap gap-1.5">
                {filters.map((label) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={filter === label}
                    onClick={() => setFilter(label)}
                    className={cn(
                      'cursor-pointer rounded-full border px-3 py-1 text-sm transition-colors',
                      filter === label
                        ? 'border-foreground bg-foreground text-background'
                        : 'text-muted-foreground hover:border-foreground/40 hover:text-foreground',
                    )}
                  >
                    {label === ALL ? 'All' : label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-4 max-w-full pr-1 lg:max-h-88 lg:scrollbar-thin lg:overflow-y-auto">
              {groups.map((group, groupIndex) => (
                <div key={group.label} className="mt-5 first:mt-0">
                  <h3 className="text-sm font-medium text-muted-foreground">
                    {group.label}
                  </h3>
                  <ul className="mt-2 flex flex-col">
                    {group.items.map((item, itemIndex) => (
                      <RevealItem key={item.title} index={bases[groupIndex] + itemIndex}>
                        <ExperimentRow item={item} />
                      </RevealItem>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
