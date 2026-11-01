import { site } from '#/data/site';
import { skills } from '#/data/skills';

import { err, text } from './helpers';

import type { CommandDefinition, LinkItem } from '../types';

const THEME_MODES = ['light', 'dark', 'system'] as const;

export function createHelpCommand(
  getCommandList: () => CommandDefinition[],
): CommandDefinition {
  return {
    name: 'help',
    description: 'Show this list',
    execute: () => {
      const rows: [string, string][] = getCommandList()
        .filter((cmd) => !cmd.hidden)
        .map((cmd) => [cmd.usage ?? cmd.name, cmd.description]);
      return { type: 'table', rows };
    },
  };
}

const themeCommand: CommandDefinition = {
  name: 'theme',
  description: 'light | dark | system',
  usage: 'theme <mode>',
  effects: true,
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
  execute: (_args, ctx) => {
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
      `OS     : Browser ${ctx.userAgent.match(/Firefox|Chrome|Safari|Edge/)?.[0] ?? 'Unknown'}`,
    ];

    return text(lines, 'default', false);
  },
};

const clearCommand: CommandDefinition = {
  name: 'clear',
  description: 'Clear the screen',
  effects: true,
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

export const systemCommands: CommandDefinition[] = [
  themeCommand,
  neofetchCommand,
  clearCommand,
  sudoCommand,
];
