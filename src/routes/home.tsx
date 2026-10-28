import { createFileRoute } from '@tanstack/react-router';
import { domAnimation, LazyMotion } from 'motion/react';

import Hero from '#/components/Hero';
import Works from '#/components/Works';

export const Route = createFileRoute('/home')({
  component: Home,
});

function Home() {
  return (
    <main className="w-full">
      <LazyMotion features={domAnimation}>
        <Hero />
        <Works />
      </LazyMotion>
    </main>
  );
}
