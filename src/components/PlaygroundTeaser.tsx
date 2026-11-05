import { RiExternalLinkLine, RiGithubFill } from '@remixicon/react';
import { m, useReducedMotion } from 'motion/react';
import { useState } from 'react';

import { TerminalShell } from '#/components/terminal';
import { playground, type PlaygroundItem } from '#/data/playground';
import { sectionsById } from '#/data/sections';
import { cn } from '#/lib/utils';

const ALL = 'all';
const FILTERS = [ALL, ...playground.groups.map((group) => group.label)];

function ExperimentRow({ item }: { item: PlaygroundItem }) {
  const isDemo = item.hrefKind === 'demo';
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-base font-semibold text-foreground">{item.title}</h4>
        {item.href ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
            {isDemo ? 'Live demo' : 'Source'}
            {isDemo ? (
              <RiExternalLinkLine aria-hidden="true" className="size-4" />
            ) : (
              <RiGithubFill aria-hidden="true" className="size-4" />
            )}
          </span>
        ) : null}
      </div>
      <p className="mt-0.5 text-base text-muted-foreground">{item.description}</p>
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
    </>
  );

  if (!item.href) {
    return <div className="block rounded-xl p-2.5">{body}</div>;
  }
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-xl p-2.5 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
    >
      {body}
    </a>
  );
}

export default function PlaygroundTeaser() {
  const [filter, setFilter] = useState<string>(ALL);
  const groups =
    filter === ALL
      ? playground.groups
      : playground.groups.filter((group) => group.label === filter);

  const reduce = useReducedMotion();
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
                {FILTERS.map((label) => (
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
                    {group.items.map((item, itemIndex) => {
                      const delay = Math.min((bases[groupIndex] + itemIndex) * 0.06, 0.3);
                      return reduce ? (
                        <li key={item.title}>
                          <ExperimentRow item={item} />
                        </li>
                      ) : (
                        <m.li
                          key={item.title}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                          transition={{ duration: 0.35, delay, ease: 'easeOut' }}
                        >
                          <ExperimentRow item={item} />
                        </m.li>
                      );
                    })}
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
