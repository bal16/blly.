import {
  m,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef } from 'react';

import Dither from '#/components/Dither';
import { Button } from '#/components/ui/button';
import { skills } from '#/data/skills';
import { FRAME_EXIT_SHARE, RELEASE } from '#/lib/frame-collapse';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bottom = useTransform(scrollYProgress, [0, 0.75 * RELEASE], [1, 0]);
  const frame = useTransform(
    scrollYProgress,
    [RELEASE, RELEASE + FRAME_EXIT_SHARE * (1 - RELEASE)],
    [1, 0],
  );
  const clipPath = useMotionTemplate`inset(
    calc(${frame} * var(--hero-frame-inset))
    calc(${frame} * var(--hero-frame-inset))
    calc(${bottom} * var(--hero-frame-inset))
    calc(${frame} * var(--hero-frame-inset))
    round
    calc(${frame} * var(--hero-frame-radius))
    calc(${frame} * var(--hero-frame-radius))
    calc(${bottom} * var(--hero-frame-radius))
    calc(${bottom} * var(--hero-frame-radius))
  )`;
  return (
    <section ref={heroRef} className="relative h-[150svh] bg-hero-canvas">
      <div className="sticky top-0 h-svh overflow-clip bg-hero-canvas">
        <m.div
          style={reduce ? undefined : { clipPath }}
          className="relative flex h-svh w-full flex-col justify-center bg-background px-6 py-16 hero-frame sm:px-10 sm:py-24"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Dither
              waveSpeed={0.04}
              waveFrequency={3}
              waveAmplitude={0.3}
              waveColor="#8b9bb4"
              backgroundColor="transparent"
              colorNum={2}
              pixelSize={4}
              ditherMode="bayer"
              scale={1}
              contrast={1}
              brightness={0}
              disableAnimation={reduce === true}
              enableMouseInteraction
              mouseEffect="reveal"
              mouseRadius={0.5}
              mouseStrength={1}
              trail={0.5}
              clickRipple={false}
              intro={false}
              className="opacity-[0.3] dark:opacity-[0.15]"
            />
          </div>
          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <p className="mb-2 text-base text-muted-foreground">{"Hi! I'm"}</p>
            <h1 className="mb-6 font-display text-hero text-foreground">
              {'Ahmad Hamid Balya'}
            </h1>
            {/* Role dan positioning berdampingan di lebar >= sm: band di
                bawah nama terisi oleh konten, bukan satu deret kecil. */}
            <div className="grid gap-3 text-left sm:grid-cols-[auto_minmax(0,1fr)] sm:items-baseline sm:gap-x-12">
              <p className="text-xl font-medium sm:text-2xl">
                {'Software developer · Cloud & DevOps Engineer'}
              </p>
              <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground sm:justify-self-end sm:text-right">
                {'I build software, then figure out how to ship and run it reliably.'}
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button nativeButton={false} render={<a href="#work">View work</a>} />
              <Button
                variant="outline"
                nativeButton={false}
                render={<a href="/resume">Get resume</a>}
                className="backdrop-blur-2xl transition hover:backdrop-blur-none"
              />
            </div>
          </div>
          <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-4 border-t border-border/60 px-6 py-5 text-sm text-muted-foreground sm:px-10">
            {/* Status dari data: dot moss (design.md §2) + baris "Learning"
                dari skills.currently — konten nyata, bukan dekorasi. Sembunyi di
                mobile agar bar tetap ringkas. */}
            <span className="flex items-center gap-2 text-foreground">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-moss motion-safe:animate-pulse"
              />
              {'Open to work'}
            </span>
            <span
              aria-hidden={skills.currently ? undefined : 'true'}
              className="hidden min-w-0 truncate lg:inline"
            >
              {skills.currently ? `Learning: ${skills.currently.join(' · ')}` : ''}
            </span>
            <a
              href="https://github.com/bal16"
              target="_blank"
              rel="noreferrer"
              className="shrink-0 transition-colors hover:text-foreground"
            >
              {'github.com/bal16'}
            </a>
          </div>
        </m.div>
      </div>
    </section>
  );
}
