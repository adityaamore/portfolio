import type { CSSProperties } from 'react';

/** Inline custom property for the MotionController stagger. */
export function revealDelay(ms: number): CSSProperties {
  return { '--reveal-delay': `${ms}ms` } as CSSProperties;
}
