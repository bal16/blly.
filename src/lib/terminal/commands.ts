import { err } from './commands/helpers';
import { portfolioCommands } from './commands/portfolio';
import { createHelpCommand, systemCommands } from './commands/system';

import type { CommandContext, CommandDefinition, TerminalOutput } from './types';

export const COMMAND_LIST: CommandDefinition[] = [
  createHelpCommand(() => COMMAND_LIST),
  ...portfolioCommands,
  ...systemCommands,
];

const COMMAND_MAP = new Map<string, CommandDefinition>(
  COMMAND_LIST.map((cmd) => [cmd.name, cmd]),
);

export function parseCommand(raw: string): { name: string; args: string[] } {
  const [name = '', ...args] = raw.trim().split(/\s+/);
  return { name: name.toLowerCase(), args };
}

export function findCommand(name: string): CommandDefinition | undefined {
  return COMMAND_MAP.get(name.toLowerCase());
}

export function runCommand(raw: string, ctx: CommandContext): TerminalOutput[] {
  const { name, args } = parseCommand(raw);

  const command = findCommand(name);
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
    const [name] = trimmed.split(/\s+/);
    const sub = trimmed
      .slice(name?.length ?? 0)
      .trimStart()
      .toLowerCase();
    const command = findCommand(name ?? '');

    if (command?.complete) {
      return command.complete(sub).map((s) => `${name} ${s}`);
    }

    return [];
  }

  return COMMAND_LIST.map((c) => c.name).filter((n) => n.startsWith(lower));
}
