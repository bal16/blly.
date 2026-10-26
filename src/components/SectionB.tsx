import { useRef } from "react";
import { m, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";

import { FRAME_EXIT_SHARE } from "./frame-collapse";

// SECTION B masih placeholder. Ia ikut choreography frame hero: pas sticky hero lepas,
// B masuk dari bawah viewport dengan inset samping yang nilainya sama persis dengan
// sisa frame hero, lalu keduanya larut bersamaan sampai full-bleed. Silhouette
// satu-lembar: tanpa radius, tanpa inset vertikal.
export default function SectionB() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });
  // bp=0 saat B menyentuh tepi bawah viewport — bertepatan dengan titik lepas sticky hero.
  // Masa keluar sticky selalu tepat 100sv, jadi range [0, FRAME_EXIT_SHARE] selalu
  // selesai di scroll yang sama dengan fase frame hero, apa pun tinggi section hero.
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
        <div className="mx-auto w-full max-w-7xl">SECTION B</div>
      </m.div>
    </section>
  );
}
