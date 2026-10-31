/**
 * Terminal command registry — parser, executor, Tab-completion, and output
 * type definitions.
 *
 * No React dependency; all output is plain data rendered by TerminalShell.
 *
 * @license MIT
 */

import { projects } from '#/data/projects';
import { site } from '#/data/site';
import { skills } from '#/data/skills';

// ---------------------------------------------------------------------------
// Output types
// ---------------------------------------------------------------------------

export type TextOutput = {
  type: 'text';
  lines: string[];
  tone?: 'default' | 'muted' | 'error' | 'success';
  /** Preserve whitespace/indentation (whitespace-pre). */
  preserve?: boolean;
};

export type TableOutput = {
  type: 'table';
  /** Each tuple is [left-column, right-column]. */
  rows: [string, string][];
};

export type LinkItem = {
  label: string;
  href: string;
};

export type LinksOutput = {
  type: 'links';
  items: LinkItem[];
};

export type LinkOutput = {
  type: 'link';
  label: string;
  href: string;
};

export type ClearOutput = { type: 'clear' };

export type NavigateOutput = {
  type: 'navigate';
  href: string;
};

export type TerminalOutput =
  | TextOutput
  | TableOutput
  | LinksOutput
  | LinkOutput
  | ClearOutput
  | NavigateOutput;

// ---------------------------------------------------------------------------
// Command context (side-effects injected from TerminalShell)
// ---------------------------------------------------------------------------

export type CommandContext = {
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  navigate: (href: string) => void;
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function text(
  lines: string | string[],
  tone: TextOutput['tone'] = 'default',
  preserve = false,
): TextOutput {
  return {
    type: 'text',
    lines: Array.isArray(lines) ? lines : [lines],
    tone,
    preserve,
  };
}

function err(message: string): TextOutput {
  return text(message, 'error');
}

// ---------------------------------------------------------------------------
// Command implementations
// ---------------------------------------------------------------------------

type CommandResult = TerminalOutput | TerminalOutput[];

function cmdHelp(): CommandResult {
  const rows: [string, string][] = [
    ['help', 'Show this list'],
    ['about', 'Who I am'],
    ['projects', 'List my projects'],
    ['open <slug>', 'Open a project link'],
    ['skills', 'What I work with'],
    ['contact', 'How to reach me'],
    ['topology [nocap]', 'Architecture diagram'],
    ['theme <mode>', 'light | dark | system'],
    ['neofetch', 'System info, terminal-style'],
    ['clear', 'Clear the screen'],
  ];
  return { type: 'table', rows };
}

function cmdAbout(): CommandResult {
  const lines: string[] = [
    `${site.name}`,
    site.role,
    '',
    site.about.lead,
  ];
  if (site.about.currently) {
    lines.push('', site.about.currently);
  }
  return text(lines);
}

function cmdProjects(): CommandResult {
  const rows: [string, string][] = projects.map((p) => [
    p.title,
    p.summary.length > 60 ? p.summary.slice(0, 57) + '…' : p.summary,
  ]);
  const hint = text(
    'Use `open <slug>` to open a project (e.g. open nocap-ai)',
    'muted',
  );
  return [{ type: 'table', rows }, hint];
}

function cmdOpen(args: string[]): CommandResult {
  const slug = args[0]?.toLowerCase().replace(/\s+/g, '-');
  if (!slug) {
    return err('Usage: open <slug>  (e.g. open nocap-ai)');
  }

  // Match by slug derived from title: lowercase, spaces → hyphens.
  const project = projects.find(
    (p) => p.title.toLowerCase().replace(/\s+/g, '-') === slug,
  );

  if (!project) {
    const available = projects
      .map((p) => p.title.toLowerCase().replace(/\s+/g, '-'))
      .join(', ');
    return err(`Project "${slug}" not found. Available: ${available}`);
  }

  if (!project.href) {
    return text(`${project.title} — repo not public yet.`, 'muted');
  }

  return { type: 'link', label: `Open ${project.title} →`, href: project.href };
}

function cmdSkills(): CommandResult {
  const outputs: TerminalOutput[] = [];

  for (const group of skills.groups) {
    if (group.items.length === 0) {
      continue;
    }
    outputs.push(text(`${group.label}:`, 'muted'));
    outputs.push(text(group.items.join('  ·  ')));
    outputs.push(text(''));
  }

  if (skills.currently && skills.currently.length > 0) {
    outputs.push(text('Currently learning:', 'muted'));
    outputs.push(text(skills.currently.join('  ·  '), 'success'));
  }

  return outputs;
}

function cmdContact(): CommandResult {
  const items: LinkItem[] = [];

  if (site.contact.github) {
    items.push({ label: 'GitHub', href: site.contact.github });
  }
  if (site.contact.email) {
    items.push({ label: 'Email', href: `mailto:${site.contact.email}` });
  }
  if (site.contact.linkedin) {
    items.push({ label: 'LinkedIn', href: site.contact.linkedin });
  }

  if (items.length === 0) {
    return text('No contact info configured yet.', 'muted');
  }

  return { type: 'links', items };
}

function cmdTopology(args: string[]): CommandResult {
  const nocap = args.includes('nocap');

  if (!nocap) {
    return [
      text('Try: topology nocap', 'muted'),
      text('(Shows the NoCap.AI architecture diagram)'),
    ];
  }

  // NoCap.AI three-service architecture — from projects.ts / README.
  const diagram = [
    '┌─────────────────┐     ┌─────────────────┐     ┌──────────────────┐',
    '│  Next.js        │────▶│  Elysia + Bun   │────▶│  FastAPI         │',
    '│  Frontend       │     │  API            │     │  ML service      │',
    '└─────────────────┘     └────────┬────────┘     └──────────────────┘',
    '                                 │',
    '                        ┌────────▼────────┐',
    '                        │  Supabase       │',
    '                        │  (Postgres)     │',
    '                        └─────────────────┘',
    '',
    'NoCap.AI — social-media post analytics for small businesses.',
  ];

  return text(diagram, 'default', true);
}

function cmdTheme(args: string[], ctx: CommandContext): CommandResult {
  const mode = args[0]?.toLowerCase();

  if (!mode || !['light', 'dark', 'system'].includes(mode)) {
    return err('Usage: theme <light|dark|system>');
  }

  ctx.setTheme(mode as 'light' | 'dark' | 'system');
  return text(`Theme set to "${mode}".`, 'success');
}

function cmdNeofetch(): CommandResult {
  const handle = site.contact.github.split('/').filter(Boolean).pop() ?? 'user';
  const stack = ['React', 'TypeScript', 'TanStack Start', 'Tailwind CSS v4'];
  const allSkills = skills.groups.flatMap((g) => g.items);

  const lines: string[] = [
    `${handle}@portfolio`,
    '─'.repeat(22),
    `Name   : ${site.name}`,
    `Role   : ${site.role}`,
    `Shell  : /bin/terminal`,
    `Stack  : ${stack.join(', ')}`,
    `Skills : ${allSkills.slice(0, 5).join(', ')}…`,
    `OS     : Browser ${navigator.userAgent.match(/Firefox|Chrome|Safari|Edge/)?.[0] ?? 'Unknown'}`,
  ];

  return text(lines, 'default', false);
}

function cmdSudo(args: string[]): CommandResult {
  const sub = args.join(' ').trim().toLowerCase();

  if (sub === 'hire-me' || sub === 'hire me') {
    const items: LinkItem[] = [];
    if (site.contact.email) {
      items.push({ label: 'Email me', href: `mailto:${site.contact.email}` });
    }
    if (site.contact.linkedin) {
      items.push({ label: 'LinkedIn', href: site.contact.linkedin });
    }
    if (site.contact.github) {
      items.push({ label: 'GitHub', href: site.contact.github });
    }

    return [
      text(`sudo hire-me: permission granted.`, 'success'),
      { type: 'links', items } as LinksOutput,
    ];
  }

  return err(`sudo: unknown command "${sub}". Try: sudo hire-me`);
}

// ---------------------------------------------------------------------------
// Command router
// ---------------------------------------------------------------------------

const COMMANDS = [
  'help',
  'about',
  'projects',
  'open',
  'skills',
  'contact',
  'topology',
  'theme',
  'neofetch',
  'clear',
  'sudo',
] as const;

export function runCommand(raw: string, ctx: CommandContext): TerminalOutput[] {
  const [cmd, ...args] = raw.trim().split(/\s+/);
  const name = cmd?.toLowerCase() ?? '';

  let result: CommandResult;

  switch (name) {
    case 'help':
      result = cmdHelp();
      break;
    case 'about':
      result = cmdAbout();
      break;
    case 'projects':
      result = cmdProjects();
      break;
    case 'open':
      result = cmdOpen(args);
      break;
    case 'skills':
      result = cmdSkills();
      break;
    case 'contact':
      result = cmdContact();
      break;
    case 'topology':
      result = cmdTopology(args);
      break;
    case 'theme':
      result = cmdTheme(args, ctx);
      break;
    case 'neofetch':
      result = cmdNeofetch();
      break;
    case 'clear':
      result = { type: 'clear' };
      break;
    case 'sudo':
      result = cmdSudo(args);
      break;
    default:
      result = err(
        `Command not found: ${name}. Type \`help\` for available commands.`,
      );
  }

  return Array.isArray(result) ? result : [result];
}

// ---------------------------------------------------------------------------
// Tab completion
// ---------------------------------------------------------------------------

const PROJECT_SLUGS = projects.map((p) =>
  p.title.toLowerCase().replace(/\s+/g, '-'),
);

const THEME_MODES = ['light', 'dark', 'system'];

export function suggest(partial: string): string[] {
  const trimmed = partial.trimStart();
  const lower = trimmed.toLowerCase();

  // Multi-token: complete sub-argument.
  if (trimmed.includes(' ')) {
    const [cmd, ...rest] = trimmed.split(/\s+/);
    const sub = rest.join(' ').toLowerCase();

    if (cmd === 'open') {
      return PROJECT_SLUGS.filter((s) => s.startsWith(sub)).map(
        (s) => `open ${s}`,
      );
    }
    if (cmd === 'theme') {
      return THEME_MODES.filter((m) => m.startsWith(sub)).map(
        (m) => `theme ${m}`,
      );
    }
    if (cmd === 'sudo') {
      return ['hire-me'].filter((s) => s.startsWith(sub)).map(
        (s) => `sudo ${s}`,
      );
    }
    if (cmd === 'topology') {
      return ['nocap'].filter((s) => s.startsWith(sub)).map(
        (s) => `topology ${s}`,
      );
    }

    return [];
  }

  // Single token: complete command name.
  return COMMANDS.filter((c) => c.startsWith(lower));
}
