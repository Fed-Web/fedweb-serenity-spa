'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { CurveText } from '@/components/primitives/CurveText';
import { Logo } from '@/components/layout/Logo';

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

const COLUMNS = [
  {
    title: 'Visit',
    items: [
      { label: 'Studio I — Old Town', href: '#visit' },
      { label: 'Studio II — Garden Pavilion', href: '#visit' },
      { label: 'Hours & Directions', href: '#visit' },
    ],
  },
  {
    title: 'Care',
    items: [
      { label: 'Rituals', href: '#rituals' },
      { label: 'Workshops', href: '#workshops' },
      { label: 'Membership', href: '#visit' },
    ],
  },
  {
    title: 'Connect',
    items: [
      { label: 'Instagram', href: '#' },
      { label: 'Spotify', href: '#' },
      { label: 'Newsletter archive', href: '#' },
    ],
  },
];

export function Footer() {
  const reduce = useReducedMotion();

  return (
    <footer
      aria-labelledby="footer-heading"
      className="relative isolate overflow-hidden bg-charcoal text-cream/85"
    >
      {/* Atmospheric gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(60%_50%_at_15%_0%,oklch(0.62_0.12_285_/_0.32)_0%,transparent_60%),radial-gradient(50%_40%_at_95%_100%,oklch(0.78_0.16_55_/_0.18)_0%,transparent_60%)]"
      />

      {/* Curve text band */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-[clamp(3rem,7vw,5rem)] max-w-6xl text-cream/15"
      >
        <CurveText
          text="rest is a practice — visit serenity spa"
          d="M40,150 C220,10 580,10 760,150"
          viewBox="0 0 800 180"
          fontSize={26}
          letterSpacing="0.5em"
          textClassName="uppercase font-sans font-medium"
          showStroke={false}
          delay={0}
          duration={0.001}
        />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pt-24 pb-10 sm:px-8 sm:pt-32 lg:px-12 lg:pt-40 lg:pb-14">
        {/* Newsletter */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: ORGANIC_EASE }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12"
        >
          <div className="lg:col-span-7">
            <h2
              id="footer-heading"
              className="max-w-[18ch] font-display text-balance leading-[0.98] tracking-[-0.025em] text-cream text-[clamp(2.25rem,5.2vw,4.25rem)]"
            >
              A quieter letter,{' '}
              <span className="font-light italic text-lavender">
                once a month.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-pretty text-cream/65">
              Notes from the studio: new rituals, seasonal workshops, and the
              occasional reading recommendation. No noise.
            </p>
          </div>

          <form
            aria-label="Subscribe to the Serenity newsletter"
            onSubmit={(e) => e.preventDefault()}
            className="lg:col-span-5"
          >
            <label
              htmlFor="newsletter-email"
              className="sr-only"
            >
              Email address
            </label>
            <div className="group flex items-center gap-2 rounded-full bg-white/[0.06] p-1.5 ring-1 ring-white/10 backdrop-blur-sm transition-colors duration-300 focus-within:ring-orange-soft/60 hover:bg-white/[0.08]">
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@quietinbox.com"
                className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-charcoal transition-[transform,background-color] duration-300 hover:scale-[1.02] hover:bg-orange-soft active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-soft focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
              >
                Subscribe
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-3.5 w-3.5"
                >
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <p className="mt-3 px-2 text-[11px] uppercase tracking-[0.22em] text-cream/40">
              Unsubscribe in one click. We will never share your address.
            </p>
          </form>
        </motion.div>

        <hr aria-hidden className="my-16 border-t border-white/[0.08]" />

        {/* Columns */}
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 sm:gap-8">
          <div className="col-span-2 sm:col-span-1">
            <Logo inverted />
            <address className="not-italic mt-5 text-sm leading-relaxed text-cream/60">
              17 Stenkullavägen
              <br />
              SE-114 33 Stockholm
              <br />
              <a
                href="mailto:hello@serenity.spa"
                className="mt-2 inline-block underline-offset-4 transition-colors hover:text-cream hover:underline"
              >
                hello@serenity.spa
              </a>
            </address>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-[10px] font-medium uppercase tracking-[0.32em] text-cream/45">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-cream/75 transition-colors duration-200 hover:text-cream"
                    >
                      <span
                        aria-hidden
                        className="h-px w-3 bg-cream/30 transition-[width,background-color] duration-300 group-hover:w-5"
                      />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom row */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-cream/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Serenity Spa. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 uppercase tracking-[0.22em]">
            <li>
              <Link href="#" className="transition-colors hover:text-cream">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="#" className="transition-colors hover:text-cream">
                Terms
              </Link>
            </li>
            <li>
              <Link href="#" className="transition-colors hover:text-cream">
                Accessibility
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
