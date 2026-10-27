import Search01Icon from '@hugeicons/core-free-icons/Search01Icon';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { DateHeader } from '@/components/leona/date-header';
import { Fab } from '@/components/leona/fab';
import { PageTitle } from '@/components/leona/page-title';
import { Screen } from '@/components/leona/screen';
import { TAB_BAR_HEIGHT } from '@/components/leona/tab-bar';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { categories } from '@/lib/data';

export default function ExercisesScreen() {
  const [query, setQuery] = React.useState('');
  const shown = categories.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <Screen scroll bottomInset={TAB_BAR_HEIGHT}>
      <DateHeader />
      <PageTitle title="Exercises">
        <Fab label="Add workout" onPress={() => router.push('/add-workout')} />
      </PageTitle>

      <View className="mx-4 mt-[17px] justify-center">
        <Input
          placeholder="Search"
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          className="h-[43px] pl-[44px]"
        />
        <View pointerEvents="none" className="absolute left-4">
          <Icon as={Search01Icon} size={22} className="text-placeholder" />
        </View>
      </View>

      <View className="mt-[28.5px] flex-row flex-wrap justify-between gap-y-[12px] px-4">
        {shown.map((c) => (
          <Pressable
            key={c.id}
            onPress={() => router.push({ pathname: '/program/[id]', params: { id: 'back-biceps', category: c.name } })}
            className="h-[147.5px] w-[48.2%] overflow-hidden rounded-2xl border border-border bg-card active:opacity-90">
            <Image source={c.image} contentFit="cover" contentPosition="bottom" className="absolute inset-0" />
            <Text className="ml-4 mt-[13px] font-semibold text-[18px] uppercase leading-[26px] tracking-[0.5px]">
              {c.name}
            </Text>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
