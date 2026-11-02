import type { SectionId } from '#/data/sections';

// Probe line sits at 45% of the viewport: the last section whose top has
// passed it is active. Nothing has passed it in the hero -> null (valid state).
// Highlight only — the URL is left alone; native anchor clicks own the hash.
const PROBE_RATIO = 0.45;

export type SectionMeasurement = {
  id: SectionId;
  /** Absolute document offset of the section's top edge. */
  top: number;
};

export type ActiveSectionInput = {
  /** Ordered section list; the tail entry wins at the bottom of the page. */
  sections: readonly { id: SectionId }[];
  /**
   * Measured section tops in document order. Elements that are not in the DOM
   * are simply absent; the resolver never guesses a missing position.
   */
  measured: readonly SectionMeasurement[];
  scrollY: number;
  viewportHeight: number;
  maxScroll: number;
};

export function resolveActiveSection({
  sections,
  measured,
  scrollY,
  viewportHeight,
  maxScroll,
}: ActiveSectionInput): SectionId | null {
  // At the very bottom the probe sits in the footer: short tail sections may
  // never reach it, so the last section takes over deterministically.
  if (scrollY >= maxScroll - 1) {
    return sections[sections.length - 1]?.id ?? null;
  }

  const probe = scrollY + viewportHeight * PROBE_RATIO;

  let active: SectionId | null = null;
  for (const { id, top } of measured) {
    if (top <= probe) active = id;
  }

  return active;
}
