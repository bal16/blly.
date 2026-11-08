import { m, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';

import { runCommand } from '#/lib/terminal/commands';

import type { CommandContext, TerminalOutput } from '#/lib/terminal/types';

// The hero's mini shell: the same commands and data as the main terminal,
// presented as one prompt line plus a short honest answer. Chips are the
// touch affordance; typing lives in the Playground shell.
const COMMANDS = ['about', 'projects'] as const;
const TYPE_DELAY_MS = 85;
const OUTPUT_SCROLL_DELAY_MS = 900;
const COMMAND_HOLD_MS = 5000;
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
  const promptRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<MiniCommand>('about');
  const [typedCommand, setTypedCommand] = useState<MiniCommand | ''>('');
  const [showOutput, setShowOutput] = useState(false);
  const reduce = useReducedMotion() ?? false;
  const lines = useMemo(() => toLines(active), [active]);
  const visibleCommand = reduce ? active : typedCommand;
  const outputVisible = reduce || showOutput;

  useEffect(() => {
    if (reduce) {
      return;
    }

    let position = 0;
    let timer: number;

    const typeCommand = () => {
      position += 1;
      setTypedCommand(active.slice(0, position) as MiniCommand);

      if (position < active.length) {
        timer = window.setTimeout(typeCommand, TYPE_DELAY_MS);
      } else {
        setShowOutput(true);
        timer = window.setTimeout(() => {
          // Hide the current answer immediately so it doesn't flash into the
          // next command's output during the swap/typing phase.
          setTypedCommand('');
          setShowOutput(false);
          setActive((current) => (current === 'about' ? 'projects' : 'about'));
        }, COMMAND_HOLD_MS);
      }
    };

    timer = window.setTimeout(() => {
      setTypedCommand('');
      setShowOutput(false);
      typeCommand();
    }, 300);

    return () => window.clearTimeout(timer);
  }, [active, reduce]);

  useEffect(() => {
    if (!showOutput) return;

    const timer = window.setTimeout(
      () => {
        promptRef.current?.scrollTo({
          top: promptRef.current.scrollHeight,
          behavior: reduce ? 'auto' : 'smooth',
        });
      },
      reduce ? 0 : OUTPUT_SCROLL_DELAY_MS,
    );

    return () => window.clearTimeout(timer);
  }, [active, reduce, showOutput]);

  return (
    // A real interface fragment: the prompt line is a command line (`samp`),
    // the answer is program output (`pre`) — so the mono the shell needs stays
    // literal code.
    <div
      data-ui
      ref={promptRef}
      className="mt-8 flex max-h-36 min-h-36 w-full flex-col items-start gap-2 overflow-y-auto overscroll-contain rounded-xl bg-muted/50 px-4 py-3 sm:max-h-[13.5rem] sm:min-h-[13.5rem] sm:max-w-xl sm:min-w-[min(36rem,100%)] sm:overflow-visible"
    >
      <div className="flex items-center">
        <samp className="text-[13px] text-foreground/90">$ {visibleCommand}</samp>
      </div>
      {outputVisible ? (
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
      ) : null}
    </div>
  );
}
