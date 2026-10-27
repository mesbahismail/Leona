import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { View } from 'react-native';

import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';

const badgeVariants = cva('flex-row items-center justify-center gap-2 self-start rounded-full', {
  variants: {
    variant: {
      default: 'bg-primary',
      secondary: 'bg-secondary',
      accent: 'bg-accent',
      soft: 'bg-primary/20',
      outline: 'border border-input',
    },
    size: {
      default: 'h-[30px] px-4',
      lg: 'h-9 px-4',
      dot: 'h-8 min-w-8 px-2',
    },
  },
  defaultVariants: { variant: 'secondary', size: 'default' },
});

const badgeTextVariants = cva('font-normal text-sm', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-subtle',
      accent: 'text-foreground',
      soft: 'text-primary uppercase tracking-[0.5px]',
      outline: 'text-foreground',
    },
    size: { default: '', lg: 'text-[17px]', dot: 'text-base' },
  },
  defaultVariants: { variant: 'secondary', size: 'default' },
});

type BadgeProps = React.ComponentProps<typeof View> & VariantProps<typeof badgeVariants>;

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <TextClassContext.Provider value={badgeTextVariants({ variant, size })}>
      <View className={cn(badgeVariants({ variant, size }), className)} {...props} />
    </TextClassContext.Provider>
  );
}

export { Badge, badgeTextVariants, badgeVariants };
