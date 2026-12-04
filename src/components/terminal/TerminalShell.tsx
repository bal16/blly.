import { useContent } from '#/components/ContentProvider';
import { extractGithubHandle } from '#/lib/contact';
import { cn } from '#/lib/utils';

import { Terminal, TerminalBody, TerminalHeader } from './terminal';
import { TerminalInput } from './TerminalInput';
import { EntryView } from './TerminalOutputView';
import { useTerminalSession } from './useTerminalSession';

import type { ReactNode } from 'react';

const QUICK_COMMANDS = ['about', 'projects', 'skills', 'contact'] as const;

export type TerminalShellProps = {
  /** Commands replayed on first paint; the visitor can keep typing after them. */
  script?: string[];
  className?: string;
};

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-border bg-muted/50 px-1 py-0.5 font-mono text-[10px] text-foreground">
      {children}
    </kbd>
  );
}

export function TerminalShell({ script = [], className }: TerminalShellProps) {
  const { site } = useContent();
  const handle = extractGithubHandle(site.contact.github);
  const { entries, history, run, suggest } = useTerminalSession({ script });

  return (
    <Terminal
      className={cn('dark max-w-full rounded-2xl scheme-dark shadow-sm', className)}
    >
      <TerminalHeader>{`${handle}@portfolio ~`}</TerminalHeader>

      <TerminalBody
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Terminal output"
        revision={entries.at(-1)?.id ?? -1}
        className="max-h-72 min-h-64 px-4 pt-4 pb-0 sm:max-h-76 sm:min-h-72"
      >
        <div className="space-y-1 pb-2">
          {entries.map((entry) => (
            <EntryView key={entry.id} entry={entry} />
          ))}
        </div>
      </TerminalBody>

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
          Type <Kbd>help</Kbd> · <Kbd>Tab</Kbd> complete · <Kbd>→</Kbd> accept ·{' '}
          <Kbd>↑</Kbd> <Kbd>↓</Kbd> history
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
    </Terminal>
  );
}

export default TerminalShell;
