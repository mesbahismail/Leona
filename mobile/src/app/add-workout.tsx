import Add01Icon from '@hugeicons/core-free-icons/Add01Icon';
import Clock01Icon from '@hugeicons/core-free-icons/Clock01Icon';
import Search01Icon from '@hugeicons/core-free-icons/Search01Icon';
import { router, useLocalSearchParams } from 'expo-router';
import * as React from 'react';
import { ScrollView, View } from 'react-native';

import { AppHeader } from '@/components/leona/app-header';
import { ExercisesTabIcon } from '@/components/leona/icons';
import { MediaRow, Meta } from '@/components/leona/media-row';
import { Screen } from '@/components/leona/screen';
import { SectionLabel } from '@/components/leona/section-label';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { exercises, programs } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function AddWorkoutScreen() {
  const params = useLocalSearchParams<{ exercise?: string }>();
  const exercise = exercises[params.exercise ?? 'leg-raises'] ?? exercises['leg-raises'];
  const [query, setQuery] = React.useState('');
  const [program, setProgram] = React.useState(programs[0].id);
  const [sets, setSets] = React.useState('1');
  const [reps, setReps] = React.useState('3');
  const shown = programs.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <Screen scroll>
      <AppHeader title="Add workout" />

      <SectionLabel className="mt-[19px]" textClassName="text-base">
        Workout
      </SectionLabel>
      <View className="mt-[14px] px-4">
        <MediaRow image={exercise.image} title={exercise.name} imageClassName="bg-secondary">
          <Text className="text-[12px] text-primary">{exercise.sets}x Sets</Text>
          <Text className="text-[12px] text-subtle">{exercise.reps}x Reps</Text>
          <Text className="text-[12px] text-subtle">{exercise.rest}s Rest</Text>
        </MediaRow>
      </View>

      <SectionLabel className="mt-[30px]" textClassName="text-base">
        Program
      </SectionLabel>
      <View className="mx-4 mt-[14px] justify-center">
        <Input placeholder="Search" value={query} onChangeText={setQuery} className="h-[43px] pl-[44px]" />
        <View pointerEvents="none" className="absolute left-4">
          <Icon as={Search01Icon} size={22} className="text-placeholder" />
        </View>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-[16px] grow-0"
        contentContainerClassName="gap-[13px] px-4">
        {shown.map((p) => (
          <MediaRow
            key={p.id}
            image={p.image}
            title={p.name}
            onPress={() => setProgram(p.id)}
            className={cn('w-[280px] border-2 border-transparent', program === p.id && 'border-primary')}>
            <Meta icon={ExercisesTabIcon} tone="primary">{`${p.sets} Sets`}</Meta>
            <Meta icon={Clock01Icon}>{`${p.minutes} Min`}</Meta>
          </MediaRow>
        ))}
      </ScrollView>

      <SectionLabel className="mt-[30px]" textClassName="text-base">
        Sets & reps
      </SectionLabel>
      <View className="mt-[14px] flex-row items-center px-4">
        <Text className="text-base text-placeholder">Sets X</Text>
        <Input
          value={sets}
          onChangeText={(t) => setSets(t.replace(/\D/g, ''))}
          keyboardType="number-pad"
          className="ml-4 h-[43px] w-[105px]"
        />
        <View className="flex-1" />
        <Text className="text-base text-placeholder">Reps X</Text>
        <Input
          value={reps}
          onChangeText={(t) => setReps(t.replace(/\D/g, ''))}
          keyboardType="number-pad"
          className="ml-[11px] h-[43px] w-[105px]"
        />
      </View>

      <Button className="mx-4 mt-[37px]" onPress={() => router.back()}>
        <Icon as={Add01Icon} size={22} className="text-primary-foreground" />
        <Text>Add workout</Text>
      </Button>
    </Screen>
  );
}
