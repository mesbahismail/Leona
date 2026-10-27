import Tick02Icon from '@hugeicons/core-free-icons/Tick02Icon';
import * as React from 'react';
import { Pressable } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

type CheckboxProps = Omit<React.ComponentProps<typeof Pressable>, 'onPress'> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

function Checkbox({ checked, onCheckedChange, className, ...props }: CheckboxProps) {
  return (
    <Pressable
      role="checkbox"
      aria-checked={checked}
      hitSlop={8}
      onPress={() => onCheckedChange(!checked)}
      className={cn(
        'h-4 w-4 items-center justify-center rounded-[4px] border border-subtle',
        checked && 'border-primary bg-primary',
        className
      )}
      {...props}>
      {checked && <Icon as={Tick02Icon} size={12} strokeWidth={2.5} className="text-primary-foreground" />}
    </Pressable>
  );
}

export { Checkbox };
