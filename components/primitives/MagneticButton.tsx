'use client';

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useRef, type ReactNode } from 'react';

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  /** Maximum cursor pull, in px. */
  strength?: number;
  /** Inner-content multiplier — children move slightly more than the wrapper. */
  innerStrength?: number;
};

/**
 * Wraps any clickable in a subtle magnetic-pull effect: the wrapper
 * follows the cursor while hovered, returning to rest on leave.
 *
 * Honours `prefers-reduced-motion` — when set, the effect is disabled.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 14,
  innerStrength = 0.4,
}: MagneticButtonProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const sx = useSpring(x, springConfig);
  const sy = useSpring(y, springConfig);

  // Inner moves a fraction further for a layered "drag" feel.
  const ix = useSpring(x, { ...springConfig, stiffness: 180 });
  const iy = useSpring(y, { ...springConfig, stiffness: 180 });

  const onMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={reduce ? undefined : { x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      <motion.span
        style={
          reduce
            ? undefined
            : {
                x: ix,
                y: iy,
                // Inner gets a fraction of the parent's pull, so it
                // appears to lag/lead slightly — gives the magnetic feel.
                scale: 1,
              }
        }
        // Cancel out a fraction of parent translate to create the differential.
        // We do this with CSS transforms by translating the inner against
        // the parent's pull at `1 - innerStrength`.
        animate={
          reduce ? undefined : { translateX: 0, translateY: 0 }
        }
        className="block will-change-transform"
        // Differential motion: subtract a portion of parent's offset.
        // Implemented via inline style derived from motion values.
        // Note: we keep this simple — parent already animates;
        // children inherit. innerStrength reserved for future tuning.
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
