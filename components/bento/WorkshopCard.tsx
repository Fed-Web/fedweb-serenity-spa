'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

export type Workshop = {
  title: string;
  date: string; // e.g., "Sat, June 14"
  time: string; // e.g., "08:30 — 10:30"
  location: string;
  seats: number;
  href?: string;
  tag?: string;
};

type WorkshopCardProps = {
  workshop?: Workshop;
  className?: string;
};

const DEFAULT_WORKSHOP: Workshop = {
  title: 'Cedar Sound & Breath',
  date: 'Sat, June 14',
  time: '08:30 — 10:30',
  location: 'Studio II · Quiet Room',
  seats: 8,
  href: '#workshops',
  tag: 'Limited',
};

export function WorkshopCard({
  workshop = DEFAULT_WORKSHOP,
  className = '',
}: WorkshopCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -2 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] p-7 ring-1 ring-orange-soft/30 transition-shadow duration-500 sm:p-8 [background:linear-gradient(160deg,oklch(0.92_0.06_55_/_0.95)_0%,oklch(0.96_0.03_60_/_0.92)_60%,oklch(0.97_0.02_70_/_0.9)_100%)] hover:shadow-[0_30px_60px_-30px_oklch(0.7_0.14_55_/_0.45)] hover:ring-orange-soft/50 ${className}`}
    >
      {/* Subtle hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px -z-10 rounded-[2rem] opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(60%_60%_at_100%_0%,oklch(0.78_0.16_55_/_0.35)_0%,transparent_70%)]"
      />

      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-charcoal/55">
            Upcoming workshop
          </p>
          <h3 className="mt-2 max-w-[16ch] font-display text-[1.55rem] leading-[1.05] tracking-[-0.02em] text-charcoal sm:text-[1.85rem]">
            {workshop.title}
          </h3>
        </div>
        {workshop.tag && (
          <span className="shrink-0 rounded-full bg-charcoal px-3 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-cream">
            {workshop.tag}
          </span>
        )}
      </header>

      {/* Detail rows */}
      <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 text-sm">
        <Row icon={<CalendarIcon />} label="Date" value={workshop.date} />
        <Row icon={<ClockIcon />} label="Time" value={workshop.time} />
        <Row
          icon={<PinIcon />}
          label="Studio"
          value={workshop.location}
          className="col-span-2"
        />
      </dl>

      <footer className="mt-auto flex items-end justify-between gap-4 pt-8">
        <div>
          <div className="font-display text-3xl leading-none tabular-nums text-charcoal">
            {workshop.seats}
            <span className="ml-1 text-base text-charcoal/45">seats</span>
          </div>
          <div className="mt-2 text-[10px] uppercase tracking-[0.28em] text-charcoal/45">
            Remaining
          </div>
        </div>

        {workshop.href && (
          <Link
            href={workshop.href}
            aria-label={`Reserve a seat for ${workshop.title}`}
            className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-cream transition-[transform,background-color] duration-300 hover:scale-[1.02] hover:bg-ink active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-orange-soft"
          >
            Reserve
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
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
    </motion.article>
  );
}

function Row({
  icon,
  label,
  value,
  className = '',
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.28em] text-charcoal/50">
        <span aria-hidden className="text-charcoal/40">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="mt-1.5 font-display text-base leading-snug text-charcoal">
        {value}
      </dd>
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="14"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M3.5 10h17M8 3.5v3M16 3.5v3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
      <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M12 7.5V12l3 2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
      <path
        d="M12 21s7-6.2 7-11.25A7 7 0 1 0 5 9.75C5 14.8 12 21 12 21z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
