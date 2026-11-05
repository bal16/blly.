import { useEffect, useId, useRef, useState } from 'react';

import { describeSuggestion } from '#/lib/terminal';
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
  const {
    value,
    inputRef,
    handleKeyDown,
    handleChange,
    handleCompositionStart,
    handleCompositionEnd,
    syncCaret,
    menu,
    ghost,
    setInput,
    highlightMenu,
  } = useTerminalInput({ onSubmit, history, complete });

  const listId = useId();
  const [scrollLeft, setScrollLeft] = useState(0);
  const activeOptionRef = useRef<HTMLDivElement | null>(null);
  const activeIndex = menu?.index ?? -1;

  // Show per-candidate descriptions only when they differ; every `open work …`
  // target shares one description, so it would just repeat four times.
  const showDescriptions =
    menu !== null && new Set(menu.matches.map(describeSuggestion)).size > 1;

  // Keep the highlighted candidate visible while Tab cycles through the list.
  useEffect(
    function followHighlight() {
      activeOptionRef.current?.scrollIntoView({ block: 'nearest' });
    },
    [activeIndex],
  );

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <TerminalPrompt />

      <div className="relative min-w-0 flex-1">
        {ghost ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center overflow-hidden whitespace-pre text-muted-foreground"
            style={{ transform: `translateX(-${scrollLeft}px)` }}
          >
            <span className="invisible">{value}</span>
            {/* Tap target so touch users can accept the suggestion: Tab is
                rarely available on a virtual keyboard. */}
            <span
              className="pointer-events-auto cursor-pointer"
              onPointerDown={(event) => {
                event.preventDefault();
                inputRef.current?.focus();
                setInput(ghost.value);
              }}
            >
              {ghost.suffix}
            </span>
          </div>
        ) : null}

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
          onScroll={(event) => setScrollLeft(event.currentTarget.scrollLeft)}
          onSelect={syncCaret}
          onKeyUp={syncCaret}
          onClick={syncCaret}
          onCompositionStart={handleCompositionStart}
          onCompositionEnd={handleCompositionEnd}
          role="combobox"
          data-terminal-input
          aria-autocomplete="both"
          aria-expanded={menu !== null}
          aria-controls={listId}
          aria-activedescendant={
            menu && menu.index >= 0 ? `${listId}-${menu.index}` : undefined
          }
          aria-label={ariaLabel ?? 'Terminal command input'}
          className={cn(
            'relative w-full bg-transparent p-0 text-foreground caret-foreground outline-none',
            'placeholder:text-muted-foreground/50',
          )}
          placeholder={placeholder}
        />

        {/* Rendered even when closed so aria-controls always points at a live
            element; `hidden` keeps it out of the layout and pointer events. */}
        <div
          hidden={menu === null}
          className="absolute right-0 bottom-full left-0 z-20 mb-2 overflow-hidden rounded-lg border border-border bg-popover shadow-sm"
        >
          <div
            aria-hidden="true"
            className="flex items-center justify-between gap-2 border-b border-border px-2 py-1 text-[10px] text-muted-foreground"
          >
            <span>{menu?.matches.length ?? 0} completions</span>
            <span>Tab / ⇧Tab cycle · Enter insert · Esc close</span>
          </div>

          <div
            id={listId}
            role="listbox"
            aria-label="Completions"
            className="max-h-40 scrollbar-thin overflow-y-auto p-1 font-mono text-xs"
          >
            {menu
              ? menu.matches.map((item, index) => {
                  const active = index === menu.index;
                  const typed = menu.base;
                  return (
                    <div
                      key={item}
                      id={`${listId}-${index}`}
                      ref={active ? activeOptionRef : undefined}
                      role="option"
                      aria-selected={active}
                      onPointerDown={(event) => {
                        event.preventDefault();
                        setInput(item);
                      }}
                      onPointerMove={() => highlightMenu(index)}
                      className={cn(
                        'flex cursor-pointer items-center gap-1 rounded px-2 py-1',
                        active ? 'bg-muted text-foreground' : 'text-muted-foreground',
                      )}
                    >
                      <span className="min-w-0 truncate">
                        <span className="text-muted-foreground">{typed}</span>
                        <span>{item.slice(typed.length)}</span>
                      </span>
                      {showDescriptions ? (
                        <span className="ml-auto hidden truncate pl-3 text-[10px] text-muted-foreground/90 sm:inline">
                          {describeSuggestion(item)}
                        </span>
                      ) : null}
                    </div>
                  );
                })
              : null}
          </div>

          {menu ? (
            <output className="sr-only">
              {`${menu.matches.length} completions available. Press Tab to cycle.`}
            </output>
          ) : null}
        </div>
      </div>
    </div>
  );
}
