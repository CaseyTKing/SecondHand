import { Pressable, StyleSheet, type PressableProps } from 'react-native';

import { colors, minTouchTarget, radius, space } from '@/theme';

import { Text } from './Text';

export interface ChipProps extends Omit<PressableProps, 'children' | 'style'> {
  label: string;
  /** Figma "State": Default | Selected. */
  selected?: boolean;
}

const VISUAL_HEIGHT = 34;
const hitSlopV = Math.ceil((minTouchTarget - VISUAL_HEIGHT) / 2);

/** Filter / segment chip. Visually 34pt; hit area extended to 44pt. */
export function Chip({ label, selected = false, accessibilityLabel, ...rest }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected }}
      hitSlop={{ top: hitSlopV, bottom: hitSlopV }}
      style={({ pressed }) => [
        styles.base,
        selected ? styles.selected : styles.default,
        pressed && styles.pressed,
      ]}
      {...rest}
    >
      <Text variant="labelSm" color={selected ? 'onInverse' : 'primary'} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: VISUAL_HEIGHT,
    paddingHorizontal: space[3] + 2, // Figma: 14
    paddingVertical: space[2],
    borderRadius: radius.full,
    borderWidth: StyleSheet.hairlineWidth * 2,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  default: { backgroundColor: colors.bg.default, borderColor: colors.border.default },
  selected: { backgroundColor: colors.bg.inverse, borderColor: colors.bg.inverse },
  pressed: { opacity: 0.8 },
});
