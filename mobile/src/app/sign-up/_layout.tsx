import { router, Stack, usePathname } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import * as React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/leona/app-header';
import { Progress } from '@/components/ui/progress';
import { useInsets } from '@/lib/insets';
import { THEME } from '@/lib/theme';

const STEPS = ['/sign-up', '/sign-up/info', '/sign-up/goal', '/sign-up/device'];

/** Sign-up flow: one header and progress bar shared by every step. */
export default function SignUpLayout() {
  const insets = useInsets();
  const pathname = usePathname();
  const step = Math.max(0, STEPS.indexOf(pathname));

  return (
    <View className="flex-1 bg-background">
      <LinearGradient
        colors={[THEME.backgroundTop, THEME.background, THEME.backgroundBottom]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={{ paddingTop: insets.top }}>
        <AppHeader title="Sign up" action={{ label: 'Skip', onPress: () => router.replace('/home') }} />
        <Progress value={((step + 1) / (STEPS.length + 1)) * 100} className="mt-[13px] bg-[#3a3d41]" />
      </View>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: 'transparent' },
        }}
      />
    </View>
  );
}
