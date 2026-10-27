import Cancel01Icon from '@hugeicons/core-free-icons/Cancel01Icon';
import { BlurView } from 'expo-blur';
import { router } from 'expo-router';
import * as React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';

import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

/** Centered sheet over a blurred backdrop, used by the meal and calorie modals. */
export function ModalCard({
  children,
  className,
  closeClassName,
}: {
  children: React.ReactNode;
  className?: string;
  closeClassName?: string;
}) {
  const close = () => (router.canGoBack() ? router.back() : router.replace('/home'));
  return (
    <View className="flex-1 justify-center px-5">
      <Animated.View entering={FadeIn.duration(220)} style={StyleSheet.absoluteFill}>
        <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
        <Pressable accessibilityLabel="Close" onPress={close} className="absolute inset-0 bg-black/40" />
      </Animated.View>
      <Animated.View
        entering={ZoomIn.springify().damping(18).stiffness(220)}
        className={cn('overflow-hidden rounded-3xl bg-popover', className)}>
        {children}
        <Pressable
          accessibilityLabel="Close"
          onPress={close}
          hitSlop={8}
          className={cn(
            'absolute right-4 top-4 h-10 w-10 items-center justify-center rounded-full bg-[#42484f] active:opacity-70',
            closeClassName
          )}>
          <Icon as={Cancel01Icon} size={22} strokeWidth={1.6} />
        </Pressable>
      </Animated.View>
    </View>
  );
}
