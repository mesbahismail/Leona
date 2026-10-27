import { router } from 'expo-router';
import * as React from 'react';
import { View } from 'react-native';

import { AppHeader } from '@/components/leona/app-header';
import { Screen } from '@/components/leona/screen';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';

export default function NewPasswordScreen() {
  const [password, setPassword] = React.useState('');
  const [repeat, setRepeat] = React.useState('');
  const mismatch = repeat.length > 0 && password !== repeat;

  return (
    <Screen scroll>
      <AppHeader title="Login" />
      <View className="px-[18px]">
        <Text className="mt-[188px] text-center text-[26px] uppercase leading-[36px] tracking-[1.5px]">
          Create new password
        </Text>
        <View className="mt-[34px] gap-5">
          <Input placeholder="New password" secureTextEntry value={password} onChangeText={setPassword} />
          <Input
            placeholder="Repeat new password"
            secureTextEntry
            value={repeat}
            onChangeText={setRepeat}
            className={mismatch ? 'border-destructive' : undefined}
          />
        </View>
        <Button
          className="mt-[22px]"
          onPress={() => router.dismissTo('/login')}>
          <Text>Create new password</Text>
        </Button>
      </View>
    </Screen>
  );
}
