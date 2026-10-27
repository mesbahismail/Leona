import Add01Icon from '@hugeicons/core-free-icons/Add01Icon';
import CheckmarkCircle02Icon from '@hugeicons/core-free-icons/CheckmarkCircle02Icon';
import Clock01Icon from '@hugeicons/core-free-icons/Clock01Icon';
import FireIcon from '@hugeicons/core-free-icons/FireIcon';
import WeightScaleIcon from '@hugeicons/core-free-icons/WeightScaleIcon';
import { router } from 'expo-router';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { DateHeader } from '@/components/leona/date-header';
import { DayTabs } from '@/components/leona/day-tabs';
import { Fab } from '@/components/leona/fab';
import { MediaRow, Meta } from '@/components/leona/media-row';
import { PageTitle } from '@/components/leona/page-title';
import { Screen } from '@/components/leona/screen';
import { SectionLabel } from '@/components/leona/section-label';
import { TAB_BAR_HEIGHT } from '@/components/leona/tab-bar';
import { Icon } from '@/components/ui/icon';
import { dayTabs, mealPlan, meals } from '@/lib/data';
import { useLeona } from '@/lib/store';

export default function NutritionScreen() {
  const [day, setDay] = React.useState(0);
  const { eaten, toggleEaten } = useLeona();

  return (
    <Screen scroll bottomInset={TAB_BAR_HEIGHT}>
      <DateHeader />
      <PageTitle title="Nutrition">
        <Fab icon={Add01Icon} label="Add meal" onPress={() => router.push('/meal/pancakes')} />
        <Fab icon={FireIcon} label="Calorie tracker" onPress={() => router.push('/calories')} />
      </PageTitle>
      <DayTabs days={dayTabs} value={day} onChange={setDay} className="mt-[17px]" />

      {mealPlan.map((section, si) => (
        <View key={section.section} className={si === 0 ? 'mt-[19px]' : 'mt-[30px]'}>
          <SectionLabel>{section.section}</SectionLabel>
          <View className="mt-[17px] gap-[13px] px-4">
            {section.items.map(({ meal: id }) => {
              const meal = meals[id];
              const done = day === 0 && eaten[id];
              return (
                <MediaRow
                  key={id}
                  image={meal.image}
                  title={meal.name}
                  onPress={() => router.push(`/meal/${id}`)}
                  trailing={
                    <Pressable
                      accessibilityLabel={done ? `Mark ${meal.name} as not eaten` : `Mark ${meal.name} as eaten`}
                      hitSlop={12}
                      disabled={day !== 0}
                      onPress={() => toggleEaten(id)}>
                      <Icon as={done ? CheckmarkCircle02Icon : Clock01Icon} size={22} className="text-subtle" />
                    </Pressable>
                  }>
                  <Meta icon={FireIcon} tone="primary">
                    {meal.kcal} kcal
                  </Meta>
                  <Meta icon={WeightScaleIcon}>{meal.grams} Grams</Meta>
                </MediaRow>
              );
            })}
          </View>
        </View>
      ))}
    </Screen>
  );
}
