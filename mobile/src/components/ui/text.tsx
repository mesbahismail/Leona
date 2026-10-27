import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Text as RNText } from 'react-native';

import { cn } from '@/lib/utils';

const textVariants = cva('font-normal text-base text-foreground', {
  variants: {
    variant: {
      default: '',
      display: 'font-medium text-[36px] leading-[46px] tracking-tight',
      title: 'font-normal text-[30px] leading-[40px]',
      heading: 'font-normal text-2xl uppercase tracking-[1px]',
      overline: 'font-normal text-base uppercase tracking-[0.5px]',
      label: 'font-normal text-sm uppercase tracking-[0.5px] text-muted-foreground',
      large: 'text-lg',
      small: 'text-sm',
      muted: 'text-sm text-subtle',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

type TextVariantProps = VariantProps<typeof textVariants>;

/** Lets a parent (e.g. Button) style the Text children it renders. */
const TextClassContext = React.createContext<string | undefined>(undefined);

function Text({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof RNText> & TextVariantProps) {
  const textClass = React.useContext(TextClassContext);
  return <RNText className={cn(textVariants({ variant }), textClass, className)} {...props} />;
}

export { Text, TextClassContext, textVariants };
export type { TextVariantProps };
