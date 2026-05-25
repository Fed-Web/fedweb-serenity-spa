'use client';

import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { OrangeCurve } from '@/components/primitives/OrangeCurve';

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating?: number;
};

type TestimonialPanelProps = {
  testimonials: Testimonial[];
  /** Auto-cycle interval in ms. Set 0 to disable. */
  autoPlayMs?: number;
  className?: string;
};

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'amelia',
    name: 'Amelia Torres',
    role: 'Architect, Lisbon',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=3&w=256&h=256&q=80',
    quote:
      'I came in for a 60-minute ritual and left feeling like I had taken a small holiday. The lighting, the scent, the silence — every detail is considered.',
    rating: 5,
  },
];

export function TestimonialPanel({
  testimonials = DEFAULT_TESTIMONIALS,
  autoPlayMs = 6500,
  className = '',
}: TestimonialPanelProps) {
  const reduce = useReducedMotion();
  const headingId = useId();

  const safeList = testimonials.length ? testimonials : DEFAULT_TESTIMONIALS;
  const [activeId, setActiveId] = useState(safeList[0].id);
  const [isPaused, setIsPaused] = useState(false);

  const active = useMemo(
    () => safeList.find((t) => t.id === activeId) ?? safeList[0],
    [safeList, activeId],
  );
  const activeIndex = safeList.findIndex((t) => t.id === active.id);

  const tablistRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const goTo = useCallback(
    (index: number, opts: { focus?: boolean } = {}) => {
      const len = safeList.length;
      const next = ((index % len) + len) % len;
      setActiveId(safeList[next].id);
      if (opts.focus) {
        // Defer to next tick so the focused element is the updated tab.
        requestAnimationFrame(() => buttonsRef.current[next]?.focus());
      }
    },
    [safeList],
  );

  // Auto-rotate. Pauses on hover/focus, on tab hidden, and when reduced motion is on.
  useEffect(() => {
    if (reduce || autoPlayMs <= 0 || isPaused) return;
    const id = window.setInterval(() => {
      setActiveId((current) => {
        const i = safeList.findIndex((t) => t.id === current);
        const next = (i + 1) % safeList.length;
        return safeList[next].id;
      });
    }, autoPlayMs);
    return () => window.clearInterval(id);
  }, [reduce, autoPlayMs, isPaused, safeList]);

  useEffect(() => {
    const onVisibility = () => setIsPaused(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Roving tabindex keyboard model (W3C tabs pattern).
  const onTablistKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const len = safeList.length;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        goTo(activeIndex + 1, { focus: true });
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        goTo(activeIndex - 1, { focus: true });
        break;
      case 'Home':
        e.preventDefault();
        goTo(0, { focus: true });
        break;
      case 'End':
        e.preventDefault();
        goTo(len - 1, { focus: true });
        break;
    }
  };

  return (
    <article
      aria-labelledby={headingId}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        // Resume only when focus actually leaves the panel.
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      className={`relative isolate overflow-hidden rounded-[2rem] bg-cream p-7 shadow-[0_1px_0_rgb(0_0_0_/_0.04),0_24px_60px_-30px_rgb(60_40_20_/_0.18)] ring-1 ring-ink/[0.06] sm:p-9 lg:p-10 ${className}`}
    >
      {/* Decorative orange ribbon */}
      <OrangeCurve className="-z-10" />

      {/* Soft cream wash so text remains crisp over the glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(120%_80%_at_30%_20%,rgb(255_255_255/_0.85)_0%,rgb(255_255_255/_0.4)_45%,transparent_75%)]"
      />

      {/* Header row */}
      <header className="flex items-center justify-between gap-4">
        <h3
          id={headingId}
          className="text-[11px] font-medium uppercase tracking-[0.32em] text-ink/55"
        >
          What guests are saying
        </h3>
        <span
          aria-hidden
          className="hidden items-center gap-1.5 text-[11px] uppercase tracking-[0.28em] text-ink/45 sm:inline-flex"
        >
          <span className="tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <span>/</span>
          <span className="tabular-nums">
            {String(safeList.length).padStart(2, '0')}
          </span>
        </span>
      </header>

      {/* Quote — animated swap */}
      <div
        // Polite region so screen readers announce the new quote on switch.
        aria-live="polite"
        aria-atomic="true"
        className="relative mt-7 min-h-[12rem] sm:min-h-[13rem]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={active.id}
            initial={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, y: 10, filter: 'blur(10px)' }
            }
            animate={
              reduce
                ? { opacity: 1 }
                : { opacity: 1, y: 0, filter: 'blur(0px)' }
            }
            exit={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, y: -8, filter: 'blur(10px)' }
            }
            transition={{
              duration: reduce ? 0 : 0.45,
              ease: ORGANIC_EASE,
            }}
            className="flex h-full flex-col"
          >
            <svg
              aria-hidden
              viewBox="0 0 28 22"
              className="h-5 w-5 text-orange-soft"
              fill="currentColor"
            >
              <path d="M10.5 22H0V11.5C0 5.149 4.149 0 10.5 0v4.4C6.65 4.4 4.4 6.65 4.4 10.5h6.1V22zm17.5 0H17.5V11.5C17.5 5.149 21.649 0 28 0v4.4c-3.85 0-6.1 2.25-6.1 6.1H28V22z" />
            </svg>

            <blockquote className="mt-4 font-display text-[1.35rem] leading-snug tracking-[-0.012em] text-charcoal sm:text-[1.6rem]">
              <p className="text-pretty">{active.quote}</p>
            </blockquote>

            <figcaption className="mt-auto flex items-center justify-between pt-6">
              <div>
                <div className="font-display text-base font-medium text-charcoal">
                  {active.name}
                </div>
                <div className="text-xs uppercase tracking-[0.22em] text-ink/55">
                  {active.role}
                </div>
              </div>
              {typeof active.rating === 'number' && (
                <div
                  className="flex items-center gap-1 text-orange-soft"
                  aria-label={`Rated ${active.rating} out of 5`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      aria-hidden
                      viewBox="0 0 20 20"
                      className={`h-3.5 w-3.5 ${
                        i < (active.rating ?? 0) ? 'opacity-100' : 'opacity-20'
                      }`}
                      fill="currentColor"
                    >
                      <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L10 14.77 4.8 17.5l.99-5.78L1.58 7.62l5.82-.85L10 1.5z" />
                    </svg>
                  ))}
                </div>
              )}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* Avatar tablist */}
      <div
        ref={tablistRef}
        role="tablist"
        aria-label="Choose a guest testimonial"
        onKeyDown={onTablistKeyDown}
        className="mt-8 flex items-center gap-3 sm:gap-4"
      >
        {safeList.map((t, i) => {
          const isActive = t.id === active.id;
          return (
            <motion.button
              key={t.id}
              ref={(el) => {
                buttonsRef.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`testimonial-tab-${t.id}`}
              aria-selected={isActive}
              aria-controls={`testimonial-panel-${t.id}`}
              aria-label={`Read testimonial from ${t.name}, ${t.role}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => goTo(i)}
              whileTap={reduce ? undefined : { scale: 0.94 }}
              animate={reduce ? undefined : { scale: isActive ? 1.08 : 1 }}
              transition={{
                type: 'spring',
                stiffness: 380,
                damping: 26,
              }}
              className={`relative shrink-0 rounded-full outline-none transition-[box-shadow,opacity] duration-300 focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
                isActive ? 'opacity-100' : 'opacity-55 hover:opacity-90'
              }`}
            >
              <span
                aria-hidden
                className={`absolute -inset-1 rounded-full ring-2 transition-opacity duration-300 ${
                  isActive
                    ? 'opacity-100 ring-lavender-deep'
                    : 'opacity-0 ring-transparent'
                }`}
              />
              <span className="relative block h-11 w-11 overflow-hidden rounded-full ring-1 ring-ink/10 sm:h-12 sm:w-12">
                <Image
                  src={t.avatar}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span className="sr-only" id={`testimonial-panel-${t.id}`}>
                {t.quote}
              </span>
            </motion.button>
          );
        })}

        {/* Progress bar — visualizes auto-rotate */}
        <div className="ml-auto hidden h-px w-24 overflow-hidden rounded-full bg-ink/10 sm:block">
          {!reduce && autoPlayMs > 0 && (
            <motion.div
              key={`${active.id}-${isPaused ? 'pause' : 'play'}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isPaused ? 0 : 1 }}
              transition={{
                duration: isPaused ? 0 : autoPlayMs / 1000,
                ease: 'linear',
              }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-charcoal/40"
            />
          )}
        </div>
      </div>
    </article>
  );
}
