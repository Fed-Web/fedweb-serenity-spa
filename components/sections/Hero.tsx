'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { CurveText } from '@/components/primitives/CurveText';

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const at = (i: number) => ({
    duration: 0.8,
    delay: reduce ? 0 : 0.05 + i * 0.08,
    ease: ORGANIC_EASE,
  });

  const fadeUp = reduce
    ? { initial: false, animate: { opacity: 1, y: 0, filter: 'blur(0px)' } }
    : {
        initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
        animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
      };

  return (
    <section
      aria-labelledby="hero-headline"
      className="relative isolate flex h-full flex-col overflow-hidden bg-cream pt-20 pb-20 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
    >
      {/* Lavender halo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-[70vh] opacity-70 [background:radial-gradient(ellipse_50%_55%_at_50%_30%,var(--color-lavender)_0%,transparent_70%)]"
      />
      {/* Subtle grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-multiply [background-image:radial-gradient(rgb(0_0_0)_0.6px,transparent_0.6px)] [background-size:3px_3px]"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 text-center sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <motion.div
          {...fadeUp}
          transition={at(0)}
          className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-ink/60"
        >
          <span aria-hidden className="h-px w-8 bg-ink/30" />
          Serenity Spa
          <span aria-hidden className="h-px w-8 bg-ink/30" />
        </motion.div>

        {/* Curve tagline — the centerpiece, arching above the headline */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="relative mt-8 w-full text-lavender-deep sm:mt-12"
          style={{ height: 'clamp(3rem, 8vw, 5.25rem)' }}
        >
          <CurveText
            text="find stillness in motion"
            d="M40,150 C220,10 580,10 760,150"
            viewBox="0 0 800 180"
            fontSize={28}
            letterSpacing="0.42em"
            textClassName="uppercase font-sans font-medium"
            showStroke
            strokeWidth={1.1}
            delay={0.35}
            duration={1.4}
            ariaLabel="Find stillness in motion"
            className="mx-auto max-w-[44rem]"
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          id="hero-headline"
          {...fadeUp}
          transition={at(1)}
          className="mt-2 font-display text-balance font-medium leading-[0.92] tracking-[-0.035em] text-charcoal text-[clamp(2.5rem,8.5vw,6.75rem)]"
        >
          Slow rituals{' '}
          <span className="font-light italic text-lavender-deep">
            for fast lives.
          </span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          {...fadeUp}
          transition={at(3)}
          className="mt-7 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-ink/70 sm:mt-9 sm:text-base"
        >
          A modern wellness sanctuary blending nordic minimalism with time-honored
          ritual care — massage, sauna, sound, and quiet rooms, designed for the
          city you keep up with.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp}
          transition={at(4)}
          className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
        >
          <Link
            href="#booking"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-4 text-sm font-medium text-cream transition-[transform,background-color] duration-300 hover:scale-[1.02] hover:bg-ink active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
          >
            Reserve a ritual
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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

          <Link
            href="#services"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-transparent px-7 py-4 text-sm font-medium text-charcoal transition-colors duration-300 hover:bg-ink/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
          >
            Explore the studio
          </Link>
        </motion.div>

        {/* Press strip — quiet trust signal */}
        <motion.div
          {...fadeUp}
          transition={at(5)}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] uppercase tracking-[0.28em] text-ink/45"
        >
          <span>Condé Nast Traveler</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-ink/25" />
          <span>Monocle · 2024</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-ink/25" />
          <span>Kinfolk · Vol. 47</span>
        </motion.div>
      </div>
    </section>
  );
}
