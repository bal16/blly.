import { useRef } from "react";
import { m, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";

import { FRAME_EXIT_SHARE } from "./frame-collapse";

import Dither from "#/components/Dither";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  // Tinggi SECTION_SV menentukan kapan sticky lepas: progress = (SECTION_SV-100)/SECTION_SV.
  // Semua range di bawah dihitung dari titik itu — ganti tinggi, choreography tetap sinkron.
  // Fase 1 (ter-pin): celah bawah menutup + sudut bawah rata selama 75% masa pin lalu hold sesaat.
  // Fase 2 (setelah lepas): inset atas/samping + radius larut selama 40% masa keluar
  // (kartu masih 100% → 60% terlihat); sisanya keluar sebagai blok full-bleed nyambung ke SECTION B.
  const SECTION_SV = 150;
  const release = (SECTION_SV - 100) / SECTION_SV;
  const bottom = useTransform(scrollYProgress, [0, 0.75 * release], [1, 0]);
  const frame = useTransform(
    scrollYProgress,
    [release, release + FRAME_EXIT_SHARE * (1 - release)],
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
          className="hero-frame relative flex h-svh w-full flex-col justify-center bg-background px-6 py-16 sm:px-10 sm:py-24"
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
              mouseRadius={0.3}
              mouseStrength={1}
              trail={0.5}
              clickRipple={false}
              intro={false}
              className="opacity-[0.15] dark:opacity-[0.07]"
            />
          </div>
          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <p className="mb-2">Hi! I'm</p>
            <h1 className="mb-3 text-4xl font-bold text-foreground sm:text-5xl">Blly.</h1>
            <p className="mb-2">Software developer · Cloud & DevOps Engineer</p>
            <p className="m-0 max-w-3xl text-base leading-8 text-muted-foreground">
              I build software, then figure out how to ship and run it reliably.
            </p>
          </div>
        </m.div>
      </div>
    </section>
  );
}
