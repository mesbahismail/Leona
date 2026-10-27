import * as React from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

/** Uppercase muted label followed by a hairline that fills the row. */
export function SectionLabel({
  children,
  className,
  textClassName,
}: {
  children: string;
  className?: string;
  textClassName?: string;
}) {
  return (
    <View className={cn('flex-row items-center gap-3.5 px-4', className)}>
      <Text variant="label" className={textClassName}>
        {children}
      </Text>
      <View className="h-px flex-1 bg-border" />
    </View>
  );
}
