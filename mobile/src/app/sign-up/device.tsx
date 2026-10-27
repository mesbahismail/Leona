import ArrowRight02Icon from '@hugeicons/core-free-icons/ArrowRight02Icon';
import { router } from 'expo-router';
import * as React from 'react';
import { View } from 'react-native';

import { DeviceRow } from '@/components/leona/device-row';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { devices } from '@/lib/data';
import { useInsets } from '@/lib/insets';
import { useLeona } from '@/lib/store';

export default function DeviceStep() {
  const insets = useInsets();
  const { connected, toggleDevice } = useLeona();
  return (
    <View className="flex-1 px-[18px]" style={{ paddingBottom: insets.bottom + 46 }}>
      <Text variant="heading" className="mt-[50px] text-center">
        Connect your device
      </Text>
      <View className="mt-[14px]">
        {devices.map((d, i) => (
          <DeviceRow
            key={d.id}
            device={d}
            last={i === devices.length - 1}
            action={{ connected: !!connected[d.id], onPress: () => toggleDevice(d.id) }}
          />
        ))}
      </View>
      <View className="flex-1" />
      <Button onPress={() => router.replace('/home')}>
        <Text>Next</Text>
        <Icon as={ArrowRight02Icon} size={24} className="text-primary-foreground" />
      </Button>
    </View>
  );
}
