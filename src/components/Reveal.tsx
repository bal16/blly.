import { m, useReducedMotion } from 'motion/react';

import type { ReactNode } from 'react';

// Fade-up masuk viewport sekali (pola PlaygroundTeaser): elemen berikutnya
// mengikuti 60-90ms di belakangnya lewat prop `delay`; delay global di-capped
// di pemanggil. motion-reduce: tampil langsung tanpa animasi, konten tetap
// utuh (anggaran gerak design.md §6).
export default function Reveal({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </m.div>
  );
}
