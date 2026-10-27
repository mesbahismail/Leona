import * as React from 'react';
import { Platform, Pressable, View, type ViewStyle } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedReaction,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from 'react-native-reanimated';

import { Text } from '@/components/ui/text';

const ITEM = 48;
const PUSH = 28; // neighbours slide away from the selected pill

const webSnap = (Platform.OS === 'web' ? { scrollSnapType: 'x mandatory' } : {}) as ViewStyle;
const webSnapItem = (Platform.OS === 'web' ? { scrollSnapAlign: 'center' } : {}) as ViewStyle;

/** Horizontal snapping number picker with the selected value in a yellow pill. */
export function ValuePicker({
  values,
  value,
  onChange,
  unit,
}: {
  values: number[];
  value: number;
  onChange: (value: number) => void;
  unit: string;
}) {
  const ref = useAnimatedRef<Animated.ScrollView>();
  const [width, setWidth] = React.useState(0);
  const x = useSharedValue(Math.max(0, values.indexOf(value)) * ITEM);
  const [live, setLive] = React.useState(Math.max(0, values.indexOf(value)));

  const onScroll = useAnimatedScrollHandler((e) => {
    x.value = e.contentOffset.x;
  });

  const commit = React.useCallback(
    (i: number) => {
      setLive(i);
      onChange(values[i]);
    },
    [onChange, values]
  );

  useAnimatedReaction(
    () => Math.min(values.length - 1, Math.max(0, Math.round(x.value / ITEM))),
    (cur, prev) => {
      if (cur !== prev) runOnJS(commit)(cur);
    }
  );

  React.useEffect(() => {
    if (width) ref.current?.scrollTo({ x: live * ITEM, animated: false });
    // only on first layout
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width]);

  return (
    <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)} className="h-12 justify-center">
      {width > 0 && (
        <Animated.ScrollView
          ref={ref}
          horizontal
          onScroll={onScroll}
          scrollEventThrottle={16}
          snapToInterval={ITEM}
          decelerationRate="fast"
          showsHorizontalScrollIndicator={false}
          style={webSnap}
          contentContainerStyle={{ paddingHorizontal: (width - ITEM) / 2, alignItems: 'center' }}>
          {values.map((v, i) => (
            <PickerItem
              key={v}
              index={i}
              x={x}
              label={String(v)}
              onPress={() => ref.current?.scrollTo({ x: i * ITEM, animated: true })}
            />
          ))}
        </Animated.ScrollView>
      )}
      <View
        pointerEvents="none"
        className="absolute h-[43px] min-w-[96px] items-center justify-center self-center rounded-full border-[1.5px] border-primary px-5">
        <Text className="text-[18px] uppercase leading-[26px] text-primary">
          {values[live]} {unit}
        </Text>
      </View>
    </View>
  );
}

function PickerItem({
  index,
  x,
  label,
  onPress,
}: {
  index: number;
  x: SharedValue<number>;
  label: string;
  onPress: () => void;
}) {
  const style = useAnimatedStyle(() => {
    const d = (index * ITEM - x.value) / ITEM;
    return {
      opacity: interpolate(Math.abs(d), [0, 0.6, 1], [0, 0, 1], Extrapolation.CLAMP),
      transform: [{ translateX: interpolate(d, [-1, 0, 1], [-PUSH, 0, PUSH], Extrapolation.CLAMP) }],
    };
  });
  return (
    <Animated.View style={[{ width: ITEM }, webSnapItem, style]}>
      <Pressable onPress={onPress} className="items-center">
        <Text className="text-[18px] leading-[26px] text-muted-foreground">{label}</Text>
      </Pressable>
    </Animated.View>
  );
}
