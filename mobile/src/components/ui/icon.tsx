import { HugeiconsIcon, type HugeiconsProps, type IconSvgElement } from '@hugeicons/react-native';

import { THEME } from '@/lib/theme';
import { cn } from '@/lib/utils';

type IconProps = Omit<HugeiconsProps, 'icon'> & {
  /** A Hugeicons icon object, or a custom one from `components/leona/icons`. */
  as: IconSvgElement;
};

// `text-muted-foreground` → THEME.mutedForeground, and so on for every token.
const TOKEN_COLORS: Record<string, string> = Object.fromEntries(
  Object.entries(THEME).map(([key, value]) => [key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`), value])
);
TOKEN_COLORS.white = '#ffffff';
TOKEN_COLORS.black = '#000000';

/**
 * Reads the colour of the last `text-*` class. NativeWind can map a class to the
 * `color` prop on native, but not on web, so the wrapper resolves it itself.
 */
function colorFromClassName(className: string) {
  const classes = className.split(/\s+/);
  for (let i = classes.length - 1; i >= 0; i--) {
    const match = /^text-(?:\[(#[0-9a-fA-F]{3,8})\]|([a-z-]+))$/.exec(classes[i]);
    const color = match && (match[1] ?? TOKEN_COLORS[match[2]]);
    if (color) return color;
  }
  return THEME.foreground;
}

/**
 * Hugeicons wrapper. Colour comes from a `text-*` class, size from the `size` prop.
 * Leave `strokeWidth` unset to keep each glyph's own widths (custom icons rely on this).
 */
function Icon({ as, className, color, size = 20, strokeWidth, ...props }: IconProps) {
  const classes = cn('text-foreground', className);
  return (
    <HugeiconsIcon
      icon={as}
      size={size}
      strokeWidth={strokeWidth}
      color={color ?? colorFromClassName(classes)}
      className={classes}
      {...props}
    />
  );
}

export { Icon };
export type { IconProps, IconSvgElement };
