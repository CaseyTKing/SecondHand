import { Screen, StateView } from '@/components';

export default function CommunityScreen() {
  return (
    <Screen title="Community" scroll={false}>
      <StateView
        state={{
          kind: 'empty',
          title: 'Scenes and swap meets',
          body: 'Join local and style scenes, and find meet-ups near you. (Sprint 9)',
        }}
      />
    </Screen>
  );
}
