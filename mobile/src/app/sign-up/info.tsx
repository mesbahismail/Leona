import ArrowRight02Icon from '@hugeicons/core-free-icons/ArrowRight02Icon';
import { router } from 'expo-router';
import * as React from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { SectionLabel } from '@/components/leona/section-label';
import { ValuePicker } from '@/components/leona/value-picker';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { heights, weights } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function InfoStep() {
  const [gender, setGender] = React.useState<'male' | 'female'>('female');
  const [height, setHeight] = React.useState(172);
  const [weight, setWeight] = React.useState(88);

  return (
    <ScrollView className="flex-1" contentContainerClassName="pb-10">
      <Text variant="heading" className="mt-[69px] text-center">
        Add your info
      </Text>

      <SectionLabel className="mt-[38px] px-[18px]">Gender</SectionLabel>
      <View className="mt-[19px] flex-row gap-[13px] px-[18px]">
        {(['male', 'female'] as const).map((g) => (
          <Pressable
            key={g}
            role="radio"
            aria-checked={gender === g}
            onPress={() => setGender(g)}
            className={cn(
              'h-[45px] flex-1 items-center justify-center rounded-full border-[1.5px] border-[#444a50]',
              gender === g && 'border-primary'
            )}>
            <Text
              className={cn(
                'text-[14px] uppercase tracking-[1px] text-subtle',
                gender === g && 'text-primary'
              )}>
              {g}
            </Text>
          </Pressable>
        ))}
      </View>

      <SectionLabel className="mt-[37px] px-[18px]">Height</SectionLabel>
      <View className="mt-[20px]">
        <ValuePicker values={heights} value={height} onChange={setHeight} unit="cm" />
      </View>

      <SectionLabel className="mt-[38px] px-[18px]">Weight</SectionLabel>
      <View className="mt-[20px]">
        <ValuePicker values={weights} value={weight} onChange={setWeight} unit="kg" />
      </View>

      <Button className="mx-[18px] mt-[38px]" onPress={() => router.push('/sign-up/goal')}>
        <Text>Next</Text>
        <Icon as={ArrowRight02Icon} size={24} className="text-primary-foreground" />
      </Button>
    </ScrollView>
  );
}
