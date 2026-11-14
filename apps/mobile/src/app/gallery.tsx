import { Redirect } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { priceBreakdown, type FeeConfig } from '@secondhand/shared';

import { Button, Chip, ListingCard, Text } from '@/components';
import { colors, gutter, radius, space, type, type TypeName } from '@/theme';

/**
 * Dev-only component gallery. DEMO fee config — the real one is server-side.
 */
const DEMO_FEE: FeeConfig = { rateBps: 500, minimumPence: 0 };

export default function Gallery() {
  const [selected, setSelected] = useState('Levi’s');
  const [saved, setSaved] = useState(false);

  if (!__DEV__) return <Redirect href="/" />;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Section title="Colour">
        <View style={styles.swatches}>
          {Object.entries(colors).flatMap(([group, values]) =>
            Object.entries(values).map(([name, hex]) => (
              <View key={`${group}.${name}`} style={styles.swatch}>
                <View style={[styles.swatchColor, { backgroundColor: hex }]} />
                <Text variant="caption">{`${group}/${name}`}</Text>
                <Text variant="caption" color="secondary">
                  {hex}
                </Text>
              </View>
            )),
          )}
        </View>
      </Section>

      <Section title="Type">
        {(Object.keys(type) as TypeName[]).map((name) => (
          <Text key={name} variant={name}>
            {name} — Levi’s 501 £24.00
          </Text>
        ))}
      </Section>

      <Section title="Button">
        <View style={styles.row}>
          <Button label="Buy now" block />
          <Button label="Make offer" kind="secondary" block />
        </View>
        <View style={styles.row}>
          <Button label="Loading" loading block />
          <Button label="Disabled" kind="secondary" disabled block />
        </View>
      </Section>

      <Section title="Chip">
        <View style={styles.wrap}>
          {['Levi’s', 'W30', 'Under £30', 'Jeans'].map((label) => (
            <Chip
              key={label}
              label={label}
              selected={label === selected}
              onPress={() => setSelected(label)}
            />
          ))}
        </View>
      </Section>

      <Section title="Listing card">
        <View style={styles.row}>
          <ListingCard
            title="Arket wool jumper"
            meta="Arket · M · Good"
            price={priceBreakdown(1800, DEMO_FEE)}
            measured
            saved={saved}
            onToggleSave={() => setSaved((s) => !s)}
          />
          <ListingCard
            title="Levi’s 501 straight jeans"
            meta="Levi’s 501 · W30 · Very good"
            price={priceBreakdown(2400, DEMO_FEE, 289)}
            onToggleSave={() => {}}
          />
        </View>
        <View style={styles.row}>
          <ListingCard
            title="Long title stress test"
            meta="Carhartt WIP Detroit Jacket Organic Cotton · XXL · Like new with tags"
            price={priceBreakdown(1234567, DEMO_FEE)}
          />
          <View style={styles.flex} />
        </View>
      </Section>

      <Section title="Spacing & radius">
        <View style={styles.wrap}>
          {Object.entries(space).map(([k, v]) => (
            <View key={k} style={styles.spaceItem}>
              <View style={[styles.spaceBar, { width: v }]} />
              <Text variant="caption" color="secondary">{`space/${k} · ${v}`}</Text>
            </View>
          ))}
        </View>
        <View style={styles.wrap}>
          {Object.entries(radius).map(([k, v]) => (
            <View key={k} style={styles.spaceItem}>
              <View style={[styles.radiusBox, { borderRadius: v }]} />
              <Text variant="caption" color="secondary">{`radius/${k}`}</Text>
            </View>
          ))}
        </View>
      </Section>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="title" accessibilityRole="header">
        {title}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg.default },
  content: { padding: gutter, gap: space[8] },
  section: { gap: space[3] },
  row: { flexDirection: 'row', gap: space[4] },
  flex: { flex: 1 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  swatches: { flexDirection: 'row', flexWrap: 'wrap', gap: space[3] },
  swatch: { width: 104, gap: space[1] },
  swatchColor: {
    height: 48,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: colors.border.default,
  },
  spaceItem: { gap: space[1], marginRight: space[3] },
  spaceBar: { height: space[2], backgroundColor: colors.text.accent },
  radiusBox: { width: 48, height: 48, backgroundColor: colors.bg.surface },
});
