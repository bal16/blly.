import { buildContactChannels, extractGithubHandle } from '#/lib/contact';

import { err, text } from './helpers';

import type { PortfolioContent } from '#/lib/content';
import type { CommandDefinition, LinkItem } from '../types';

const THEME_MODES = ['light', 'dark'] as const;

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

export function createSystemCommands(content: PortfolioContent): CommandDefinition[] {
  const { site, skills } = content;
  const channels = buildContactChannels(site.contact);
  const handle = extractGithubHandle(site.contact.github);

  const themeCommand: CommandDefinition = {
    name: 'theme',
    description: 'light | dark',
    usage: 'theme <mode>',
    effects: true,
    execute: (args, ctx) => {
      const mode = args[0]?.toLowerCase();

      if (!mode || !THEME_MODES.includes(mode as (typeof THEME_MODES)[number])) {
        return err('Usage: theme <light|dark>');
      }

      ctx.setTheme(mode as (typeof THEME_MODES)[number]);
      return text(`Theme set to "${mode}".`, 'success');
    },
    complete: (sub) => THEME_MODES.filter((m) => m.startsWith(sub)),
  };

  const fastfetchCommand: CommandDefinition = {
    name: 'fastfetch',
    description: 'System info, terminal-style',
    execute: (_args, ctx) => {
      const stack = ['React', 'TypeScript', 'TanStack Start', 'Tailwind CSS v4'];
      const allSkills = skills.groups.flatMap((g) => g.items);
      const browser = ctx.userAgent.match(/Firefox|Chrome|Safari|Edge/)?.[0] ?? 'Browser';

      const lines: string[] = [
        `${handle}@portfolio`,
        '─'.repeat(22),
        `OS      : ${browser} (${site.role})`,
        `Host    : ${site.name}'s Portfolio`,
        `Kernel  : TanStack Start`,
        `Uptime  : Session active`,
        `Shell   : /bin/terminal`,
        `Stack   : ${stack.join(', ')}`,
        `Skills  : ${allSkills.slice(0, 5).join(', ')}…`,
        `Palette : ● ● ● ● ● ● ● ●`,
      ];

      return text(lines, 'default', false);
    },
  };

  const neofetchCommand: CommandDefinition = {
    name: 'neofetch',
    description: 'Deprecated alias for fastfetch',
    hidden: true,
    execute: (args, ctx) => {
      const result = fastfetchCommand.execute(args, ctx);
      const notice = text(
        'neofetch is archived/deprecated. Use `fastfetch` instead.',
        'muted',
      );
      return Array.isArray(result) ? [notice, ...result] : [notice, result];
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
        const items: LinkItem[] = channels.map(({ id, label, href }) => ({
          label: id === 'email' ? 'Email me' : label,
          href,
        }));

        return [
          text(`sudo hire-me: permission granted.`, 'success'),
          { type: 'links', items },
        ];
      }

      return err(`sudo: unknown command "${sub}". Try: sudo hire-me`);
    },
    complete: (sub) => ['hire-me'].filter((s) => s.startsWith(sub)),
  };

  return [themeCommand, fastfetchCommand, neofetchCommand, clearCommand, sudoCommand];
}
