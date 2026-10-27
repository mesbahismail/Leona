import * as React from 'react';
import { TextInput } from 'react-native';

import { THEME } from '@/lib/theme';
import { cn } from '@/lib/utils';

function Input({ className, ...props }: React.ComponentProps<typeof TextInput>) {
  return (
    <TextInput
      placeholderTextColor={THEME.placeholder}
      selectionColor={THEME.primary}
      className={cn(
        'h-11 rounded-xl border border-input bg-transparent px-4 font-normal text-base text-foreground',
        'web:outline-none web:focus:border-primary',
        props.editable === false && 'opacity-50',
        className
      )}
      {...props}
    />
  );
}

export { Input };
