export type TextOutput = {
  type: 'text';
  lines: string[];
  tone?: 'default' | 'muted' | 'error' | 'success';
  preserve?: boolean;
};

export type TableOutput = {
  type: 'table';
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

export type CommandContext = {
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  navigate: (href: string) => void;
};

export type CommandResult = TerminalOutput | TerminalOutput[];

export interface CommandDefinition {
  name: string;
  description: string;
  usage?: string;
  hidden?: boolean;
  execute: (args: string[], ctx: CommandContext) => CommandResult;
  complete?: (partialArg: string) => string[];
}

export type TerminalEntry =
  | { id: number; kind: 'command'; text: string }
  | { id: number; kind: 'output'; output: TerminalOutput };

export type TerminalShellProps = {
  initialLines?: string[];
  interactive?: boolean;
  className?: string;
};
