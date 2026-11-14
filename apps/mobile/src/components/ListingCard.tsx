import { Image, type ImageSource } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { formatPence, type PriceBreakdown } from '@secondhand/shared';

import { colors, minTouchTarget, radius, space } from '@/theme';

import { Text } from './Text';

const HEART_SIZE = 20;
const HEART_INSET = 10;
const heartIcon = require('../../assets/icons/heart.svg') as ImageSource;

export interface ListingCardProps {
  title: string;
  /** e.g. "Arket · M · Good" */
  meta: string;
  /** All-in price from the shared fee module — never a hand-built string. */
  price: PriceBreakdown;
  photo?: ImageSource | null;
  measured?: boolean;
  saved?: boolean;
  onPress?: () => void;
  onToggleSave?: () => void;
}

/**
 * Feed/search grid card. Shows the item price and the all-in total the buyer pays.
 * Width comes from the parent (two-column grid); photo keeps Figma's 172×215 ratio.
 */
export function ListingCard({
  title,
  meta,
  price,
  photo,
  measured = false,
  saved = false,
  onPress,
  onToggleSave,
}: ListingCardProps) {
  const item = formatPence(price.itemPence);
  const total = formatPence(price.totalPence);
  const totalLabel = price.postagePence === null ? `${total} incl. fee` : `${total} total`;

  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${title}. ${meta}. ${item}, ${totalLabel}${measured ? '. Measured' : ''}`}
        onPress={onPress}
        style={({ pressed }) => [styles.body, pressed && styles.pressed]}
      >
        <View style={styles.photo}>
          {photo ? (
            <Image source={photo} style={StyleSheet.absoluteFill} contentFit="cover" />
          ) : null}
          {measured ? (
            <View style={styles.tag}>
              <Text variant="micro" color="accent">
                ✓ Measured
              </Text>
            </View>
          ) : null}
        </View>
        <Text variant="bodyStrong" numberOfLines={1}>
          {item}
        </Text>
        <Text variant="bodySm" color="secondary" numberOfLines={1}>
          {meta}
        </Text>
        <Text variant="caption" color="secondary" numberOfLines={1}>
          {totalLabel}
        </Text>
      </Pressable>
      {/* Sibling, not nested, so VoiceOver reaches it as its own button. */}
      {onToggleSave ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved ? `Remove ${title} from saved` : `Save ${title}`}
          accessibilityState={{ selected: saved }}
          onPress={onToggleSave}
          style={styles.save}
        >
          <Image source={heartIcon} style={styles.heart} tintColor={colors.icon.active} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1 },
  body: { gap: space[1] },
  pressed: { opacity: 0.85 },
  photo: {
    aspectRatio: 172 / 215,
    borderRadius: radius.md,
    backgroundColor: colors.bg.surface,
    overflow: 'hidden',
  },
  save: {
    position: 'absolute',
    // Figma: 20pt heart inset 10pt from the photo corner, centred in a 44pt target.
    top: HEART_INSET - (minTouchTarget - HEART_SIZE) / 2,
    right: HEART_INSET - (minTouchTarget - HEART_SIZE) / 2,
    width: minTouchTarget,
    height: minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: { width: HEART_SIZE, height: HEART_SIZE },
  tag: {
    position: 'absolute',
    left: space[2],
    bottom: space[2],
    paddingHorizontal: space[2],
    paddingVertical: space[1],
    borderRadius: radius.sm,
    backgroundColor: colors.bg.default,
  },
});
