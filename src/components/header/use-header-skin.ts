import { useRouterState } from '@tanstack/react-router';
import { useEffect, useState } from 'react';

import type { HeaderSkin } from './variants';

// 0.5 = 50sv, where the hero frame is fully flat — island takes over.
const ISLAND_AT = 0.5;

// Shell only on the framed landing: other routes have no hero canvas.
const FRAMED_PATH = '/';

export function useHeaderSkin(): HeaderSkin {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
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
