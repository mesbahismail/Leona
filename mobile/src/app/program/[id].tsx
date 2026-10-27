import Clock01Icon from '@hugeicons/core-free-icons/Clock01Icon';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import * as React from 'react';
import { View } from 'react-native';

import { AppHeader } from '@/components/leona/app-header';
import { Fab } from '@/components/leona/fab';
import { ExercisesTabIcon } from '@/components/leona/icons';
import { MediaRow, Meta } from '@/components/leona/media-row';
import { Screen } from '@/components/leona/screen';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { programs, type Exercise } from '@/lib/data';
import { images } from '@/lib/images';
import { THEME } from '@/lib/theme';

export default function ProgramScreen() {
  const { id, category } = useLocalSearchParams<{ id: string; category?: string }>();
  const program = programs.find((p) => p.id === id) ?? programs[0];
  const count = program.items.filter((i) => 'sets' in i).length;

  return (
    <Screen
      scroll
      background={
        <View className="absolute left-0 right-0 top-0 h-[210px]">
          <Image source={images.programHeader} contentFit="cover" className="absolute inset-0" />
          <LinearGradient
            colors={['rgba(17,19,21,0)', THEME.backgroundTop]}
            locations={[0.55, 1]}
            className="absolute inset-0"
          />
        </View>
      }>
      <AppHeader title={category ?? 'Cardio'} />
      <View className="mt-4 flex-row items-end justify-between px-4">
        <View>
          <Text variant="display">{program.name}</Text>
          <View className="-mt-px flex-row items-center gap-[18px]">
            <View className="flex-row items-center gap-1.5">
              <Icon as={ExercisesTabIcon} size={22} className="text-subtle" />
              <Text className="text-[15px] leading-[22px] text-subtle">{count} Exercises</Text>
            </View>
            <View className="flex-row items-center gap-1.5">
              <Icon as={Clock01Icon} size={20} className="text-subtle" />
              <Text className="text-[15px] leading-[22px] text-subtle">{program.minutes} Min</Text>
            </View>
          </View>
        </View>
        <Fab label="Add exercise" className="mb-[11px]" onPress={() => router.push('/add-workout')} />
      </View>

      <View className="mt-[26.5px] gap-4 px-4">
        {program.items.map((item) =>
          'restMinutes' in item ? (
            <Badge key={item.id} size="lg" className="h-[30px] self-center px-4">
              <Icon as={Clock01Icon} size={18} className="text-subtle" />
              <Text className="text-[15px] leading-[22px]">{item.restMinutes} Min Rest</Text>
            </Badge>
          ) : (
            <ExerciseRow key={item.id} exercise={item} />
          )
        )}
      </View>
    </Screen>
  );
}

function ExerciseRow({ exercise }: { exercise: Exercise }) {
  return (
    <MediaRow
      image={exercise.image}
      title={exercise.name}
      imageClassName="bg-secondary"
      onPress={() => router.push({ pathname: '/add-workout', params: { exercise: exercise.id } })}>
      <Text className="text-[12px] text-primary">{exercise.sets}x Sets</Text>
      <Text className="text-[12px] text-subtle">{exercise.reps}x Reps</Text>
      <Text className="text-[12px] text-subtle">{exercise.rest}s Rest</Text>
    </MediaRow>
  );
}
