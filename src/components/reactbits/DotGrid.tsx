/** React Bits "DotGrid" -> React Native (SVG dots, berdenyut halus) */
import { ReactNode, useEffect } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { colors } from '@/constants/theme';

type Props = { width: number; height: number; gap?: number; dot?: number; color?: string; style?: StyleProp<ViewStyle>; children?: ReactNode };

export default function DotGrid({ width, height, gap = 18, dot = 1.6, color = colors.textDim, style, children }: Props) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withRepeat(withTiming(1, { duration: 2600, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [p]);
  const anim = useAnimatedStyle(() => ({ opacity: 0.35 + p.value * 0.4 }));

  const dots: ReactNode[] = [];
  for (let x = gap / 2; x < width; x += gap) {
    for (let y = gap / 2; y < height; y += gap) {
      dots.push(<Circle key={`${x}-${y}`} cx={x} cy={y} r={dot} fill={color} />);
    }
  }
  return (
    <View style={[{ width, height, overflow: 'hidden' }, style]}>
      <Animated.View style={[StyleSheet.absoluteFill, anim]} pointerEvents="none">
        <Svg width={width} height={height}>{dots}</Svg>
      </Animated.View>
      {children}
    </View>
  );
}
