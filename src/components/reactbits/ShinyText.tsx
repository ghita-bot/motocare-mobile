/** React Bits "ShinyText" -> React Native (MaskedView + gradient yang bergeser) */
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextStyle, View } from 'react-native';
import { MaskedView } from './MaskedViewCompat';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { colors, font } from '@/constants/theme';

type Props = { children: string; style?: TextStyle; color?: string; shineColor?: string; duration?: number };

export default function ShinyText({ children, style, color = colors.textDim, shineColor = '#FFFFFF', duration = 2400 }: Props) {
  const [w, setW] = useState(0);
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1, false);
  }, [duration, p]);

  const band = w * 0.55;
  const anim = useAnimatedStyle(() => ({ transform: [{ translateX: interpolate(p.value, [0, 1], [-band, w]) }] }));
  const textStyle = [{ fontFamily: font.semibold, fontSize: 13 }, style];

  return (
    <View style={{ alignSelf: 'flex-start' }} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      <Text style={[...textStyle, { color }]}>{children}</Text>
      {w > 0 && (
        <MaskedView
          style={StyleSheet.absoluteFill}
          maskElement={<Text style={[...textStyle, { color: '#000' }]}>{children}</Text>}
        >
          <Animated.View style={[{ width: band, height: '100%' }, anim]}>
            <LinearGradient colors={['rgba(255,255,255,0)', shineColor, 'rgba(255,255,255,0)']} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={{ flex: 1 }} />
          </Animated.View>
        </MaskedView>
      )}
    </View>
  );
}
