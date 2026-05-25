'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useId } from 'react';

type CurveTextProps = {
  /** The text rendered along the curve. */
  text: string;
  /** SVG path `d` attribute. Coordinates are in viewBox user units. */
  d: string;
  /** SVG viewBox. Tune width/height to match your `d`. */
  viewBox?: string;
  /** Position along path (0–100%) where text is anchored. */
  startOffset?: string | number;
  /** Font size in viewBox user units (scales with the SVG). */
  fontSize?: number;
  /** Letter spacing (CSS value) applied to the text. */
  letterSpacing?: string;
  /** Wrapper className — control width/height with utilities. */
  className?: string;
  /** className on the SVG <text> element (color, font, weight). */
  textClassName?: string;
  /** Render the curve stroke alongside the text. */
  showStroke?: boolean;
  /** Stroke width in viewBox user units. */
  strokeWidth?: number;
  /** Animation start delay (s). */
  delay?: number;
  /** Path-draw duration (s). */
  duration?: number;
  /** If provided, exposes the SVG as an image with this label. Otherwise decorative. */
  ariaLabel?: string;
};

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

export function CurveText({
  text,
  d,
  viewBox = '0 0 800 180',
  startOffset = '50%',
  fontSize = 24,
  letterSpacing = '0.32em',
  className = '',
  textClassName = '',
  showStroke = false,
  strokeWidth = 1.1,
  delay = 0.2,
  duration = 1.4,
  ariaLabel,
}: CurveTextProps) {
  const reduce = useReducedMotion();
  // useId returns ":r0:" on server; sanitize for SVG id usage.
  const rawId = useId();
  const pathId = `curve-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // Cascade: text appears once the path is mostly drawn.
  const textAppearAt = delay + duration * 0.55;
  const offset = typeof startOffset === 'number' ? `${startOffset}%` : startOffset;

  return (
    <div
      className={`relative h-full w-full ${className}`}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      <svg
        viewBox={viewBox}
        // `meet` keeps curve aspect intact across breakpoints (no weird stretch).
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full overflow-visible"
        focusable="false"
      >
        <defs>
          <path id={pathId} d={d} fill="none" />
        </defs>

        {showStroke && (
          <motion.path
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            // Keeps stroke visually constant when SVG is scaled.
            vectorEffect="non-scaling-stroke"
            initial={
              reduce
                ? { pathLength: 1, opacity: 0.35 }
                : { pathLength: 0, opacity: 0 }
            }
            animate={{ pathLength: 1, opacity: 0.35 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    pathLength: { duration, ease: ORGANIC_EASE, delay },
                    opacity: { duration: 0.4, delay },
                  }
            }
          />
        )}

        <motion.g
          initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 0.7, delay: textAppearAt, ease: ORGANIC_EASE }
          }
        >
          <text
            fill="currentColor"
            fontSize={fontSize}
            letterSpacing={letterSpacing}
            className={textClassName}
          >
            <textPath
              href={`#${pathId}`}
              startOffset={offset}
              textAnchor="middle"
              dominantBaseline="middle"
              method="align"
              spacing="auto"
            >
              {text}
            </textPath>
          </text>
        </motion.g>
      </svg>
    </div>
  );
}
