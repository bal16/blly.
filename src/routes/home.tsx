import { createFileRoute } from "@tanstack/react-router";
import { LazyMotion, domAnimation } from "motion/react";

import Hero from "#/components/Hero";
import SectionB from "#/components/SectionB";

export const Route = createFileRoute("/home")({
  component: Home,
});

function Home() {
  return (
    <main className="w-full">
      {/* py12 */}
      {/* HERO */}
      <LazyMotion features={domAnimation}>
        <Hero />
        <SectionB />
      </LazyMotion>
    </main>
  );
}
