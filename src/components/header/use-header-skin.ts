import { useRouterState } from '@tanstack/react-router';
import { useEffect, useState } from 'react';

import type { HeaderSkin } from './variants';

// 0.5 ≈ 50sv: scroll point where the hero frame is fully flat — island afterwards.
const ISLAND_AT = 0.5;

// Shell applies only to the framed landing: it fuses with the hero canvas,
// which other routes don't have — they stay pill (island) at all times.
const FRAMED_PATH = '/';

export function useHeaderSkin(): HeaderSkin {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Exact match, not a prefix test: home now lives at '/', so startsWith('/')
  // would frame EVERY route — including plain pages with no canvas.
  const onFramedPage = pathname === FRAMED_PATH;
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    const update = () => setScrolledPast(window.scrollY > window.innerHeight * ISLAND_AT);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return !onFramedPage || scrolledPast ? 'island' : 'shell';
}
