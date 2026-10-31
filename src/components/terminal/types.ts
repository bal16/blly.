import type { TerminalOutput } from './commands';

export type TerminalEntry =
  | { id: number; kind: 'command'; text: string }
  | { id: number; kind: 'output'; output: TerminalOutput };

export type TerminalShellProps = {
  /** Demo transcript rendered before the prompt (from playground.terminalPreview). */
  initialLines?: string[];
  interactive?: boolean;
  className?: string;
};
