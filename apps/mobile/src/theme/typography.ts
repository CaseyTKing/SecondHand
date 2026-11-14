import type { TextStyle } from 'react-native';

/** Inter weights loaded in src/app/_layout.tsx. */
export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

type TypeToken = Required<Pick<TextStyle, 'fontFamily' | 'fontSize' | 'lineHeight'>>;

/**
 * type/display|title|body|label|caption per docs/02_SDLC.md, with the
 * variants the Figma screens actually use. Sizes taken from Figma screen 01.
 * Line heights are Inter's "normal" (~1.21×) rounded to the 2pt grid.
 */
export const type = {
  /** Screen titles — "SecondHand", "Search" */
  display: { fontFamily: fontFamily.bold, fontSize: 28, lineHeight: 34 },
  /** Section headers — "Your scenes" */
  title: { fontFamily: fontFamily.bold, fontSize: 18, lineHeight: 22 },
  /** Card price, list rows */
  bodyStrong: { fontFamily: fontFamily.semibold, fontSize: 15, lineHeight: 18 },
  /** Header links — "See all" */
  bodyMedium: { fontFamily: fontFamily.medium, fontSize: 15, lineHeight: 18 },
  body: { fontFamily: fontFamily.regular, fontSize: 15, lineHeight: 20 },
  /** Card meta — "Arket · M · Good" */
  bodySm: { fontFamily: fontFamily.regular, fontSize: 13, lineHeight: 16 },
  /** Buttons */
  label: { fontFamily: fontFamily.semibold, fontSize: 16, lineHeight: 20 },
  /** Chips */
  labelSm: { fontFamily: fontFamily.medium, fontSize: 14, lineHeight: 18 },
  /** Card totals, secondary meta */
  caption: { fontFamily: fontFamily.regular, fontSize: 12, lineHeight: 16 },
  /** Tags — "✓ Measured" */
  micro: { fontFamily: fontFamily.medium, fontSize: 11, lineHeight: 14 },
  /** Tab bar labels */
  tab: { fontFamily: fontFamily.medium, fontSize: 10, lineHeight: 12 },
} as const satisfies Record<string, TypeToken>;

export type TypeName = keyof typeof type;
