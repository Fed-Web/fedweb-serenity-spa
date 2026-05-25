'use client';

import { Hero } from '@/components/sections/Hero';
import { TestimonialPanel } from '@/components/bento/TestimonialPanel';
import { InstructorCard } from '@/components/bento/InstructorCard';
import { WorkshopCard } from '@/components/bento/WorkshopCard';
import { testimonials } from '@/lib/data/testimonials';
import { featuredInstructor } from '@/lib/data/instructors';
import { featuredWorkshop } from '@/lib/data/workshops';

type BentoProps = {
  className?: string;
};

/**
 * Asymmetric 12-column bento.
 *
 * Mobile (<lg): everything stacks in a single column, in narrative order:
 *   Hero → Instructor → Workshop → Testimonial.
 *
 * Desktop (lg+): 12-col grid with two rows.
 *   Row 1 (auto, tall): Hero (cols 1–8, spans 2 rows) | Instructor (cols 9–12)
 *   Row 2 (auto, tall): Testimonial (cols 1–8)        | Workshop   (cols 9–12)
 *
 * The diagonal of dark (Instructor) ↔ warm (Workshop) balances visual weight
 * against the cream Hero and Testimonial on the opposite diagonal.
 */
export function Bento({ className = '' }: BentoProps) {
  return (
    <section
      aria-label="Serenity Spa overview"
      className={`relative bg-cream ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl px-5 pt-6 pb-24 sm:px-8 sm:pt-8 lg:px-12 lg:pt-10 lg:pb-32">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:auto-rows-[minmax(0,_1fr)] lg:gap-6">
          {/* Hero — anchor */}
          <div className="lg:col-span-8 lg:row-span-2">
            <div className="h-full overflow-hidden rounded-[2rem] ring-1 ring-ink/[0.06]">
              <Hero />
            </div>
          </div>

          {/* Instructor — top-right, charcoal */}
          <div className="lg:col-span-4">
            <InstructorCard instructor={featuredInstructor} className="h-full" />
          </div>

          {/* Workshop — mid-right, soft orange */}
          <div className="lg:col-span-4">
            <WorkshopCard workshop={featuredWorkshop} className="h-full" />
          </div>

          {/* Testimonial — bottom-left */}
          <div className="lg:col-span-8">
            <TestimonialPanel testimonials={testimonials} className="h-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
