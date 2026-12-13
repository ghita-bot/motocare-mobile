/**
 * React Bits "Aurora" -> React Native
 * Versi kalem: blob radial redup (slate / clay / teal) yang bergerak sangat pelan.
 * Fungsinya memberi sesuatu di belakang kartu glass agar blur terlihat.
 */
import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { colors } from '@/constants/theme';

type BlobProps = { id: string; color: string; size: number; x: number; y: number; dx: number; dy: number; duration: number; opacity: number };

function Blob({ id, color, size, x, y, dx, dy, duration, opacity }: BlobProps) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withRepeat(withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [duration, t]);
  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(t.value, [0, 1], [0, dx]) }, { translateY: interpolate(t.value, [0, 1], [0, dy]) }],
  }));
  return (
    <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: x, top: y, width: size, height: size }, style]}>
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={opacity} />
            <Stop offset="1" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

export default function AuroraBackground() {
  const { width, height } = useWindowDimensions();
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: colors.bg }]}>
      <Blob id="am1" color="#4A5F8A" size={width * 1.1} x={-width * 0.4} y={-height * 0.08} dx={40} dy={30} duration={14000} opacity={0.42} />
      <Blob id="am2" color="#9A5B3E" size={width * 0.95} x={width * 0.35} y={height * 0.28} dx={-40} dy={40} duration={17000} opacity={0.3} />
      <Blob id="am3" color="#3F6B6E" size={width * 1.0} x={-width * 0.3} y={height * 0.62} dx={30} dy={-40} duration={19000} opacity={0.3} />
    </View>
  );
}
