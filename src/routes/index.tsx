import { createFileRoute } from '@tanstack/react-router';
import { domAnimation, LazyMotion } from 'motion/react';

import About from '#/components/About';
import Contact from '#/components/Contact';
import Hero from '#/components/Hero';
import PlaygroundTeaser from '#/components/PlaygroundTeaser';
import Works from '#/components/Works';

export const Route = createFileRoute('/')({
  component: Home,
});

function Home() {
  return (
    <main className="w-full">
      <LazyMotion features={domAnimation}>
        <Hero />
        <Works />
        <About />
        <PlaygroundTeaser />
        <Contact />
      </LazyMotion>
    </main>
  );
}
