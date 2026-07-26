import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Compose class names, with later Tailwind utilities winning over earlier conflicting ones
 * (so `cn('p-2', condition && 'p-4')` yields a single, correct padding).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
