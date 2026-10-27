import Mail01Icon from '@hugeicons/core-free-icons/Mail01Icon';
import { router } from 'expo-router';
import * as React from 'react';
import { View } from 'react-native';

import { AppHeader } from '@/components/leona/app-header';
import { PinInput } from '@/components/leona/pin-input';
import { Screen } from '@/components/leona/screen';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';

export default function RecoverPasswordScreen() {
  const [pin, setPin] = React.useState('12');
  return (
    <Screen scroll>
      <AppHeader title="Recover password" />
      <View className="items-center px-[18px]">
        <View className="mt-[115px] h-[100px] w-[100px] items-center justify-center rounded-full border-[1.5px] border-primary">
          <Icon as={Mail01Icon} size={44} strokeWidth={1.6} className="text-primary" />
        </View>
        <Text variant="title" className="mt-[23px] uppercase tracking-[2px]">
          Enter PIN
        </Text>
        <Text className="mt-[5px] px-6 text-center text-base leading-6 text-subtle">
          We sent a 4-digit code to your inbox. Enter it below to reset your password.
        </Text>
        <View className="mt-[29px]">
          <PinInput value={pin} onChange={setPin} />
        </View>
        <Button
          className="mt-7 self-stretch"
          onPress={() => router.push('/new-password')}>
          <Text>Confirm</Text>
        </Button>
      </View>
    </Screen>
  );
}
