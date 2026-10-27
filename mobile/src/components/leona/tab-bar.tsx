import Apple01Icon from '@hugeicons/core-free-icons/Apple01Icon';
import UserCircleIcon from '@hugeicons/core-free-icons/UserCircleIcon';
import * as Haptics from 'expo-haptics';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import * as React from 'react';
import { Platform, Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';

import { ExercisesTabIcon, HealthTabIcon, ScheduleTabIcon } from '@/components/leona/icons';
import { Icon, type IconSvgElement } from '@/components/ui/icon';
import { useInsets } from '@/lib/insets';
import { cn } from '@/lib/utils';

export const TAB_BAR_HEIGHT = 80;

const ICONS: Record<string, { icon: IconSvgElement; label: string }> = {
  home: { icon: HealthTabIcon, label: 'Health' },
  schedule: { icon: ScheduleTabIcon, label: 'Schedule' },
  nutrition: { icon: Apple01Icon, label: 'Nutrition' },
  exercises: { icon: ExercisesTabIcon, label: 'Exercises' },
  profile: { icon: UserCircleIcon, label: 'Profile' },
};

/** Rounded bottom bar with a sliding yellow indicator above the active icon. */
export function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  const insets = useInsets();
  const [width, setWidth] = React.useState(0);
  const slot = (width - 22) / state.routes.length;
  const indicator = useAnimatedStyle(() => ({
    transform: [{ translateX: withSpring(11 + slot * state.index + slot / 2 - 20, { damping: 18, stiffness: 180 }) }],
  }));

  return (
    <View
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-card"
      style={{ height: TAB_BAR_HEIGHT + insets.bottom, paddingBottom: insets.bottom }}>
      {width > 0 && (
        <Animated.View style={indicator} className="absolute left-0 top-0 h-1 w-10 rounded-b-full bg-primary" />
      )}
      <View className="flex-1 flex-row px-[11px]">
        {state.routes.map((route, index) => {
          const meta = ICONS[route.name];
          if (!meta) return null;
          const focused = state.index === index;
          return (
            <Pressable
              key={route.key}
              role="tab"
              aria-selected={focused}
              accessibilityLabel={meta.label}
              onPress={() => {
                if (Platform.OS === 'ios') Haptics.selectionAsync();
                navigateToTab(route.key);
              }}
              className="flex-1 items-center pt-6 active:opacity-70">
              <Icon
                as={meta.icon}
                size={31}
                className={cn(focused ? 'text-foreground' : 'text-muted-foreground')}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
