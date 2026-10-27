import Tick02Icon from '@hugeicons/core-free-icons/Tick02Icon';
import * as Haptics from 'expo-haptics';
import * as React from 'react';
import { Platform, Pressable, TextInput, View } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';

import { AppHeader } from '@/components/leona/app-header';
import { Fab } from '@/components/leona/fab';
import { PageTitle } from '@/components/leona/page-title';
import { Screen } from '@/components/leona/screen';
import { SectionLabel } from '@/components/leona/section-label';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { type Goal } from '@/lib/data';
import { useLeona } from '@/lib/store';
import { THEME } from '@/lib/theme';
import { cn } from '@/lib/utils';

function GoalRow({ goal, onToggle }: { goal: Goal; onToggle: () => void }) {
  return (
    <Animated.View layout={LinearTransition.springify().damping(20)} entering={FadeIn}>
      <Pressable
        role="checkbox"
        aria-checked={goal.done}
        onPress={() => {
          if (Platform.OS === 'ios') Haptics.selectionAsync();
          onToggle();
        }}
        className="h-12 flex-row items-center rounded-2xl bg-card px-3 active:opacity-80">
        <View
          className={cn(
            'h-6 w-6 items-center justify-center rounded-full border-[1.5px] border-[#616972]',
            goal.done && 'border-primary bg-primary'
          )}>
          {goal.done && <Icon as={Tick02Icon} size={14} strokeWidth={2} className="text-primary-foreground" />}
        </View>
        <Text className="ml-4 flex-1 text-base" numberOfLines={1}>
          {goal.title}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

export default function GoalsScreen() {
  const { goals, toggleGoal, addGoal } = useLeona();
  const [draft, setDraft] = React.useState<string | null>(null);
  const pending = goals.filter((g) => !g.done);
  const done = goals.filter((g) => g.done);

  const submit = () => {
    if (draft?.trim()) addGoal(draft.trim());
    setDraft(null);
  };

  return (
    <Screen scroll>
      <AppHeader title="Profile" />
      <PageTitle title="Goals">
        <Fab label="Add goal" onPress={() => setDraft('')} />
      </PageTitle>

      <SectionLabel className="mt-[21px]">Pending</SectionLabel>
      <View className="mt-[17px] gap-4 px-4">
        {draft !== null && (
          <Animated.View entering={FadeIn} className="h-12 flex-row items-center rounded-2xl border border-primary bg-card px-3">
            <View className="h-6 w-6 rounded-full border-[1.5px] border-[#616972]" />
            <TextInput
              autoFocus
              value={draft}
              onChangeText={setDraft}
              onSubmitEditing={submit}
              onBlur={submit}
              returnKeyType="done"
              placeholder="New goal"
              placeholderTextColor={THEME.muted}
              selectionColor={THEME.primary}
              className="ml-4 h-full flex-1 font-normal text-base text-foreground web:outline-none"
            />
          </Animated.View>
        )}
        {pending.map((g) => (
          <GoalRow key={g.id} goal={g} onToggle={() => toggleGoal(g.id)} />
        ))}
      </View>

      <SectionLabel className="mt-[28px]">Done</SectionLabel>
      <View className="mt-[17px] gap-4 px-4">
        {done.map((g) => (
          <GoalRow key={g.id} goal={g} onToggle={() => toggleGoal(g.id)} />
        ))}
      </View>
    </Screen>
  );
}
