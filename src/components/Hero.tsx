import {
  m,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef } from 'react';

import Dither from '#/components/Dither';
import HeroPrompt from '#/components/HeroPrompt';
import { Button } from '#/components/ui/button';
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
      <div className="sticky top-0 h-dvh overflow-clip bg-hero-canvas">
        <m.div
          style={reduce ? undefined : { clipPath }}
          className="relative flex h-dvh w-full flex-col justify-center bg-background px-8 py-16 hero-frame sm:px-18 sm:py-24"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Dither
              waveSpeed={0.04}
              waveFrequency={3}
              waveAmplitude={0.3}
              waveColor="#89b4fa"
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
            <div className="grid gap-3 text-left lg:grid-cols-[auto_minmax(0,1fr)] lg:items-baseline lg:gap-x-12">
              <p className="text-xl font-medium sm:text-2xl">
                {'Software developer · Cloud & DevOps Engineer'}
              </p>
              <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground lg:justify-self-end lg:text-right">
                {'I build software, then figure out how to ship and run it reliably.'}
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button nativeButton={false} render={<a href="#work">View work</a>} />
              <Button
                variant="outline"
                nativeButton={false}
                render={
                  <a
                    href="https://drive.google.com/file/d/1-QtAX7uj7m_er9vM5R76zCD3G5Oep7sw/view?usp=sharing"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View resume
                  </a>
                }
                className="backdrop-blur-2xl transition hover:backdrop-blur-none"
              />
            </div>
            <HeroPrompt />
          </div>
        </m.div>
      </div>
    </section>
  );
}
