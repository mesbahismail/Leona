import Clock01Icon from '@hugeicons/core-free-icons/Clock01Icon';
import FireIcon from '@hugeicons/core-free-icons/FireIcon';
import * as React from 'react';
import { View } from 'react-native';

import { ModalCard } from '@/components/leona/modal-card';
import { WaveGauge } from '@/components/leona/wave-gauge';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { calorieTracker } from '@/lib/data';

const fmt = (n: number) => n.toLocaleString('en-US');

export default function CaloriesModal() {
  const { consumed, goal, hoursLeft } = calorieTracker;
  return (
    <ModalCard>
      <View className="items-center pb-12 pt-12">
        <WaveGauge value={consumed / goal} />
        <Text className="mt-[25px] font-light text-[64px] leading-[76px] tracking-[-1px]">{fmt(consumed)}</Text>
        <Text className="-mt-1 font-medium text-[22px] uppercase leading-[30px] tracking-[1px] text-[#92989f]">
          /{fmt(goal)} kcal
        </Text>
        <Badge variant="accent" size="lg" className="mt-[27px] h-9 self-center">
          <Icon as={FireIcon} size={22} />
          <Text>{fmt(goal - consumed)} Kcal left</Text>
        </Badge>
        <Badge variant="accent" size="lg" className="mt-4 h-9 self-center">
          <Icon as={Clock01Icon} size={22} />
          <Text>{hoursLeft} Hours left</Text>
        </Badge>
      </View>
    </ModalCard>
  );
}
