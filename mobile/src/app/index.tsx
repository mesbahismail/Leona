import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as React from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { images } from '@/lib/images';
import { useInsets } from '@/lib/insets';

export default function WelcomeScreen() {
  const insets = useInsets();
  return (
    <View className="flex-1 bg-background">
      <Image source={images.welcomeHero} contentFit="cover" className="absolute inset-0" />
      <LinearGradient
        colors={['rgba(0,0,0,0)', 'rgba(10,11,12,0.35)']}
        locations={[0.55, 1]}
        className="absolute inset-0"
      />

      <View style={{ marginTop: insets.top + 21 }} className="ml-4 h-[100px] w-[100px] overflow-hidden rounded-[24px]">
        <LinearGradient
          colors={['rgba(150,147,143,0.92)', 'rgba(74,72,70,0.92)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="absolute inset-0"
        />
        <Image source={images.logo} contentFit="contain" className="h-full w-full" />
      </View>

      <View className="flex-1 justify-end px-4" style={{ paddingBottom: insets.bottom + 66 }}>
        <Animated.View entering={FadeInDown.duration(600).delay(100)}>
          <Text className="font-semibold text-[48px] leading-[56px] tracking-[-1px]">LEONA</Text>
          <Text className="mt-[9px] text-[21.5px] uppercase leading-[30px] tracking-[1.3px] text-[#c4c4c4]">
            A champion is someone who gets up when he can't.
          </Text>
        </Animated.View>
        <Animated.View entering={FadeInDown.duration(600).delay(250)} className="mt-[35px] flex-row gap-3">
          <Button className="flex-1" onPress={() => router.push('/sign-up')}>
            <Text>Join us</Text>
          </Button>
          <Button variant="muted" className="flex-1 bg-[#454645]/90" onPress={() => router.push('/login')}>
            <Text>Login</Text>
          </Button>
        </Animated.View>
      </View>
    </View>
  );
}
