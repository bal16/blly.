import type { TextOutput } from '../types';

export function text(
  lines: string | string[],
  tone: TextOutput['tone'] = 'default',
  preserve = false,
  mobileLines?: string[],
): TextOutput {
  return {
    type: 'text',
    lines: Array.isArray(lines) ? lines : [lines],
    ...(mobileLines ? { mobileLines } : {}),
    tone,
    preserve,
  };
}

export function err(message: string): TextOutput {
  return text(message, 'error');
}
