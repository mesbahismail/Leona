import * as React from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

/** Four round digit cells backed by one hidden number-pad input. */
export function PinInput({
  value,
  onChange,
  length = 4,
}: {
  value: string;
  onChange: (value: string) => void;
  length?: number;
}) {
  const ref = React.useRef<React.ComponentRef<typeof TextInput>>(null);
  return (
    <Pressable onPress={() => ref.current?.focus()} className="flex-row justify-center gap-[18px]">
      {Array.from({ length }, (_, i) => {
        const digit = value[i];
        const active = i === value.length;
        return (
          <View
            key={i}
            className={cn(
              'h-[72px] w-[72px] items-center justify-center rounded-full border border-input',
              digit && 'border-foreground bg-black',
              active && 'border-subtle'
            )}>
            <Text className="text-[30px] leading-[40px]">{digit ?? ''}</Text>
          </View>
        );
      })}
      <TextInput
        ref={ref}
        value={value}
        onChangeText={(t) => onChange(t.replace(/\D/g, '').slice(0, length))}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        maxLength={length}
        autoFocus
        caretHidden
        className="absolute h-full w-full opacity-0"
      />
    </Pressable>
  );
}
