/**
 * 4pt scale: space/1–8 per docs/02_SDLC.md. Not yet in Figma — add it there to match.
 */
export const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
} as const;

/** Screen side gutter used on every Figma screen. */
export const gutter = space[4];

/** Minimum touch target (Apple HIG / WCAG 2.5.8). */
export const minTouchTarget = 44;

export const radius = {
  /** Measured tag */
  sm: 6,
  /** Listing card photo */
  md: 10,
  /** Buttons, scene cards, panels */
  lg: 12,
  /** Chips, avatars */
  full: 999,
} as const;
