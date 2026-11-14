import { ActivityIndicator, Pressable, StyleSheet, type PressableProps } from 'react-native';

import { colors, minTouchTarget, radius, space } from '@/theme';

import { Text } from './Text';

export interface ButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  label: string;
  /** Figma "Kind": Primary = main CTA (black), Secondary = neutral action. */
  kind?: 'primary' | 'secondary';
  loading?: boolean;
  /** Stretch to fill the row (action bars). */
  block?: boolean;
}

export function Button({
  label,
  kind = 'primary',
  loading = false,
  disabled,
  block = false,
  accessibilityLabel,
  ...rest
}: ButtonProps) {
  const isPrimary = kind === 'primary';
  const inactive = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!inactive, busy: loading }}
      disabled={inactive}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        block && styles.block,
        pressed && styles.pressed,
        inactive && styles.inactive,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.text.onInverse : colors.text.primary} />
      ) : (
        <Text variant="label" color={isPrimary ? 'onInverse' : 'primary'} numberOfLines={1}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: Math.max(48, minTouchTarget),
    paddingHorizontal: space[5],
    paddingVertical: space[3],
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: colors.bg.inverse },
  secondary: { backgroundColor: colors.bg.surface },
  block: { flex: 1 },
  pressed: { opacity: 0.8 },
  inactive: { opacity: 0.4 },
});
