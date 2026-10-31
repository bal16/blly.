import { projects } from '#/data/projects';
import { site } from '#/data/site';
import { skills } from '#/data/skills';

import { NOCAP_TOPOLOGY_DIAGRAM } from './topologyDiagram';

import type {
  CommandContext,
  CommandDefinition,
  LinkItem,
  TerminalOutput,
  TextOutput,
} from './types';

export type * from './types';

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

const PROJECT_SLUGS = projects.map((p) => p.title.toLowerCase().replace(/\s+/g, '-'));
const THEME_MODES = ['light', 'dark', 'system'] as const;

const helpCommand: CommandDefinition = {
  name: 'help',
  description: 'Show this list',
  execute: () => {
    const rows: [string, string][] = COMMAND_LIST.filter((cmd) => !cmd.hidden).map(
      (cmd) => [cmd.usage ?? cmd.name, cmd.description],
    );
    return { type: 'table', rows };
  },
};

const aboutCommand: CommandDefinition = {
  name: 'about',
  description: 'Who I am',
  execute: () => {
    const lines: string[] = [`${site.name}`, site.role, '', site.about.lead];
    if (site.about.currently) {
      lines.push('', site.about.currently);
    }
    return text(lines);
  },
};

const projectsCommand: CommandDefinition = {
  name: 'projects',
  description: 'List my projects',
  execute: () => {
    const rows: [string, string][] = projects.map((p) => [
      p.title,
      p.summary.length > 60 ? `${p.summary.slice(0, 57)}…` : p.summary,
    ]);
    const hint = text(
      'Use `open <slug>` to open a project (e.g. open nocap-ai)',
      'muted',
    );
    return [{ type: 'table', rows }, hint];
  },
};

const openCommand: CommandDefinition = {
  name: 'open',
  description: 'Open a project link',
  usage: 'open <slug>',
  execute: (args) => {
    const slug = args[0]?.toLowerCase().replace(/\s+/g, '-');
    if (!slug) {
      return err('Usage: open <slug>  (e.g. open nocap-ai)');
    }

    const project = projects.find((p) => {
      const pSlug = p.title.toLowerCase().replace(/\s+/g, '-');
      return (
        pSlug === slug ||
        pSlug.replace(/\./g, '-') === slug ||
        pSlug === slug?.replace(/-/g, '.')
      );
    });

    if (!project) {
      const available = PROJECT_SLUGS.join(', ');
      return err(`Project "${slug}" not found. Available: ${available}`);
    }

    if (!project.href) {
      return text(`${project.title} — repo not public yet.`, 'muted');
    }

    return { type: 'link', label: `Open ${project.title} →`, href: project.href };
  },
  complete: (sub) => PROJECT_SLUGS.filter((s) => s.startsWith(sub)),
};

const skillsCommand: CommandDefinition = {
  name: 'skills',
  description: 'What I work with',
  execute: () => {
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
  },
};

const contactCommand: CommandDefinition = {
  name: 'contact',
  description: 'How to reach me',
  execute: () => {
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
  },
};

const topologyCommand: CommandDefinition = {
  name: 'topology',
  description: 'Architecture diagram',
  usage: 'topology [nocap]',
  execute: (args) => {
    const nocap = args.includes('nocap');

    if (!nocap) {
      return [
        text('Try: topology nocap', 'muted'),
        text('(Shows the NoCap.AI architecture diagram)'),
      ];
    }

    return text(NOCAP_TOPOLOGY_DIAGRAM, 'default', true);
  },
  complete: (sub) => ['nocap'].filter((s) => s.startsWith(sub)),
};

const themeCommand: CommandDefinition = {
  name: 'theme',
  description: 'light | dark | system',
  usage: 'theme <mode>',
  execute: (args, ctx) => {
    const mode = args[0]?.toLowerCase();

    if (!mode || !THEME_MODES.includes(mode as (typeof THEME_MODES)[number])) {
      return err('Usage: theme <light|dark|system>');
    }

    ctx.setTheme(mode as (typeof THEME_MODES)[number]);
    return text(`Theme set to "${mode}".`, 'success');
  },
  complete: (sub) => THEME_MODES.filter((m) => m.startsWith(sub)),
};

const neofetchCommand: CommandDefinition = {
  name: 'neofetch',
  description: 'System info, terminal-style',
  execute: () => {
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
  },
};

const clearCommand: CommandDefinition = {
  name: 'clear',
  description: 'Clear the screen',
  execute: () => ({ type: 'clear' }),
};

const sudoCommand: CommandDefinition = {
  name: 'sudo',
  description: 'Superuser command',
  hidden: true,
  execute: (args) => {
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
        { type: 'links', items },
      ];
    }

    return err(`sudo: unknown command "${sub}". Try: sudo hire-me`);
  },
  complete: (sub) => ['hire-me'].filter((s) => s.startsWith(sub)),
};

export const COMMAND_LIST: CommandDefinition[] = [
  helpCommand,
  aboutCommand,
  projectsCommand,
  openCommand,
  skillsCommand,
  contactCommand,
  topologyCommand,
  themeCommand,
  neofetchCommand,
  clearCommand,
  sudoCommand,
];

const COMMAND_MAP = new Map<string, CommandDefinition>(
  COMMAND_LIST.map((cmd) => [cmd.name, cmd]),
);

export function runCommand(raw: string, ctx: CommandContext): TerminalOutput[] {
  const [cmd, ...args] = raw.trim().split(/\s+/);
  const name = cmd?.toLowerCase() ?? '';

  const command = COMMAND_MAP.get(name);
  if (!command) {
    return [err(`Command not found: ${name}. Type \`help\` for available commands.`)];
  }

  const result = command.execute(args, ctx);
  return Array.isArray(result) ? result : [result];
}

export function suggest(partial: string): string[] {
  const trimmed = partial.trimStart();
  const lower = trimmed.toLowerCase();

  if (trimmed.includes(' ')) {
    const [name, ...rest] = trimmed.split(/\s+/);
    const sub = rest.join(' ').toLowerCase();
    const command = COMMAND_MAP.get(name?.toLowerCase() ?? '');

    if (command?.complete) {
      return command.complete(sub).map((s) => `${name} ${s}`);
    }

    return [];
  }

  return COMMAND_LIST.map((c) => c.name).filter((n) => n.startsWith(lower));
}
