import Add01Icon from '@hugeicons/core-free-icons/Add01Icon';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Icon, type IconSvgElement } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

/** The round yellow 44pt action button used next to page titles. */
export function Fab({
  icon = Add01Icon,
  onPress,
  label,
  className,
}: {
  icon?: IconSvgElement;
  onPress?: () => void;
  label: string;
  className?: string;
}) {
  return (
    <Button size="icon" accessibilityLabel={label} onPress={onPress} className={cn('h-11 w-11', className)}>
      <Icon as={icon} size={24} strokeWidth={1.6} className="text-primary-foreground" />
    </Button>
  );
}
