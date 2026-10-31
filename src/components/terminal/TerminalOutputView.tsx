import { Fragment, type ReactNode } from 'react';

import { cn } from '#/lib/utils';

import { type LinkItem, type TerminalOutput, type TextOutput } from './commands';
import { TerminalLine, TerminalPrompt } from './terminal';

import type { TerminalEntry } from './types';

const TONE_CLASSES: Record<NonNullable<TextOutput['tone']>, string> = {
  default: 'text-foreground',
  muted: 'text-muted-foreground',
  error: 'text-destructive',
  success: 'text-moss dark:text-emerald-400',
};

type TerminalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function TerminalLink({ href, children, className }: TerminalLinkProps) {
  const isExternal = href.startsWith('http');

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className={cn(
        'break-all text-sky-600 underline underline-offset-2 hover:text-sky-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground dark:text-sky-400 dark:hover:text-sky-300',
        className,
      )}
    >
      {children}
    </a>
  );
}

export function LinkRow({ item }: { item: LinkItem }) {
  const label = item.href.replace(/^mailto:/, '');

  return (
    <Fragment>
      <span className="text-muted-foreground">{item.label}:</span>
      <TerminalLink href={item.href}>{label}</TerminalLink>
    </Fragment>
  );
}

export function OutputView({ output }: { output: TerminalOutput }) {
  switch (output.type) {
    case 'text': {
      const toneClass = TONE_CLASSES[output.tone ?? 'default'];

      return (
        <div className={cn(output.preserve ? 'space-y-0' : 'space-y-0.5', toneClass)}>
          {output.lines.map((line, index) => {
            const suffix = output.lines.lastIndexOf(line) === index ? '' : `-${index}`;
            return (
              <TerminalLine key={`${line}${suffix}`} preserve={output.preserve}>
                {line || '\u00A0'}
              </TerminalLine>
            );
          })}
        </div>
      );
    }

    case 'table':
      return (
        <div className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-0.5">
          {output.rows.map(([left, right]) => (
            <Fragment key={`${left}-${right}`}>
              <span className="text-foreground">{left}</span>
              <span className="text-muted-foreground">{right}</span>
            </Fragment>
          ))}
        </div>
      );

    case 'links':
      return (
        <div className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-0.5">
          {output.items.map((item) => (
            <LinkRow key={item.label} item={item} />
          ))}
        </div>
      );

    case 'link':
      return <TerminalLink href={output.href}>{output.label}</TerminalLink>;

    case 'clear':
    case 'navigate':
      return null;
  }
}

export function EntryView({ entry }: { entry: TerminalEntry }) {
  if (entry.kind === 'command') {
    return (
      <TerminalLine className="text-foreground">
        <TerminalPrompt />
        {entry.text}
      </TerminalLine>
    );
  }

  return <OutputView output={entry.output} />;
}
