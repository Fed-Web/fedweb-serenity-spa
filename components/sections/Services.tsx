'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

export type Service = {
  id: string;
  number: string; // "01"
  title: string;
  description: string;
  duration: string;
  fromPrice: string;
  href?: string;
};

type ServicesProps = {
  services: Service[];
  className?: string;
};

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

export function Services({ services, className = '' }: ServicesProps) {
  return (
    <section
      id="rituals"
      aria-labelledby="services-heading"
      className={`relative bg-cream ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        {/* Heading row */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-ink/55">
              The rituals
            </p>
            <h2
              id="services-heading"
              className="mt-4 max-w-[14ch] font-display text-balance leading-[0.96] tracking-[-0.025em] text-charcoal text-[clamp(2.25rem,5.2vw,4.25rem)]"
            >
              Care, slowed down and{' '}
              <span className="font-light italic text-lavender-deep">
                considered.
              </span>
            </h2>
          </div>
          <p className="text-pretty text-base leading-relaxed text-ink/65 lg:col-span-5">
            Four rituals, each developed with our practitioners over the last
            decade. Choose one to mark a Tuesday, or build a quieter month
            around them.
          </p>
        </div>

        {/* Service grid */}
        <ul className="mt-14 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:mt-20">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const reduce = useReducedMotion();

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.7,
        delay: reduce ? 0 : (index % 2) * 0.08,
        ease: ORGANIC_EASE,
      }}
      className="list-none"
    >
      <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] bg-cream-warm p-7 ring-1 ring-ink/[0.06] transition-[box-shadow,transform] duration-500 hover:-translate-y-0.5 hover:shadow-[0_30px_60px_-30px_rgb(60_40_20/0.18)] hover:ring-ink/[0.1] sm:p-9">
        {/* Decorative arc on hover */}
        <svg
          aria-hidden
          viewBox="0 0 200 80"
          className="pointer-events-none absolute -right-6 -top-6 h-24 w-48 text-lavender-deep/20 transition-[opacity,transform] duration-700 group-hover:translate-x-1 group-hover:text-lavender-deep/40"
          fill="none"
        >
          <path
            d="M5 60 C40 8, 160 8, 195 60"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>

        <header className="flex items-start justify-between gap-6">
          <span className="font-display text-sm tabular-nums text-ink/45">
            {service.number}
          </span>
          <span className="rounded-full bg-ink/[0.06] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-ink/55">
            {service.duration}
          </span>
        </header>

        <h3 className="mt-8 font-display text-[1.85rem] leading-[1.05] tracking-[-0.02em] text-charcoal sm:text-[2.1rem]">
          {service.title}
        </h3>

        <p className="mt-4 max-w-[42ch] text-pretty text-[0.95rem] leading-relaxed text-ink/65">
          {service.description}
        </p>

        <footer className="mt-auto flex items-end justify-between gap-4 pt-10">
          <div>
            <div className="text-[10px] uppercase tracking-[0.28em] text-ink/45">
              Starts at
            </div>
            <div className="mt-1 font-display text-xl tabular-nums text-charcoal">
              {service.fromPrice}
            </div>
          </div>

          {service.href && (
            <Link
              href={service.href}
              aria-label={`Learn more about ${service.title}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-cream transition-[transform,background-color] duration-300 hover:scale-[1.06] hover:bg-lavender-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-cream-warm"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0"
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
      </article>
    </motion.li>
  );
}
