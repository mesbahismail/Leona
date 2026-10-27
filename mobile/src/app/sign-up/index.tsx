import ArrowRight02Icon from '@hugeicons/core-free-icons/ArrowRight02Icon';
import { router } from 'expo-router';
import * as React from 'react';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';

export default function CreateAccountStep() {
  const [terms, setTerms] = React.useState(false);
  const [promo, setPromo] = React.useState(false);

  return (
    <ScrollView className="flex-1" contentContainerClassName="px-[18px] pb-10" keyboardShouldPersistTaps="handled">
      <Text variant="heading" className="mt-[69px] text-center">
        Create your account
      </Text>
      <View className="mt-[42px] gap-4">
        <Input placeholder="Name" autoComplete="name" textContentType="name" />
        <Input
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
        />
        <Input placeholder="Birthdate" autoComplete="birthdate-full" />
        <Input placeholder="Password" secureTextEntry autoComplete="new-password" textContentType="newPassword" />
      </View>
      <View className="mt-[23px] gap-[14px] pl-[10px]">
        <View className="flex-row items-center gap-[10px]">
          <Checkbox checked={terms} onCheckedChange={setTerms} />
          <Text className="flex-1 text-[15px] leading-6 text-subtle">
            I agree to all <Text className="text-[15px] text-foreground underline">terms and conditions</Text>
          </Text>
        </View>
        <View className="flex-row items-start gap-[10px]">
          <Checkbox checked={promo} onCheckedChange={setPromo} className="mt-1" />
          <Text className="flex-1 text-[15px] leading-6 text-subtle">
            I agree to receive promotional email, updates and offers to my inbox
          </Text>
        </View>
      </View>
      <Button className="mt-[30px]" onPress={() => router.push('/sign-up/info')}>
        <Text>Next</Text>
        <Icon as={ArrowRight02Icon} size={24} className="text-primary-foreground" />
      </Button>
    </ScrollView>
  );
}
