import { describe, expect, spyOn, test } from 'bun:test';

import { staticContent } from '#/lib/content';
import {
  COMMAND_LIST,
  type CommandContext,
  createSession,
  submit,
  suggest,
  type TerminalEntry,
  type TerminalOutput,
} from '#/lib/terminal';

const { playground, projects, site } = staticContent;

const ctx: CommandContext = {
  setTheme: () => {},
  openUrl: () => {},
  userAgent: 'Chrome/120',
};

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

  test('fastfetch outputs system information and neofetch provides a deprecation notice', () => {
    const session = submit(createSession(), 'fastfetch', ctx);
    const [output] = commandOutputs(session.entries);

    expect(output?.type).toBe('text');
    if (output?.type === 'text') {
      expect(output.lines.some((l) => l.includes('OS'))).toBe(true);
      expect(output.lines.some((l) => l.includes('Shell'))).toBe(true);
    }

    const legacySession = submit(createSession(), 'neofetch', ctx);
    const legacyOutputs = commandOutputs(legacySession.entries);

    expect(legacyOutputs.length).toBeGreaterThanOrEqual(2);
    expect(legacyOutputs[0]?.type).toBe('text');
    if (legacyOutputs[0]?.type === 'text') {
      expect(legacyOutputs[0].lines[0]).toContain('fastfetch');
    }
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

  test('open resolves a selected work slug to its repository link', () => {
    // The documented example slug (NoCap.AI -> nocap-ai), found by title so a
    // reordered projects array does not silently break this assertion.
    const project = projects.find((item) => item.title === 'NoCap.AI');
    expect(project).toBeDefined();
    expect(project?.href).toBeDefined();

    const session = submit(createSession(), 'open work nocap-ai', ctx);

    const [link] = commandOutputs(session.entries);
    expect(link?.type).toBe('link');
    if (link?.type === 'link') {
      expect(link.href).toBe(project!.href!);
    }
  });

  test('open resolves a work with both demo and source to live demo and repo links', () => {
    const opened: string[] = [];
    const session = submit(createSession(), 'open work spk-gis', {
      ...ctx,
      openUrl: (url) => opened.push(url),
    });

    expect(opened).toEqual(['https://spk-gis.vercel.app']);
    const outputs = commandOutputs(session.entries);
    expect(outputs.length).toBe(2);
    expect(outputs[0]).toMatchObject({
      type: 'link',
      label: 'Open SPK GIS (Live demo) →',
      href: 'https://spk-gis.vercel.app',
    });
    expect(outputs[1]).toMatchObject({
      type: 'link',
      label: 'Open SPK GIS (Source) →',
      href: 'https://github.com/bal16/SPK-GIS',
    });
  });

  test('open opens the URL while keeping its clickable link output', () => {
    const opened: string[] = [];
    const session = submit(createSession(), 'open profile github', {
      ...ctx,
      openUrl: (href: string) => opened.push(href),
    });

    const [link] = commandOutputs(session.entries);
    expect(opened).toEqual([site.contact.github]);
    expect(link).toMatchObject({ type: 'link', href: site.contact.github });
  });

  test('open resolves a playground slug to its repository link', () => {
    const item = playground.groups
      .flatMap((group) => group.items)
      .find((entry) => entry.title === 'declic');
    expect(item).toBeDefined();
    expect(item?.href).toBeDefined();

    const session = submit(createSession(), 'open playground declic', ctx);

    const [link] = commandOutputs(session.entries);
    expect(link?.type).toBe('link');
    if (link?.type === 'link') {
      expect(link.href).toBe(item!.href!);
    }
  });

  test('open resolves a playground item with both demo and source', () => {
    const opened: string[] = [];
    const session = submit(createSession(), 'open playground mysc', {
      ...ctx,
      openUrl: (url) => opened.push(url),
    });

    expect(opened).toEqual(['https://mysc.vercel.app']);
    const outputs = commandOutputs(session.entries);
    expect(outputs.length).toBe(2);
    expect(outputs[0]).toMatchObject({
      type: 'link',
      label: 'Open mysc (Live demo) →',
      href: 'https://mysc.vercel.app',
    });
    expect(outputs[1]).toMatchObject({
      type: 'link',
      label: 'Open mysc (Source) →',
      href: 'https://github.com/bal16/mysc',
    });
  });

  test('open picks up newly added playground items from project data', () => {
    const opened: string[] = [];
    const session = submit(createSession(), 'open playground statibin', {
      ...ctx,
      openUrl: (url) => opened.push(url),
    });

    expect(opened).toEqual(['https://statibin.vercel.app']);
    const outputs = commandOutputs(session.entries);
    expect(outputs.length).toBe(2);
    expect(outputs[0]).toMatchObject({
      type: 'link',
      label: 'Open Statibin (Live demo) →',
      href: 'https://statibin.vercel.app',
    });
    expect(outputs[1]).toMatchObject({
      type: 'link',
      label: 'Open Statibin (Source) →',
      href: 'https://github.com/bal16/statibin',
    });
  });

  test('open resolves profile and certification links', () => {
    const profileSession = submit(createSession(), 'open profile github', ctx);
    const certSession = submit(createSession(), 'open cert gcsb', ctx);

    const [profileLink] = commandOutputs(profileSession.entries);
    const [certLink] = commandOutputs(certSession.entries);

    expect(profileLink).toMatchObject({ type: 'link', href: site.contact.github });
    expect(certLink).toMatchObject({
      type: 'link',
      href: 'https://www.skills.google/public_profiles/56da1121-8762-46c4-88d5-f970eb2c172a',
    });
  });

  test('topology outputs desktop and mobile-responsive diagram lines', () => {
    for (const target of [
      'beatwell',
      'nocap',
      'spk',
      'declic',
      'satpol',
      'memos',
      'cuecubes',
      'thumbwave',
    ]) {
      const session = submit(createSession(), `topology ${target}`, ctx);
      const [output] = commandOutputs(session.entries);

      expect(output?.type).toBe('text');
      if (output?.type === 'text') {
        expect(output.preserve).toBe(true);
        expect(output.lines.length).toBeGreaterThan(0);
        expect(output.mobileLines).toBeDefined();
        expect(output.mobileLines?.length).toBeGreaterThan(0);

        // Desktop diagrams must stay within 80 columns: TerminalOutputView
        // shrinks the diagram font to fit, and wider output becomes unreadable.
        const widestLine = Math.max(...output.lines.map((line) => line.length));
        expect(widestLine).toBeLessThanOrEqual(80);

        // Mobile diagram must not exceed 45 chars per line to prevent horizontal scroll on phone screens
        for (const line of output.mobileLines ?? []) {
          expect(line.length).toBeLessThanOrEqual(45);
        }
      }
    }
  });

  test('topology resolves project aliases transparently', () => {
    const spkCanonical = submit(createSession(), 'topology spk', ctx);
    const spkAlias = submit(createSession(), 'topology spk-gis', ctx);

    const [canonOutput] = commandOutputs(spkCanonical.entries);
    const [aliasOutput] = commandOutputs(spkAlias.entries);

    expect(aliasOutput).toEqual(canonOutput);

    const nocapCanonical = submit(createSession(), 'topology nocap', ctx);
    const nocapAlias = submit(createSession(), 'topology nocap-ai', ctx);

    const [nocapCanonOutput] = commandOutputs(nocapCanonical.entries);
    const [nocapAliasOutput] = commandOutputs(nocapAlias.entries);

    expect(nocapAliasOutput).toEqual(nocapCanonOutput);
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

  test('completes topology targets without duplicate aliases', () => {
    expect(suggest('topology s')).toEqual(['topology spk', 'topology satpol']);
    expect(suggest('topology ')).toEqual([
      'topology nocap',
      'topology beatwell',
      'topology spk',
      'topology declic',
      'topology satpol',
      'topology memos',
      'topology cuecubes',
      'topology thumbwave',
    ]);
  });

  test('completes open scopes and targets', () => {
    expect(suggest('open ')).toEqual([
      'open work',
      'open playground',
      'open profile',
      'open cert',
    ]);
    expect(suggest('open work noc')).toEqual(['open work nocap-ai']);
    expect(suggest('open cert g')).toEqual(['open cert gcsb']);
  });

  test('returns nothing for an unknown command name', () => {
    expect(suggest('nope ')).toEqual([]);
  });

  test('returns nothing once both open arguments are complete', () => {
    expect(suggest('open work nocap-ai ')).toEqual([]);
  });
});
