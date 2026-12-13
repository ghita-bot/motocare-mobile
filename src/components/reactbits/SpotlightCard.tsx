/**
 * React Bits "SpotlightCard" -> React Native
 * Cahaya radial mengikuti jari saat menyentuh kartu.
 */
import { ComponentRef, ReactNode, useRef } from 'react';
import { GestureResponderEvent, StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import PressableScale from '@/components/ui/PressableScale';
import Glass from '@/components/ui/Glass';

type Props = { children: ReactNode; style?: StyleProp<ViewStyle>; spotlightColor?: string; size?: number; onPress?: () => void };

export default function SpotlightCard({ children, style, spotlightColor = '#FFFFFF', size = 280, onPress }: Props) {
  const ref = useRef<ComponentRef<typeof View>>(null);
  const origin = useRef({ x: 0, y: 0 });
  const x = useSharedValue(-size);
  const y = useSharedValue(-size);
  const o = useSharedValue(0);

  const spot = useAnimatedStyle(() => ({
    opacity: o.value,
    transform: [{ translateX: x.value - size / 2 }, { translateY: y.value - size / 2 }],
  }));

  const move = (e: GestureResponderEvent) => {
    x.value = e.nativeEvent.pageX - origin.current.x;
    y.value = e.nativeEvent.pageY - origin.current.y;
  };

  const start = (e: GestureResponderEvent) => {
    const px = e.nativeEvent.pageX;
    const py = e.nativeEvent.pageY;
    ref.current?.measureInWindow((ox, oy) => {
      origin.current = { x: ox, y: oy };
      x.value = px - ox;
      y.value = py - oy;
    });
    o.value = withTiming(1, { duration: 150 });
  };

  const end = () => {
    o.value = withTiming(0, { duration: 500 });
  };

  return (
    <PressableScale onPress={onPress} disabled={!onPress} scaleTo={0.98}>
      <View ref={ref} collapsable={false} onTouchStart={start} onTouchMove={move} onTouchEnd={end} onTouchCancel={end}>
      <Glass style={[{ padding: 16 }, style]}>
        <Animated.View pointerEvents="none" style={[{ position: 'absolute', top: 0, left: 0, width: size, height: size }, spot]}>
          <Svg width={size} height={size}>
            <Defs>
              <RadialGradient id="spot" cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor={spotlightColor} stopOpacity={0.16} />
                <Stop offset="1" stopColor={spotlightColor} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Circle cx={size / 2} cy={size / 2} r={size / 2} fill="url(#spot)" />
          </Svg>
        </Animated.View>
        {children}
      </Glass>
      </View>
    </PressableScale>
  );
}
