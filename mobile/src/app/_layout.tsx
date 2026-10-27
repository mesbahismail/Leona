import '@/global.css';
import '@/lib/interop';

import { Poppins_300Light } from '@expo-google-fonts/poppins/300Light';
import { Poppins_400Regular } from '@expo-google-fonts/poppins/400Regular';
import { Poppins_500Medium } from '@expo-google-fonts/poppins/500Medium';
import { Poppins_600SemiBold } from '@expo-google-fonts/poppins/600SemiBold';
import { Poppins_700Bold } from '@expo-google-fonts/poppins/700Bold';
import { useFonts } from 'expo-font';
import { DarkTheme, Stack, ThemeProvider, type Theme } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as React from 'react';
import { View } from 'react-native';

import { DeviceChrome } from '@/components/leona/device-chrome';
import { LeonaProvider } from '@/lib/store';
import { THEME } from '@/lib/theme';

SplashScreen.preventAutoHideAsync();

const NAV_THEME: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: THEME.background,
    card: THEME.card,
    text: THEME.foreground,
    border: THEME.border,
    primary: THEME.primary,
  },
};

const modal = {
  presentation: 'transparentModal',
  animation: 'fade',
  contentStyle: { backgroundColor: 'transparent' },
} as const;

export default function RootLayout() {
  const [loaded] = useFonts({
    Poppins_300Light,
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  React.useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <ThemeProvider value={NAV_THEME}>
      <LeonaProvider>
        <StatusBar style="light" />
        <View className="flex-1 bg-background">
          <Stack
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: THEME.background },
            }}>
            <Stack.Screen name="index" options={{ animation: 'fade' }} />
            <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
            <Stack.Screen name="meal/[id]" options={modal} />
            <Stack.Screen name="calories" options={modal} />
          </Stack>
          <DeviceChrome />
        </View>
      </LeonaProvider>
    </ThemeProvider>
  );
}
