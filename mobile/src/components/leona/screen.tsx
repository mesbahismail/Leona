import { LinearGradient } from 'expo-linear-gradient';
import * as React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { useInsets } from '@/lib/insets';
import { THEME } from '@/lib/theme';
import { cn } from '@/lib/utils';

type ScreenProps = {
  children: React.ReactNode;
  /** Wrap content in a ScrollView. */
  scroll?: boolean;
  /** Extra bottom padding, e.g. to clear the tab bar. */
  bottomInset?: number;
  className?: string;
  contentClassName?: string;
  /** Rendered behind the content, under the safe area (e.g. a hero image). */
  background?: React.ReactNode;
  /** Pad the top by the status bar inset. */
  padTop?: boolean;
};

/** Page shell: the design's dark vertical gradient + safe-area padding. */
export function Screen({
  children,
  scroll,
  bottomInset = 0,
  className,
  contentClassName,
  background,
  padTop = true,
}: ScreenProps) {
  const insets = useInsets();
  const paddingTop = padTop ? insets.top : 0;
  return (
    <View className={cn('flex-1 bg-background', className)}>
      <LinearGradient
        colors={[THEME.backgroundTop, THEME.background, THEME.backgroundBottom]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />
      {background}
      {scroll ? (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingTop, paddingBottom: insets.bottom + bottomInset + 24 }}
          contentContainerClassName={contentClassName}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View
          className={cn('flex-1', contentClassName)}
          style={{ paddingTop, paddingBottom: insets.bottom + bottomInset }}>
          {children}
        </View>
      )}
    </View>
  );
}
