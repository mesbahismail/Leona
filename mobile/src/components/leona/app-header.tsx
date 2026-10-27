import ArrowLeft01Icon from '@hugeicons/core-free-icons/ArrowLeft01Icon';
import { router } from 'expo-router';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type AppHeaderProps = {
  title: string;
  /** Text action on the right, e.g. SKIP or CLEAR. */
  action?: { label: string; onPress: () => void };
  onBack?: () => void;
  className?: string;
};

/** Centered uppercase title with a back chevron, as on every pushed screen. */
export function AppHeader({ title, action, onBack, className }: AppHeaderProps) {
  return (
    <View className={cn('h-10 flex-row items-center justify-center px-4', className)}>
      <Pressable
        accessibilityLabel="Back"
        hitSlop={12}
        onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))}
        className="absolute left-3.5 h-10 w-10 items-start justify-center active:opacity-60">
        <Icon as={ArrowLeft01Icon} size={26} strokeWidth={1.8} />
      </Pressable>
      <Text variant="overline">{title}</Text>
      {action && (
        <Pressable
          hitSlop={12}
          onPress={action.onPress}
          className="absolute right-5 h-10 justify-center active:opacity-60">
          <Text className="text-base uppercase tracking-[1px] text-muted-foreground">
            {action.label}
          </Text>
        </Pressable>
      )}
    </View>
  );
}
