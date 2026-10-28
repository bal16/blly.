import {
  m,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef } from 'react';

import { FRAME_EXIT_SHARE } from '#/lib/frame-collapse';

import { WorkCard } from './WorksCard';

export default function Works() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start start'],
  });
  const exit = useTransform(scrollYProgress, [0, FRAME_EXIT_SHARE], [1, 0]);
  const clipPath = useMotionTemplate`inset(
    0
    calc(${exit} * var(--hero-frame-inset))
    0
    calc(${exit} * var(--hero-frame-inset))
  )`;
  return (
    // id="work": target anchor navbar per sitemap §2; scroll-mt mengimbangi island navbar
    <section id="work" ref={sectionRef} className="min-h-svh scroll-mt-24 bg-hero-canvas">
      <m.div
        style={reduce ? undefined : { clipPath }}
        className="flex min-h-svh w-full flex-col bg-background px-6 py-16 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex h-[80svh] w-full max-w-7xl flex-col gap-3 sm:h-auto sm:flex-row sm:gap-8">
          <WorkCard />
          <WorkCard />
          <WorkCard />
          <WorkCard open />
        </div>
      </m.div>
    </section>
  );
}
