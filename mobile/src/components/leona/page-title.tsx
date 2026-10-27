import * as React from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

/** Large screen title with optional round action buttons on the right. */
export function PageTitle({
  title,
  children,
  className,
  accessory,
}: {
  title: string;
  children?: React.ReactNode;
  className?: string;
  /** Rendered right after the title text, e.g. a count badge. */
  accessory?: React.ReactNode;
}) {
  return (
    <View className={cn('mt-[17px] h-11 flex-row items-center justify-between px-4', className)}>
      <View className="flex-row items-center gap-3">
        <Text variant="display" numberOfLines={1}>
          {title}
        </Text>
        {accessory}
      </View>
      {children && <View className="flex-row items-center gap-3">{children}</View>}
    </View>
  );
}
