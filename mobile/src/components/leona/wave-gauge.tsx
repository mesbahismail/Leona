import * as React from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { THEME } from '@/lib/theme';

function wavePath(width: number, height: number, level: number, amp: number, period: number, phase = 0) {
  let d = `M0,${height} L0,${level}`;
  for (let x = 0; x <= width; x += 4) {
    const y = level - amp * Math.cos(((x + phase) / period) * Math.PI * 2);
    d += ` L${x},${y.toFixed(2)}`;
  }
  return `${d} L${width},${height} Z`;
}

/** Circular liquid gauge with two drifting waves (calorie intake). */
export function WaveGauge({ value, size = 200 }: { value: number; size?: number }) {
  const period = size * 0.53;
  const level = size * (1 - Math.min(1, Math.max(0, value)));
  const amp = size * 0.04;
  const width = size + period * 2;
  const front = wavePath(width, size, level, amp, period);
  const back = wavePath(width, size, level - amp * 0.4, amp, period, period / 2);

  const t = useSharedValue(0);
  React.useEffect(() => {
    t.value = withRepeat(withTiming(1, { duration: 3200, easing: Easing.linear }), -1, false);
  }, [t]);
  const frontStyle = useAnimatedStyle(() => ({ transform: [{ translateX: -t.value * period }] }));
  const backStyle = useAnimatedStyle(() => ({ transform: [{ translateX: -period + t.value * period }] }));

  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: THEME.card }}
      className="overflow-hidden">
      <Animated.View style={[{ position: 'absolute', left: 0, top: 0 }, backStyle]}>
        <Svg width={width} height={size}>
          <Path d={back} fill="#b37e1f" />
        </Svg>
      </Animated.View>
      <Animated.View style={[{ position: 'absolute', left: 0, top: 0 }, frontStyle]}>
        <Svg width={width} height={size}>
          <Path d={front} fill={THEME.primary} />
        </Svg>
      </Animated.View>
    </View>
  );
}
