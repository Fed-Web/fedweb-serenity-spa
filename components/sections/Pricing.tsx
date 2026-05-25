'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

export type PricingTier = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  href?: string;
  highlighted?: boolean;
};

type PricingProps = {
  tiers: PricingTier[];
  className?: string;
};

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

export function Pricing({ tiers, className = '' }: PricingProps) {
  return (
    <section
      id="visit"
      aria-labelledby="pricing-heading"
      className={`relative bg-cream-warm ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-ink/55">
            Visit
          </p>
          <h2
            id="pricing-heading"
            className="mt-4 font-display text-balance leading-[0.98] tracking-[-0.025em] text-charcoal text-[clamp(2.25rem,5vw,3.75rem)]"
          >
            Three ways to{' '}
            <span className="font-light italic text-lavender-deep">
              keep coming back.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink/65">
            Drop in for a single ritual, build the practice into your month, or
            shape a longer arrangement with our concierge team.
          </p>
        </div>

        {/* Tier cards */}
        <ul className="mt-16 grid grid-cols-1 gap-5 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {tiers.map((tier, i) => (
            <PricingCard key={tier.id} tier={tier} index={i} />
          ))}
        </ul>

        {/* Fine print */}
        <p className="mt-10 text-center text-xs uppercase tracking-[0.22em] text-ink/45">
          All amounts include VAT · Cancel anytime · Quiet rooms by reservation
        </p>
      </div>
    </section>
  );
}

function PricingCard({ tier, index }: { tier: PricingTier; index: number }) {
  const reduce = useReducedMotion();
  const isDark = !!tier.highlighted;

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.7,
        delay: reduce ? 0 : index * 0.08,
        ease: ORGANIC_EASE,
      }}
      className="list-none"
    >
      <article
        className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] p-8 ring-1 transition-[box-shadow,transform] duration-500 hover:-translate-y-0.5 sm:p-10 ${
          isDark
            ? 'bg-charcoal text-cream/90 ring-white/[0.08] hover:shadow-[0_40px_80px_-30px_rgb(10_8_20_/_0.55)] hover:ring-white/[0.16]'
            : 'bg-cream text-ink ring-ink/[0.07] hover:shadow-[0_30px_60px_-30px_rgb(60_40_20/0.18)] hover:ring-ink/[0.12]'
        }`}
      >
        {/* Highlighted accent: lavender wash */}
        {isDark && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(80%_60%_at_80%_0%,oklch(0.62_0.12_285_/_0.32)_0%,transparent_60%)]"
          />
        )}

        <header className="flex items-center justify-between gap-3">
          <h3
            className={`font-display text-base font-medium tracking-[-0.005em] ${
              isDark ? 'text-cream' : 'text-charcoal'
            }`}
          >
            {tier.name}
          </h3>
          {isDark && (
            <span className="rounded-full bg-orange-soft/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-charcoal">
              Most chosen
            </span>
          )}
        </header>

        <p
          className={`mt-2 max-w-[26ch] text-sm leading-relaxed ${
            isDark ? 'text-cream/65' : 'text-ink/60'
          }`}
        >
          {tier.tagline}
        </p>

        <div className="mt-8 flex items-baseline gap-2">
          <span
            className={`font-display text-[3.25rem] leading-none tracking-[-0.02em] tabular-nums ${
              isDark ? 'text-cream' : 'text-charcoal'
            }`}
          >
            {tier.price}
          </span>
          <span
            className={`text-sm ${isDark ? 'text-cream/55' : 'text-ink/55'}`}
          >
            {tier.period}
          </span>
        </div>

        <hr
          aria-hidden
          className={`my-8 border-t ${
            isDark ? 'border-white/10' : 'border-ink/[0.08]'
          }`}
        />

        <ul className="space-y-3.5 text-sm leading-relaxed">
          {tier.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                fill="none"
                className={`mt-1 h-3.5 w-3.5 shrink-0 ${
                  isDark ? 'text-orange-soft' : 'text-lavender-deep'
                }`}
              >
                <path
                  d="M3 8.5l3 3 7-7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className={isDark ? 'text-cream/80' : 'text-ink/75'}>
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-10">
          <Link
            href={tier.href ?? '#booking'}
            aria-label={`${tier.cta} for the ${tier.name} option`}
            className={`group/cta inline-flex w-full items-center justify-between gap-2 rounded-full px-6 py-4 text-sm font-medium transition-[transform,background-color] duration-300 hover:scale-[1.01] active:scale-[0.99] focus:outline-none ${
              isDark
                ? 'bg-cream text-charcoal hover:bg-orange-soft focus-visible:ring-2 focus-visible:ring-orange-soft focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal'
                : 'bg-charcoal text-cream hover:bg-ink focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-cream'
            }`}
          >
            {tier.cta}
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1"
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
        </div>
      </article>
    </motion.li>
  );
}
