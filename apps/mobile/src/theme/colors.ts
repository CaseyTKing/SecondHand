/**
 * Mirrors Figma variables "SecondHand / Color". Names match Figma 1:1
 * (slash → camelCase group). Change in Figma first, then here.
 */
export const colors = {
  bg: {
    default: '#ffffff',
    surface: '#f4f4f2',
    inverse: '#111111',
  },
  text: {
    primary: '#111111',
    secondary: '#6e6e6e',
    onInverse: '#ffffff',
    accent: '#1f6f4a',
  },
  border: {
    default: '#e6e6e3',
  },
  /**
   * Not yet a Figma variable: baked into the inactive tab-bar icon strokes.
   * Inactive icons always sit beside a text label, so they don't need 3:1 contrast on their own.
   */
  icon: {
    active: '#111111',
    inactive: '#9a9a9a',
  },
} as const;

export type Colors = typeof colors;
