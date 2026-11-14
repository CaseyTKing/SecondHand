import { Image, type ImageSource } from 'expo-image';
import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';

import { colors, type } from '@/theme';

const icons = {
  home: require('../../../assets/icons/home.svg') as ImageSource,
  search: require('../../../assets/icons/search.svg') as ImageSource,
  sell: require('../../../assets/icons/sell.svg') as ImageSource,
  community: require('../../../assets/icons/community.svg') as ImageSource,
  profile: require('../../../assets/icons/profile.svg') as ImageSource,
};

function tabIcon(source: ImageSource) {
  return function TabIcon({ focused }: { focused: boolean }) {
    return (
      <Image
        source={source}
        style={styles.icon}
        tintColor={focused ? colors.icon.active : colors.icon.inactive}
        accessible={false}
      />
    );
  };
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.text.primary,
        tabBarInactiveTintColor: colors.text.secondary,
        tabBarLabelStyle: type.tab,
        tabBarStyle: {
          backgroundColor: colors.bg.default,
          borderTopColor: colors.border.default,
          borderTopWidth: StyleSheet.hairlineWidth * 2,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: tabIcon(icons.home) }} />
      <Tabs.Screen name="search" options={{ title: 'Search', tabBarIcon: tabIcon(icons.search) }} />
      <Tabs.Screen name="sell" options={{ title: 'Sell', tabBarIcon: tabIcon(icons.sell) }} />
      <Tabs.Screen
        name="community"
        options={{ title: 'Community', tabBarIcon: tabIcon(icons.community) }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile', tabBarIcon: tabIcon(icons.profile) }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  icon: { width: 24, height: 24 },
});
