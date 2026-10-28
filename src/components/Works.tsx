import {
  m,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef } from 'react';

import { FRAME_EXIT_SHARE } from '#/lib/frame-collapse';
import { cn } from '#/lib/utils';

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
    <section ref={sectionRef} className="min-h-svh bg-hero-canvas">
      <m.div
        style={reduce ? undefined : { clipPath }}
        className="flex min-h-svh w-full flex-col bg-background px-6 py-16 sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex h-[80svh] w-full max-w-7xl flex-col gap-3 sm:h-auto sm:flex-row sm:gap-8">
          <Card />
          <Card />
          <Card />
          <Card open />
        </div>
      </m.div>
    </section>
  );
}

type CardProps = { open?: boolean };

const Card = ({ open = false }: CardProps) => (
  <div
    aria-expanded={open}
    className={cn(
      'min-h-0 min-w-0 flex-1 basis-0 overflow-hidden rounded-3xl bg-accent p-5 text-center',
      'transition-[flex-grow] duration-300 ease-out motion-reduce:transition-none',
      'sm:min-h-[75svh]',
      open && 'flex-18 sm:flex-12',
    )}
  >
    a
  </div>
);
