import { router } from 'expo-router';
import * as React from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { DateHeader } from '@/components/leona/date-header';
import { DayTabs } from '@/components/leona/day-tabs';
import { Fab } from '@/components/leona/fab';
import { PageTitle } from '@/components/leona/page-title';
import { Screen } from '@/components/leona/screen';
import { TAB_BAR_HEIGHT } from '@/components/leona/tab-bar';
import { Text } from '@/components/ui/text';
import { dayTabs, schedule, type ScheduleEvent } from '@/lib/data';
import { useInsets } from '@/lib/insets';
import { cn } from '@/lib/utils';

const HOUR = 90; // points per hour
const FIRST_HOUR = 9;
const LAST_HOUR = 20;
const GRID_LEFT = 68;

const TONES = {
  success: { box: 'border-[#519227] bg-[#1e3017]', time: 'text-[#7bc043]' },
  danger: { box: 'border-[#b34755] bg-[#3b2226]', time: 'text-[#e8768a]' },
  warning: { box: 'border-[#b2842d] bg-[#3b301b]', time: 'text-primary' },
} as const;

const fmtHour = (h: number) => `${((h + 11) % 12) + 1}:00`;
const y = (hours: number) => (hours - FIRST_HOUR) * HOUR;

function EventBlock({ event }: { event: ScheduleEvent }) {
  const tone = TONES[event.tone];
  const top = y(event.start);
  const height = (event.end - event.start) * HOUR;
  return (
    <Pressable
      onPress={() => router.push('/program/back-biceps')}
      style={{ top, height, left: GRID_LEFT + 5.5 }}
      className={cn(
        'absolute right-1 rounded-xl border-2 px-[11px] active:opacity-80',
        event.compact ? 'flex-row items-center gap-3' : 'justify-between py-[11px]',
        tone.box
      )}>
      <Text className="text-[14px] leading-[21px]" numberOfLines={1}>
        {event.title}
      </Text>
      <Text className={cn('text-[12px] leading-[18px]', tone.time)}>{event.time}</Text>
    </Pressable>
  );
}

function useNowHours() {
  const [now, setNow] = React.useState(() => new Date());
  React.useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  const h = now.getHours() + now.getMinutes() / 60;
  // Outside the visible day, pin the marker to the design's 10:43.
  return h >= FIRST_HOUR && h <= LAST_HOUR ? h : 10 + 43 / 60;
}

export default function ScheduleScreen() {
  const insets = useInsets();
  const [day, setDay] = React.useState(0);
  const now = useNowHours();
  const events = day === 0 ? schedule : schedule.filter((_, i) => (i + day) % 2 === 0);
  const hours = Array.from({ length: LAST_HOUR - FIRST_HOUR + 1 }, (_, i) => FIRST_HOUR + i);
  const nowLabel = `${((Math.floor(now) + 11) % 12) + 1}:${String(Math.round((now % 1) * 60)).padStart(2, '0')}`;

  return (
    <Screen>
      <DateHeader />
      <PageTitle title="Schedule">
        <Fab label="Add workout" onPress={() => router.push('/add-workout')} />
      </PageTitle>
      <DayTabs days={dayTabs} value={day} onChange={setDay} className="mt-[17px]" />

      <ScrollView
        className="mt-3.5 flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT + insets.bottom + 24 }}>
        <View style={{ height: (LAST_HOUR - FIRST_HOUR) * HOUR + 8 }} className="mx-4 mt-2">
          <View style={{ left: GRID_LEFT - 16 }} className="absolute -top-2 bottom-0 right-0 border-x border-border" />
          {hours.map((h) => (
            <View key={h} style={{ top: y(h) }} className="absolute left-0 right-0">
              <View style={{ left: GRID_LEFT - 16 }} className="absolute right-0 h-px bg-border" />
              {!(day === 0 && Math.abs(now - h) < 0.25) && (
                <Text className="absolute -top-[10px] left-0 text-[14px] leading-[20px] text-muted-foreground">
                  {fmtHour(h)}
                </Text>
              )}
            </View>
          ))}
          <View className="absolute inset-0" style={{ left: -16, right: 0 }}>
            {events.map((e) => (
              <EventBlock key={e.id} event={e} />
            ))}
          </View>
          {day === 0 && (
            <View style={{ top: y(now) }} className="absolute left-0 right-0 flex-row items-center">
              <Text className="absolute -top-[10px] left-0 font-medium text-[14px] leading-[20px]">{nowLabel}</Text>
              <View style={{ left: GRID_LEFT - 16 - 4 }} className="absolute right-0 h-px bg-foreground" />
              <View style={{ left: GRID_LEFT - 16 - 4 }} className="absolute -top-1 h-2 w-2 rounded-full bg-foreground" />
            </View>
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}
