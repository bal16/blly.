import { findCommand, parseCommand, suggest } from './commands';

export type Autosuggestion = {
  /** Full line used when the suggestion is accepted. */
  value: string;
  /** Text painted after the caret, rendered by the ghost overlay. */
  suffix: string;
  source: 'history' | 'completion';
};

export type Completion = {
  matches: string[];
  /** Longest prefix shared by every match; may equal the current input. */
  lcp: string;
  /** True when Tab should open the candidate list instead of completing. */
  ambiguous: boolean;
};

export function longestCommonPrefix(values: string[]): string {
  const [first = ''] = values;
  return values.reduce((prefix, value) => {
    let i = 0;
    while (i < prefix.length && i < value.length && prefix[i] === value[i]) {
      i += 1;
    }
    return prefix.slice(0, i);
  }, first);
}

export function getCompletion(
  value: string,
  complete: (partial: string) => string[] = suggest,
): Completion {
  const matches = [...new Set(complete(value))];
  return {
    matches,
    lcp: matches.length ? longestCommonPrefix(matches) : '',
    ambiguous: matches.length > 1,
  };
}

export function getAutosuggestion(
  value: string,
  history: string[],
  complete: (partial: string) => string[] = suggest,
): Autosuggestion | null {
  // The ghost is only meaningful for a line typed from column 0.
  if (!value || value !== value.trimStart() || value.includes('\n')) {
    return null;
  }

  // fish prefers the most recent history entry over a registry completion.
  const fromHistory = [...history]
    .reverse()
    .find((line) => line.length > value.length && line.startsWith(value));

  if (fromHistory) {
    return {
      value: fromHistory,
      suffix: fromHistory.slice(value.length),
      source: 'history',
    };
  }

  // suggest() matches command names case-insensitively; the suffix is sliced
  // from the same offset so the ghost stays aligned with the typed prefix.
  const candidate = complete(value).find(
    (item) =>
      item.length > value.length && item.toLowerCase().startsWith(value.toLowerCase()),
  );

  if (!candidate) {
    return null;
  }

  return {
    value: candidate,
    suffix: candidate.slice(value.length),
    source: 'completion',
  };
}

/** Accept the first suggested word, used by Alt+Right. */
export function acceptFirstWord(value: string, suggestion: string): string {
  if (!suggestion.startsWith(value)) {
    return value;
  }

  const rest = suggestion.slice(value.length);
  const word = rest.match(/^\S+\s*/);
  return word ? `${value}${word[0]}` : suggestion;
}

/** Description shown next to a menu candidate; hidden for easter eggs. */
export function describeSuggestion(value: string): string | undefined {
  const { name } = parseCommand(value);
  const command = findCommand(name);
  if (!command || command.hidden) {
    return undefined;
  }
  return command.description;
}
