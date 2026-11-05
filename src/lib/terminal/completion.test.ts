import { describe, expect, test } from 'bun:test';

import {
  acceptFirstWord,
  describeSuggestion,
  getAutosuggestion,
  getCompletion,
  longestCommonPrefix,
} from './completion';

describe('longestCommonPrefix', () => {
  test('returns the shared prefix', () => {
    expect(longestCommonPrefix(['topology', 'theme'])).toBe('t');
    expect(longestCommonPrefix(['open work', 'open profile'])).toBe('open ');
  });

  test('handles one and zero items', () => {
    expect(longestCommonPrefix(['solo'])).toBe('solo');
    expect(longestCommonPrefix([])).toBe('');
  });
});

describe('getCompletion', () => {
  test('keeps every match for an ambiguous command', () => {
    expect(getCompletion('t')).toEqual({
      matches: ['topology', 'theme'],
      lcp: 't',
      ambiguous: true,
    });
  });

  test('returns one match without ambiguity', () => {
    expect(getCompletion('to').matches).toEqual(['topology']);
    expect(getCompletion('to').ambiguous).toBe(false);
  });

  test('deduplicates matches', () => {
    const { matches } = getCompletion('open ');
    expect(new Set(matches).size).toBe(matches.length);
  });
});

describe('getAutosuggestion', () => {
  test('prefers the most recent history entry', () => {
    expect(getAutosuggestion('op', ['open work nocap-ai', 'open profile'])).toEqual({
      value: 'open profile',
      suffix: 'en profile',
      source: 'history',
    });
  });

  test('falls back to the registry', () => {
    expect(getAutosuggestion('to', [])).toEqual({
      value: 'topology',
      suffix: 'pology',
      source: 'completion',
    });
  });

  test('has nothing to add when the input already matches', () => {
    expect(getAutosuggestion('topology', [])).toBeNull();
  });
});

describe('acceptFirstWord', () => {
  test('accepts only the first suggested word', () => {
    expect(acceptFirstWord('open w', 'open work nocap-ai')).toBe('open work ');
  });
});

describe('describeSuggestion', () => {
  test('resolves a full line back to its command description', () => {
    expect(describeSuggestion('topology nocap')).toBe('Architecture diagram');
  });

  test('hides easter-egg commands from the menu', () => {
    expect(describeSuggestion('sudo hire-me')).toBeUndefined();
  });

  test('has nothing for an unknown command', () => {
    expect(describeSuggestion('nope')).toBeUndefined();
  });
});
