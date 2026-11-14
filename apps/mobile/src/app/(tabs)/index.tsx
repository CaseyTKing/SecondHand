import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { APP_NAME } from '@secondhand/shared';

import { Chip, Screen, StateView } from '@/components';
import { space } from '@/theme';

const FEEDS = ['For you', 'Following', 'Near me'] as const;

export default function HomeScreen() {
  const [feed, setFeed] = useState<(typeof FEEDS)[number]>('For you');

  return (
    <Screen title={APP_NAME} scroll={false}>
      <View style={styles.chips} accessibilityRole="tablist">
        {FEEDS.map((f) => (
          <Chip key={f} label={f} selected={f === feed} onPress={() => setFeed(f)} />
        ))}
      </View>
      <StateView
        state={{
          kind: 'empty',
          title: 'Your feed is on its way',
          body: 'Listings from people and scenes you follow will show here. (Sprint 3)',
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', gap: space[2] },
});
