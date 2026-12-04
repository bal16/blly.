import { staticContent } from '#/lib/content';

const { site } = staticContent;

import { findCommand, parseCommand, runCommand } from './commands';

import type { CommandContext, TerminalEntry } from './types';

export type Session = {
  entries: TerminalEntry[];
  history: string[];
};

// Scripted replay never touches the page, so effects are refused below; this
// context exists only to satisfy the command signature.
const inertContext: CommandContext = {
  setTheme: () => {},
  openUrl: () => {},
  userAgent: '',
};

function welcomeEntry(siteName: string): TerminalEntry {
  return {
    id: 0,
    kind: 'output',
    output: {
      type: 'text',
      lines: [
        `Welcome to ${siteName}'s terminal.`,
        'Type `help` to see what you can do.',
        '',
      ],
      tone: 'muted',
    },
  };
}

export type CreateSessionOptions = {
  /** Commands to replay before the visitor types, e.g. the Playground teaser. */
  script?: string[];
  ctx?: CommandContext;
  siteName?: string;
  find?: typeof findCommand;
  run?: typeof runCommand;
};

export function createSession({
  script = [],
  ctx = inertContext,
  siteName = site.name,
  find = findCommand,
  run = runCommand,
}: CreateSessionOptions = {}): Session {
  let session: Session = { entries: [welcomeEntry(siteName)], history: [] };

  for (const line of script) {
    const { name } = parseCommand(line);
    const command = find(name);

    if (!command) {
      console.warn(`Terminal script: unknown command "${name}" — skipped.`);
      continue;
    }

    if (command.effects) {
      console.warn(`Terminal script: "${name}" changes the page — skipped.`);
      continue;
    }

    session = submit(session, line, ctx, run);
  }

  return session;
}

export function submit(
  session: Session,
  raw: string,
  ctx: CommandContext,
  run: typeof runCommand = runCommand,
): Session {
  const command = raw.trim();
  if (!command) {
    return session;
  }

  const history = [...session.history, command];
  const outputs = run(command, ctx);

  if (outputs.some((output) => output.type === 'clear')) {
    return { entries: [], history };
  }

  // Ids only have to be unique within the current list; deriving them from the
  // list length keeps the module free of a shared counter.
  const entries: TerminalEntry[] = [
    ...session.entries,
    { id: session.entries.length, kind: 'command', text: command },
    ...outputs.map((output, index) => ({
      id: session.entries.length + index + 1,
      kind: 'output' as const,
      output,
    })),
  ];

  return { entries, history };
}
