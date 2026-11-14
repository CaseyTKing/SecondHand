import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button, Screen, StateView } from '@/components';
import { space } from '@/theme';

export default function ProfileScreen() {
  return (
    <Screen title="Profile" scroll={false}>
      <StateView
        state={{
          kind: 'empty',
          title: 'Sign in to sell and buy',
          body: 'Your profile, wallet and seller stats will live here. (Sprint 1)',
        }}
      />
      {__DEV__ ? (
        <View style={styles.dev}>
          <Button
            kind="secondary"
            label="Component gallery"
            onPress={() => router.push('/gallery')}
          />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  dev: { paddingBottom: space[4] },
});
