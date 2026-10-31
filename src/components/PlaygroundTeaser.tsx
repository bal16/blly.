import { RiArrowRightUpLine } from '@remixicon/react';

import { playground } from '#/data/playground';

// CTA "Open the terminal" & "Explore the playground" data-driven: tersembunyi
// di MVP (targetnya belum ada), muncul otomatis begitu terminalHref/pageHref
// diisi di #/data/playground (sitemap §3).
export default function PlaygroundTeaser() {
  return (
    // id="playground": target anchor navbar; scroll-mt mengimbangi island
    <section id="playground" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {'Playground'}
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{playground.intro}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-10">
          <div>
            {/* Mock terminal: selalu dark agar autentik di kedua tema; mono
                system stack — JetBrains Mono menyusul saat terminal asli
                dibangun (design.md 4.4). Non-interaktif sesuai sitemap §3. */}
            <div className="overflow-hidden rounded-2xl border bg-zinc-950 text-zinc-100 shadow-sm">
              <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
                <span aria-hidden="true" className="size-2.5 rounded-full bg-zinc-700" />
                <span aria-hidden="true" className="size-2.5 rounded-full bg-zinc-700" />
                <span aria-hidden="true" className="size-2.5 rounded-full bg-zinc-700" />
                <span className="ml-2 font-mono text-xs text-zinc-500">
                  {'bal16@portfolio ~'}
                </span>
              </div>
              <div className="overflow-x-auto p-4 font-mono text-sm leading-relaxed">
                {playground.terminalPreview.map((line) => (
                  <div
                    key={line}
                    className={
                      line.startsWith('$')
                        ? 'whitespace-pre text-zinc-50'
                        : 'whitespace-pre text-zinc-400'
                    }
                  >
                    {line}
                  </div>
                ))}
                <span
                  aria-hidden="true"
                  className="animate-pulse text-zinc-50 motion-reduce:animate-none"
                >
                  {'▍'}
                </span>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              {'The full interactive terminal ships with an upcoming update.'}
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {playground.experiments.map((experiment) => (
              <li key={experiment.title}>
                <a
                  href={experiment.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group block rounded-2xl border p-5 transition-colors hover:border-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold text-foreground">
                      {experiment.title}
                    </h3>
                    <RiArrowRightUpLine
                      aria-hidden="true"
                      className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                    />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {experiment.description}
                  </p>
                  {experiment.role ? (
                    <p className="mt-2 text-sm text-foreground/80">{experiment.role}</p>
                  ) : null}
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {experiment.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
