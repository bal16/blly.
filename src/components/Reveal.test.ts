import { describe, expect, test } from 'bun:test';

import {
  calculateStaggerDelay,
  DEFAULT_STAGGER_MAX,
  DEFAULT_STAGGER_STEP,
} from '#/components/Reveal';

describe('calculateStaggerDelay', () => {
  test('starts at zero with default baseDelay and index 0', () => {
    expect(calculateStaggerDelay({ index: 0 })).toBe(0);
  });

  test('increments delay linearly per index by step', () => {
    expect(calculateStaggerDelay({ index: 1 })).toBe(DEFAULT_STAGGER_STEP);
    expect(calculateStaggerDelay({ index: 2 })).toBe(DEFAULT_STAGGER_STEP * 2);
    expect(calculateStaggerDelay({ index: 5, step: 0.05 })).toBe(0.25);
  });

  test('caps delay at maxDelay regardless of how high index grows', () => {
    expect(calculateStaggerDelay({ index: 20 })).toBe(DEFAULT_STAGGER_MAX);
    expect(calculateStaggerDelay({ index: 100 })).toBe(DEFAULT_STAGGER_MAX);
    expect(calculateStaggerDelay({ index: 10, maxDelay: 0.25 })).toBe(0.25);
  });

  test('incorporates baseDelay offset before applying steps and cap', () => {
    expect(calculateStaggerDelay({ index: 0, baseDelay: 0.12 })).toBe(0.12);
    expect(calculateStaggerDelay({ index: 1, baseDelay: 0.12, step: 0.06 })).toBe(0.18);
    expect(calculateStaggerDelay({ index: 2, baseDelay: 0.12, step: 0.06 })).toBe(0.24);
    expect(calculateStaggerDelay({ index: 10, baseDelay: 0.12, maxDelay: 0.3 })).toBe(
      0.3,
    );
  });

  test('safely clamps negative index to 0', () => {
    expect(calculateStaggerDelay({ index: -5 })).toBe(0);
  });
});
