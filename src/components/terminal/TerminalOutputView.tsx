import { Fragment, type ReactNode } from 'react';

import { cn } from '#/lib/utils';

import { TerminalLine, TerminalPrompt } from './terminal';

import type { LinkItem, TerminalEntry, TerminalOutput, TextOutput } from '#/lib/terminal';

const TONE_CLASSES: Record<NonNullable<TextOutput['tone']>, string> = {
  default: 'text-foreground',
  muted: 'text-muted-foreground',
  error: 'text-destructive',
  success: 'text-moss',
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

      const renderLines = (lines: string[]) =>
        lines.map((line, index) => {
          const suffix = lines.lastIndexOf(line) === index ? '' : `-${index}`;
          return (
            <TerminalLine key={`${line}${suffix}`} preserve={output.preserve}>
              {line || '\u00A0'}
            </TerminalLine>
          );
        });

      if (output.mobileLines) {
        // The widest line determines the font size needed to fit the terminal
        // column. 0.6 is JetBrains Mono's advance width; 1em caps it at the
        // terminal's own text size, so diagrams only shrink when they must.
        const widestLine = Math.max(...output.lines.map((line) => line.length));
        const fitFontSize = `min(1em, calc(100cqw / ${(widestLine * 0.6).toFixed(2)}))`;

        return (
          <div className={cn(output.preserve ? 'space-y-0' : 'space-y-0.5', toneClass)}>
            {/* Pick by terminal width, not viewport: the ASCII diagram must fit
                its column, and the terminal is narrower than the page in grids. */}
            <div className="hidden @min-[36rem]:block" style={{ fontSize: fitFontSize }}>
              {renderLines(output.lines)}
            </div>
            <div className="block @min-[36rem]:hidden">
              {renderLines(output.mobileLines)}
            </div>
          </div>
        );
      }

      return (
        <div className={cn(output.preserve ? 'space-y-0' : 'space-y-0.5', toneClass)}>
          {renderLines(output.lines)}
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
