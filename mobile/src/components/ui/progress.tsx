import * as React from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { cn } from '@/lib/utils';

type ProgressProps = React.ComponentProps<typeof View> & {
  /** 0–100 */
  value: number;
  indicatorClassName?: string;
};

function Progress({ value, className, indicatorClassName, ...props }: ProgressProps) {
  const style = useAnimatedStyle(() => ({
    width: withTiming(`${Math.min(100, Math.max(0, value))}%`, { duration: 400 }),
  }));
  return (
    <View
      role="progressbar"
      aria-valuenow={value}
      className={cn('h-1 w-full overflow-hidden bg-secondary', className)}
      {...props}>
      <Animated.View style={style} className={cn('h-full bg-primary', indicatorClassName)} />
    </View>
  );
}

export { Progress };
