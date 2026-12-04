import {
  m,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';

import { useContent } from '#/components/ContentProvider';
import { sectionsById } from '#/data/sections';
import { FRAME_EXIT_SHARE } from '#/lib/frame-collapse';
import { cn } from '#/lib/utils';

import { WorkCard } from './WorksCard';

export default function Works() {
  const { featuredProjects } = useContent();
  const workCount = featuredProjects.length;
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const reduce = useReducedMotion();
  // Motion allowed: the section pins at every screen width and scroll drives
  // the accordion. Reduced motion: natural flow, taps and keys set directly.
  const pinActive = !reduce;

  // Entry progress drives the frame-collapse clip while the section scrolls in.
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

  // Pinned progress spans exactly the pin: 0 when the track top reaches the
  // viewport top, 1 when its bottom leaves. Each third owns one open panel —
  // the entry progress above is already saturated (1) by then and must not
  // drive the panels.
  const { scrollYProgress: pinProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const [openIndex, setOpenIndex] = useState(0);

  useMotionValueEvent(pinProgress, 'change', (value) => {
    if (!pinActive || workCount === 0) return;
    const next = Math.min(workCount - 1, Math.floor(value * workCount));
    setOpenIndex(next);
  });

  // Clicks glide to the segment's midpoint; the scroll listener then settles
  // the state — scroll stays the single source of truth. Reduced motion:
  // direct state set.
  const select = (index: number) => {
    if (!pinActive) {
      setOpenIndex(index);
      return;
    }
    const track = trackRef.current;
    if (!track || workCount === 0) return;
    const total = track.offsetHeight - window.innerHeight;
    const top =
      track.getBoundingClientRect().top +
      window.scrollY +
      ((index + 0.5) / workCount) * total;
    window.scrollTo({ top });
  };

  // Arrow keys move the open panel, wrapping at both ends (design.md 4.2).
  // In drive mode the glide carries the panel; focus stays put.
  const move = (from: number, step: 1 | -1) => {
    if (workCount === 0) return;
    const next = (from + step + workCount) % workCount;
    if (pinActive) {
      select(next);
      return;
    }
    setOpenIndex(next);
    buttonRefs.current[next]?.focus();
  };

  return (
    // The work section is the navbar's target anchor per sitemap §2. While
    // pinned the anchor must land exactly at the pin start: a scroll-mt gap
    // leaves the hero canvas visible above and partially consumes the first
    // segment.
    <section
      id={sectionsById.work.id}
      ref={sectionRef}
      className={cn('scroll-mt-24 bg-hero-canvas', pinActive && 'scroll-mt-0')}
    >
      {/* Tall track: 100svh per panel while pinned (motion-ok only) */}
      <div ref={trackRef} className="h-[300svh] motion-reduce:h-auto">
        <div className="sticky top-0 flex h-dvh flex-col justify-center motion-reduce:static motion-reduce:h-auto">
          <m.div
            style={reduce ? undefined : { clipPath }}
            className="flex min-h-dvh w-full flex-col justify-center bg-background px-4 py-0 motion-reduce:py-16 sm:px-6"
          >
            <div className="mx-auto flex h-dvh w-full max-w-7xl flex-col gap-2.5 pt-24 pb-4 motion-reduce:h-auto sm:gap-3 lg:h-[78svh] lg:flex-row lg:gap-8 lg:py-0">
              <h2
                className={cn(
                  'flex items-center justify-center rounded-2xl bg-accent lg:rounded-3xl',
                  'px-5 py-3 sm:py-3.5 lg:min-w-0 lg:flex-1 lg:basis-0 lg:justify-center lg:px-0 lg:py-0',
                )}
              >
                <span className="text-sm font-semibold lg:rotate-180 lg:[writing-mode:vertical-rl]">
                  Selected work
                </span>
              </h2>
              {featuredProjects.map((project, index) => (
                <WorkCard
                  key={project.title}
                  index={index}
                  title={project.title}
                  summary={project.summary}
                  opsNote={project.opsNote}
                  role={project.role}
                  tags={project.tags}
                  href={project.href}
                  hrefKind={project.hrefKind}
                  demoHref={project.demoHref}
                  thumbnail={project.thumbnail ?? ''}
                  thumbnailFit={project.thumbnailFit}
                  open={openIndex === index}
                  onSelect={() => select(index)}
                  onArrow={(step) => move(index, step)}
                  buttonRef={(element) => {
                    buttonRefs.current[index] = element;
                  }}
                />
              ))}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
