import {
  m,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';

import { FRAME_EXIT_SHARE } from '#/lib/frame-collapse';

import { WorkCard } from './WorksCard';

const WORK_COUNT = 4;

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

  const [openIndex, setOpenIndex] = useState(0);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move the open panel and the focus together (design.md 4.2),
  // relative to the focused card, wrapping at both ends.
  const move = (from: number, step: 1 | -1) => {
    const next = (from + step + WORK_COUNT) % WORK_COUNT;
    setOpenIndex(next);
    buttonRefs.current[next]?.focus();
  };

  return (
    // id="work": target anchor navbar per sitemap §2; scroll-mt mengimbangi island navbar
    <section id="work" ref={sectionRef} className="min-h-svh scroll-mt-24 bg-hero-canvas">
      <m.div
        style={reduce ? undefined : { clipPath }}
        className="flex min-h-svh w-full flex-col bg-background px-6 py-16 sm:px-10 sm:py-24"
      >
        <h2 className="mb-6 text-xl font-semibold sm:mb-8 sm:text-2xl">Selected Work</h2>
        <div className="mx-auto flex h-[80svh] w-full max-w-7xl flex-col gap-3 sm:h-auto sm:flex-row sm:gap-8">
          {Array.from({ length: WORK_COUNT }, (_, index) => (
            <WorkCard
              key={index}
              index={index}
              open={openIndex === index}
              onSelect={() => setOpenIndex(index)}
              onArrow={(step) => move(index, step)}
              buttonRef={(element) => {
                buttonRefs.current[index] = element;
              }}
            />
          ))}
        </div>
      </m.div>
    </section>
  );
}
