import { Screen, StateView } from '@/components';

export default function SellScreen() {
  return (
    <Screen title="Sell" scroll={false}>
      <StateView
        state={{
          kind: 'empty',
          title: 'List an item in seconds',
          body: 'Add photos and we’ll suggest the details — you confirm everything. (Sprint 2)',
        }}
      />
    </Screen>
  );
}
