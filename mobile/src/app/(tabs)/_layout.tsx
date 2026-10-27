import { Tabs } from 'expo-router/js-tabs';
import * as React from 'react';

import { TabBar } from '@/components/leona/tab-bar';
import { THEME } from '@/lib/theme';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: THEME.background },
        animation: 'fade',
      }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="schedule" />
      <Tabs.Screen name="nutrition" />
      <Tabs.Screen name="exercises" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
