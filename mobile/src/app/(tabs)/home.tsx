import Clock01Icon from '@hugeicons/core-free-icons/Clock01Icon';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { CalorieRing, HeartWave, OxygenArea, StepBars } from '@/components/leona/charts';
import { DateHeader } from '@/components/leona/date-header';
import { Fab } from '@/components/leona/fab';
import { PageTitle } from '@/components/leona/page-title';
import { Screen } from '@/components/leona/screen';
import { TAB_BAR_HEIGHT } from '@/components/leona/tab-bar';
import { Text } from '@/components/ui/text';
import { health, user } from '@/lib/data';
import { images } from '@/lib/images';
import { cn } from '@/lib/utils';

const STEP_BAR_HEIGHTS = [30, 24, 40, 50, 30, 20, 10, 30.5, 39.5, 29.5];

function StatCard({
  children,
  className,
  onPress,
}: {
  children: React.ReactNode;
  className?: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      className={cn(
        'h-[168px] overflow-hidden rounded-2xl border border-border bg-card px-4 pt-[13px] active:opacity-90',
        className
      )}>
      {children}
    </Pressable>
  );
}

function StatLabel({ children }: { children: string }) {
  return <Text className="text-[15px] leading-[22px]">{children}</Text>;
}

function StatValue({ children }: { children: React.ReactNode }) {
  return <Text className="mt-[3px] font-medium text-[37px] leading-[44px]">{children}</Text>;
}

export default function HomeScreen() {
  return (
    <Screen scroll bottomInset={TAB_BAR_HEIGHT}>
      <DateHeader />
      <PageTitle title={`Hi, ${user.firstName}`}>
        <Fab icon={Clock01Icon} label="Workout timer" onPress={() => router.push('/schedule')} />
      </PageTitle>

      <View className="mt-[20.5px] gap-[15px] px-4">
        <StatCard className="pt-[13px]">
          <Image
            source={images.stepsMap}
            contentFit="cover"
            contentPosition="right"
            className="absolute bottom-0 right-0 top-0 w-[52%]"
          />
          <StatLabel>Steps today</StatLabel>
          <StatValue>{health.steps.toLocaleString('en-US')}</StatValue>
          <StepBars heights={STEP_BAR_HEIGHTS} className="absolute bottom-4 left-4" />
        </StatCard>

        <View className="flex-row gap-[15px]">
          <StatCard className="flex-1">
            <StatLabel>Heartrate</StatLabel>
            <StatValue>{health.heartRate}</StatValue>
            <HeartWave className="absolute bottom-[14px] left-[13px] right-[13px] w-auto" />
          </StatCard>
          <StatCard className="flex-1 pb-[14px]" onPress={() => router.push('/program/back-biceps')}>
            <Text className="pt-px text-[18px] leading-[26px]">{health.nextWorkout.title}</Text>
            <View className="flex-1" />
            <Text className="text-[15px] leading-[24px]">{health.nextWorkout.time}</Text>
            <Text className="mt-[3px] font-medium text-[15px] uppercase leading-[24px] text-primary">
              {health.nextWorkout.startsIn}
            </Text>
          </StatCard>
        </View>

        <View className="flex-row gap-[15px]">
          <StatCard className="flex-1" onPress={() => router.push('/calories')}>
            <StatLabel>Calories (kcal)</StatLabel>
            <View className="mt-[13px] items-center">
              <CalorieRing value={health.calories.consumed} goal={health.calories.goal} />
            </View>
          </StatCard>
          <StatCard className="flex-1">
            <StatLabel>Oxygen levels</StatLabel>
            <StatValue>{health.oxygen}%</StatValue>
            <OxygenArea className="absolute bottom-4 left-[15px] right-[15px] w-auto" />
          </StatCard>
        </View>
      </View>
    </Screen>
  );
}
