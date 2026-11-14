import { Screen, StateView } from '@/components';

export default function SearchScreen() {
  return (
    <Screen title="Search" scroll={false}>
      <StateView
        state={{
          kind: 'empty',
          title: 'Exact search is coming',
          body: 'Hard filters, real measurements and an “Exact matches only” switch. (Sprint 3)',
        }}
      />
    </Screen>
  );
}
