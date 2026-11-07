import { m, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';

import { runCommand } from '#/lib/terminal/commands';

import type { CommandContext, TerminalOutput } from '#/lib/terminal/types';

// The hero's mini shell: the same commands and data as the main terminal,
// presented as one prompt line plus a short honest answer. Chips are the
// touch affordance; typing lives in the Playground shell.
const COMMANDS = ['about', 'projects'] as const;
type MiniCommand = (typeof COMMANDS)[number];

const CONTEXT: CommandContext = {
  setTheme: () => {},
  openUrl: () => {},
  userAgent: '',
};

/** Flattens a command's outputs into the few short lines the mini shell shows. */
function toLines(command: MiniCommand): string[] {
  const result = runCommand(command, CONTEXT);
  const outputs: TerminalOutput[] = Array.isArray(result) ? result : [result];
  const lines: string[] = [];
  for (const output of outputs) {
    switch (output.type) {
      case 'text':
        lines.push(...output.lines.filter(Boolean));
        break;
      case 'table':
        for (const [title, note] of output.rows) {
          lines.push(`${title} — ${note}`);
        }
        break;
      default:
        break;
    }
  }
  return lines.slice(0, 4);
}

export default function HeroPrompt() {
  const [active, setActive] = useState<MiniCommand>('about');
  const reduce = useReducedMotion() ?? false;
  const lines = useMemo(() => toLines(active), [active]);

  useEffect(() => {
    if (reduce) {
      return;
    }

    const timer = window.setInterval(() => {
      setActive((current) => (current === 'about' ? 'projects' : 'about'));
    }, 4500);

    return () => window.clearInterval(timer);
  }, [reduce]);

  return (
    // A real interface fragment: the prompt line is a command line (`samp`),
    // the chips are keys to press (`kbd`), and the answer is program output
    // (`pre`) — so the mono the shell needs stays literal code.
    <div
      data-ui
      className="mt-8 inline-flex max-h-36 max-w-xl flex-col items-start gap-2 overflow-y-auto overscroll-contain rounded-xl bg-muted/50 px-4 py-3 sm:max-h-none sm:overflow-visible"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <samp className="text-[13px] text-foreground/90">$ {active}</samp>
        <span className="text-[13px] text-muted-foreground">swap:</span>
        {COMMANDS.filter((command) => command !== active).map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => setActive(command)}
            className="cursor-pointer rounded-full border px-2.5 py-0.5 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <kbd className="font-mono text-[13px] text-muted-foreground">{command}</kbd>
          </button>
        ))}
      </div>
      <m.pre
        key={active}
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        aria-live="polite"
        aria-label={`Short answer to ${active}`}
        className="font-mono text-[13px] leading-snug whitespace-pre-wrap text-muted-foreground"
      >
        {lines.join('\n')}
      </m.pre>
    </div>
  );
}
