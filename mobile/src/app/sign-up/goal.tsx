import ArrowRight02Icon from '@hugeicons/core-free-icons/ArrowRight02Icon';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import * as React from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { goalOptions } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function GoalStep() {
  const [selected, setSelected] = React.useState<string[]>([]);
  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <ScrollView className="flex-1" contentContainerClassName="px-[18px] pb-10">
      <Text variant="heading" className="mt-[44px] text-center">
        Add your goal
      </Text>
      <View className="mt-[42px] flex-row flex-wrap justify-between gap-y-[17px]">
        {goalOptions.map((goal) => {
          const active = selected.includes(goal.id);
          return (
            <Pressable
              key={goal.id}
              role="checkbox"
              aria-checked={active}
              onPress={() => toggle(goal.id)}
              className={cn(
                'aspect-[170/220] w-[48.3%] overflow-hidden rounded-2xl border border-border bg-card active:opacity-90',
                active && 'border-2 border-primary'
              )}>
              <Image
                source={goal.image}
                contentFit="cover"
                contentPosition="bottom"
                className="absolute inset-0"
              />
              <Text className="ml-4 mt-[15px] w-[85%] font-semibold text-xl uppercase leading-[24px] tracking-[0.5px]">
                {goal.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Button className="mt-8" onPress={() => router.push('/sign-up/device')}>
        <Text>Next</Text>
        <Icon as={ArrowRight02Icon} size={24} className="text-primary-foreground" />
      </Button>
    </ScrollView>
  );
}
