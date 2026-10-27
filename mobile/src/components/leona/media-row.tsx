import { Image } from 'expo-image';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { Icon, type IconSvgElement } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import type { ImageAsset } from '@/lib/images';
import { cn } from '@/lib/utils';

type MediaRowProps = {
  image: ImageAsset;
  title: string;
  /** Meta chips under the title. */
  children?: React.ReactNode;
  /** Right-hand slot, e.g. a status icon. */
  trailing?: React.ReactNode;
  onPress?: () => void;
  className?: string;
  imageClassName?: string;
};

/** Card row with a 100pt thumbnail on the left: exercises, meals, programs. */
export function MediaRow({
  image,
  title,
  children,
  trailing,
  onPress,
  className,
  imageClassName,
}: MediaRowProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      className={cn(
        'h-[72px] flex-row items-center overflow-hidden rounded-2xl bg-card active:opacity-80',
        className
      )}>
      <Image source={image} contentFit="cover" className={cn('h-full w-[100px]', imageClassName)} />
      <View className="flex-1 justify-center gap-[3px] pl-4 pr-2">
        <Text className="text-[14.5px] leading-[22px]" numberOfLines={1}>
          {title}
        </Text>
        {children && <View className="flex-row items-center gap-[10px]">{children}</View>}
      </View>
      {trailing && <View className="pr-4">{trailing}</View>}
    </Pressable>
  );
}

/** Small icon + label used in MediaRow meta lines. */
export function Meta({
  icon,
  children,
  tone = 'muted',
  className,
}: {
  icon?: IconSvgElement;
  children: React.ReactNode;
  tone?: 'muted' | 'primary';
  className?: string;
}) {
  const color = tone === 'primary' ? 'text-primary' : 'text-subtle';
  return (
    <View className={cn('flex-row items-center gap-[5px]', className)}>
      {icon && <Icon as={icon} size={15} className={color} />}
      <Text className={cn('text-[11.5px] leading-[18px]', color)}>{children}</Text>
    </View>
  );
}
