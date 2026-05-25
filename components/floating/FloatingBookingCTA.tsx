'use client';

import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { useState } from 'react';

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

type FloatingBookingCTAProps = {
  /** Reveal threshold as a fraction of viewport height. */
  revealAfter?: number;
  href?: string;
};

/**
 * Subtle booking shortcut that fades in once the user has scrolled past
 * the hero. Stays out of the way on touch devices (slightly inset),
 * uses a circular pill on mobile and an expanded label on desktop.
 */
export function FloatingBookingCTA({
  revealAfter = 0.55,
  href = '#booking',
}: FloatingBookingCTAProps) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (v) => {
    if (typeof window === 'undefined') return;
    const threshold = window.innerHeight * revealAfter;
    setVisible(v > threshold);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="floating-booking"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.95 }}
          animate={
            reduce
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.95 }}
          transition={{ duration: 0.45, ease: ORGANIC_EASE }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-end px-4 pb-5 sm:px-6 sm:pb-6"
        >
          <Link
            href={href}
            aria-label="Reserve a ritual at Serenity Spa"
            className="group pointer-events-auto inline-flex items-center gap-3 rounded-full bg-charcoal py-3 pl-3 pr-4 text-sm font-medium text-cream shadow-[0_18px_40px_-12px_rgb(20_18_30/0.55)] ring-1 ring-white/10 transition-[transform,background-color,box-shadow] duration-300 hover:scale-[1.03] hover:bg-ink hover:shadow-[0_22px_50px_-12px_rgb(20_18_30/0.7)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-soft focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:pr-5"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-orange-soft text-charcoal">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="M7 4v3M17 4v3M4 10h16M5 6.5h14a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 19 20.5H5A1.5 1.5 0 0 1 3.5 19V8A1.5 1.5 0 0 1 5 6.5z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-[10px] uppercase tracking-[0.22em] text-cream/55">
                Reserve
              </span>
              <span className="font-display text-sm">A ritual</span>
            </span>
            <span className="font-display text-sm sm:hidden">Reserve</span>
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 -rotate-45 text-cream/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:rotate-0"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
