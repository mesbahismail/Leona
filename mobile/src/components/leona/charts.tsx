import * as React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { Text } from '@/components/ui/text';
import { THEME } from '@/lib/theme';
import { cn } from '@/lib/utils';

/** Rounded vertical bars, heights in points. */
export function StepBars({ heights, className }: { heights: number[]; className?: string }) {
  return (
    <View className={cn('h-[52px] flex-row items-end gap-[7.5px]', className)}>
      {heights.map((h, i) => (
        <View key={i} className="w-2 rounded-full bg-success" style={{ height: h }} />
      ))}
    </View>
  );
}

// Catmull-Rom → cubic Bézier, for a smooth line through sampled points.
function smoothPath(points: [number, number][]) {
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

// Sampled from the design's heart-rate trace (in design pixels).
const HEART: [number, number][] = [
  [64, 966], [70, 953], [82, 943], [94, 944], [100, 951], [106, 976], [115, 1001], [124, 991],
  [136, 968], [148, 967], [160, 965], [172, 930], [181, 918], [190, 925], [202, 946], [208, 946],
  [220, 975], [226, 980], [238, 959], [244, 950], [256, 975], [262, 979], [274, 956], [280, 960],
  [289, 988], [298, 977], [310, 946], [316, 949], [328, 980], [336, 968], [345, 966],
];

/** Heart-rate squiggle with a soft red fade underneath. */
export function HeartWave({ className }: { className?: string }) {
  const line = smoothPath(HEART);
  const area = `${line} L345,1030 L64,1030 Z`;
  return (
    <View className={cn('h-[60px] w-full', className)}>
      <Svg width="100%" height="100%" viewBox="58 905 292 125" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="heartFade" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={THEME.destructive} stopOpacity="0.35" />
            <Stop offset="1" stopColor={THEME.destructive} stopOpacity="0" />
          </LinearGradient>
        </Defs>
        <Path d={area} fill="url(#heartFade)" />
        <Path d={line} stroke={THEME.destructive} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

/** Blue mountain-style area chart from the oxygen card. */
export function OxygenArea({ className }: { className?: string }) {
  const d = 'M438,1350 L480,1300 L558,1353 L638,1269 L680,1336 L722,1289 L722,1396 L438,1396 Z';
  return (
    <View className={cn('h-[64px] w-full', className)}>
      <Svg width="100%" height="100%" viewBox="438 1266 284 130" preserveAspectRatio="none">
        <Path d={d} fill={THEME.info} />
      </Svg>
    </View>
  );
}

/** Calorie ring that fills counter-clockwise from 12 o'clock. */
export function CalorieRing({
  value,
  goal,
  size = 104,
  stroke = 8,
}: {
  value: number;
  goal: number;
  size?: number;
  stroke?: number;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, value / goal);
  return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={THEME.ringTrack} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={THEME.primary}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c * pct} ${c}`}
          transform={`translate(${size / 2} ${size / 2}) rotate(-90) scale(1 -1) translate(${-size / 2} ${-size / 2})`}
        />
      </Svg>
      <Text className="font-medium text-[26px] leading-[32px]">{value.toLocaleString('en-US')}</Text>
      <Text className="text-[15px] leading-5">{goal.toLocaleString('en-US')}</Text>
    </View>
  );
}
