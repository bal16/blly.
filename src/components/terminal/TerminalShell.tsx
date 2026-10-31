/**
 * TerminalShell — interactive shell composing terminal primitives and the
 * command registry. Handles state: entry history, command history, theme
 * context injection.
 *
 * @license MIT
 */

import { Fragment, useCallback, useMemo, useRef, useState } from 'react';

import { useTheme } from '#/components/theme-provider';
import { site } from '#/data/site';
import { cn } from '#/lib/utils';

import {
  type CommandContext,
  type LinkItem,
  runCommand,
  suggest,
  type TerminalOutput,
} from './commands';
import {
  Terminal,
  TerminalBody,
  TerminalHeader,
  TerminalInput,
  TerminalLine,
  TerminalPrompt,
} from './terminal';

import type { ReactNode } from 'react';

type Entry =
  | { id: number; kind: 'command'; text: string }
  | { id: number; kind: 'output'; output: TerminalOutput };

type TerminalShellProps = {
  /** Demo transcript rendered before the prompt (from playground.terminalPreview). */
  initialLines?: string[];
  interactive?: boolean;
  className?: string;
};

const QUICK_COMMANDS = ['about', 'projects', 'skills', 'contact'] as const;

function buildInitialEntries(lines: string[]): Entry[] {
  let id = 0;
  const entries: Entry[] = [
    {
      id: id++,
      kind: 'output',
      output: {
        type: 'text',
        lines: [
          `Welcome to ${site.name}'s terminal.`,
          'Type `help` to see what you can do.',
          '',
        ],
        tone: 'muted',
      },
    },
  ];

  let buffer: string[] = [];
  const flush = () => {
    if (buffer.length === 0) {
      return;
    }

    entries.push({
      id: id++,
      kind: 'output',
      output: { type: 'text', lines: buffer, preserve: true },
    });
    buffer = [];
  };

  for (const line of lines) {
    if (line.startsWith('$ ')) {
      flush();
      entries.push({ id: id++, kind: 'command', text: line.slice(2) });
    } else {
      buffer.push(line);
    }
  }

  flush();
  return entries;
}

function LinkRow({ item }: { item: LinkItem }) {
  const external = item.href.startsWith('http');
  const label = item.href.replace(/^mailto:/, '');

  return (
    <Fragment>
      <span className="text-muted-foreground">{item.label}:</span>
      <a
        href={item.href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        className="break-all text-sky-600 underline underline-offset-2 hover:text-sky-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground dark:text-sky-400 dark:hover:text-sky-300"
      >
        {label}
      </a>
    </Fragment>
  );
}

function OutputView({ output }: { output: TerminalOutput }) {
  switch (output.type) {
    case 'text': {
      const tone =
        output.tone === 'muted'
          ? 'text-muted-foreground'
          : output.tone === 'error'
            ? 'text-destructive'
            : output.tone === 'success'
              ? 'text-moss dark:text-emerald-400'
              : 'text-foreground';

      return (
        <div className={cn(output.preserve ? 'space-y-0' : 'space-y-0.5', tone)}>
          {output.lines.map((line, index) => {
            const suffix = output.lines.lastIndexOf(line) === index ? '' : `-${index}`;
            return (
              <TerminalLine key={`${line}${suffix}`} preserve={output.preserve}>
                {line || '\u00A0'}
              </TerminalLine>
            );
          })}
        </div>
      );
    }

    case 'table':
      return (
        <div className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-0.5">
          {output.rows.map(([left, right], index) => (
            <Fragment key={`${left}-${right}-${index}`}>
              <span className="text-foreground">{left}</span>
              <span className="text-muted-foreground">{right}</span>
            </Fragment>
          ))}
        </div>
      );

    case 'links':
      return (
        <div className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-0.5">
          {output.items.map((item) => (
            <LinkRow key={item.label} item={item} />
          ))}
        </div>
      );

    case 'link': {
      const external = output.href.startsWith('http');

      return (
        <a
          href={output.href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
          className="break-all text-sky-600 underline underline-offset-2 hover:text-sky-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground dark:text-sky-400 dark:hover:text-sky-300"
        >
          {output.label}
        </a>
      );
    }

    case 'clear':
    case 'navigate':
      return null;
  }
}

function EntryView({ entry }: { entry: Entry }) {
  if (entry.kind === 'command') {
    return (
      <TerminalLine className="text-foreground">
        <TerminalPrompt />
        {entry.text}
      </TerminalLine>
    );
  }

  return <OutputView output={entry.output} />;
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-border bg-muted/50 px-1 py-0.5 font-mono text-[10px] text-foreground">
      {children}
    </kbd>
  );
}

export default function TerminalShell({
  initialLines = [],
  interactive = true,
  className,
}: TerminalShellProps) {
  const { setTheme } = useTheme();
  const [entries, setEntries] = useState<Entry[]>(() =>
    buildInitialEntries(initialLines),
  );
  const [history, setHistory] = useState<string[]>([]);
  const nextId = useRef(1000);

  const context = useMemo<CommandContext>(
    () => ({
      setTheme,
      // No internal terminal route exists yet; a future /playground or
      // /projects/[slug] command can swap this for the router.
      navigate: (href) => window.location.assign(href),
    }),
    [setTheme],
  );

  const run = useCallback(
    (raw: string) => {
      const command = raw.trim();
      if (!command) {
        return;
      }

      setHistory((previous) => [...previous, command]);
      const outputs = runCommand(command, context);

      if (outputs.some((output) => output.type === 'clear')) {
        setEntries([]);
        return;
      }

      const nextEntries: Entry[] = [
        { id: nextId.current++, kind: 'command', text: command },
      ];
      for (const output of outputs) {
        if (output.type === 'clear') {
          continue;
        }
        nextEntries.push({ id: nextId.current++, kind: 'output', output });
      }

      setEntries((previous) => [...previous, ...nextEntries]);
    },
    [context],
  );

  const handle = site.contact.github.split('/').filter(Boolean).pop() ?? 'portfolio';

  return (
    <Terminal className={cn('dark rounded-2xl [color-scheme:dark] shadow-sm', className)}>
      <TerminalHeader>{`${handle}@portfolio ~`}</TerminalHeader>

      <TerminalBody
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Terminal output"
        className="min-h-[19rem] max-h-[20rem] px-4 pt-4 pb-0 sm:min-h-[21rem] sm:max-h-[22rem]"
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
