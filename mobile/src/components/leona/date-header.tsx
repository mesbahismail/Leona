import Calendar03Icon from '@hugeicons/core-free-icons/Calendar03Icon';
import Notification01Icon from '@hugeicons/core-free-icons/Notification01Icon';
import { router } from 'expo-router';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { today } from '@/lib/data';

/** Date + notification bell row at the top of every tab. */
export function DateHeader({ unread = true }: { unread?: boolean }) {
  return (
    <View className="h-10 flex-row items-center justify-between pl-3.5 pr-3">
      <View className="flex-row items-center gap-2.5">
        <Icon as={Calendar03Icon} size={28} className="text-placeholder" />
        <Text className="font-medium text-base uppercase tracking-[1px] text-placeholder">{today}</Text>
      </View>
      <Pressable
        accessibilityLabel="Notifications"
        hitSlop={10}
        onPress={() => router.push('/notifications')}
        className="h-10 w-10 items-center justify-center active:opacity-60">
        <Icon as={Notification01Icon} size={25} className="text-placeholder" />
        {unread && (
          <View className="absolute right-0.5 top-[13px] h-[9px] w-[9px] rounded-full border-2 border-background bg-primary" />
        )}
      </Pressable>
    </View>
  );
}
