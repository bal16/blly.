import { RiArrowUpLine } from '@remixicon/react';
import { useEffect, useState } from 'react';

import { cn } from '#/lib/utils';

export default function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo(0, 0)}
      aria-hidden={!visible}
      aria-label="Back to top"
      className={cn(
        'fixed right-6 bottom-6 z-40 size-11 rounded-full border border-border bg-background/80 px-3 py-2 text-foreground backdrop-blur-sm',
        'cursor-pointer transition-opacity duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground',
        visible ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
      )}
    >
      <RiArrowUpLine aria-hidden="true" className="size-5 shrink-0" />
    </button>
  );
}
