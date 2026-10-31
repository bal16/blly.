import { useCallback, useMemo, useRef, useState } from 'react';

import { useTheme } from '#/components/theme-provider';
import { site } from '#/data/site';

import { type CommandContext, runCommand } from './commands';

import type { TerminalEntry } from './types';

export function buildInitialEntries(lines: string[]): TerminalEntry[] {
  let id = 0;
  const entries: TerminalEntry[] = [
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

export type UseTerminalSessionOptions = {
  initialLines?: string[];
  onNavigate?: (href: string) => void;
};

export function useTerminalSession({
  initialLines = [],
  onNavigate,
}: UseTerminalSessionOptions = {}) {
  const { setTheme } = useTheme();
  const [entries, setEntries] = useState<TerminalEntry[]>(() =>
    buildInitialEntries(initialLines),
  );
  const [history, setHistory] = useState<string[]>([]);
  const nextId = useRef(1000);

  const context = useMemo<CommandContext>(
    () => ({
      setTheme,
      navigate: onNavigate ?? ((href) => window.location.assign(href)),
    }),
    [setTheme, onNavigate],
  );

  const clear = useCallback(() => {
    setEntries([]);
  }, []);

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

      const nextEntries: TerminalEntry[] = [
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

  return {
    entries,
    history,
    run,
    clear,
    context,
  };
}
