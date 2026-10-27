import Apple01Icon from '@hugeicons/core-free-icons/Apple01Icon';
import Clock01Icon from '@hugeicons/core-free-icons/Clock01Icon';
import FireIcon from '@hugeicons/core-free-icons/FireIcon';
import StarAward02Icon from '@hugeicons/core-free-icons/StarAward02Icon';
import Tick02Icon from '@hugeicons/core-free-icons/Tick02Icon';
import WeightScaleIcon from '@hugeicons/core-free-icons/WeightScaleIcon';
import { router } from 'expo-router';
import * as React from 'react';
import { View } from 'react-native';
import Animated, { FadeOut, LinearTransition } from 'react-native-reanimated';

import { AppHeader } from '@/components/leona/app-header';
import { ExercisesTabIcon } from '@/components/leona/icons';
import { MediaRow, Meta } from '@/components/leona/media-row';
import { PageTitle } from '@/components/leona/page-title';
import { Screen } from '@/components/leona/screen';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Icon, type IconSvgElement } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { meals, programs, type Notification } from '@/lib/data';
import { useLeona } from '@/lib/store';
import { cn } from '@/lib/utils';

const KIND_ICON: Record<Notification['kind'], IconSvgElement> = {
  workout: ExercisesTabIcon,
  meal: Apple01Icon,
  goal: StarAward02Icon,
  reminder: Clock01Icon,
};

function Attachment({ item, onDismiss }: { item: Notification; onDismiss: () => void }) {
  if (item.kind === 'workout') {
    const program = programs.find((p) => p.id === item.program)!;
    return (
      <MediaRow image={program.image} title={program.name} onPress={() => router.push(`/program/${program.id}`)}>
        <Meta icon={ExercisesTabIcon} tone="primary">{`${program.sets} Sets`}</Meta>
        <Meta icon={Clock01Icon}>{`${program.minutes} Min`}</Meta>
      </MediaRow>
    );
  }
  if (item.kind === 'meal') {
    const meal = meals[item.meal];
    return (
      <MediaRow image={meal.image} title={meal.name} onPress={() => router.push(`/meal/${meal.id}`)}>
        <Meta icon={FireIcon} tone="primary">{`${meal.kcal} Kcal`}</Meta>
        <Meta icon={WeightScaleIcon}>{`${meal.grams} G`}</Meta>
      </MediaRow>
    );
  }
  if (item.kind === 'goal') {
    return (
      <View className="h-12 flex-row items-center gap-3 rounded-2xl bg-card px-3">
        <View className="h-6 w-6 items-center justify-center rounded-full bg-primary">
          <Icon as={Tick02Icon} size={14} strokeWidth={2} className="text-primary-foreground" />
        </View>
        <Text className="text-[15px]">{item.goal}</Text>
      </View>
    );
  }
  return (
    <View className="flex-row gap-3">
      <Button size="sm" className="flex-1" onPress={() => router.push('/schedule')}>
        <Text>Edit</Text>
      </Button>
      <Button size="sm" variant="secondary" className="flex-1" onPress={onDismiss}>
        <Text>Ignore</Text>
      </Button>
    </View>
  );
}

export default function NotificationsScreen() {
  const { notifications, dismissNotification, clearNotifications } = useLeona();

  return (
    <Screen scroll>
      <AppHeader title="Notifications" action={{ label: 'Clear', onPress: clearNotifications }} />
      <PageTitle
        title="Notifications"
        className="mt-[26px]"
        accessory={
          <Badge variant="accent" size="dot" className="mt-1 rounded-full">
            <Text className="font-medium text-[18px] leading-6">{notifications.length}</Text>
          </Badge>
        }
      />

      {notifications.length === 0 ? (
        <View className="mt-24 items-center gap-2 px-10">
          <Text className="text-[17px]">You're all caught up</Text>
          <Text className="text-center text-subtle">New reminders for workouts, meals and goals show up here.</Text>
        </View>
      ) : (
        <View className="mt-[25px] px-4">
          {notifications.map((item, i) => {
            const last = i === notifications.length - 1;
            return (
              <Animated.View
                key={item.id}
                exiting={FadeOut.duration(180)}
                layout={LinearTransition.duration(220)}
                className="flex-row">
                <View className="w-12 items-center">
                  <View className="h-12 w-12 items-center justify-center rounded-full bg-secondary">
                    <Icon as={KIND_ICON[item.kind]} size={24} className="text-primary" />
                  </View>
                  {!last && <View className="my-2 w-[3px] flex-1 rounded-full bg-secondary" />}
                </View>
                <View className={cn('ml-[17px] flex-1 pt-[3px]', last ? 'pb-4' : 'pb-[26px]')}>
                  <Text className="text-[16px] leading-6">{item.title}</Text>
                  <Text className="mt-[3px] text-[13px] leading-5 text-subtle">{item.time}</Text>
                  <View className="mt-4">
                    <Attachment item={item} onDismiss={() => dismissNotification(item.id)} />
                  </View>
                </View>
              </Animated.View>
            );
          })}
        </View>
      )}
    </Screen>
  );
}
