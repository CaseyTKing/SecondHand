import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, gutter, space } from '@/theme';

import { Text } from './Text';

interface ScreenProps {
  title: string;
  /** Right side of the header, e.g. a link. */
  headerRight?: ReactNode;
  /** Set false for screens that manage their own scrolling (lists). */
  scroll?: boolean;
  children: ReactNode;
}

/** Standard screen: safe area, 16pt gutter, display title (Figma "Header"). */
export function Screen({ title, headerRight, scroll = true, children }: ScreenProps) {
  const header = (
    <View style={styles.header}>
      <Text variant="display" accessibilityRole="header" numberOfLines={1} style={styles.title}>
        {title}
      </Text>
      {headerRight}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.content}>
          {header}
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, styles.fill]}>
          {header}
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg.default },
  content: {
    paddingHorizontal: gutter,
    paddingTop: space[2],
    paddingBottom: space[6],
    gap: space[4],
  },
  fill: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space[3],
  },
  title: { flexShrink: 1 },
});
