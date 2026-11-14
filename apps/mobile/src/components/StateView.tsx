import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { colors, space } from '@/theme';

import { Button } from './Button';
import { Text } from './Text';

export type ViewState =
  | { kind: 'loading' }
  | { kind: 'empty'; title: string; body?: string; action?: { label: string; onPress: () => void } }
  | { kind: 'error'; title?: string; body?: string; onRetry?: () => void }
  | { kind: 'offline'; onRetry?: () => void };

/** One place for the loading / empty / error / offline states every screen needs. */
export function StateView({ state }: { state: ViewState }) {
  switch (state.kind) {
    case 'loading':
      return (
        <View style={styles.center} accessibilityLabel="Loading" accessibilityRole="progressbar">
          <ActivityIndicator color={colors.text.secondary} />
        </View>
      );
    case 'empty':
      return (
        <Message title={state.title} body={state.body}>
          {state.action ? <Button kind="secondary" {...state.action} /> : null}
        </Message>
      );
    case 'error':
      return (
        <Message
          title={state.title ?? 'Something went wrong'}
          body={state.body ?? 'This didn’t load. Your data is safe — try again.'}
        >
          {state.onRetry ? (
            <Button kind="secondary" label="Try again" onPress={state.onRetry} />
          ) : null}
        </Message>
      );
    case 'offline':
      return (
        <Message title="You’re offline" body="Check your connection, then try again.">
          {state.onRetry ? (
            <Button kind="secondary" label="Try again" onPress={state.onRetry} />
          ) : null}
        </Message>
      );
  }
}

function Message({
  title,
  body,
  children,
}: {
  title: string;
  body?: string | undefined;
  children?: ReactNode;
}) {
  return (
    <View style={styles.center} accessibilityRole="summary">
      <Text variant="title" style={styles.centerText}>
        {title}
      </Text>
      {body ? (
        <Text color="secondary" style={styles.centerText}>
          {body}
        </Text>
      ) : null}
      {children ? <View style={styles.action}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space[6],
    gap: space[2],
  },
  centerText: { textAlign: 'center', maxWidth: 320 },
  action: { marginTop: space[3] },
});
