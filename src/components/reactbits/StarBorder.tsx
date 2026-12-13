/** React Bits "StarBorder" -> React Native (gradient berputar di balik border) */
import { ReactNode, useEffect, useState } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { colors } from '@/constants/theme';

type Props = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  innerStyle?: StyleProp<ViewStyle>;
  borderRadius?: number;
  borderWidth?: number;
  color?: string;
  duration?: number;
};

export default function StarBorder({ children, style, innerStyle, borderRadius = 20, borderWidth = 1.5, color = '224,121,77', duration = 4000 }: Props) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  const r = useSharedValue(0);
  useEffect(() => {
    r.value = withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1, false);
  }, [duration, r]);
  const spin = useAnimatedStyle(() => ({ transform: [{ rotate: `${r.value * 360}deg` }] }));
  const d = Math.sqrt(size.w ** 2 + size.h ** 2);

  return (
    <View
      onLayout={(e) => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
      style={[{ borderRadius, overflow: 'hidden', padding: borderWidth, backgroundColor: colors.border }, style]}
    >
      {d > 0 && (
        <Animated.View pointerEvents="none" style={[{ position: 'absolute', width: d, height: d, left: (size.w - d) / 2, top: (size.h - d) / 2 }, spin]}>
          <LinearGradient
            colors={[`rgba(${color},0)`, `rgba(${color},1)`, `rgba(${color},0)`, `rgba(${color},0)`]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={{ flex: 1 }}
          />
        </Animated.View>
      )}
      <View style={[{ borderRadius: borderRadius - borderWidth, backgroundColor: colors.surface, overflow: 'hidden' }, innerStyle]}>{children}</View>
    </View>
  );
}
