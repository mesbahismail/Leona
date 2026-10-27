import ArrowRight01Icon from '@hugeicons/core-free-icons/ArrowRight01Icon';
import CheckmarkSquare02Icon from '@hugeicons/core-free-icons/CheckmarkSquare02Icon';
import Settings01Icon from '@hugeicons/core-free-icons/Settings01Icon';
import SmartWatch01Icon from '@hugeicons/core-free-icons/SmartWatch01Icon';
import StarAward02Icon from '@hugeicons/core-free-icons/StarAward02Icon';
import WeightScaleIcon from '@hugeicons/core-free-icons/WeightScaleIcon';
import { Image } from 'expo-image';
import { router, type Href } from 'expo-router';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { DateHeader } from '@/components/leona/date-header';
import { Screen } from '@/components/leona/screen';
import { TAB_BAR_HEIGHT } from '@/components/leona/tab-bar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Icon, type IconSvgElement } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { user } from '@/lib/data';
import { cn } from '@/lib/utils';

const MENU: { label: string; icon: IconSvgElement; href?: Href }[] = [
  { label: 'My goals', icon: CheckmarkSquare02Icon, href: '/goals' },
  { label: 'Weight history', icon: WeightScaleIcon },
  { label: 'Connected devices', icon: SmartWatch01Icon, href: '/devices' },
  { label: 'Settings', icon: Settings01Icon },
];

export default function ProfileScreen() {
  return (
    <Screen scroll bottomInset={TAB_BAR_HEIGHT}>
      <DateHeader />
      <View className="items-center">
        <Image source={user.avatar} contentFit="cover" className="mt-[18px] h-[140px] w-[140px] rounded-full" />
        <Text variant="title" className="mt-[15px] font-medium">
          {user.name}
        </Text>
        <Badge variant="soft" size="lg" className="mt-[11px] self-center pl-3.5 pr-5">
          <Icon as={StarAward02Icon} size={20} className="text-primary" />
          <Text className="font-medium text-sm">{user.achievement}</Text>
        </Badge>
        <Button size="sm" className="mt-4 h-10 w-[70px] px-0">
          <Text>Edit</Text>
        </Button>
      </View>

      <View className="mx-4 mt-[41px] rounded-3xl bg-card">
        {MENU.map((item, i) => (
          <Pressable
            key={item.label}
            onPress={item.href ? () => router.push(item.href!) : undefined}
            className="h-16 flex-row items-center pl-[19px] active:opacity-70">
            <Icon as={item.icon} size={24} className="text-primary" />
            <View
              className={cn(
                'ml-[15px] mr-5 h-full flex-1 flex-row items-center justify-between',
                i < MENU.length - 1 && 'border-b border-border'
              )}>
              <Text className="text-[14px]">{item.label}</Text>
              <Icon as={ArrowRight01Icon} size={18} className="text-muted-foreground" />
            </View>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
