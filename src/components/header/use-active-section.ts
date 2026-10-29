import { useEffect, useRef, useState } from 'react';

const SECTION_IDS = ['work', 'about', 'playground', 'contact'] as const;

export type SectionId = (typeof SECTION_IDS)[number];

// Active zone is a thin band around the viewport middle: a section is active
// while it crosses that band (design.md 4.2).
const ROOT_MARGIN = '-40% 0px -55% 0px';

export function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);
  const prevRef = useRef<SectionId | null>(null);

  useEffect(() => {
    const intersecting = new Set<SectionId>();

    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;

    const syncHash = (id: SectionId | null) => {
      // replaceState keeps history clean; carry history.state so TanStack's
      // internal keys survive the swap.
      const url = id ?? window.location.pathname + window.location.search;
      window.history.replaceState(window.history.state, '', url);
    };

    const update = () => {
      const next: SectionId | null =
        SECTION_IDS.find((id) => intersecting.has(id)) ?? (atBottom() ? 'contact' : null);

      if (prevRef.current === next) return;
      prevRef.current = next;
      setActive(next);
      syncHash(next);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) intersecting.add(id);
          else intersecting.delete(id);
        }
        update();
      },
      { rootMargin: ROOT_MARGIN },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return active;
}
