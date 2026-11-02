import { describe, expect, test } from 'bun:test';

import { sections } from '#/data/sections';
import { resolveActiveSection } from '#/lib/active-section';

// The probe sits at 45% of the viewport, so these fixtures use a viewport whose
// probe lands on a round number: 800 * 0.45 = 360.
const viewportHeight = 800;

describe('resolveActiveSection', () => {
  test('nothing has passed the probe in the hero', () => {
    const active = resolveActiveSection({
      sections,
      measured: [{ id: 'work', top: 900 }],
      scrollY: 0,
      viewportHeight,
      maxScroll: 4000,
    });

    expect(active).toBeNull();
  });

  test('a section whose top sits exactly on the probe is active', () => {
    const active = resolveActiveSection({
      sections,
      measured: [
        { id: 'work', top: 360 },
        { id: 'about', top: 1200 },
      ],
      scrollY: 0,
      viewportHeight,
      maxScroll: 4000,
    });

    expect(active).toBe('work');
  });

  test('an unmeasured section is skipped, not treated as zero', () => {
    const active = resolveActiveSection({
      sections,
      measured: [
        { id: 'work', top: 100 },
        { id: 'playground', top: 900 },
        { id: 'contact', top: 2000 },
      ],
      scrollY: 700,
      viewportHeight: 1000,
      maxScroll: 4000,
    });

    expect(active).toBe('playground');
  });

  test('the last section wins at the bottom even if it never reached the probe', () => {
    const active = resolveActiveSection({
      sections,
      measured: [{ id: 'work', top: 0 }],
      scrollY: 4000,
      viewportHeight,
      maxScroll: 4000,
    });

    expect(active).toBe('contact');
  });
});
