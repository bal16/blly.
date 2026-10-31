import { site } from '#/data/site';
import { cn } from '#/lib/utils';

import { suggest } from './commands';
import { Terminal, TerminalBody, TerminalHeader } from './terminal';
import { TerminalInput } from './TerminalInput';
import { EntryView } from './TerminalOutputView';
import { useTerminalSession } from './useTerminalSession';

import type { TerminalShellProps } from './types';
import type { ReactNode } from 'react';

const QUICK_COMMANDS = ['about', 'projects', 'skills', 'contact'] as const;

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-border bg-muted/50 px-1 py-0.5 font-mono text-[10px] text-foreground">
      {children}
    </kbd>
  );
}

export function TerminalShell({
  initialLines = [],
  interactive = true,
  className,
}: TerminalShellProps) {
  const { entries, history, run } = useTerminalSession({ initialLines });

  const handle = site.contact.github.split('/').filter(Boolean).pop() ?? 'portfolio';

  return (
    <Terminal className={cn('dark rounded-2xl scheme-dark shadow-sm', className)}>
      <TerminalHeader>{`${handle}@portfolio ~`}</TerminalHeader>

      <TerminalBody
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Terminal output"
        className="max-h-80 min-h-76 px-4 pt-4 pb-0 sm:max-h-88 sm:min-h-84"
      >
        <div className="space-y-1 pb-2">
          {entries.map((entry) => (
            <EntryView key={entry.id} entry={entry} />
          ))}
          {interactive ? null : (
            <span
              aria-hidden="true"
              className="animate-pulse text-foreground motion-reduce:animate-none"
            >
              {'▍'}
            </span>
          )}
        </div>
      </TerminalBody>

      {interactive ? (
        <>
          <div className="px-4 pb-3">
            <TerminalInput
              history={history}
              complete={suggest}
              onSubmit={run}
              aria-label="Terminal command"
            />
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-2">
            <p className="hidden text-xs text-muted-foreground sm:block">
              Type <Kbd>help</Kbd> · <Kbd>Tab</Kbd> to complete · <Kbd>↑</Kbd>{' '}
              <Kbd>↓</Kbd> for history
            </p>
            <fieldset className="min-w-0 sm:hidden">
              <legend className="sr-only">Quick commands</legend>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_COMMANDS.map((command) => (
                  <button
                    key={command}
                    type="button"
                    onClick={() => run(command)}
                    className="cursor-pointer rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    {command}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </>
      ) : null}
    </Terminal>
  );
}

export default TerminalShell;
