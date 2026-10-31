/**
 * TerminalInput — controlled command-line input with history navigation and Tab completion.
 *
 * @license MIT
 */

import { cn } from '#/lib/utils';

import { TerminalPrompt } from './terminal';
import { useTerminalInput, type UseTerminalInputOptions } from './useTerminalInput';

export type TerminalInputProps = UseTerminalInputOptions & {
  className?: string;
  'aria-label'?: string;
  placeholder?: string;
};

export function TerminalInput({
  onSubmit,
  history = [],
  complete,
  className,
  'aria-label': ariaLabel,
  placeholder = 'type a command…',
}: TerminalInputProps) {
  const { value, inputRef, handleKeyDown, handleChange } = useTerminalInput({
    onSubmit,
    history,
    complete,
  });

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <TerminalPrompt />
      <input
        ref={inputRef}
        type="text"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        aria-label={ariaLabel ?? 'Terminal command input'}
        className={cn(
          'flex-1 bg-transparent text-foreground caret-foreground outline-none',
          'placeholder:text-muted-foreground/50',
        )}
        placeholder={placeholder}
      />
    </div>
  );
}
