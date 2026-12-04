import { type PortfolioContent, staticContent } from '#/lib/content';

import { err } from './commands/helpers';
import { createPortfolioCommands } from './commands/portfolio';
import { createHelpCommand, createSystemCommands } from './commands/system';

import type { CommandContext, CommandDefinition, TerminalOutput } from './types';

export function parseCommand(raw: string): { name: string; args: string[] } {
  const [name = '', ...args] = raw.trim().split(/\s+/);
  return { name: name.toLowerCase(), args };
}

export function createTerminalRegistry(content: PortfolioContent) {
  const commands: CommandDefinition[] = [
    createHelpCommand(() => commands),
    ...createPortfolioCommands(content),
    ...createSystemCommands(content),
  ];

  const commandMap = new Map<string, CommandDefinition>(
    commands.map((cmd) => [cmd.name, cmd]),
  );

  function findCommand(name: string): CommandDefinition | undefined {
    return commandMap.get(name.toLowerCase());
  }

  function runCommand(raw: string, ctx: CommandContext): TerminalOutput[] {
    const { name, args } = parseCommand(raw);

    const command = findCommand(name);
    if (!command) {
      return [err(`Command not found: ${name}. Type \`help\` for available commands.`)];
    }

    const result = command.execute(args, ctx);
    return Array.isArray(result) ? result : [result];
  }

  function suggest(partial: string): string[] {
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

    return commands.map((c) => c.name).filter((n) => n.startsWith(lower));
  }

  return {
    commands,
    findCommand,
    runCommand,
    suggest,
  };
}

const defaultRegistry = createTerminalRegistry(staticContent);

export const COMMAND_LIST = defaultRegistry.commands;
export const findCommand = defaultRegistry.findCommand;
export const runCommand = defaultRegistry.runCommand;
export const suggest = defaultRegistry.suggest;
