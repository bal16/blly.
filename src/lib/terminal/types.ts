export type TextOutput = {
  type: 'text';
  lines: string[];
  mobileLines?: string[];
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

export type TerminalOutput =
  | TextOutput
  | TableOutput
  | LinksOutput
  | LinkOutput
  | ClearOutput;

export type CommandContext = {
  setTheme: (theme: 'light' | 'dark') => void;
  openUrl: (href: string) => void;
  /** Empty during server render; only `fastfetch` reads it. */
  userAgent: string;
};

export type CommandResult = TerminalOutput | TerminalOutput[];

export interface CommandDefinition {
  name: string;
  description: string;
  usage?: string;
  hidden?: boolean;
  /** Touches the page instead of only printing: excluded from scripted replay. */
  effects?: true;
  execute: (args: string[], ctx: CommandContext) => CommandResult;
  complete?: (partialArg: string) => string[];
}

export type TerminalEntry =
  | { id: number; kind: 'command'; text: string }
  | { id: number; kind: 'output'; output: TerminalOutput };
