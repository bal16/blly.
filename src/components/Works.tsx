import {
  m,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { projects } from '#/data/projects';
import { FRAME_EXIT_SHARE } from '#/lib/frame-collapse';
import { cn } from '#/lib/utils';

import { WorkCard } from './WorksCard';

const WORK_COUNT = projects.length;
const SM_QUERY = '(min-width: 640px)';

// Mobile (no pinned track): the open panel is the card whose centre crosses
// this viewport band. Taps glide the card to the band so scroll stays the
// single source of truth, mirroring the desktop pinned glide.
const OPEN_BAND_SV = 0.4;

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export default function Works() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery(SM_QUERY);
  // Desktop + motion allowed: the section pins and scroll drives the accordion.
  const driveActive = isDesktop && !reduce;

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
  // viewport top, 1 when its bottom leaves. Each quarter owns one open panel —
  // the entry progress above is already saturated (1) by then and must not
  // drive the panels.
  const { scrollYProgress: pinProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const [openIndex, setOpenIndex] = useState(0);

  // Mobile proximity drive — desktop keeps the pinned useScroll drive above.
  useEffect(() => {
    if (driveActive || reduce) return;
    const triggers = buttonRefs.current.filter((element) => element !== null);
    if (triggers.length === 0) return;

    const update = () => {
      const bandY = window.innerHeight * OPEN_BAND_SV;
      let nearest = 0;
      let best = Infinity;
      triggers.forEach((element, index) => {
        const centre = element.getBoundingClientRect().top + element.offsetHeight / 2;
        const distance = Math.abs(centre - bandY);
        if (distance < best) {
          best = distance;
          nearest = index;
        }
      });
      setOpenIndex(nearest);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [driveActive, reduce]);

  useMotionValueEvent(pinProgress, 'change', (value) => {
    if (!driveActive) return;
    const next = Math.min(WORK_COUNT - 1, Math.floor(value * WORK_COUNT));
    setOpenIndex(next);
  });

  // Clicks glide the card to its segment midpoint (desktop pin) or to the
  // focus band (mobile); the scroll listener then settles the state — scroll
  // stays the single source of truth. Reduced motion: direct state.
  const select = (index: number) => {
    if (driveActive) {
      const track = trackRef.current;
      if (!track) return;
      const total = track.offsetHeight - window.innerHeight;
      const top =
        track.getBoundingClientRect().top +
        window.scrollY +
        ((index + 0.5) / WORK_COUNT) * total;
      window.scrollTo({ top });
      return;
    }

    const button = buttonRefs.current[index];
    if (reduce || !button) {
      setOpenIndex(index);
      return;
    }
    const centre =
      button.getBoundingClientRect().top + button.offsetHeight / 2 + window.scrollY;
    window.scrollTo({
      top: centre - window.innerHeight * OPEN_BAND_SV,
      behavior: 'smooth',
    });
  };

  // Arrow keys move the open panel, wrapping at both ends (design.md 4.2).
  // In drive mode the glide carries the panel; focus stays put.
  const move = (from: number, step: 1 | -1) => {
    const next = (from + step + WORK_COUNT) % WORK_COUNT;
    if (driveActive) {
      select(next);
      return;
    }
    setOpenIndex(next);
    buttonRefs.current[next]?.focus();
  };

  return (
    // id="work": target anchor navbar per sitemap §2. In drive mode the anchor
    // must land exactly at the pin start: a scroll-mt gap leaves the hero
    // canvas visible above and partially consumes the first segment.
    <section
      id="work"
      ref={sectionRef}
      className={cn('scroll-mt-24 bg-hero-canvas', driveActive && 'sm:scroll-mt-0')}
    >
      {/* Tall track: 100svh per panel while pinned (desktop, motion-ok only) */}
      <div ref={trackRef} className="sm:h-[400svh] motion-reduce:sm:h-auto">
        <div className="sm:sticky sm:top-0 sm:flex sm:h-svh sm:flex-col sm:justify-center motion-reduce:sm:h-auto">
          <m.div
            style={reduce ? undefined : { clipPath }}
            className="flex min-h-svh w-full flex-col justify-center bg-background px-6 py-16 sm:h-svh sm:py-0"
          >
            <div className="mx-auto flex h-[80svh] w-full max-w-7xl flex-col gap-3 sm:h-[78svh] sm:flex-row sm:gap-8 motion-reduce:sm:h-auto">
              <h2
                className={cn(
                  'flex items-center justify-center rounded-3xl bg-accent',
                  'px-5 py-4 sm:min-w-0 sm:flex-1 sm:basis-0 sm:justify-center sm:px-0 sm:py-0',
                )}
              >
                <span className="text-sm font-semibold tracking-widest uppercase sm:rotate-180 sm:[writing-mode:vertical-rl]">
                  Selected Work
                </span>
              </h2>
              {projects.map((project, index) => (
                <WorkCard
                  key={project.title}
                  index={index}
                  title={project.title}
                  summary={project.summary}
                  role={project.role}
                  tags={project.tags}
                  href={project.href}
                  thumbnail={project.thumbnail}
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
