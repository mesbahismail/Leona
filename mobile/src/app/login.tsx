import SquareLock02Icon from '@hugeicons/core-free-icons/SquareLock02Icon';
import { router } from 'expo-router';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { AppHeader } from '@/components/leona/app-header';
import { GoogleGIcon } from '@/components/leona/icons';
import { Screen } from '@/components/leona/screen';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';

export default function LoginScreen() {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const enter = () => router.replace('/home');

  return (
    <Screen scroll>
      <AppHeader title="Login" />
      <View className="px-[18px]">
        <Text variant="title" className="mt-[106px] text-center uppercase tracking-[1.5px]">
          Welcome back
        </Text>
        <View className="mt-[36px] gap-4">
          <Input
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoComplete="username"
            textContentType="username"
          />
          <Input
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="password"
            textContentType="password"
            onSubmitEditing={enter}
          />
        </View>
        <Pressable
          onPress={() => router.push('/recover-password')}
          className="mt-[19px] flex-row items-center gap-2 self-start pl-1.5 active:opacity-60">
          <Icon as={SquareLock02Icon} size={18} className="text-placeholder" />
          <Text className="text-base uppercase tracking-[1px] text-placeholder">Forgot password?</Text>
        </Pressable>
        <Button className="mt-[21px]" onPress={enter}>
          <Text>Login</Text>
        </Button>
        <View className="mt-[26px] flex-row items-center justify-center gap-4">
          <View className="h-px w-10 bg-border" />
          <Text className="text-sm text-placeholder">OR</Text>
          <View className="h-px w-10 bg-border" />
        </View>
        <Button variant="muted" className="mt-[27px] bg-[#3c3e3f]" onPress={enter}>
          <Icon as={GoogleGIcon} size={22} className="text-foreground" />
          <Text>Sign in with Google</Text>
        </Button>
      </View>
    </Screen>
  );
}
