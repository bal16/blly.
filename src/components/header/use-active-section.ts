import { useEffect, useRef, useState } from 'react';

const SECTION_IDS = ['work', 'about', 'playground', 'contact'] as const;

export type SectionId = (typeof SECTION_IDS)[number];

// Probe line sits at 45% of the viewport: the last section whose top has
// passed it is active. Nothing has passed it in the hero -> null (valid state).
const PROBE_RATIO = 0.45;

export function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);
  const prevRef = useRef<SectionId | null>(null);

  useEffect(() => {
    let frame = 0;

    const compute = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const probe = scrollY + window.innerHeight * PROBE_RATIO;

      let next: SectionId | null = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= probe) next = id;
      }

      // At the very bottom the probe sits in the footer: short tail sections
      // may never reach it, so the last section takes over deterministically.
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollY >= maxScroll - 1) next = SECTION_IDS[SECTION_IDS.length - 1];

      if (prevRef.current === next) return;
      prevRef.current = next;
      setActive(next);
      // replaceState keeps history clean; carry history.state so TanStack's
      // internal keys survive the swap. The '#' prefix is required — a bare
      // id resolves as a relative path and rewrites the pathname.
      const url = next ? `#${next}` : window.location.pathname + window.location.search;
      window.history.replaceState(window.history.state, '', url);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return active;
}
