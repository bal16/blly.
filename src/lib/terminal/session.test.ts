import { describe, expect, spyOn, test } from 'bun:test';

import { projects } from '#/data/projects';
import { site } from '#/data/site';
import {
  COMMAND_LIST,
  type CommandContext,
  createSession,
  submit,
  suggest,
  type TerminalEntry,
  type TerminalOutput,
} from '#/lib/terminal';

const ctx: CommandContext = { setTheme: () => {}, userAgent: 'Chrome/120' };

function commandTexts(entries: TerminalEntry[]): string[] {
  return entries.flatMap((entry) => (entry.kind === 'command' ? [entry.text] : []));
}

function outputs(entries: TerminalEntry[]): TerminalOutput[] {
  return entries.flatMap((entry) => (entry.kind === 'output' ? [entry.output] : []));
}

/** Everything after the welcome entry — what a command actually produced. */
function commandOutputs(entries: TerminalEntry[]): TerminalOutput[] {
  return outputs(entries.slice(1));
}

describe('createSession', () => {
  test('opens with the welcome message and no history', () => {
    const session = createSession();

    expect(session.history).toEqual([]);
    expect(session.entries).toHaveLength(1);

    const [welcome] = session.entries;
    expect(welcome?.kind).toBe('output');
    if (welcome?.kind === 'output' && welcome.output.type === 'text') {
      expect(welcome.output.lines[0]).toContain(site.name);
    }
  });

  test('replays a script in order, pairing every command with output', () => {
    const session = createSession({
      script: ['help', 'about', 'topology nocap'],
      ctx,
    });

    expect(commandTexts(session.entries)).toEqual(['help', 'about', 'topology nocap']);
    expect(session.history).toEqual(['help', 'about', 'topology nocap']);

    for (const entry of session.entries) {
      if (entry.kind === 'command') {
        const index = session.entries.indexOf(entry);
        expect(session.entries[index + 1]?.kind).toBe('output');
      }
    }
  });

  test('help matches the registry, so the preview cannot advertise a stale command', () => {
    const session = createSession({ script: ['help'], ctx });

    const table = outputs(session.entries).find((output) => output.type === 'table');
    const visible = COMMAND_LIST.filter((command) => !command.hidden).map(
      (command) => command.usage ?? command.name,
    );

    expect(table?.type).toBe('table');
    if (table?.type === 'table') {
      expect(table.rows.map(([left]) => left)).toEqual(visible);
    }
  });

  test('skips commands that change the page and says so', () => {
    const warn = spyOn(console, 'warn').mockImplementation(() => {});

    try {
      const session = createSession({ script: ['theme dark', 'help', 'clear'], ctx });

      expect(commandTexts(session.entries)).toEqual(['help']);
      expect(warn).toHaveBeenCalledTimes(2);
    } finally {
      warn.mockRestore();
    }
  });

  test('skips unknown commands rather than shipping an error into the preview', () => {
    const warn = spyOn(console, 'warn').mockImplementation(() => {});

    try {
      const session = createSession({ script: ['deploy portfolio'], ctx });

      expect(commandTexts(session.entries)).toEqual([]);
      expect(outputs(session.entries)).toHaveLength(1);
      expect(warn).toHaveBeenCalledTimes(1);
    } finally {
      warn.mockRestore();
    }
  });
});

describe('submit', () => {
  test('appends the echoed command and its output, and records history', () => {
    const session = submit(createSession(), 'skills', ctx);

    expect(session.history).toEqual(['skills']);
    expect(commandTexts(session.entries)).toEqual(['skills']);
    expect(outputs(session.entries).length).toBeGreaterThan(0);
  });

  test('ignores empty input without touching history', () => {
    const session = createSession();

    expect(submit(session, '   ', ctx)).toBe(session);
  });

  test('clear empties the screen but keeps history', () => {
    const session = submit(submit(createSession(), 'about', ctx), 'clear', ctx);

    expect(session.entries).toEqual([]);
    expect(session.history).toEqual(['about', 'clear']);
  });

  test('an unknown command points back at help', () => {
    const session = submit(createSession(), 'nope', ctx);

    const [error] = commandOutputs(session.entries);
    expect(error?.type).toBe('text');
    if (error?.type === 'text') {
      expect(error.tone).toBe('error');
      expect(error.lines[0]).toContain('help');
    }
  });

  test('open resolves a project slug to its repository link', () => {
    // The documented example slug (NoCap.AI -> nocap-ai), found by title so a
    // reordered projects array does not silently break this assertion.
    const project = projects.find((item) => item.title === 'NoCap.AI');
    expect(project).toBeDefined();

    const session = submit(createSession(), 'open nocap-ai', ctx);

    const [link] = commandOutputs(session.entries);
    expect(link?.type).toBe('link');
    if (link?.type === 'link') {
      expect(link.href).toBe(project?.href);
    }
  });

  test('keeps entry ids unique across replay, submit and clear', () => {
    const replayed = createSession({ script: ['help', 'about'], ctx });
    const afterSubmit = submit(replayed, 'skills', ctx);
    const afterClear = submit(afterSubmit, 'clear', ctx);
    const afterClearSubmit = submit(afterClear, 'about', ctx);

    for (const entries of [
      replayed.entries,
      afterSubmit.entries,
      afterClearSubmit.entries,
    ]) {
      const ids = entries.map((entry) => entry.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
});

describe('suggest', () => {
  test('completes command names', () => {
    expect(suggest('to')).toEqual(['topology']);
  });

  test('completes arguments for a command that declares them', () => {
    expect(suggest('open noc')).toEqual(['open nocap-ai']);
  });

  test('returns nothing for an unknown command name', () => {
    expect(suggest('nope ')).toEqual([]);
  });
});
