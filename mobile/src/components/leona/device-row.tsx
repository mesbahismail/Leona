import Airpod03Icon from '@hugeicons/core-free-icons/Airpod03Icon';
import IpodIcon from '@hugeicons/core-free-icons/IpodIcon';
import SmartWatch01Icon from '@hugeicons/core-free-icons/SmartWatch01Icon';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { MoreDotsIcon } from '@/components/leona/icons';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import type { DeviceKind } from '@/lib/data';
import { cn } from '@/lib/utils';

const KIND_ICON = { watch: SmartWatch01Icon, earpods: Airpod03Icon, ipod: IpodIcon } as const;

type DeviceRowProps = {
  device: { name: string; kind: DeviceKind; status: string };
  last?: boolean;
  /** Connect / Connected pill. Without it the row shows a "more" button. */
  action?: { connected: boolean; onPress: () => void };
  onMore?: () => void;
  size?: 'default' | 'lg';
};

export function DeviceRow({ device, last, action, onMore, size = 'default' }: DeviceRowProps) {
  const lg = size === 'lg';
  return (
    <View className={cn('flex-row items-center', lg ? 'h-[88px]' : 'h-[88px]')}>
      <View
        className={cn(
          'items-center justify-center rounded-full bg-secondary',
          lg ? 'h-14 w-14' : 'h-12 w-12'
        )}>
        <Icon as={KIND_ICON[device.kind]} size={lg ? 24 : 22} className={lg ? 'text-foreground' : 'text-subtle'} />
      </View>
      <View
        className={cn(
          'h-full flex-1 flex-row items-center border-b border-border',
          lg ? 'ml-[15px]' : 'ml-[14px]',
          last && 'border-b-0'
        )}>
        <View className="flex-1 gap-0.5">
          <Text className="text-[16px] leading-6">{device.name}</Text>
          <Text className="text-[14px] leading-5 text-muted-foreground">{device.status}</Text>
        </View>
        {action ? (
          <Button
            size="sm"
            variant={action.connected ? 'default' : 'secondary'}
            onPress={action.onPress}
            className={cn('h-9 px-0', action.connected ? 'w-[100px]' : 'w-[84px] bg-[#363639]')}>
            <Text className="font-normal text-xs tracking-[0.8px]">
              {action.connected ? 'Connected' : 'Connect'}
            </Text>
          </Button>
        ) : (
          <Pressable accessibilityLabel={`More options for ${device.name}`} hitSlop={10} onPress={onMore}>
            <Icon as={MoreDotsIcon} size={24} className="text-subtle" />
          </Pressable>
        )}
      </View>
    </View>
  );
}
