import Add01Icon from '@hugeicons/core-free-icons/Add01Icon';
import Clock01Icon from '@hugeicons/core-free-icons/Clock01Icon';
import FireIcon from '@hugeicons/core-free-icons/FireIcon';
import StarIcon from '@hugeicons/core-free-icons/StarIcon';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import * as React from 'react';
import { ScrollView, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';

import { ModalCard } from '@/components/leona/modal-card';
import { SectionLabel } from '@/components/leona/section-label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { meals } from '@/lib/data';
import { useLeona } from '@/lib/store';
import { cn } from '@/lib/utils';

export default function MealModal() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const meal = meals[id] ?? meals.pancakes;
  const { eaten, toggleEaten } = useLeona();
  const [width, setWidth] = React.useState(0);
  const [page, setPage] = React.useState(0);
  const pages = meal.hero.length > 1 ? meal.hero : [meal.hero[0], meal.image];

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (width) setPage(Math.round(e.nativeEvent.contentOffset.x / width));
  };

  return (
    <ModalCard>
      <View className="h-[264px]" onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
        {width > 0 && (
          <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} onScroll={onScroll} scrollEventThrottle={32}>
            {pages.map((src, i) => (
              <Image key={i} source={src} contentFit="cover" style={{ width, height: 264 }} />
            ))}
          </ScrollView>
        )}
        <View className="absolute bottom-[38px] h-[22px] flex-row items-center gap-1 self-center rounded-full bg-[#5a4c43]/80 px-2">
          {pages.map((_, i) => (
            <View
              key={i}
              className={cn('h-2 w-2 rounded-full border border-white', i === page && 'bg-white')}
            />
          ))}
        </View>
      </View>

      <View className="-mt-6 rounded-t-3xl bg-popover px-5 pb-5 pt-4">
        <Text variant="title" className="font-medium">
          {meal.name}
        </Text>
        <View className="mt-[13px] flex-row gap-2">
          <Badge variant="accent" className="h-[26px] px-3">
            <Icon as={FireIcon} size={18} />
            <Text className="text-[13px]">{meal.kcal} Kcal</Text>
          </Badge>
          <Badge variant="accent" className="h-[26px] px-3">
            <Icon as={Clock01Icon} size={18} />
            <Text className="text-[13px]">{meal.minutes} Min</Text>
          </Badge>
          <Badge variant="accent" className="h-[26px] px-3">
            <Icon as={StarIcon} size={18} />
            <Text className="text-[13px]">{meal.rating}</Text>
          </Badge>
        </View>

        <SectionLabel className="mt-[18px] px-0" textClassName="text-[15px] text-subtle">
          Nutrients per 100 grams
        </SectionLabel>
        <View className="mt-[16px] flex-row flex-wrap justify-between gap-y-2">
          {meal.nutrients.map((n) => (
            <View key={n.label} className="h-[58px] w-[31.8%] justify-center rounded-[10px] bg-card px-2.5">
              <Text className="font-medium text-xs uppercase leading-[18px] tracking-[0.5px]">{n.label}</Text>
              <Text className="font-medium text-[17px] uppercase leading-6 text-primary">{n.value}</Text>
            </View>
          ))}
        </View>

        <Button
          className="mt-5"
          onPress={() => {
            if (!eaten[meal.id]) toggleEaten(meal.id);
            router.back();
          }}>
          <Icon as={Add01Icon} size={22} className="text-primary-foreground" />
          <Text>{eaten[meal.id] ? 'Added to meals' : 'Add to meals'}</Text>
        </Button>
      </View>
    </ModalCard>
  );
}
