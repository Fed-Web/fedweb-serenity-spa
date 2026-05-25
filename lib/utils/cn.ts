import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS class names safely.
 *
 * Combines `clsx` (for conditional class composition) with `tailwind-merge`
 * (which de-duplicates conflicting Tailwind utilities so the last one wins).
 *
 * @example
 *   cn('px-2 py-1', isActive && 'bg-primary', 'px-4')
 *   // => 'py-1 bg-primary px-4'
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
