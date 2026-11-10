import { m, useReducedMotion } from 'motion/react';

import type { ReactNode } from 'react';

export const DEFAULT_STAGGER_STEP = 0.04;
export const DEFAULT_STAGGER_MAX = 0.4;

export type StaggerTimingOptions = {
  index: number;
  baseDelay?: number;
  step?: number;
  maxDelay?: number;
};

/**
 * Calculates a bounded stagger delay based on sequential item position.
 * Encapsulates step increments and caps so callers never hardcode timing bounds.
 */
export function calculateStaggerDelay({
  index,
  baseDelay = 0,
  step = DEFAULT_STAGGER_STEP,
  maxDelay = DEFAULT_STAGGER_MAX,
}: StaggerTimingOptions): number {
  const safeIndex = Math.max(0, index);
  const delay = baseDelay + safeIndex * step;
  return Number(Math.min(delay, maxDelay).toFixed(4));
}

export type RevealProps = {
  delay?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Block-level reveal for headers, summaries, and single callouts entering the viewport.
 */
export default function Reveal({ delay = 0, className, children }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export type RevealItemProps = {
  index: number;
  as?: 'li' | 'div';
  baseDelay?: number;
  step?: number;
  maxDelay?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Sequential item reveal for staggered lists and grids.
 * Handles reduced-motion accessibility and position-to-delay timing internally.
 */
export function RevealItem({
  index,
  as = 'li',
  baseDelay = 0,
  step = DEFAULT_STAGGER_STEP,
  maxDelay = DEFAULT_STAGGER_MAX,
  className,
  children,
}: RevealItemProps) {
  const reduce = useReducedMotion();
  const delay = calculateStaggerDelay({ index, baseDelay, step, maxDelay });

  if (reduce) {
    if (as === 'div') {
      return <div className={className}>{children}</div>;
    }
    return <li className={className}>{children}</li>;
  }

  const Tag = as === 'div' ? m.div : m.li;

  return (
    <Tag
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </Tag>
  );
}
