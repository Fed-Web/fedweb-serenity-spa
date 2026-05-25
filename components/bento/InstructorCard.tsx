'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

export type Instructor = {
  name: string;
  discipline: string;
  bio: string;
  photo: string;
  yearsExperience: number;
  href?: string;
};

type InstructorCardProps = {
  instructor?: Instructor;
  className?: string;
};

const DEFAULT_INSTRUCTOR: Instructor = {
  name: 'Inês Moreira',
  discipline: 'Lead Therapist · Ritual Care',
  bio: 'Twelve years of practice between Lisbon, Bali, and Stockholm. Trained in Lomi Lomi, Thai medical massage, and craniosacral therapy.',
  photo:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80',
  yearsExperience: 12,
  href: '#team',
};

export function InstructorCard({
  instructor = DEFAULT_INSTRUCTOR,
  className = '',
}: InstructorCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -2 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] bg-charcoal text-cream/90 shadow-[0_30px_60px_-30px_rgb(10_8_20_/_0.55)] ring-1 ring-white/[0.06] transition-shadow duration-500 hover:shadow-[0_40px_80px_-30px_rgb(10_8_20_/_0.65)] hover:ring-white/[0.12] ${className}`}
    >
      {/* Subtle lavender wash on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(80%_60%_at_80%_0%,oklch(0.62_0.12_285_/_0.35)_0%,transparent_60%)]"
      />
      {/* Soft grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08] mix-blend-overlay [background-image:radial-gradient(rgb(255_255_255)_0.6px,transparent_0.6px)] [background-size:3px_3px]"
      />

      {/* Photo */}
      <div className="relative aspect-[5/4] w-full overflow-hidden">
        <Image
          src={instructor.photo}
          alt={`Portrait of ${instructor.name}`}
          fill
          sizes="(min-width: 1024px) 28rem, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <div
          aria-hidden
          className="absolute inset-0 [background:linear-gradient(180deg,transparent_50%,rgb(20_18_30/_0.6)_100%)]"
        />
        <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-cream/80 ring-1 ring-white/15 backdrop-blur-md">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-orange-soft" />
          Now teaching
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-5 p-7 sm:p-8">
        <header>
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-cream/45">
            Featured instructor
          </p>
          <h3 className="mt-2 font-display text-[1.55rem] leading-tight tracking-[-0.018em] text-cream sm:text-[1.75rem]">
            {instructor.name}
          </h3>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-cream/55">
            {instructor.discipline}
          </p>
        </header>

        <p className="text-pretty text-sm leading-relaxed text-cream/65">
          {instructor.bio}
        </p>

        <footer className="mt-auto flex items-end justify-between gap-4 pt-2">
          <div>
            <div className="font-display text-3xl leading-none tabular-nums text-cream">
              {instructor.yearsExperience}
              <span className="ml-0.5 text-base text-cream/45">yrs</span>
            </div>
            <div className="mt-2 text-[10px] uppercase tracking-[0.28em] text-cream/40">
              In practice
            </div>
          </div>

          {instructor.href && (
            <Link
              href={instructor.href}
              aria-label={`Read more about ${instructor.name}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-charcoal transition-transform duration-300 hover:scale-[1.06] hover:bg-orange-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-soft focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4 -rotate-45"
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
          )}
        </footer>
      </div>
    </motion.article>
  );
}
