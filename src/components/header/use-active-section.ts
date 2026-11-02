import { useEffect, useState } from 'react';

import { type SectionId, sections } from '#/data/sections';
import { resolveActiveSection, type SectionMeasurement } from '#/lib/active-section';

export function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    let frame = 0;

    const compute = () => {
      frame = 0;
      const scrollY = window.scrollY;

      const measured: SectionMeasurement[] = [];
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        measured.push({ id, top: el.getBoundingClientRect().top + scrollY });
      }

      setActive(
        resolveActiveSection({
          sections,
          measured,
          scrollY,
          viewportHeight: window.innerHeight,
          maxScroll: document.documentElement.scrollHeight - window.innerHeight,
        }),
      );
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
