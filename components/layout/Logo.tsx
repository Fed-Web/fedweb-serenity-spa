import Link from 'next/link';

type LogoProps = {
  className?: string;
  /** When true, label uses cream (for dark surfaces). */
  inverted?: boolean;
};

/**
 * Brand mark: a small organic arch picking up the hero curve motif,
 * paired with the "Serenity" wordmark in the display family.
 */
export function Logo({ className = '', inverted = false }: LogoProps) {
  const labelColor = inverted ? 'text-cream' : 'text-charcoal';
  const dotColor = inverted ? 'fill-orange-soft' : 'fill-lavender-deep';

  return (
    <Link
      href="/"
      aria-label="Serenity Spa — home"
      className={`group inline-flex items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${className}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 36 24"
        className="h-5 w-7 shrink-0"
        fill="none"
      >
        <path
          d="M2 18 C8 4, 28 4, 34 18"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 ${labelColor}`}
        />
        <circle cx="18" cy="20" r="1.6" className={dotColor} />
      </svg>
      <span
        className={`font-display text-[1.05rem] font-medium tracking-[-0.015em] ${labelColor}`}
      >
        Serenity
        <span className="ml-1 align-super text-[0.55em] font-normal uppercase tracking-[0.32em] text-current/55">
          spa
        </span>
      </span>
    </Link>
  );
}
