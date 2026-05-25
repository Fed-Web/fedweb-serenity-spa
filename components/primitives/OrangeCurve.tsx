'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useId } from 'react';

type OrangeCurveProps = {
  className?: string;
  /** Animation start delay (s). */
  delay?: number;
};

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Decorative organic curve used as a background ornament behind
 * the testimonial panel. Three stacked layers:
 *   1. A soft, blurred gradient blob — the ambient halo.
 *   2. A wide orange stroke filtered through `feGaussianBlur` —
 *      the glowing "ribbon".
 *   3. A crisp 2px stroke on top — the visible curve line.
 *
 * Always decorative: aria-hidden + pointer-events disabled.
 */
export function OrangeCurve({ className = '', delay = 0.1 }: OrangeCurveProps) {
  const reduce = useReducedMotion();
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  return (
    <svg
      viewBox="0 0 600 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={`grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-orange-soft)" stopOpacity="0.55" />
          <stop offset="55%" stopColor="var(--color-orange-soft)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--color-orange-soft)" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={`stroke-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-orange-soft)" stopOpacity="0" />
          <stop offset="40%" stopColor="var(--color-orange-soft)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--color-orange-soft)" stopOpacity="0.2" />
        </linearGradient>

        <filter id={`glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ambient blob — large, blurred, low opacity */}
      <motion.path
        d="M-40,300 C90,180 220,420 360,260 C470,135 560,260 640,170 L640,460 L-40,460 Z"
        fill={`url(#grad-${uid})`}
        initial={reduce ? { opacity: 0.7 } : { opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={
          reduce ? { duration: 0 } : { duration: 1.2, delay, ease: ORGANIC_EASE }
        }
        style={{ filter: 'blur(28px)' }}
      />

      {/* Soft glow stroke (the visible "ribbon") */}
      <motion.path
        d="M-20,330 C110,210 220,360 340,250 C440,160 520,250 620,190"
        fill="none"
        stroke={`url(#stroke-${uid})`}
        strokeWidth="42"
        strokeLinecap="round"
        filter={`url(#glow-${uid})`}
        opacity="0.55"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 1.6, delay: delay + 0.1, ease: ORGANIC_EASE }
        }
      />

      {/* Crisp accent stroke on top of the glow */}
      <motion.path
        d="M-20,330 C110,210 220,360 340,250 C440,160 520,250 620,190"
        fill="none"
        stroke="var(--color-orange-soft)"
        strokeWidth="2.25"
        strokeLinecap="round"
        opacity="0.85"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 1.8, delay: delay + 0.25, ease: ORGANIC_EASE }
        }
      />
    </svg>
  );
}
