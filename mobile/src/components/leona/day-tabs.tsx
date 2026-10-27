import * as React from 'react';
import { Pressable, ScrollView } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

/** Horizontally scrolling day selector: TODAY / TOMORROW / WEDNESDAY… */
export function DayTabs({
  days,
  value,
  onChange,
  className,
}: {
  days: string[];
  value: number;
  onChange: (index: number) => void;
  className?: string;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className={cn('grow-0', className)}
      contentContainerClassName="gap-1 px-4">
      {days.map((day, i) => {
        const active = i === value;
        return (
          <Pressable
            key={day}
            role="tab"
            aria-selected={active}
            onPress={() => onChange(i)}
            className={cn('h-10 justify-center rounded-xl px-3.5', active && 'bg-primary')}>
            <Text
              className={cn(
                'font-medium text-base uppercase tracking-[0.5px]',
                active ? 'text-primary-foreground' : 'text-foreground'
              )}>
              {day}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
